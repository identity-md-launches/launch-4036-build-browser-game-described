// The clockwork itself, with nothing drawn and nothing heard: three springs,
// the gear each one drives, and what the fish and the music box get from them.

export interface GearInfo {
  name: string;
  /** What the gear makes the fish do, in a few words. */
  does: string;
  /** The same in one word, for the meters. */
  way: string;
  /** The same as the end of a sentence about a shoal. */
  swims: string;
  /** What it is called when all three gears match. */
  piece: string;
  pieceLine: string;
  metal: number;
  enamel: string;
  /** How fast fish swim on it, and how fast it uses the spring. */
  pace: number;
  drain: number;
}

export const LAPS = 0;
export const RINGS = 1;
export const EIGHT = 2;
export const SWIFT = 3;
export const FLIP = 4;

export const GEARS: GearInfo[] = [
  { name: 'Lap gear', does: 'Slow laps', way: 'laps', swims: 'swim slow laps', piece: 'The grand parade', pieceLine: 'Every fish falls in line.', metal: 0xd9a94e, enamel: '#1f6f78', pace: 0.62, drain: 1 },
  { name: 'Ring gear', does: 'Round in rings', way: 'rings', swims: 'swim in rings', piece: 'The carousel', pieceLine: 'Wheels within wheels.', metal: 0xd07c4e, enamel: '#a8442a', pace: 1.05, drain: 1.1 },
  { name: 'Eight gear', does: 'Figure of eight', way: 'eights', swims: 'swim a figure of eight', piece: 'The endless ribbon', pieceLine: 'One loop for all twelve.', metal: 0xaebccb, enamel: '#2f4f93', pace: 0.8, drain: 1.1 },
  { name: 'Swift gear', does: 'Fast laps', way: 'fast', swims: 'swim faster', piece: 'The whirlpool', pieceLine: 'Hold on to the glass.', metal: 0xe0bd57, enamel: '#b98212', pace: 1.75, drain: 1.6 },
  { name: 'Tumble gear', does: 'Upside down', way: 'flipped', swims: 'swim upside down', piece: 'The world turned over', pieceLine: 'Even the tune is upside down.', metal: 0xb18fc4, enamel: '#6a3a86', pace: 0.66, drain: 1 },
];

export const COLUMNS = 3;
export const MAIN = 1;
/** Seconds a full spring runs on a lap gear. */
const LASTS = [80, 95, 80];
/** Half turns of the key that fill a spring. */
export const STROKES = 12;
const STROKE_SECONDS = 0.23;
const REST_SECONDS = 0.05;
const SWAP_SECONDS = 0.62;

export interface Spring {
  /** 0 run down, 1 wound tight. */
  level: number;
  /** How fast the train is turning now, 0 to 1. Follows the level and slows as it runs down. */
  drive: number;
  /** The key's angle in radians. */
  angle: number;
  /** What is left of the half turn being made, 1 to 0. */
  stroke: number;
  rest: number;
  /** 1 when the key has just been pushed against a full spring, falling to 0. */
  jolt: number;
  gear: number;
  next: number;
  /** 0 to 1 through a change of gear; 1 is done. */
  swap: number;
}

export type MachineEvent =
  | { kind: 'stroke'; column: number; level: number }
  | { kind: 'full'; column: number }
  | { kind: 'tight'; column: number }
  | { kind: 'stopped'; column: number }
  | { kind: 'seated'; column: number };

const freshSpring = (): Spring => ({ level: 0, drive: 0, angle: 0, stroke: 0, rest: 0, jolt: 0, gear: LAPS, next: LAPS, swap: 1 });
const smooth = (x: number): number => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };

export class Machine {
  readonly springs: Spring[] = [freshSpring(), freshSpring(), freshSpring()];
  /** The gear all three share while all three run, or -1. */
  matched = -1;
  private together = 0;

  reset(gears: number[], level: number): void {
    this.springs.forEach((spring, i) => {
      const gear = gears[i];
      Object.assign(spring, freshSpring());
      spring.gear = gear;
      spring.next = gear;
      spring.level = level;
      spring.drive = level > 0 ? 1 : 0;
    });
    this.matched = -1;
    this.together = 0;
  }

  /** Starts changing the gear in a column for the next one. */
  swapGear(column: number, to?: number): void {
    const spring = this.springs[column];
    if (spring.swap < 0.5) {
      // The old gear is still on its way out: pass over the one that was coming, so quick presses pick any of the five.
      spring.next = to ?? (spring.next + 1) % GEARS.length;
      return;
    }
    spring.next = to ?? (spring.gear + 1) % GEARS.length;
    // A second press while the gear is still coming forward turns it round from where it is.
    spring.swap = spring.swap < 1 ? 1 - spring.swap : 0;
  }

  /** `winding` is the column whose key is being turned, or -1. `endless` keeps the springs from running down. */
  update(dt: number, winding: number, endless: boolean, tell: (event: MachineEvent) => void): void {
    this.springs.forEach((spring, i) => {
      spring.jolt = Math.max(0, spring.jolt - dt * 4);
      spring.rest = Math.max(0, spring.rest - dt);
      if (winding === i && spring.stroke <= 0 && spring.rest <= 0) {
        if (spring.level >= 0.985) {
          spring.jolt = 1;
          spring.rest = 0.55;
          tell({ kind: 'tight', column: i });
        } else {
          spring.stroke = 1;
          tell({ kind: 'stroke', column: i, level: spring.level });
        }
      }
      if (spring.stroke > 0) {
        const turn = Math.min(spring.stroke, dt / STROKE_SECONDS);
        spring.stroke -= turn;
        if (spring.stroke <= 1e-6) { spring.stroke = 0; spring.rest = REST_SECONDS; }
        spring.angle -= turn * Math.PI;
        const before = spring.level;
        spring.level = Math.min(1, spring.level + turn / STROKES);
        if (before < 0.985 && spring.level >= 0.985) { spring.level = 1; tell({ kind: 'full', column: i }); }
      } else if (!endless && spring.level > 0) {
        const used = Math.min(spring.level, (dt * GEARS[spring.gear].drain * (0.45 + 0.55 * spring.drive)) / LASTS[i]);
        spring.level -= used;
        spring.angle += used * STROKES * Math.PI;
        if (spring.level <= 0) { spring.level = 0; tell({ kind: 'stopped', column: i }); }
      }
      const wanted = spring.level > 0 ? 0.24 + 0.76 * smooth(spring.level / 0.34) : 0;
      spring.drive += (wanted - spring.drive) * (1 - Math.exp(-dt * (wanted > spring.drive ? 3.2 : 1.3)));
      if (wanted === 0 && spring.drive < 0.004) spring.drive = 0;

      if (spring.swap < 1) {
        const before = spring.swap;
        spring.swap = Math.min(1, spring.swap + dt / SWAP_SECONDS);
        if (before < 0.5 && spring.swap >= 0.5) spring.gear = spring.next;
        if (spring.swap >= 1) tell({ kind: 'seated', column: i });
      }
    });
    const [a, b, c] = this.springs;
    const same = a.gear === b.gear && b.gear === c.gear && this.springs.every((s) => s.level > 0 && s.drive > 0.3 && s.swap >= 1);
    this.together = same ? this.together + dt : 0;
    this.matched = this.together > 0.5 ? a.gear : -1;
  }
}
