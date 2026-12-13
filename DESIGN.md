---
name: Portfolio
description: AI engineer portfolio as a walkable 3D night lab.
colors:
  night: "#0a0822"
  panel: "#14113a"
  line: "#38317a"
  text: "#f3f1ff"
  muted: "#b9b4e6"
  violet: "#8b6cff"
  cyan: "#35e0ff"
  amber: "#ffb43a"
  magenta: "#ff4fa3"
  lime: "#9dff6a"
typography:
  display:
    fontFamily: "'Bricolage Grotesque Variable', sans-serif"
    fontWeight: 800
    letterSpacing: "-0.035em"
  textDisplay:
    fontFamily: "'Archivo Variable', sans-serif"
    fontWeight: 500
  body:
    fontFamily: "'Bricolage Grotesque Variable', sans-serif"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  card: "14px"
  pill: "99px"
---

# Design system

Code: `src/v5/` (lab). The text version (`?view=text`, `src/reel/`) is described under "Text version" below.

## Character
One place to remember: a neon research lab at night on a round, reflective platform. Each project
and part of the résumé is a physical object. A small guide robot flies to whatever you pick.

## Interaction
Enter, camera flies in. Drag to orbit. Select an object, nameplate or menu item and the camera
swings there while a panel shows every detail. Arrow keys move between stations, Escape returns.

## Rules
- Each station has its own colour, used for its sign, cable, floor ring and panel accent.
- All content is HTML in the panel; 3D signs and screens are decoration on top.
- Every link is a normal same-tab link.
- `prefers-reduced-motion`: no fly-in easing, orbit or object animation.

## Text version

The landing is one moving object: a spiral of bent cards over a near-black grid with the name huge behind it.
Everything that opens from it is calm and editorial: a light sheet over the dark, a large media stage tinted
with the entry's colour, then regular-weight Archivo with wide space, numbered steps, a staggered gallery and
the next entry peeking below. Section pages are a two-column grid of large cards.
With reduced motion the grid is the default and nothing animates.
