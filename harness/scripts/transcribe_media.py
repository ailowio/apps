"""Download (optional) is separate; this uploads local media to AssemblyAI and writes transcript.md."""
from __future__ import annotations

import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[2]
load_dotenv(ROOT / ".env")

api_key = os.getenv("ASSEMBLYAI_API_KEY", "").strip()
if not api_key:
    print("FAIL: ASSEMBLYAI_API_KEY missing in D:\\apps\\.env")
    sys.exit(1)

import assemblyai as aai

aai.settings.api_key = api_key


def ms_to_ts(ms: int | None) -> str:
    if ms is None:
        return "00:00:00"
    s = int(ms // 1000)
    h, rem = divmod(s, 3600)
    m, sec = divmod(rem, 60)
    return f"{h:02d}:{m:02d}:{sec:02d}"


def main() -> None:
    if len(sys.argv) < 3:
        print("Usage: transcribe_media.py <media_path> <out_transcript_md> [title]")
        sys.exit(2)

    media = Path(sys.argv[1])
    out = Path(sys.argv[2])
    title = sys.argv[3] if len(sys.argv) > 3 else media.stem

    if not media.exists():
        print(f"FAIL: media not found: {media}")
        sys.exit(1)

    out.parent.mkdir(parents=True, exist_ok=True)
    print(f"Transcribing {media} ({media.stat().st_size} bytes) -> {out}")

    config = aai.TranscriptionConfig(
        speech_models=["universal-3-5-pro", "universal-2"],
        language_code="pt",
        speaker_labels=True,
    )
    transcript = aai.Transcriber().transcribe(str(media), config=config)

    if transcript.status == aai.TranscriptStatus.error:
        print(f"FAIL: {transcript.error}")
        sys.exit(1)

    lines: list[str] = [
        f"# {title}",
        "",
        f"- Transcribed: {datetime.now(timezone.utc).isoformat()}",
        f"- Source media (deleted after OK): `{media.name}`",
        f"- AssemblyAI id: `{transcript.id}`",
        f"- Language: pt",
        "",
        "## Transcript",
        "",
    ]

    if transcript.utterances:
        for u in transcript.utterances:
            speaker = u.speaker or "?"
            lines.append(f"**[{ms_to_ts(u.start)}–{ms_to_ts(u.end)}] Speaker {speaker}:** {u.text}")
            lines.append("")
    else:
        lines.append(transcript.text or "(sem fala detectada)")
        lines.append("")

    meta = {
        "id": transcript.id,
        "audio_duration": getattr(transcript, "audio_duration", None),
        "confidence": getattr(transcript, "confidence", None),
        "words": len(transcript.words or []) if transcript.words else None,
    }
    lines.extend(["## Meta", "", "```json", json.dumps(meta, ensure_ascii=False, indent=2), "```", ""])

    out.write_text("\n".join(lines), encoding="utf-8")
    print(f"OK: {out} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
