---
name: BadTower Website
description: A gold gate between two sentences on warm black.
colors:
  ground: "#0b0a08"
  raise: "#16130d"
  line: "#2a251b"
  ink: "#fff8ea"
  soft: "#cfc4a6"
  gold: "#ffc72e"
  gold-deep: "#f0ac0c"
  champagne: "#f2e4bb"
  on-champagne: "#17130a"
typography:
  display:
    fontFamily: 'Georgia, "Times New Roman", serif'
    fontSize: "min(6.24vw, 14svh, 130px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-.038em"
  headline:
    fontFamily: 'Georgia, "Times New Roman", serif'
    fontSize: "clamp(40px, 5.25vw, 80px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-.038em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, Segoe UI, PingFang SC, Noto Sans SC, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "999px"
  panel: "16px"
---

# Design System: BadTower Website

## Cover

The two sentences of the headline flank the gate on a flat warm black
background. On narrow portrait screens the first sentence sits above the
mark and the second below. The wordmark and navigation share the top margin.
A one-line description and a link to the delivery sequence sit at the bottom.

Georgia sets the cover and section titles. Bricolage Grotesque sets the
wordmark, navigation and smaller headings. Warm white carries the main text.
The gate is the only gold shape on the cover at rest.

## Reading order

The delivery section pairs a short headline with four rows of text. On
narrow screens the rows follow the headline. Three shorter sections cover
trust, station components and deployment. The two deployment links point to
separate sections of the BadTower.js guide. Documentation pages use a side list of the page’s
sections and a single column capped at 46rem.

## Motion

The diamond dips once as “Press to open” appears. The invitation fades
after a few seconds and remains available on hover or keyboard focus
until the first activation. Pressing the diamond turns it into a star in
690 ms. Pressing it again reverses the movement in up to 460 ms. The
pause control and reduced-motion preference keep the hint still and
switch directly between shapes. The delivery rows are static.

## Do's and Don'ts

- **Do** keep every statement aligned with the owning product repositories.
- **Do** keep navigation, links and copy working without JavaScript.
- **Do** keep gold for towers, traffic and actions.
- **Don't** fill a reading surface with saturated gold.
- **Don't** put a product fact only in the canvas.
- **Don't** depend on external fonts, scripts or analytics.
