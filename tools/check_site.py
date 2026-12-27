#!/usr/bin/env python3
"""Validate the static site: local targets, fragments, symbol references,
canonical metadata, crawler files and the custom-domain binding."""
import re
import struct
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "docs"
ORIGIN = "https://badtower.com"
SECTIONS = ("station", "contract", "trust", "run", "plugins", "status", "faq")
PAGES = {"/": SITE / "index.html", **{f"/{name}/": SITE / name / "index.html" for name in SECTIONS}}


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
        self.ids, self.links, self.uses, self.canonical = [], [], [], None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta":
            self.meta[attrs.get("property") or attrs.get("name")] = attrs.get("content")
        if attrs.get("id"):
            self.ids.append(attrs["id"])
        if tag == "use" and attrs.get("href"):
            self.uses.append(attrs["href"])
            return
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href")
        for name in ("href", "src"):
            if attrs.get(name):
                self.links.append(attrs[name])


def main():
    failures = []
    card = SITE / "assets/share.png"
    header = b""
    if card.is_file():
        with card.open("rb") as image:
            header = image.read(24)
    if (len(header) != 24 or header[:8] != b"\x89PNG\r\n\x1a\n"
            or struct.unpack(">II", header[16:24]) != (1200, 630)):
        failures.append("share.png must be a 1200 x 630 PNG")
    pages = {}
    for route, path in PAGES.items():
        pages[route] = Page()
        pages[route].feed(path.read_text(encoding="utf-8"))

    for route, page in pages.items():
        for key in ("og:image", "twitter:image"):
            if page.meta.get(key) != ORIGIN + "/assets/share.png":
                failures.append(f"{route}: incorrect {key} URL")
        if not page.meta.get("og:image:alt") or page.meta.get("twitter:card") != "summary_large_image":
            failures.append(f"{route}: missing share image description or large card")
        if page.canonical != ORIGIN + route:
            failures.append(f"{route}: canonical URL is {page.canonical!r}")
        for duplicate in sorted({i for i in page.ids if page.ids.count(i) > 1}):
            failures.append(f"{route}: duplicate id #{duplicate}")
        for use in page.uses:
            if not use.startswith("#") or use[1:] not in page.ids:
                failures.append(f"{route}: <use> targets missing symbol {use}")
        for link in page.links:
            if re.match(r"^(https?:|mailto:)", link):
                continue
            target, _, fragment = link.partition("#")
            if target and target not in PAGES and not (SITE / target.lstrip("/")).is_file():
                failures.append(f"{route}: missing local target {link}")
            destination = pages.get(target or route)
            if fragment and destination and fragment not in destination.ids:
                failures.append(f"{route}: missing fragment in {link}")

    for link in ("/run/#badtower-js-on-workers", "/run/#docker"):
        if link not in pages["/"].links:
            failures.append(f"Home page is missing deployment guide {link}")
    for route, page in pages.items():
        if "https://github.com/Sublica/BadTower.js" not in page.links:
            failures.append(f"{route}: missing BadTower.js source link")

    if (SITE / "CNAME").read_text(encoding="utf-8").strip() != "badtower.com":
        failures.append("CNAME must contain only badtower.com")
    sitemap = (SITE / "sitemap.xml").read_text(encoding="utf-8")
    if re.findall(r"<loc>([^<]+)</loc>", sitemap) != [ORIGIN + route for route in PAGES]:
        failures.append("sitemap.xml must list each canonical page exactly once")
    robots = (SITE / "robots.txt").read_text(encoding="utf-8")
    if f"Sitemap: {ORIGIN}/sitemap.xml" not in robots:
        failures.append("robots.txt must advertise the canonical sitemap")
    for path in SITE.glob("*.js"):
        if re.search(r"https?://(?!www\.w3\.org/)", path.read_text(encoding="utf-8")):
            failures.append(f"{path.name}: scripts must not reference external hosts")

    if failures:
        print("\n".join(failures))
        return 1
    print(f"site validation passed: {len(PAGES)} canonical pages")
    return 0


if __name__ == "__main__":
    sys.exit(main())
