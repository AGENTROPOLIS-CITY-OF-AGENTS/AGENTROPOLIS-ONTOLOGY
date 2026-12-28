#!/usr/bin/env python3
"""Pages site check: the published root has index.html and .nojekyll, every local
src/href in each HTML page resolves to a tracked file, and every link into this
repo's main-branch tree points at a file that exists. Exits non-zero on any miss."""
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[2]
REPO_BLOB = "https://github.com/AGENTROPOLIS-CITY-OF-AGENTS/AGENTROPOLIS-ONTOLOGY/blob/main/"
ATTR = re.compile(r'''(?:src|href)\s*=\s*["']([^"']+)["']''', re.I)


def main():
    errors = []
    for required in ("index.html", ".nojekyll"):
        if not (ROOT / required).is_file():
            errors.append(f"missing {required} at site root")
    pages = [ROOT / "index.html"] if (ROOT / "index.html").is_file() else []
    checked = 0
    for page in pages:
        for ref in ATTR.findall(page.read_text(encoding="utf-8")):
            ref = ref.strip()
            if ref.startswith(("#", "mailto:", "tel:", "data:", "javascript:")):
                continue
            if ref.startswith(REPO_BLOB):
                target = ROOT / unquote(ref[len(REPO_BLOB):].split("#")[0])
            elif urlparse(ref).scheme or ref.startswith("//"):
                continue  # external host, not served by this site
            else:
                target = (page.parent / unquote(ref.split("#")[0].split("?")[0])).resolve()
                if target.is_dir():
                    target = target / "index.html"
            checked += 1
            if not target.is_file():
                errors.append(f"{page.relative_to(ROOT)}: broken reference {ref}")
    for e in errors:
        print(f"ERROR {e}")
    print(f"Pages site check: {len(pages)} page(s), {checked} local/repo references, {len(errors)} broken.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
