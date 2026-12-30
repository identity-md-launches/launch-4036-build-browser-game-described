// Every sound: the music box, the ratchet and the gears, the glass, the water.
// All of it is oscillators and noise, connected to the kit's output.
import type { Kit } from '../platform/kit/types';
import { MAIN, type Spring } from './machine';
import { pitch, REST, TUNES } from './tunes';

export interface Sound {
  /** Plays on. `hush` turns it down behind the title screen, `matched` brings in the glass voices of a dance, `night` is the lamp being out. */
  update(dt: number, springs: Spring[], hush: number, matched: boolean, night: boolean, plucked: (step: number) => void): void;
  stroke(column: number, level: number): void;
  full(column: number): void;
  tight(): void;
  stopped(column: number): void;
  lift(column: number): void;
  seat(column: number): void;
  tap(x: number): void;
  knock(): void;
  lamp(on: boolean): void;
  piece(): void;
  bubble(size: number): void;
  scatter(): void;
  /** The finger comes to rest on something: a key, a gear or the lamp. */
  touch(kind: 'key' | 'gear' | 'lamp', x: number): void;
  /** A fish comes down on the sand, or leaves it. */
  sand(x: number, landing: boolean): void;
  /** A nose against the glass. */
  nibble(x: number): void;
}

/** How far ahead of the ear notes are placed, so their timing does not depend on the frame rate. */
const AHEAD = 0.09;
/** Loudness of the comb. */
const MUSIC = 1.25;

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;

  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -12;
  limiter.ratio.value = 6;
  limiter.connect(out);
  const dry = ctx.createGain();
  dry.connect(limiter);

  // The room: a short wooden one.
  const seconds = 1.9;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    let low = 0;
    for (let i = 0; i < data.length; i += 1) {
      const t = i / data.length;
      low += ((Math.random() * 2 - 1) - low) * (0.75 - 0.6 * t);
      data[i] = low * Math.pow(1 - t, 3.4);
    }
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.5;
  reverb.connect(wet).connect(limiter);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grains = noise.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;

  // The music goes through its own gain and a little box resonance.
  const music = ctx.createGain();
  music.gain.value = MUSIC;
  const box = ctx.createBiquadFilter();
  box.type = 'peaking';
  box.frequency.value = 780;
  box.Q.value = 0.9;
  box.gain.value = 4;
  // Low tines to the left of the comb, high ones to the right, a little.
  const comb = [-0.32, 0, 0.32].map((pan) => { const p = ctx.createStereoPanner(); p.pan.value = pan; p.connect(music); return p; });
  music.connect(box).connect(dry);
  const musicSend = ctx.createGain();
  musicSend.gain.value = 0.55;
  box.connect(musicSend).connect(reverb);

  // The room at night: water moving, and the train of gears under it.
  const bed = (kind: BiquadFilterType, frequency: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(dry);
    source.start();
    return { gain, filter };
  };
  const water = bed('lowpass', 260, 0.6);
  const whirr = bed('bandpass', 620, 2.4);
  // The vents in the sand, fizzing.
  const fizz = bed('bandpass', 1700, 0.7);

  // Places across the machine, left to right, for whatever happens there.
  // A panner takes a little off a sound in the middle: this gives it back.
  const stage = ctx.createGain();
  stage.gain.value = 1.35;
  stage.connect(dry);
  const places = [-0.6, -0.36, 0, 0.36, 0.6].map((pan) => { const p = ctx.createStereoPanner(); p.pan.value = pan; p.connect(stage); return p; });
  /** The place nearest to `x`, in the units of the tank. */
  const near = (x: number): AudioNode => places[Math.min(4, Math.max(0, Math.round(x / 1.5) + 2))];
  const COLUMN = [-2.2, 0, 2.2];

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo: number, into: AudioNode = dry) => {
    // Overtones past hearing are left out: a sound card cannot play them.
    if (from > 16000) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(into);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(reverb); }
    osc.start(start);
    osc.stop(start + length + 0.03);
  };
  const hiss = (kind: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, echo: number, q = 1, into: AudioNode = dry) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, start + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + Math.min(0.01, length * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    source.connect(filter).connect(gain).connect(into);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(reverb); }
    source.start(start, Math.random() * 1.2);
    source.stop(start + length + 0.03);
  };

  /** One tine of the comb: a clear note, a glassy overtone that dies at once, and the pin letting go. */
  const tine = (frequency: number, start: number, peak: number) => {
    const length = Math.min(2.6, 1.1 + 500 / frequency);
    const into = comb[frequency < 480 ? 0 : frequency < 1000 ? 1 : 2];
    tone('sine', frequency, frequency, start, length, peak, 0, into);
    tone('sine', frequency * 2.003, frequency * 2.003, start, length * 0.45, peak * 0.22, 0, into);
    tone('sine', frequency * 5.41, frequency * 5.41, start, 0.16, peak * 0.13, 0, into);
  };
  /** A wet finger round the rim of a glass: it swells and dies over a bar. The voice of a dance. */
  const glass = (frequency: number, start: number, length: number, peak: number) => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(peak, start + length * 0.45);
    gain.gain.linearRampToValueAtTime(0, start + length * 1.25);
    gain.connect(dry);
    const send = ctx.createGain();
    send.gain.value = 0.9;
    gain.connect(send).connect(reverb);
    for (const detune of [-5, 6]) {
      const osc = ctx.createOscillator();
      osc.frequency.value = frequency;
      osc.detune.value = detune;
      osc.connect(gain);
      osc.start(start);
      osc.stop(start + length * 1.25 + 0.05);
    }
  };

  let beat = 0;
  let tickIn = 0;
  let dripIn = 2;
  let roomIn = 0.6;
  let tock = false;
  let chirpIn = 0.7;
  let sandAt = 0;
  let clock = 0;
  const now = () => ctx.currentTime + 0.004;
  // Each spring's works sit at their own pitch, so the ear knows the keys apart.
  const voice = [0.89, 0.72, 1.06];
  const drip = (size: number) => {
    const start = now();
    const f = 420 + 700 * (1 - size) + Math.random() * 120;
    tone('sine', f, f * 1.7, start, 0.07 + size * 0.05, 0.022 + size * 0.02, 0.4);
  };

  return {
    update(dt, springs, hush, matched, night, plucked) {
      clock += dt;
      if (ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const main = springs[MAIN];
      const turning = Math.max(springs[0].drive, main.drive, springs[2].drive);
      water.gain.gain.setTargetAtTime(0.14 + 0.05 * Math.sin(clock * 0.41) + turning * 0.03, t, 0.4);
      water.filter.frequency.setTargetAtTime(300 + 70 * Math.sin(clock * 0.23) + turning * 80, t, 0.5);
      fizz.gain.gain.setTargetAtTime((0.004 + turning * 0.006) * (1 + 0.6 * Math.sin(clock * 1.7) * Math.sin(clock * 0.63)), t, 0.15);
      whirr.gain.gain.setTargetAtTime(turning * 0.012 * hush, t, 0.2);
      whirr.filter.frequency.setTargetAtTime(380 + turning * 420, t, 0.2);
      music.gain.setTargetAtTime(MUSIC * hush, t, 0.3);

      // The cylinder turns with the main spring and plucks each note as it comes round.
      const tune = TUNES[main.gear];
      if (main.drive > 0.02) {
        const perSecond = (tune.tempo / 60) * main.drive;
        const from = beat;
        beat += perSecond * dt;
        const bars = tune.chords.length;
        // In half beats: the melody on the beats, the third spring's sparkle on the halves as well.
        for (let half = Math.ceil(from * 2); half < beat * 2; half += 1) {
          const at = t + AHEAD + (half / 2 - from) / perSecond;
          const whole = half % 2 === 0;
          const count = Math.floor(half / 2);
          const bar = Math.floor(count / 3) % bars;
          const inBar = count % 3;
          const chord = tune.chords[bar];
          if (whole) {
            const step = tune.melody[bar * 3 + inBar];
            if (step !== REST) { tine(pitch(step), at, inBar === 0 ? 0.17 : 0.13); plucked(step); }
            if (tune.canon > 0 && count >= tune.canon * 3) {
              const behind = (count - tune.canon * 3) % (bars * 3);
              const answer = tune.melody[behind];
              if (answer !== REST) { tine(pitch(answer - 7), at, 0.08); plucked(answer - 7); }
            }
            // While all three gears match, glasses sing the chord under it.
            if (matched && inBar === 0) chord.forEach((n, k) => glass(pitch(n - 7), at, 3 / perSecond, [0.03, 0.022, 0.018][k]));
            // The left spring adds the bass and the chords of the waltz.
            if (springs[0].drive > 0.05) {
              const loud = Math.min(1, springs[0].drive * 1.4);
              if (inBar === 0) tine(pitch(chord[0] - 14), at, 0.15 * loud);
              else { tine(pitch(chord[1] - 7), at, 0.05 * loud); tine(pitch(chord[2] - 7), at, 0.05 * loud); }
            }
          }
          // The right spring adds a run of high notes round the chord.
          if (springs[2].drive > 0.05 && (!whole || inBar > 0)) {
            const place = half % 6;
            const step = chord[[0, 1, 2, 1, 2, 1][place]] + (chord[0] < 0 ? 14 : 7) + (place === 4 ? 7 : 0);
            tine(pitch(step), at, 0.034 * Math.min(1, springs[2].drive * 1.4));
          }
        }
      }

      // The escapement.
      tickIn -= dt * turning;
      if (tickIn <= 0 && turning > 0.03) {
        tickIn = 0.36;
        hiss('bandpass', 2900, 2900, t + 0.01, 0.018, 0.035 * hush, 0.2, 5);
      }
      // A clock somewhere in the room, heard best when the aquarium has stopped.
      roomIn -= dt;
      if (roomIn <= 0) {
        roomIn += 1;
        tock = !tock;
        const loud = hush * (1 - 0.8 * turning);
        hiss('bandpass', tock ? 1500 : 1850, tock ? 1300 : 1600, t + 0.01, 0.03, 0.13 * loud, 0.8, 4, places[3]);
        tone('sine', tock ? 410 : 520, tock ? 380 : 480, t + 0.01, 0.05, 0.03 * loud, 0.8, places[3]);
      }
      // With the lamp out, a cricket under the window.
      chirpIn -= dt;
      if (chirpIn <= 0) {
        chirpIn = 0.85 + Math.random() * 0.8;
        if (night) for (let i = 0; i < 4; i += 1) tone('sine', 4150, 4080, t + 0.01 + i * 0.055, 0.045, 0.012 * hush, 0.7, places[4]);
      }
      dripIn -= dt;
      if (dripIn <= 0) { dripIn = 1.2 + Math.random() * 4; drip(0.35 + Math.random() * 0.4); }
    },
    stroke(column, level) {
      // A run of ratchet clicks that tightens and climbs as the spring fills.
      const start = now();
      const p = voice[column] * (1 + level * 0.55);
      const into = near(COLUMN[column]);
      for (let i = 0; i < 4; i += 1) {
        const at = start + i * 0.05;
        hiss('bandpass', 2300 * p, 1700 * p, at, 0.026, 0.26 + i * 0.03, 0.15, 3, into);
        tone('triangle', 330 * p, 210 * p, at, 0.035, 0.1, 0.1, into);
      }
      tone('sawtooth', 62 * p, 70 * p, start, 0.24, 0.022 + level * 0.03, 0, into);
    },
    full(column) {
      const start = now();
      const into = near(COLUMN[column]);
      tone('sine', 660 * voice[column], 660 * voice[column], start, 1.2, 0.1, 0.8, into);
      tone('sine', 990 * voice[column], 990 * voice[column], start + 0.07, 1.4, 0.08, 0.8, into);
      hiss('lowpass', 700, 200, start, 0.09, 0.5, 0.2);
    },
    tight() {
      const start = now();
      hiss('lowpass', 520, 160, start, 0.08, 0.5, 0.2);
      tone('triangle', 150, 118, start, 0.11, 0.18, 0.1);
      tone('sine', 1340, 1290, start + 0.02, 0.3, 0.025, 0.4);
    },
    stopped(column) {
      const start = now();
      tone('sine', 210 * voice[column], 120 * voice[column], start, 0.5, 0.12, 0.5);
      hiss('bandpass', 900, 500, start, 0.06, 0.2, 0.3, 2);
      hiss('bandpass', 700, 400, start + 0.17, 0.06, 0.12, 0.3, 2);
    },
    lift(column) {
      const start = now();
      const into = near(COLUMN[column]);
      hiss('bandpass', 1500, 3400, start, 0.13, 0.13, 0.3, 2, into);
      tone('triangle', 420, 760, start, 0.1, 0.07, 0.3, into);
    },
    seat(column) {
      const start = now();
      const into = near(COLUMN[column]);
      hiss('bandpass', 1900, 900, start, 0.05, 0.4, 0.4, 2, into);
      for (const [ratio, peak] of [[1, 0.11], [2.76, 0.06], [5.4, 0.03]]) tone('sine', 392 * ratio * (1 + column * 0.12), 392 * ratio * (1 + column * 0.12), start, 0.9 / ratio + 0.1, peak, 0.7, into);
    },
    tap(x) {
      // Two knocks of a knuckle on thick glass, a little higher to the right.
      const p = 1 + x * 0.03;
      const start = now();
      const into = near(x);
      for (const [delay, peak] of [[0, 0.34], [0.09, 0.22]]) {
        tone('sine', 1180 * p, 1120 * p, start + delay, 0.12, peak * 0.5, 0.5, into);
        tone('sine', 2670 * p, 2600 * p, start + delay, 0.06, peak * 0.3, 0.5, into);
        hiss('bandpass', 1500 * p, 900, start + delay, 0.035, peak, 0.3, 1.5, into);
        tone('sine', 190, 110, start + delay, 0.12, peak * 0.7, 0.1);
      }
    },
    knock() {
      hiss('lowpass', 420, 140, now(), 0.08, 0.45, 0.2);
      tone('sine', 140, 80, now(), 0.1, 0.2, 0.1);
    },
    lamp(on) {
      hiss('bandpass', on ? 2600 : 1900, on ? 2600 : 1500, now(), 0.022, 0.5, 0.2, 2);
      tone('triangle', on ? 520 : 390, on ? 480 : 300, now(), 0.05, 0.14, 0.2);
    },
    piece() {
      const start = now();
      [0, 2, 4, 7, 9, 11, 14].forEach((step, i) => tone('sine', pitch(step), pitch(step), start + i * 0.075, 1.9, 0.075, 1));
    },
    bubble: drip,
    scatter() {
      const start = now();
      hiss('bandpass', 420, 1300, start, 0.5, 0.2, 0.3, 0.9);
      for (let i = 0; i < 7; i += 1) {
        const f = 500 + Math.random() * 900;
        tone('sine', f, f * 1.6, start + 0.05 + Math.random() * 0.45, 0.08, 0.03, 0.4);
      }
    },
    touch(kind, x) {
      const f = kind === 'key' ? 1750 : kind === 'gear' ? 1320 : 980;
      tone('sine', f, f * 0.97, now(), 0.05, 0.028, 0.5, near(x));
      hiss('bandpass', f * 1.6, f * 1.3, now(), 0.014, 0.05, 0.2, 3, near(x));
    },
    sand(x, landing) {
      // A whole shoal comes down almost at once: one or two are enough to hear.
      if (clock - sandAt < 0.09) return;
      sandAt = clock;
      const start = now();
      hiss('lowpass', landing ? 900 : 500, landing ? 260 : 1500, start, landing ? 0.16 : 0.22, 0.15, 0.2, 0.7, near(x));
      if (landing) tone('triangle', 260 + Math.random() * 60, 170, start, 0.07, 0.05, 0.4, near(x));
    },
    nibble(x) {
      const start = now();
      for (const delay of [0, 0.11]) tone('sine', 1560, 1500, start + delay, 0.07, 0.06, 0.6, near(x));
      tone('sine', 620, 1180, start + 0.2, 0.08, 0.035, 0.4, near(x));
    },
  };
}

/** How quickly the music box runs on a gear, for the turning of its cylinder. */
export function cylinderTurn(gear: number, drive: number): number {
  return (TUNES[gear].tempo / 60 / (TUNES[gear].chords.length * 3)) * Math.PI * 2 * drive;
}
