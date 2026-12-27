# badtower.com

Public product website for BadTower, a protocol-neutral communication Station
that stays untrusted by design. This repository owns only the website. The source of truth
for the TypeScript implementation is [BadTower.js](https://github.com/Sublica/BadTower.js).
Cloudflare Workers and self-hosted Docker run the same implementation.

## Current state

One static home page and seven documentation pages: Station, Contract, Trust,
Run, Plugins, Status, and FAQ. They describe BadTower according to its product
definition; the Status page reports implementation, verification, and release
separately, and says where they have not caught up with the definition. This
source tree, its `CNAME`, and a passing validation do not prove publication,
product release, support, or operation of any Station.

## Run

The site is static HTML, CSS, and dependency-free JavaScript with self-hosted
fonts and artwork; there is no build step. GitHub Pages publishes `docs/` from
the main branch; serve it locally with any static HTTP server:

    python3 -m http.server 4173 --directory docs

Navigation, links, and copy work without JavaScript. A brief prompt invites
visitors to press the diamond to open the star gate. Press it again to
close it. The footer pause control and reduced-motion preference switch
between the two states instantly. The delivery section summarises the
four mailbox operations and links to the full contract.

## Verify

    python3 tools/check_site.py

The check validates local targets, fragments, symbol references, canonical
metadata, the social preview image, crawler files, and the custom-domain binding.

## Documentation

- [Design system](DESIGN.md) records the implemented visual system.
- [Assets](ASSETS.md) records asset origins and font licenses.
- [tools/check_site.py](tools/check_site.py) is the single validation entry
  point.
