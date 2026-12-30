# Clockwork Aquarium: design

Taken from the source in `src/game`. The title, pause, settings, controls and end screens, the
objective line, the meters and the touch buttons belong to the platform kit (`src/platform`),
which is protected; they are named here only where the game sets something in them.

## Overview

A toy for a few quiet minutes: a brass aquarium on a desk at night, under a reading lamp. The scene
is the interface. Three keys wind three springs, each spring turns the gear above it, and the gear
decides how that shoal swims. The middle spring also turns the music box. There is no score, no loss
and no ending: springs run down and are wound again, so the game never calls `kit.end`.

The order of attention is the lit water, then the three keys, then the room. Words are few: one
suggestion in the corner, and one small label beside the ring.

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Accent (kit meters, tagline dot, main touch button) | `#d8a24a` | `theme` in `index.ts` |
| Ink over the scene | `#fff1d6` | `theme`, label title in `overlay.ts` |
| Kit surface | `#1a100a` | `theme` |
| Label plate, hint text | `rgba(24, 15, 9, 0.86)`, `#e2c796` | `overlay.ts` |
| Copper, main and teal springs | `0xc8492c`, `0xe0a53a`, `0x2f9a94` | `SPRING_COLORS` in `tank.ts` |
| Ring over each key | `0xff9a6b`, `0xffd27a`, `0x7fe0d6` | `RING_COLORS` in `index.ts` |
| Gear metals and badge enamels | one pair per gear | `GEARS` in `machine.ts` |

A spring's colour is on the disc behind its key and on its shoal. Colour never carries the meaning
alone: keys and meters are named, and each gear has its own spokes and a picture on its hub.
Label contrast, calculated with pure white behind the plate: title 11.5:1, hint 7.8:1.

## Typography

- Kit screens: Rubik, supplied by the kit. In play the kit uses the system sans-serif.
- The game's label (`overlay.ts`): 600 15px title and 500 13px hint, both `system-ui`. No other size.
- Sentence case in every string the game supplies. The kit sets the objective and buttons in capitals.

## Layout

`framing.ts` places the camera. It keeps the front of the desk, and picks a distance and a shift that
fit the whole machine in the room the kit leaves, read each frame from `kit.hud.layout()`.

| Shape | What happens |
| --- | --- |
| `wide` | Machine centred, 88 px kept at the bottom for the notice line; left of the action buttons on a tablet |
| `upright` | Machine fills the width, between the top row and the meters and buttons |
| `short` | Machine uses the full height and moves toward the buttons, clear of the meters |
| Title | Beside the kit's card, or above it on an upright phone |

The label keeps 8 px inside `layout.free`, sits above the ring or below it when there is no room, and
is left out when it cannot fit. It fades after three seconds at rest; a key that needs winding keeps it.

## Elevation & Depth

Depth is real: one shadow-casting lamp, warm fill, cool moonlight, haze behind the tank, bloom and a
light vignette (`picture.ts`). Quality "Low" draws without bloom, shadows and moving light on the sand.
The label is a flat plate with no border or shadow.

## Shapes

Circles and turned metal: gears, key wings, ring, windows. The label has an 8 px radius.

## Components

- **Ring** (`pointer.ts`): the player's finger. Look moves it freely, move steps it between keys,
  gears and lamp. Over a key it grows and shows how far the spring is wound. It closes when pressed.
  Under touch and controller it settles on a near target; targets are at least 24 px in radius.
- **Label** (`overlay.ts`): a name, and what a press does, worded for the device in use.
- **Gear** (`GEARS` in `machine.ts`): name, effect, metal, enamel, pace and set piece in one entry.
  A new gear also needs a path in `swim.ts`, spokes in `tank.ts`, a badge in `textures.ts` and a tune in `tunes.ts`.
- **Guide** (`guide.ts`): the suggestion in the corner and what has been found, which is `progress`.

## Do's and Don'ts

- Do give every surface a generated texture through `textures.ts`; only lights and effects are unlit.
- Do place anything drawn on the HUD canvas from `kit.hud.layout()`.
- Do respect `kit.reducedMotion`: it stops camera sway and dust, and slows the water and weeds.
- Don't add a score, a timer or a way to lose.
- Don't put words on the scene that a gear, a key or a sound can say.

---

# Validation, stage 1

Run on the final source. The browser was headless Chromium 1248 with software WebGL.

| Check | Result |
| --- | --- |
| `npm ci` | 76 packages installed |
| `npm run build` | Passes; publisher's source check: clean, 17 files |
| `npx tsc --noEmit` | Exit 0 |
| Keyboard, mouse, touch and controller play | 0 failures in each of the four runs |
| Fish simulation, 10 gear mixes, 40 s each | None left the water; closest pairs under 0.4% of the time |
| Design probe (`taste.mjs`) | 14 of 16 pass |

**Play runs.** Each device winds all three springs, steps between keys and gears, swaps a gear both
ways, taps the glass and sees the fish scatter and settle. The keyboard run also covers the lamp, a
second set piece, all three springs running down with the music slowing first, winding again, pause,
restart, quit to title and play again. They used an unminified build of the same source at Low
quality, a stepped clock, no drawing and no environment map. Keyboard and mouse arrived as synthetic
page events with an emulated pointer lock, the controller as a simulated one. The stock browser
events stalled in this headless setup.

**Pictures.** Looked at: the exported build at 1280x720 and 390x844 (title, play), and development
builds at 960x540, 844x390, 390x844 and 320x568, with the lamp on and off. No page errors.

**Design probe.** It could not finish while the scene was drawn in software, so it ran with WebGL
drawing turned off: it measured the page's own elements, not the scene. The two failures are in
protected files: the title card has a border and a shadow (`src/platform/shell.css`), and
`index.html` has no favicon, description, `og:title` or `og:image`.

## Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: every action by keyboard, touch and controller; names beside colours; reduced motion read in source. Not performed: screen reader, native zoom. The scene is a canvas and has no text alternative |
| Layout | Checked in the pictures above |
| Writing | Checked: verbs first, one name per thing, device-aware hints |
| Typography | Checked: two sizes, system font |
| Colors | Label contrast calculated; text the kit draws straight over the scene was not measured |
| UI | Checked: ring, label, hover glow and pressed states |

Findings, all fixed:

- HIGH `pointer.ts:101`: a jump in mouse movement at Play threw the ring off the first key.
- MEDIUM `index.ts:205`: the label stayed over the fish; it now fades.
- MEDIUM `index.ts:119`: "Hold to wind" did not say what to hold.
- MEDIUM `framing.ts:20`: the notice line covered the keys in a short window.
- MEDIUM `room.ts:62`: the desk ended in view on an upright phone.
- LOW `sound.ts:92`: overtones above the range of the sound card.

## Limitations

- Frame rate on a real graphics card was not measured, so 30 frames a second is not confirmed.
- Sound was measured as present, not listened to.
- No physical phone or controller was used.
- The reduced-motion setting was not run in the browser.
