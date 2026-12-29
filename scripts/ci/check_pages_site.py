#!/usr/bin/env python3
"""Pages site check: the published root has index.html and .nojekyll, every local
src/href in each published HTML page resolves to a file that is published, and every
link into this repo's main-branch tree points at a tracked file. Exits non-zero on
any miss."""
import argparse
import os
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
REPO_BLOB = "https://github.com/AGENTROPOLIS-CITY-OF-AGENTS/AGENTROPOLIS-ONTOLOGY/blob/main/"
# The release set is intentionally explicit; the staged assertion below checks
# it against the actual artifact on every Pages build.
PUBLIC_FILES = frozenset((".nojekyll", "index.html"))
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
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--artifact", type=Path, help="Verify the assembled Pages tree")
    args = parser.parse_args()
    tracked = tracked_files()
    errors = []
    site_root = ROOT
    if args.artifact is None:
        published = PUBLIC_FILES.intersection(tracked)
    else:
        site_root = args.artifact
        if not site_root.is_absolute():
            site_root = ROOT / site_root
        if not site_root.is_dir() or site_root.is_symlink():
            print("ERROR staged artifact is missing or is a symlink")
            return 1
        entries = list(site_root.rglob("*"))
        if any(p.is_symlink() for p in entries):
            print("ERROR symlink in staged artifact")
            return 1
        published = {p.relative_to(site_root).as_posix() for p in entries}
        if published != PUBLIC_FILES or not all(p.is_file() for p in entries):
            print("ERROR staged artifact does not match explicit public paths")
            return 1
        if not published.issubset(tracked):
            print("ERROR staged artifact contains an untracked path")
            return 1
    for required in ("index.html", ".nojekyll"):
        if required not in published:
            errors.append(f"missing {required} at site root")
    pages = sorted(p for p in published if p.lower().endswith((".html", ".htm")))
    checked = 0
    for page in pages:
        try:
            text = (site_root / page).read_text(encoding="utf-8")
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
