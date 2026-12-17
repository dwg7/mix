# /// script
# requires-python = ">=3.10"
# dependencies = ["markdown-it-py==4.4.0"]
# ///
"""Check local paths in tracked Markdown links and images."""

import os
from pathlib import Path
import subprocess
import sys
from urllib.parse import unquote, urlsplit

from markdown_it import MarkdownIt
from markdown_it.tree import SyntaxTreeNode


def main():
    root = Path(__file__).resolve().parent.parent
    tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=root)
    files = [Path(os.fsdecode(name)) for name in tracked.split(b"\0") if name]
    markdown_files = [path for path in files if path.suffix.lower() == ".md"]
    parser = MarkdownIt().enable("table")
    attributes = {"link": "href", "image": "src"}
    broken = False

    for path in markdown_files:
        source = root / path
        tree = SyntaxTreeNode(parser.parse(source.read_text(encoding="utf-8")))
        for node in tree.walk(include_self=False):
            if node.type not in attributes:
                continue
            destination = node.attrGet(attributes[node.type])
            url = urlsplit(destination)
            if url.scheme or url.netloc or not url.path:
                continue
            base = root if url.path.startswith("/") else source.parent
            target = base / unquote(url.path).lstrip("/")
            if not target.exists():
                print(f"{path}: missing target {destination}", file=sys.stderr)
                broken = True

    if not broken:
        print(f"Checked links in {len(markdown_files)} Markdown files.")
    return int(broken)


if __name__ == "__main__":
    sys.exit(main())
