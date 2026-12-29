#!/usr/bin/env python3
"""Pages site check: the published root has index.html and .nojekyll, every local
src/href in each published HTML page resolves to a file that is published, and every
link into this repo's main-branch tree points at a tracked file. Exits non-zero on
any miss."""
import os
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
REPO_BLOB = "https://github.com/AGENTROPOLIS-CITY-OF-AGENTS/AGENTROPOLIS-ONTOLOGY/blob/main/"
# Must match the exclusions in .github/workflows/pages.yml ("Assemble site").
UNPUBLISHED_PREFIXES = (".github/", "scripts/ci/")
SKIP_SCHEMES = ("#", "mailto:", "tel:", "data:", "javascript:")
# This is a project Pages site, served under /<repo>/. An absolute path must carry
# that prefix to land inside the published artifact.
SITE_BASE = "/" + os.environ.get("PAGES_BASE_PATH", "AGENTROPOLIS-ONTOLOGY").strip("/") + "/"


class RefCollector(HTMLParser):
    """Collects exact src and href attribute values; entities decoded, comments ignored."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.refs = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ("src", "href") and value:
                self.refs.append(value)

    handle_startendtag = handle_starttag


def tracked_files():
    out = subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, check=True, capture_output=True).stdout
    return {p for p in out.decode("utf-8").split("\0") if p}


def normalize(rel):
    parts = []
    for part in PurePosixPath(rel).parts:
        if part == "..":
            if not parts:
                return None  # escapes the site root
            parts.pop()
        elif part not in (".", ""):
            parts.append(part)
    return "/".join(parts)


def main():
    tracked = tracked_files()
    published = {p for p in tracked if not p.startswith(UNPUBLISHED_PREFIXES)}
    errors = []
    for required in ("index.html", ".nojekyll"):
        if required not in published:
            errors.append(f"missing {required} at site root")
    pages = sorted(p for p in published if p.lower().endswith((".html", ".htm")))
    checked = 0
    for page in pages:
        try:
            text = (ROOT / page).read_text(encoding="utf-8")
        except OSError as exc:
            errors.append(f"{page}: tracked page cannot be read ({type(exc).__name__})")
            continue
        collector = RefCollector()
        collector.feed(text)
        page_dir = PurePosixPath(page).parent.as_posix()
        for ref in collector.refs:
            ref = ref.strip()
            if not ref or ref.startswith(SKIP_SCHEMES):
                continue
            if ref.startswith(REPO_BLOB):
                # Repository links only need to exist in the repo, not on the site.
                target = normalize(unquote(urlsplit(ref).path)[len(urlsplit(REPO_BLOB).path):])
                pool, kind = tracked, "repo link"
            elif urlsplit(ref).scheme or ref.startswith("//"):
                continue  # external host, not served by this site
            else:
                path = unquote(urlsplit(ref).path)  # drops ?query and #fragment
                if path == "":
                    joined = page  # a query-only link points at the page itself
                elif path.startswith("/"):
                    if path == SITE_BASE[:-1] or path.startswith(SITE_BASE):
                        joined = path[len(SITE_BASE):]
                    else:
                        joined = None  # outside this project's site
                elif page_dir in ("", "."):
                    joined = path
                else:
                    joined = f"{page_dir}/{path}"
                target = normalize(joined) if joined is not None else None
                if target is not None and (path.endswith("/") or target == "" or (target not in published and f"{target}/index.html" in published)):
                    target = f"{target}/index.html" if target else "index.html"
                pool, kind = published, "reference"
            checked += 1
            if target is None or target not in pool:
                errors.append(f"{page}: broken {kind} {ref}")
    for e in errors:
        print(f"ERROR {e}")
    print(f"Pages site check: {len(pages)} page(s), {checked} local/repo references, {len(errors)} broken.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
