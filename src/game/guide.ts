// What the player has found so far, and the line in the corner that suggests
// the next thing to try. The toy keeps no score: this only knows what is new.
import { GEARS, MAIN, type Spring } from './machine';

export class Guide {
  private readonly found = new Set<string>();
  /** Everything there is to find: three keys, five gears, five set pieces, the glass, the lamp. */
  private readonly all = 3 + GEARS.length * 2 + 2;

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

  /** The suggestion, in a few words. */
  line(springs: Spring[]): string {
    const down = springs.filter((spring) => spring.level <= 0).length;
    if (springs[MAIN].level <= 0) return 'Wind the middle key';
    if (!this.has('key0') || !this.has('key2')) return 'Wind the other keys';
    if (!this.has('swap')) return 'Swap a gear behind the glass';
    if (!this.has('tap')) return 'Tap the glass';
    if (down > 0) return down === 1 ? 'A spring has run down' : 'Two springs have run down';
    if (this.pieces < GEARS.length) return this.pieces < 2 ? 'Try three matching gears' : `Matching gears seen: ${this.pieces} of ${GEARS.length}`;
    return '';
  }
}
