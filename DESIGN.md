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
suggestion in the corner, one small label beside the ring, one word beside each meter and one for the tune.

The round is the spring itself: wind, watch, hear it slow, wind again. When all three springs are down
the tank is still, the corner says which key to wind, and it waits as long as the player likes.

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Accent (kit meters, tagline dot, main touch button) | `#d8a24a` | `theme` in `index.ts` |
| Ink over the scene | `#fff1d6` | `theme`, label title in `overlay.ts` |
| Kit surface | `#1a100a` | `theme` |
| Label plate, hint text | `rgba(24, 15, 9, 0.86)`, `#e2c796` | `overlay.ts` |
| Copper, main and teal springs | `0xc8492c`, `0xe0a53a`, `0x2f9a94` | `SPRING_COLORS` in `tank.ts` |
| Ring over each key | `0xff9a6b`, `0xffd27a`, `0x7fe0d6` | `RING_COLORS` in `index.ts` |
| Trails behind the fish | copper, gold and teal light | `COLORS` in `trails.ts` |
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
| `short` | Machine stands above the meters and moves toward the buttons |
| Title | Beside the kit's card, or above it on an upright phone |

The label keeps 8 px inside `layout.free`, sits above the ring or below it when there is no room, and
is left out when it cannot fit. On a gear it rises above the tank, off the water, where there is room. It fades after three seconds at rest; a key that needs winding keeps it.

## Elevation & Depth

Depth is real: one shadow-casting lamp, warm fill, cool moonlight, haze behind the tank, bloom and a
light vignette (`picture.ts`). Brightness is capped at three times white before the bloom. Quality "Low" draws without bloom, shadows and moving light on the sand.
The label is a flat plate with no border or shadow.

## Shapes

Circles and turned metal: gears, key wings, ring, windows. The label has an 8 px radius.

## Components

- **Ring** (`pointer.ts`): the player's finger. Look moves it freely, move steps it between keys,
  gears and lamp. Over a key it grows and shows how far the spring is wound. It closes when pressed.
  Under touch and controller it settles on a near target; targets are at least 24 px in radius.
  Every press sends a second ring outward.
- **Label** (`overlay.ts`): a name, and what a press does, worded for the device in use. On a gear it
  adds the five badges at 26 px, 8 px apart, with a 2 px ring round the one in place.
- **Gear** (`GEARS` in `machine.ts`): name, effect, metal, enamel, pace and set piece in one entry.
  A new gear also needs a path in `swim.ts`, spokes in `tank.ts`, a badge in `textures.ts` and a tune in `tunes.ts`.
- **Guide** (`guide.ts`): the suggestion in the corner, never empty, and what has been found, which is `progress`.
- **Read-outs** (`readouts` in `index.ts`): a kit meter for each spring, named with what its fish are
  doing ("Copper: rings"), and one kit counter for the music box: the tune, "Slowing" or "Silent".
- **Trails** (`trails.ts`): lit specks behind each tail that draw the figure being swum for 1.7 s.
- **Answers in light** (`pulse` in `tank.ts`, `tap` and `burst` in `water.ts`): a stroke, a full
  spring and a seated gear light the key, its enamel and its gear; the enamel stays as bright as the
  spring is wound; a tap leaves rings and a spark; the tank's own light rises with the main spring.
- **Fish** (`fish.ts`): dark back, cream belly and tall back fin, so upside down is seen at once.

## Do's and Don'ts

- Do give every surface a generated texture through `textures.ts`; only lights and effects are unlit.
- Do place anything drawn on the HUD canvas from `kit.hud.layout()`.
- Do respect `kit.reducedMotion`: it stops camera sway and dust, slows the water and weeds, and halves the pulses and the tap's spark.
- Don't add a score, a timer or a way to lose.
- Do keep action names to five letters or so: longer ones push the kit's touch buttons over its meters on a phone.
- Don't put words on the scene that a gear, a key or a sound can say.

---

# Validation, stage 2

Run on the final source. The browser was headless Chromium 1248 with software WebGL, on the exported
`dist`, with a stepped clock. Drawing was on for the pictures and off for the long runs. Input
arrived as synthetic page events with an emulated pointer lock and a simulated controller.

| Check | Result |
| --- | --- |
| `npm ci`, `npm run build` | Pass; publisher's source check: clean, 18 files |
| `npx tsc --noEmit` | Exit 0 |
| Full keyboard run | 0 failures |
| Device runs: mouse and keys at 1280x720 and 960x540 (reduced motion), touch at 390x844, 320x568, 844x390 and 1024x768, controller at 1280x720 | 0 failures in the seven runs |
| Random input, 4 runs of 7 minutes of play | No page error, no empty objective, progress never fell |
| Script cost of a frame, drawing off | About 0.6 ms |
| Design probe (`taste.mjs`), drawing off | 14 of 16 pass |

**Full run.** Winds all three keys (the main one turns the music within a second), picks a gear by
two and by four quick presses, swaps with E, taps, puts the lamp out, sees all five matched dances,
lets every spring run down (the music reads "Slowing" from about 70 s after a full wind and "Silent" at
about 100 s on this gear), waits 200 s, winds again, then pauses, resumes, restarts, quits to the title and plays again.

**Design probe.** Both failures are in protected files: the title card has a border and a shadow
(`src/platform/shell.css`), and `index.html` has no favicon, description, `og:title` or `og:image`.
This job may change only the game, and the publisher uses its own `index.html`. The kit sets the title.

## Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: every action by keyboard, mouse, touch and controller; words beside every colour; a run with reduced motion. Not performed: screen reader, native zoom. The scene is a canvas and has no text alternative; notices use the kit's status line |
| Layout | Checked in pictures of the final build at 1280x720, 390x844 and 844x390, and of earlier builds of this stage at 320x568, 900x540 and 1024x768 |
| Writing | Checked: verbs first, one name per thing, hints worded for the device |
| Typography | Checked: two sizes, system font |
| Colors | Label contrast calculated; text the kit draws straight over the scene was not measured |
| UI | Checked: ring, label, gear row, focus glow, pressed states and pulses |

Findings, all fixed:

- HIGH `picture.ts:30`: on an upright phone a single bright pixel could white out the title through the bloom.
- HIGH `index.ts:296`: "Tap glass" and "Swap gear" made the touch buttons wide enough to cover the meters.
- HIGH `machine.ts:94`: quick presses on a gear were dropped; they now pick any of the five.
- MEDIUM `framing.ts:19`: on a phone on its side a meter covered the red key.
- MEDIUM `overlay.ts:56`: the gear label covered the fish it was describing.
- MEDIUM `fish.ts:62`: upside down could not be told from upright.
- MEDIUM `water.ts:81`: fish passing under the lid washed out; with the lamp out they vanished.
- MEDIUM `guide.ts:40`: the objective went blank once everything had been seen.
- LOW `tank.ts:112`: the keys, the main controls, were too dark.

## Limitations

- Frame rate on a real graphics card was not measured, so 30 frames a second is not confirmed.
- Sound was measured as present, not listened to.
- No physical phone or controller was used.
- On touch the kit gives the game drags and buttons, not where a finger lands, so a gear is picked
  with the stick, a drag or the Swap button and not by touching it.
