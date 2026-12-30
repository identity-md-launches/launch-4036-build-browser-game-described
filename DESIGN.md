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
| Notes in the air | copper bass, gold tune, teal high notes | `NOTES` in `specks.ts` |
| Night window | blue-grey `#16233f` to `#58708c`, a moon, two rows of roofs | `nightWindow` in `textures.ts` |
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
  Every press sends a second ring outward. While a key is being wound the ring stays on it; a firm pull
  takes it off, so a mouse the browser will not capture can still drag from one thing to the next.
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
- **Specks** (`specks.ts`): small loose things that answer an event and are gone. A mote leaves the music
  box for every note it plays, sparks leave a key at each stroke, sand lifts where a fish lands or
  wakes, dust lifts where the desk is knocked. Reduced motion makes about a third as many.
- **Curious fish** (`onGlass` in `swim.ts`): rest the ring on the glass and the nearest fish comes to
  nudge it, with a small ring and two taps from inside.
- **Night window** (`nightWindow` in `textures.ts`): a moon over rooftops, brighter once the lamp is out.
- **Fish** (`fish.ts`): dark back, cream belly and tall back fin, so upside down is seen at once.

## Sound

All of it is oscillators and noise in `sound.ts`, sent to `kit.audio.out` through one limiter and one
small wooden room. Sounds sit left to right where they happen.

| Layer | When |
| --- | --- |
| Room: water, fizzing vents, stray bubbles, a clock on the wall | Always; the clock comes forward when the aquarium stops |
| Crickets | While the lamp is out |
| Music box: a tune for each gear, bass from the copper spring, high notes from the teal | While the main spring turns, slowing with it |
| Glass voices under the tune | While all three gears match |
| Works: a whirr and an escapement tick | While any spring turns |

| Event | Sound | Picture |
| --- | --- | --- |
| Finger settles on a key, gear or the lamp | Small tick, a pitch for each kind | Ring grows, thing lights up |
| Key stroke, spring full, spring already full | Rising ratchet, two bells, dull stop | Sparks, glow up through the gear, bubbles; the key jolts |
| Gear lifted, gear seated | Sweep, then a struck plate | Gear goes back into the works and comes forward, bubbles |
| Glass tapped | Two knocks, then a rush of water | Rings, a spark, the fish bolt with bright eyes |
| Gears match | Rising run of bells | Every gear lights, the clam opens, the crest spins faster, the fish dance |
| Spring runs down, fish lands or wakes | Two falling knocks, a puff of sand | Fish sinks on its side, sand lifts |
| Fish at the glass | Two light taps | Small ring and bubbles |
| Lamp switched | Click | Lamp, desk, halo and room fade |
| Desk knocked | Low knock | Dust |

## Do's and Don'ts

- Do give every surface a generated texture through `textures.ts`; only lights and effects are unlit.
- Do place anything drawn on the HUD canvas from `kit.hud.layout()`.
- Do respect `kit.reducedMotion`: it stops camera sway and dust, slows the water and weeds, halves the pulses and the tap's spark, and thins the specks.
- Do read `kit.quality` where it is used, not once at the start: it can change in the middle of a run.
- Don't add a score, a timer or a way to lose.
- Do keep action names to five letters or so: longer ones push the kit's touch buttons over its meters on a phone.
- Don't put words on the scene that a gear, a key or a sound can say.

---

# Validation, stage 3

Run on the final source. The browser was headless Chromium 1248 with software WebGL, on the exported
`dist`, with a stepped clock. Drawing was on for the pictures and off for the long runs. Input
arrived as synthetic page events with an emulated pointer lock and a simulated controller.

| Check | Result |
| --- | --- |
| `npm ci`, `npm run build` | Pass; publisher's source check: clean, 19 files |
| `npx tsc --noEmit` | Exit 0 |
| Full keyboard run | Pass, 10 checks |
| Mouse at 1280x720: captured, with capture refused, with reduced motion | Pass, 12 checks each |
| Touch at 390x844, 844x390, 320x568 and 1024x768 | Pass, 13 checks each |
| Controller at 1280x720 | Pass, 8 checks |
| Random input, about 8 minutes of play | No page error, no blank objective, progress never fell, ring never left the view |
| Session recorded to memory: 100 s, title, winding, dances, tap, lamp out, running down | Highest sample 0.64 of full scale, no clipping; about -36 dB at rest, -20 to -25 dB with the music on |
| Frame, whole scene with shadows | About 170 draw calls and 415,000 triangles; about 1 ms of script |
| Page requests | 3, all the game's own files |
| Design probe (`taste.mjs`), drawing off | 14 of 16 pass |

**Full run.** Winds all three keys, sees all five matched dances, taps, puts the lamp out, holds still
on the glass until a fish comes, then lets every spring run down. From there the music read "Slowing"
at about 54 s and "Silent" at about 86 s. It waits, winds again, restarts, quits to the title and plays again.

**Touch runs.** On every key, gear and the lamp the test read back what the game drew on the HUD canvas
and compared it with the kit's own pieces: no overlap, and at least 4 px from every edge.

**Design probe.** Both failures are in protected files: the title card has a border and a shadow
(`src/platform/shell.css`), and `index.html` has no favicon, description, `og:title` or `og:image`.
This job may change only the game, and the publisher uses its own `index.html`. The kit sets the title.

## Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: every action by keyboard, mouse, touch and controller, except resting the ring on the glass, which on a keyboard needs the look keys (I J K L); words beside every colour; reduced motion. Not performed: screen reader, native zoom. The scene is a canvas and has no text alternative; notices use the kit's status line |
| Layout | Checked in pictures of this stage at 1280x720, 390x844, 844x390 and 320x568, and by the read-back test at 1024x768 |
| Writing | Checked: verbs first, one name per thing, hints worded for the device |
| Typography | Checked: two sizes, system font |
| Colors | Label contrast calculated; text the kit draws straight over the scene was not measured |
| UI | Checked: ring, label, gear row, focus glow, pressed states, and a picture and a sound for each event |

Findings of this stage, all fixed:

- HIGH `pointer.ts:121`: where the browser refuses to capture the mouse, dragging could never leave the key it was winding.
- MEDIUM `room.ts:200`: choosing Low quality in the middle of a run left the last shadows frozen on the scene.
- MEDIUM `sound.ts:253`: with the springs down the room was almost silent.
- MEDIUM `fish.ts:125`: under the lamp the fish were bleached, and gold read as cream.
- MEDIUM `index.ts:117`: landing, waking, a knock on the desk and a full key had no answer in the picture or no sound.
- MEDIUM `textures.ts:316`: the window was flat blue, with its moon out of view.
- LOW `index.ts:170`: the winding hint named the mouse and not the F key.
- LOW `room.ts:220`: with the lamp out its shade still shone bright green under the finger.
- LOW `guide.ts:39`: the longest suggestion ran across the lamp.

## Limitations

- Frame rate on a real graphics card was not measured, so 30 frames a second is not confirmed. The
  software renderer used here takes over a second a frame, which says nothing about a laptop.
- Sound was measured and its spectrogram read, not listened to.
- No physical phone or controller was used.
- The kit's HUD canvas has one pixel to a CSS pixel, so the game's label is a little soft on a dense phone screen.
- On touch the kit gives the game drags and buttons, not where a finger lands, so a gear is picked
  with the stick, a drag or the Swap button and not by touching it.
