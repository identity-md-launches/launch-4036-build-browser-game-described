// The music box's three tunes, written for this game. A tune is a list of bars
// of three beats; a note is a step of the major scale (0 is the keynote, 7 the
// octave above it) and REST holds the last one on.

export const REST = -99;

export interface Tune {
  /** Three notes a bar. */
  melody: number[];
  /** The chord under each bar, as steps of the scale from the root up. */
  chords: number[][];
  /** Bars after which a second voice follows the first, or 0. */
  canon: number;
  /** Beats a minute with the spring wound. */
  tempo: number;
}

const _ = REST;
const I = [0, 2, 4];
const II = [1, 3, 5];
const IV = [3, 5, 7];
const V = [-3, -1, 1];
const VI = [-2, 0, 2];

/** The lap waltz. The swift gear plays it quicker, the tumble gear plays it upside down. */
const waltz: Tune = {
  melody: [
    4, 2, 4, 7, _, 4, 3, 1, 3, 6, _, 3,
    1, 3, 6, 8, _, 6, 7, 4, 2, 4, _, _,
    4, 2, 4, 7, _, 9, 10, 9, 7, 5, _, 7,
    8, 5, 3, 6, 4, 8, 7, 4, 2, 7, _, _,
  ],
  chords: [I, I, V, V, V, V, I, I, I, I, IV, IV, II, V, I, I],
  canon: 0,
  tempo: 138,
};

/** The ribbon: a slower, darker one that keeps turning back on itself. */
const ribbon: Tune = {
  melody: [
    5, 7, 9, 10, _, 7, 9, 8, 7, 8, _, 6,
    5, 7, 9, 12, 10, _, 11, 9, 7, 8, _, 11,
    9, 7, 5, 10, 7, 5, 9, 7, 4, 8, 6, 4,
    7, 5, 3, 8, 6, 4, 7, 9, 7, 7, _, _,
  ],
  chords: [VI, IV, I, V, VI, IV, I, V, VI, IV, I, V, IV, V, I, I],
  canon: 0,
  tempo: 122,
};

/** The round: a second voice chases the first four bars behind. */
const round: Tune = {
  melody: [
    4, _, 2, 5, 4, 2, 3, 5, 8, 8, 6, 4,
    9, 7, 4, 7, 5, _, 8, _, 5, 6, 8, 11,
  ],
  chords: [I, VI, II, V, I, VI, II, V],
  canon: 4,
  tempo: 146,
};

// Turned over about the middle of the scale, a chord on the fifth step becomes one on the fourth, and the other way about.
const mirrored: Tune = {
  ...waltz,
  melody: waltz.melody.map((n) => (n === _ ? _ : 11 - n)),
  chords: waltz.chords.map((chord) => (chord === I ? I : chord === V ? IV : V)),
  tempo: 118,
};
const quick: Tune = { ...waltz, tempo: 196 };

/** One for each gear, in the order of GEARS. */
export const TUNES: Tune[] = [waltz, round, ribbon, quick, mirrored];

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const KEYNOTE = 523.25;

/** What the music box says it is playing. */
export const TUNE_NAMES = ['Waltz', 'Round', 'Ribbon', 'Gallop', 'Mirror'];

/** The pitch of a step of the scale. */
export function pitch(step: number): number {
  const octave = Math.floor(step / 7);
  return KEYNOTE * Math.pow(2, octave + MAJOR[step - octave * 7] / 12);
}
