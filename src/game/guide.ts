// What the player has found so far, and the line in the corner that suggests
// the next thing to try. The toy keeps no score: this only knows what is new.
import { GEARS, MAIN, type Spring } from './machine';

/** Below this a spring is heard and seen to slow. */
export const LOW = 0.22;

const NAMES = ['copper', 'main', 'teal'];

export class Guide {
  private readonly found = new Set<string>();
  /** Everything there is to find: three keys, five gears, five dances, a swap, a tap, the lamp and a curious fish. */
  private readonly all = 3 + GEARS.length * 2 + 4;

  reset(): void { this.found.clear(); }

  /** True the first time. */
  find(what: string): boolean {
    if (this.found.has(what)) return false;
    this.found.add(what);
    return true;
  }

  has(what: string): boolean { return this.found.has(what); }

  get pieces(): number { return GEARS.reduce((n, _gear, i) => n + (this.found.has(`piece${i}`) ? 1 : 0), 0); }

  get progress(): number { return Math.min(1, this.found.size / this.all); }

  /** The suggestion, in a few words. There is always one. */
  line(springs: Spring[]): string {
    if (springs[MAIN].level <= 0) return 'Wind the middle key';
    if (!this.has('key0') || !this.has('key2')) return 'Wind the other keys';
    if (!this.has('swap')) return 'Swap a gear behind the glass';
    if (!this.has('tap')) return 'Tap the glass';
    const down = springs.findIndex((spring) => spring.level <= 0);
    if (down >= 0) return `Wind the ${NAMES[down]} key`;
    if (springs[MAIN].level < LOW) return 'Main spring is running down';
    if (this.pieces < GEARS.length) return this.pieces < 2 ? 'Match all three gears' : `Match the gears: ${this.pieces} of ${GEARS.length} seen`;
    if (!this.has('lamp')) return 'Put out the lamp';
    return this.has('nose') ? 'Wind, swap and watch' : 'Hold still on the glass';
  }
}
