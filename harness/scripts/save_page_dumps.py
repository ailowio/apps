"""Save Moodle page dumps (JSON list) into harness/modules/pages/*.md."""
from __future__ import annotations

import json
import sys
from datetime import datetime, timezone
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "modules" / "pages"


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: save_page_dumps.py <dumps.json>")
        sys.exit(2)
    raw = Path(sys.argv[1]).read_text(encoding="utf-8")
    items = json.loads(raw)
    OUT.mkdir(parents=True, exist_ok=True)
    for p in items:
        slug = p["slug"]
        cmid = p["cmid"]
        title = p.get("title") or slug
        text = p.get("text") or ""
        md = (
            f"# {title}\n\n"
            f"- CMID: `{cmid}`\n"
            f"- URL: https://lms.iel-ce.org.br/mod/page/view.php?id={cmid}\n"
            f"- Extracted: {datetime.now(timezone.utc).isoformat()}\n"
            f"- Chars: {len(text)}\n\n"
            f"## Conteúdo\n\n{text}\n"
        )
        path = OUT / f"{slug}.md"
        path.write_text(md, encoding="utf-8")
        print(f"OK {path} ({len(text)} chars)")


if __name__ == "__main__":
    main()
