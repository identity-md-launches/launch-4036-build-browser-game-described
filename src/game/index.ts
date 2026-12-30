// Clockwork Aquarium: a brass aquarium on a desk, to wind up and watch.
//
// Three keys wind three springs. Each spring turns the gear above it, and the
// gear decides how that shoal swims. The middle one is the main spring, which
// also turns the music box. Nothing is won or lost: the springs run down and
// are wound again.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { FishModels } from './fish';
import { Eye, playFrame, titleFrame } from './framing';
import { Guide, LOW } from './guide';
import { COLUMNS, EIGHT, FLIP, GEARS, LAPS, Machine, MAIN, RINGS, SWIFT, type MachineEvent } from './machine';
import { Overlay, type Label } from './overlay';
import { Picture } from './picture';
import { GLASS, LAMP, NOTHING, Pointer } from './pointer';
import { buildRoom, reflections } from './room';
import { createSound } from './sound';
import { Specks } from './specks';
import { GEAR_X, GEAR_Y, Shoals } from './swim';
import { buildTank, KEY_Y, KEY_Z } from './tank';
import { metal, scales as skin, wood } from './textures';
import { Trails } from './trails';
import { TUNE_NAMES } from './tunes';
import { Water } from './water';

const SPRINGS = ['Copper spring', 'Main spring', 'Teal spring'];
const METERS = ['Copper', 'Main', 'Teal'];
const SHOAL_NAMES = ['copper', 'gold', 'teal'];
const RING_COLORS = [0xff9a6b, 0xffd27a, 0x7fe0d6];
/** What the tank plays to itself behind the title: gears for the three columns. */
const SHOW: number[][] = [[RINGS, LAPS, EIGHT], [EIGHT, RINGS, SWIFT], [RINGS, RINGS, RINGS], [FLIP, LAPS, RINGS], [EIGHT, EIGHT, EIGHT]];
const SHOW_SECONDS = 11;

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0705);
  const fog = new THREE.Fog(0x150c07, 24, 62);
  scene.fog = fog;
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.95;

  const plate = metal(kit);
  const brass = new THREE.MeshStandardMaterial({ color: 0xd8a24a, map: plate.map, bumpMap: plate.bump, bumpScale: 0.7, roughnessMap: plate.rough, roughness: 0.48, metalness: 0.92, envMapIntensity: 1.3 });
  const walnut = wood(kit, 103, '#1d0c05', '#7c4426');
  const room = buildRoom(kit, brass, plate);
  const tank = buildTank(kit, brass, walnut, plate);
  const water = new Water(kit);
  const models = new FishModels(skin(kit));
  const machine = new Machine();
  const shoals = new Shoals();
  const trails = new Trails(kit, shoals.fish.length);
  const specks = new Specks(kit);
  scene.add(room.group, tank.group, water.group, models.group, trails.points, specks.group);
  const guide = new Guide();
  const sound = createSound(kit);
  const eye = new Eye();
  const pointer = new Pointer(eye.camera);
  scene.add(pointer.mesh);
  const overlay = new Overlay(kit.hud.canvas);
  const picture = new Picture(kit, scene, eye.camera);

  let clock = 0;
  let playing = false;
  let lampOn = true;
  let taps = 0;
  let pieceOn = -1;
  let winding = -1;
  let hintsLeft = 3;
  let showing = 0;
  let showIn = SHOW_SECONDS;
  let sinking = 0;
  let swirl = 0;
  let night = 0;
  let labelTime = 0;
  let labelled = NOTHING;
  let shownGears = '';
  let touched = MAIN;

  machine.reset(SHOW[0], 0.8);

  const hear = (event: MachineEvent) => {
    const { column } = event;
    if (event.kind === 'stroke') { tank.pulse(column, 0.45); shoals.nudge(column, 0.55); specks.spark(GEAR_X[column], KEY_Y, KEY_Z + 0.1, 7, 0.44); }
    else if (event.kind === 'full') { tank.pulse(column, 1.3); shoals.nudge(column, 0.8); water.burst(GEAR_X[column], 2.1, -0.75, 9); specks.spark(GEAR_X[column], KEY_Y, KEY_Z + 0.1, 20, 0.46); }
    else if (event.kind === 'tight') { tank.pulse(column, 0.6); specks.spark(GEAR_X[column], KEY_Y, KEY_Z + 0.1, 4, 0.44); }
    else if (event.kind === 'seated') { tank.pulse(column, 0.8); shoals.nudge(column, 0.9); water.burst(GEAR_X[column], GEAR_Y - 0.5, -0.75, 5); }
    if (event.kind === 'stroke') { sound.stroke(event.column, event.level); if (event.level > 0.12) guide.find(`key${event.column}`); }
    else if (event.kind === 'full') { sound.full(event.column); guide.find(`key${event.column}`); }
    else if (event.kind === 'tight') sound.tight();
    else if (event.kind === 'seated') { if (playing) sound.seat(event.column); }
    else {
      sound.stopped(event.column);
      if (!playing) return;
      if (machine.springs.every((spring) => spring.level <= 0)) kit.hud.say('All is still. Wind the middle key to start again.', 6);
      else if (event.column === MAIN) kit.hud.say('The main spring has run down and the music stops.', 4);
      else kit.hud.say(`The ${SHOAL_NAMES[event.column]} fish settle on the sand.`, 4);
    }
  };

  const tapGlass = (x: number, y: number) => {
    const at = { x: Math.max(-3.4, Math.min(3.4, x)), y: Math.max(1.75, Math.min(5, y)) };
    taps += 1;
    sound.tap(at.x);
    water.tap(at.x, at.y);
    const sent = shoals.scatter(at.x, at.y);
    if (sent > 0) sound.scatter();
    if (sent > 0) guide.find('tap');
  };

  const swapGear = (column: number) => {
    machine.swapGear(column);
    tank.pulse(column, 0.5);
    sound.lift(column);
    guide.find('swap');
  };

  shoals.onSand = (fish) => {
    specks.puff(fish.pos.x, fish.bed.y, fish.pos.z, 9, 0.3 + fish.length * 0.2, false);
    if (playing) sound.sand(fish.pos.x, fish.down);
  };
  shoals.onGlass = (fish, x, y) => {
    sound.nibble(x);
    water.kiss(x, y);
    if (guide.find('nose')) kit.hud.say(`A ${SHOAL_NAMES[fish.shoal]} fish comes to look at you.`, 4);
  };

  /** What the music box does when a tine is plucked: the tine rings and a mote of light leaves the window. */
  const pluck = (step: number) => { tank.pluck(step); specks.note(step, 1.1, KEY_Y + 0.05, KEY_Z); };

  /** The meters say how far each spring is wound and what its fish are doing; the counter says what the music box plays. */
  const readouts = () => {
    const { springs } = machine;
    const gears = springs.map((spring) => spring.gear).join();
    if (gears !== shownGears) {
      shownGears = gears;
      // A meter keeps the name it was made with, so a new gear makes them again, in their order.
      springs.forEach((_spring, i) => kit.hud.meter(`spring${i}`, '', null));
    }
    springs.forEach((spring, i) => kit.hud.meter(`spring${i}`, `${METERS[i]}: ${GEARS[spring.gear].way}`, spring.level));
    const main = springs[MAIN];
    kit.hud.counter('music', 'Music box', main.drive < 0.03 ? 'Silent' : main.level < LOW && winding !== MAIN ? 'Slowing' : TUNE_NAMES[main.gear]);
  };

  /** The part of a step that is the same in play and behind the title. */
  const live = (dt: number, focus: number, finger: { x: number; y: number } | null) => {
    const matched = machine.matched;
    const dark = lampOn ? 0 : 1;
    shoals.update(dt, machine.springs, matched, finger);
    models.update(shoals.fish, machine.springs, dark);
    trails.update(dt, shoals.fish, night);
    tank.open = matched >= 0 ? 1 : 0;
    tank.update(dt, clock, machine, focus, dark, kit.reducedMotion);
    const stir = (machine.springs[0].drive + machine.springs[1].drive + machine.springs[2].drive) / 3;
    sinking += ((matched === FLIP ? 1 : 0) - sinking) * (1 - Math.exp(-dt * 2));
    swirl += ((matched === SWIFT ? 1 : 0) - swirl) * (1 - Math.exp(-dt * 1.5));
    water.update(dt, clock, machine.springs[MAIN].drive, stir, sinking, swirl, dark);
    room.update(dt, clock, lampOn ? 1 : 0, focus === LAMP);
    specks.update(dt);
    // The haze starts behind the tank however far back the camera has to stand.
    night += (dark - night) * (1 - Math.exp(-dt * 8));
    scene.environmentIntensity = 0.95 - 0.62 * night;
    fog.near = eye.distance + 9;
    fog.far = eye.distance + 46;
  };

  const labelFor = (focus: number, device: InputState['device']): Label | null => {
    if (focus >= 0 && focus < COLUMNS) {
      const spring = machine.springs[focus];
      if (spring.level >= 0.985) return { title: SPRINGS[focus], hint: 'Wound tight' };
      return { title: SPRINGS[focus], hint: winding === focus ? 'Winding' : device === 'touch' ? 'Hold Press to wind' : device === 'gamepad' ? 'Hold the right trigger to wind' : 'Hold the mouse button or F to wind' };
    }
    if (focus < COLUMNS * 2 && focus >= COLUMNS) {
      const spring = machine.springs[focus - COLUMNS];
      const gear = GEARS[spring.next];
      return { title: gear.name, hint: spring.level > 0 ? `${gear.does}. Press to swap` : `${gear.does}, once it is wound`, gear: spring.next };
    }
    if (focus === LAMP) return { title: 'Reading lamp', hint: lampOn ? 'Press to put it out' : 'Press to light it' };
    if (focus === GLASS && hintsLeft > 0) return { title: 'The glass', hint: 'Press to tap it' };
    return null;
  };

  const game: Game = {
    scene,
    camera: eye.camera,
    start() {
      playing = true;
      machine.reset([LAPS, LAPS, LAPS], 0);
      shoals.settle();
      trails.clear();
      specks.clear();
      guide.reset();
      pointer.reset();
      clock = 0;
      lampOn = true;
      taps = 0;
      pieceOn = -1;
      winding = -1;
      hintsLeft = 3;
      shownGears = '';
      touched = MAIN;
      readouts();
      kit.hud.objective(guide.line(machine.springs));
      const layout = kit.hud.layout();
      eye.update(1, layout, playFrame(layout), 0, 0);
      pointer.place(layout);
    },
    update(dt: number, input: InputState) {
      clock += dt;
      const layout = kit.hud.layout();
      const wide = layout.width / 2;
      const calm = kit.reducedMotion ? 0 : 1;
      eye.update(dt, layout, playFrame(layout), ((pointer.x - wide) / wide) * 0.7 * calm, ((layout.height / 2 - pointer.y) / layout.height) * calm);
      pointer.update(dt, input, layout, eye.scale, winding);
      pointer.place(layout);

      const focus = pointer.focus;
      const glass = pointer.onGlass();
      if (focus !== touched) {
        touched = focus;
        if (focus >= 0 && focus <= LAMP) sound.touch(focus === LAMP ? 'lamp' : focus < COLUMNS ? 'key' : 'gear', focus === LAMP ? -3 : GEAR_X[focus % COLUMNS]);
      }
      if (input.pressed('primary') || input.pressed('secondary') || input.pressed('use')) pointer.press();
      if (input.pressed('primary')) {
        if (focus >= COLUMNS && focus < COLUMNS * 2) swapGear(focus - COLUMNS);
        else if (focus === LAMP) { lampOn = !lampOn; sound.lamp(lampOn); guide.find('lamp'); }
        else if (focus === GLASS) { tapGlass(glass.x, glass.y); hintsLeft -= 1; }
        else if (focus === NOTHING) {
          sound.knock();
          const desk = pointer.onDesk();
          if (desk) specks.puff(desk.x, 0.08, desk.z, 9, 0.45, true);
        }
      }
      winding = input.held('primary') && focus >= 0 && focus < COLUMNS ? focus : -1;
      if (input.pressed('secondary')) tapGlass(glass.x, glass.y);
      if (input.pressed('use')) {
        let nearest = 0;
        GEAR_X.forEach((x, i) => { if (Math.abs(x - glass.x) < Math.abs(GEAR_X[nearest] - glass.x)) nearest = i; });
        swapGear(nearest);
      }

      machine.update(dt, winding, false, hear);
      machine.springs.forEach((spring, i) => { if (spring.drive > 0.3 && spring.swap >= 1 && guide.find(`gear${spring.gear}`) && spring.gear !== LAPS) kit.hud.say(`${GEARS[spring.gear].name}: the ${SHOAL_NAMES[i]} fish ${GEARS[spring.gear].swims}.`, 4); });
      if (machine.matched !== pieceOn) {
        pieceOn = machine.matched;
        if (pieceOn >= 0) {
          sound.piece();
          GEAR_X.forEach((x, i) => { tank.pulse(i, 1.5); water.burst(x, 2.1, -0.75, 8); });
          specks.spark(0, 5.4, 1.6, 16, 0.3);
          guide.find(`piece${pieceOn}`);
          kit.hud.say(`${GEARS[pieceOn].piece}. ${GEARS[pieceOn].pieceLine}`, 5);
        }
      }
      sound.update(dt, machine.springs, 1, machine.matched >= 0, !lampOn, pluck);

      // A finger held still on the glass brings a fish over to look at it.
      const finger = focus === GLASS && pointer.still > 1.6 ? glass : null;
      live(dt, focus, finger);

      readouts();
      kit.hud.objective(guide.line(machine.springs));
      const onKey = focus >= 0 && focus < COLUMNS;
      const reach = onKey ? Math.max(27, eye.scale * 0.75) : 17;
      pointer.draw(dt, layout, eye.scale, onKey ? machine.springs[focus].level : -1, input.held('primary'), onKey ? RING_COLORS[focus] : 0xffe2b0);
      // The label is read once and then gets out of the way of the fish. A key that wants winding keeps its own.
      if (focus !== labelled || input.pressed('primary') || input.pressed('use')) { labelled = focus; labelTime = 0; }
      labelTime = pointer.still < 0.1 ? Math.min(labelTime, 1.5) : labelTime + dt;
      const waiting = onKey && machine.springs[focus].level < 0.25;
      overlay.draw(dt, layout, pointer.x, pointer.y, reach, focus >= COLUMNS && focus < COLUMNS * 2 ? eye.scale * 1.6 : 0, waiting || labelTime < 3 ? labelFor(focus, input.device) : null);
    },
    idle(dt: number) {
      if (playing) {
        // Back at the title: the tank goes on by itself.
        playing = false;
        lampOn = true;
        machine.reset(SHOW[showing], 0.8);
        overlay.clear();
        pointer.mesh.visible = false;
      }
      clock += dt;
      showIn -= dt;
      if (showIn <= 0) {
        showIn = SHOW_SECONDS;
        showing = (showing + 1) % SHOW.length;
        SHOW[showing].forEach((gear, i) => { if (machine.springs[i].gear !== gear) machine.swapGear(i, gear); });
      }
      const layout = kit.hud.layout();
      const drift = kit.reducedMotion ? 0 : Math.sin(clock * 0.16) * 0.55;
      eye.update(dt, layout, titleFrame(layout), drift, 0);
      machine.update(dt, -1, true, hear);
      sound.update(dt, machine.springs, 0.4, machine.matched >= 0, false, pluck);
      live(dt, NOTHING, null);
    },
    render(renderer: THREE.WebGLRenderer) { picture.render(renderer); },
    resize() { eye.snap(); },
    snapshot() {
      const [copper, main, teal] = machine.springs;
      return {
        // A toy: there is no score to keep and nothing to lose.
        score: 0,
        progress: guide.progress,
        health: 1,
        stats: {
          copperSpring: copper.level, mainSpring: main.level, tealSpring: teal.level,
          leftGear: copper.gear, middleGear: main.gear, rightGear: teal.gear,
          setPiece: machine.matched, setPiecesFound: guide.pieces,
          fishSwimming: shoals.fish.filter((fish) => fish.awake > 0.5).length,
          fishFrightened: shoals.fish.filter((fish) => fish.fear > 0).length,
          musicSpeed: main.drive, taps, lamp: lampOn ? 1 : 0,
          pointerOn: pointer.focus, pointerX: Math.round(pointer.x), pointerY: Math.round(pointer.y),
        },
      };
    },
  };
  live(0.016, NOTHING, null);
  eye.camera.updateProjectionMatrix();
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Clockwork Aquarium',
  tagline: 'Wind it up and watch it swim.',
  briefing: 'Wind the three keys to wake the fish and start the music box. Swap the gears behind the glass to change how they swim. There is no score and no ending.',
  theme: { accent: '#d8a24a', ink: '#fff1d6', surface: '#1a100a' },
  // Short enough that the touch buttons keep to the room the kit leaves beside the meters on a phone.
  actions: { primary: 'Press', secondary: 'Tap', use: 'Swap' },
  setup,
};
