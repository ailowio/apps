#!/usr/bin/env python3
"""Inventory recent Cursor + Claude Code sessions for one repo.

Outputs JSON to stdout. Human table on stderr unless --quiet.
Default: last 3 days, only likely-incomplete candidates.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from dataclasses import asdict, dataclass, field
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Iterable


ASK_RE = re.compile(
    r"(\?|pode gastar|posso |confirma|aguard|waiting|next step|próxim|proxim|"
    r"o que (você|voce) (prefere|quer)|me diga|me indica|qual (destes|destas|opção|opcao))",
    re.I,
)
DONE_RE = re.compile(
    r"\b(conclu[ií]d|pronto|finalizad|shipped|done\.|tudo certo|entregue|"
    r"sem mais pend|nada pendente|fechado|fechei|finalizei|completei|"
    r"mission complete|all done)\b",
    re.I,
)
PENDING_RE = re.compile(
    r"\b(pendente|wip|todo\b|não termin|nao termin|interromp|continuar|"
    r"retomar|faltou|ainda (falta|preciso)|em aberto|próxima sessão|proxima sessao|"
    r"fica para depois|para depois|para você conferir|para voce conferir|"
    r"aguardando (sua|tua|a sua)|quando (você|voce) (puder|voltar|responder))\b",
    re.I,
)
NOISE_USER_RE = re.compile(
    r"<(local-command-caveat|task-notification|hook_success|system-reminder|"
    r"extREMELY_IMPORTANT|command-message)",
    re.I,
)


@dataclass
class Candidate:
    source: str
    session_id: str
    path: str
    mtime: str
    title: str
    last_user: str
    last_assistant: str
    signals: list[str] = field(default_factory=list)
    likely_incomplete: bool = False
    score: float = 0.0


def now_utc() -> datetime:
    return datetime.now(timezone.utc)


def to_iso(ts: float) -> str:
    return datetime.fromtimestamp(ts, tz=timezone.utc).isoformat()


def sanitize(text: str) -> str:
    """Drop replacement chars from mixed encodings; keep readable text."""
    if not text:
        return ""
    text = text.replace("\ufffd", "")
    return text.strip()


def truncate(text: str, n: int = 220) -> str:
    text = re.sub(r"\s+", " ", sanitize(text or ""))
    if len(text) <= n:
        return text
    return text[: n - 1] + "…"


def extract_text(content: Any) -> str:
    if content is None:
        return ""
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        parts: list[str] = []
        for item in content:
            if isinstance(item, str):
                parts.append(item)
            elif isinstance(item, dict):
                if item.get("type") == "text":
                    parts.append(str(item.get("text") or ""))
                elif item.get("type") == "tool_use":
                    parts.append(f"[tool:{item.get('name')}]")
        return "\n".join(parts)
    if isinstance(content, dict):
        return extract_text(content.get("text") or content.get("content"))
    return str(content)


def clean_user_text(text: str) -> str:
    text = text or ""
    # Cursor wraps user turns
    m = re.search(r"<user_query>\s*(.*?)\s*</user_query>", text, re.S | re.I)
    if m:
        text = m.group(1)
    text = re.sub(r"<timestamp>.*?</timestamp>", "", text, flags=re.S | re.I)
    return text.strip()


def is_noise_user(text: str) -> bool:
    t = (text or "").strip()
    if not t:
        return True
    if NOISE_USER_RE.search(t):
        return True
    if t.startswith("Caveat:") or t.startswith("[Request interrupted"):
        return True
    if t.startswith("[Image:") or t.startswith("[Image "):
        return True
    if re.fullmatch(r"\[(Image|Attachment|File)[^\]]*\]", t, re.I):
        return True
    return False


def score_incomplete(title: str, last_user: str, last_assistant: str) -> tuple[bool, float, list[str]]:
    signals: list[str] = []
    score = 0.0
    blob_asst = last_assistant or ""
    blob_user = last_user or ""
    blob_all = f"{title}\n{blob_user}\n{blob_asst}"

    # Perguntas/pendências podem aparecer no meio do fechamento — não só nos últimos 500 chars.
    asking = bool(ASK_RE.search(blob_asst))
    pending = bool(PENDING_RE.search(blob_all))

    if asking:
        signals.append("assistant_asking")
        score += 0.45
    if pending:
        signals.append("pending_language")
        score += 0.45
    if blob_user and not DONE_RE.search(blob_asst):
        signals.append("no_done_signal")
        score += 0.2
    if blob_asst.endswith("…") or blob_asst.rstrip().endswith(","):
        signals.append("abrupt_tail")
        score += 0.1
    if DONE_RE.search(blob_asst):
        signals.append("done_language")
        score -= 0.25
    # "fechei X" + ainda tem pergunta/pendência = NÃO está done
    if DONE_RE.search(blob_asst) and not asking and not pending:
        signals.append("looks_done")
        score -= 0.35

    likely = score >= 0.35 and "looks_done" not in signals
    if pending or asking:
        likely = True
        score = max(score, 0.55)
    if not signals and blob_user:
        signals.append("recent_open_thread")
        score = max(score, 0.4)
        likely = True
    return likely, round(max(0.0, min(1.0, score)), 2), signals


def cursor_slugs(repo: Path) -> list[str]:
    resolved = repo.resolve()
    s = str(resolved).replace("\\", "/").replace(":", "")
    parts = [p.replace(" ", "-") for p in s.split("/") if p]
    if not parts:
        return []
    parts[0] = parts[0].lower()
    primary = "-".join(parts)
    # also try without lowercasing drive
    parts2 = [p.replace(" ", "-") for p in str(resolved).replace("\\", "/").replace(":", "").split("/") if p]
    alt = "-".join(parts2)
    out = [primary]
    if alt != primary:
        out.append(alt)
    return out


def claude_slugs(repo: Path) -> list[str]:
    resolved = str(repo.resolve())
    # D:\videos -> D--videos
    raw = resolved.replace("\\", "-").replace("/", "-").replace(":", "-")
    variants = {raw, raw.lower(), raw.upper(), raw[:1].upper() + raw[1:], raw[:1].lower() + raw[1:]}
    # spaces to hyphen variants already handled by path
    return [v for v in variants if v]


def find_cursor_project_dir(repo: Path, cursor_root: Path) -> Path | None:
    if not cursor_root.is_dir():
        return None
    wanted = set(cursor_slugs(repo))
    for name in wanted:
        p = cursor_root / name
        if (p / "agent-transcripts").is_dir():
            return p
    # fuzzy: leaf name match
    leaf = repo.resolve().name.replace(" ", "-")
    for child in cursor_root.iterdir():
        if not child.is_dir() or child.name.startswith("."):
            continue
        if child.name.endswith("-" + leaf) or child.name == leaf.lower() or child.name.endswith(leaf):
            if (child / "agent-transcripts").is_dir() and any(
                child.name.lower() == w.lower() or child.name.lower().endswith(w.lower()) for w in wanted
            ):
                return child
    # last resort: exact slug ignore case
    lower_map = {c.name.lower(): c for c in cursor_root.iterdir() if c.is_dir()}
    for w in wanted:
        if w.lower() in lower_map and (lower_map[w.lower()] / "agent-transcripts").is_dir():
            return lower_map[w.lower()]
    return None


def find_claude_project_dir(repo: Path, claude_root: Path) -> Path | None:
    if not claude_root.is_dir():
        return None
    wanted = {w.lower() for w in claude_slugs(repo)}
    for child in claude_root.iterdir():
        if child.is_dir() and child.name.lower() in wanted:
            return child
    leaf = repo.resolve().name.replace(" ", "-").lower()
    hits = [c for c in claude_root.iterdir() if c.is_dir() and c.name.lower().endswith("-" + leaf)]
    if len(hits) == 1:
        return hits[0]
    return None


def parse_cursor_jsonl(path: Path) -> tuple[str, str, str]:
    first_user = ""
    last_user = ""
    last_asst = ""
    with path.open("r", encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                obj = json.loads(line)
            except json.JSONDecodeError:
                continue
            role = obj.get("role")
            msg = obj.get("message") if isinstance(obj.get("message"), dict) else {}
            if not role:
                role = msg.get("role")
            text = clean_user_text(extract_text(msg.get("content") if msg else obj.get("content")))
            if role == "user":
                if is_noise_user(text):
                    continue
                if not first_user:
                    first_user = text
                last_user = text
            elif role == "assistant" and text.strip():
                # Prefer prose over pure tool dumps
                prose = re.sub(r"\[tool:[^\]]+\]", "", text).strip()
                if prose:
                    last_asst = prose
                elif not last_asst:
                    last_asst = text
    return first_user, last_user, last_asst


def parse_claude_jsonl(path: Path) -> tuple[str, str, str]:
    title = ""
    last_prompt = ""
    first_user = ""
    last_user = ""
    last_asst = ""
    with path.open("r", encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                obj = json.loads(line)
            except json.JSONDecodeError:
                continue
            t = obj.get("type")
            if t == "ai-title" and obj.get("aiTitle"):
                title = str(obj["aiTitle"])
                continue
            if t == "last-prompt" and obj.get("lastPrompt"):
                last_prompt = str(obj["lastPrompt"])
                continue
            if t not in ("user", "assistant"):
                continue
            role = t
            msg = obj.get("message") if isinstance(obj.get("message"), dict) else {}
            text = clean_user_text(extract_text(msg.get("content") if msg else obj.get("content")))
            if role == "user":
                if is_noise_user(text):
                    continue
                # Skip pure tool results / meta
                if text.startswith("<") and "user_query" not in text:
                    continue
                if not first_user:
                    first_user = text
                last_user = text
            elif role == "assistant" and text.strip():
                prose = re.sub(r"\[tool:[^\]]+\]", "", text).strip()
                if prose:
                    last_asst = prose
                elif not last_asst:
                    last_asst = text
    title = sanitize(title)
    last_prompt = sanitize(last_prompt)
    first_user = sanitize(first_user)
    last_user = sanitize(last_user)
    last_asst = sanitize(last_asst)
    if not first_user and last_prompt:
        first_user = last_prompt
    display_title = title or first_user or last_prompt
    return display_title, last_user or last_prompt, last_asst


def iter_cursor_sessions(project_dir: Path, cutoff: datetime) -> Iterable[Candidate]:
    root = project_dir / "agent-transcripts"
    if not root.is_dir():
        return
    for child in root.iterdir():
        path: Path | None = None
        if child.is_file() and child.suffix == ".jsonl":
            path = child
        elif child.is_dir():
            candidate = child / f"{child.name}.jsonl"
            if candidate.is_file():
                path = candidate
            else:
                jsonls = list(child.glob("*.jsonl"))
                if jsonls:
                    path = max(jsonls, key=lambda p: p.stat().st_mtime)
        if path is None:
            continue
        mtime = path.stat().st_mtime
        if datetime.fromtimestamp(mtime, tz=timezone.utc) < cutoff:
            continue
        first, last_u, last_a = parse_cursor_jsonl(path)
        likely, score, signals = score_incomplete(first, last_u, last_a)
        yield Candidate(
            source="cursor",
            session_id=path.stem,
            path=str(path),
            mtime=to_iso(mtime),
            title=truncate(first, 160),
            last_user=truncate(last_u),
            last_assistant=truncate(last_a),
            signals=signals,
            likely_incomplete=likely,
            score=score,
        )


def iter_claude_sessions(project_dir: Path, cutoff: datetime) -> Iterable[Candidate]:
    for path in project_dir.glob("*.jsonl"):
        mtime = path.stat().st_mtime
        if datetime.fromtimestamp(mtime, tz=timezone.utc) < cutoff:
            continue
        first, last_u, last_a = parse_claude_jsonl(path)
        likely, score, signals = score_incomplete(first, last_u, last_a)
        yield Candidate(
            source="claude-code",
            session_id=path.stem,
            path=str(path),
            mtime=to_iso(mtime),
            title=truncate(first, 160),
            last_user=truncate(last_u),
            last_assistant=truncate(last_a),
            signals=signals,
            likely_incomplete=likely,
            score=score,
        )


def print_table(cands: list[Candidate]) -> None:
    if not cands:
        print("Nenhum candidato no filtro atual.", file=sys.stderr)
        return
    print("", file=sys.stderr)
    for i, c in enumerate(cands, 1):
        print(
            f"[{i}] {c.source} | score={c.score:.2f} | {c.mtime[:16]} | {c.session_id[:8]}…",
            file=sys.stderr,
        )
        print(f"    título: {c.title or '(sem título)'}", file=sys.stderr)
        print(f"    sinais: {', '.join(c.signals) or '-'}", file=sys.stderr)
        print(f"    último user: {c.last_user or '-'}", file=sys.stderr)
        print(f"    último asst: {c.last_assistant or '-'}", file=sys.stderr)
        print("", file=sys.stderr)


def main() -> int:
    ap = argparse.ArgumentParser(description="Inventory interrupted agent sessions for a repo")
    ap.add_argument("--repo", default=os.getcwd(), help="Repo root (default: cwd)")
    ap.add_argument("--days", type=float, default=3.0, help="Lookback window in days (default: 3)")
    ap.add_argument("--all", action="store_true", help="Include sessions not flagged incomplete")
    ap.add_argument("--quiet", action="store_true", help="JSON only (no human table on stderr)")
    ap.add_argument(
        "--cursor-root",
        default=str(Path.home() / ".cursor" / "projects"),
        help="Cursor projects root",
    )
    ap.add_argument(
        "--claude-root",
        default=str(Path.home() / ".claude" / "projects"),
        help="Claude Code projects root",
    )
    args = ap.parse_args()

    repo = Path(args.repo).resolve()
    cutoff = now_utc() - timedelta(days=args.days)
    cursor_dir = find_cursor_project_dir(repo, Path(args.cursor_root))
    claude_dir = find_claude_project_dir(repo, Path(args.claude_root))

    candidates: list[Candidate] = []
    if cursor_dir:
        candidates.extend(iter_cursor_sessions(cursor_dir, cutoff))
    if claude_dir:
        candidates.extend(iter_claude_sessions(claude_dir, cutoff))

    # incomplete first, then score desc, then mtime desc
    candidates.sort(key=lambda c: (c.likely_incomplete, c.score, c.mtime), reverse=True)

    filtered = candidates if args.all else [c for c in candidates if c.likely_incomplete]

    payload = {
        "repo": str(repo),
        "window_days": args.days,
        "cutoff": cutoff.isoformat(),
        "generated_at": now_utc().isoformat(),
        "cursor_project_dir": str(cursor_dir) if cursor_dir else None,
        "claude_project_dir": str(claude_dir) if claude_dir else None,
        "total_scanned": len(candidates),
        "returned": len(filtered),
        "candidates": [asdict(c) for c in filtered],
    }

    if not args.quiet:
        print(
            f"repo={repo} days={args.days} cursor={bool(cursor_dir)} claude={bool(claude_dir)} "
            f"scanned={len(candidates)} returned={len(filtered)}",
            file=sys.stderr,
        )
        print_table(filtered)

    json.dump(payload, sys.stdout, ensure_ascii=False, indent=2)
    print()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
