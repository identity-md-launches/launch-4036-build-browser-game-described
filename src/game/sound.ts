// Every sound: the music box, the ratchet and the gears, the glass, the water.
// All of it is oscillators and noise, connected to the kit's output.
import type { Kit } from '../platform/kit/types';
import { MAIN, type Spring } from './machine';
import { pitch, REST, TUNES } from './tunes';

export interface Sound {
  /** Plays on. `hush` turns the music down behind the title screen. */
  update(dt: number, springs: Spring[], hush: number, plucked: (step: number) => void): void;
  stroke(column: number, level: number): void;
  full(column: number): void;
  tight(): void;
  stopped(column: number): void;
  lift(): void;
  seat(): void;
  tap(x: number): void;
  knock(): void;
  lamp(on: boolean): void;
  piece(): void;
  bubble(size: number): void;
  scatter(): void;
}

/** How far ahead of the ear notes are placed, so their timing does not depend on the frame rate. */
const AHEAD = 0.09;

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
  music.gain.value = 0.9;
  const box = ctx.createBiquadFilter();
  box.type = 'peaking';
  box.frequency.value = 780;
  box.Q.value = 0.9;
  box.gain.value = 4;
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
  const hiss = (kind: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, echo: number, q = 1) => {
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
    source.connect(filter).connect(gain).connect(dry);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(reverb); }
    source.start(start, Math.random() * 1.2);
    source.stop(start + length + 0.03);
  };

  /** One tine of the comb: a clear note, a glassy overtone that dies at once, and the pin letting go. */
  const tine = (frequency: number, start: number, peak: number) => {
    const length = Math.min(2.6, 1.1 + 500 / frequency);
    tone('sine', frequency, frequency, start, length, peak, 0, music);
    tone('sine', frequency * 2.003, frequency * 2.003, start, length * 0.45, peak * 0.22, 0, music);
    tone('sine', frequency * 5.41, frequency * 5.41, start, 0.16, peak * 0.13, 0, music);
  };

  let beat = 0;
  let tickIn = 0;
  let dripIn = 2;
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
    update(dt, springs, hush, plucked) {
      clock += dt;
      if (ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const main = springs[MAIN];
      const turning = Math.max(springs[0].drive, main.drive, springs[2].drive);
      water.gain.gain.setTargetAtTime(0.05 + 0.02 * Math.sin(clock * 0.41) + turning * 0.02, t, 0.4);
      whirr.gain.gain.setTargetAtTime(turning * 0.012 * hush, t, 0.2);
      whirr.filter.frequency.setTargetAtTime(380 + turning * 420, t, 0.2);
      music.gain.setTargetAtTime(0.9 * hush, t, 0.3);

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
      dripIn -= dt;
      if (dripIn <= 0) { dripIn = 1.2 + Math.random() * 4; drip(0.35 + Math.random() * 0.4); }
    },
    stroke(column, level) {
      // A run of ratchet clicks that tightens and climbs as the spring fills.
      const start = now();
      const p = voice[column] * (1 + level * 0.55);
      for (let i = 0; i < 4; i += 1) {
        const at = start + i * 0.05;
        hiss('bandpass', 2300 * p, 1700 * p, at, 0.026, 0.26 + i * 0.03, 0.15, 3);
        tone('triangle', 330 * p, 210 * p, at, 0.035, 0.1, 0.1);
      }
      tone('sawtooth', 62 * p, 70 * p, start, 0.24, 0.022 + level * 0.03, 0);
    },
    full(column) {
      const start = now();
      tone('sine', 660 * voice[column], 660 * voice[column], start, 1.2, 0.1, 0.8);
      tone('sine', 990 * voice[column], 990 * voice[column], start + 0.07, 1.4, 0.08, 0.8);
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
    lift() {
      const start = now();
      hiss('bandpass', 1500, 3400, start, 0.13, 0.13, 0.3, 2);
      tone('triangle', 420, 760, start, 0.1, 0.07, 0.3);
    },
    seat() {
      const start = now();
      hiss('bandpass', 1900, 900, start, 0.05, 0.4, 0.4, 2);
      for (const [ratio, peak] of [[1, 0.11], [2.76, 0.06], [5.4, 0.03]]) tone('sine', 392 * ratio, 392 * ratio, start, 0.9 / ratio + 0.1, peak, 0.7);
    },
    tap(x) {
      // Two knocks of a knuckle on thick glass, a little higher to the right.
      const p = 1 + x * 0.03;
      const start = now();
      for (const [delay, peak] of [[0, 0.34], [0.09, 0.22]]) {
        tone('sine', 1180 * p, 1120 * p, start + delay, 0.12, peak * 0.5, 0.5);
        tone('sine', 2670 * p, 2600 * p, start + delay, 0.06, peak * 0.3, 0.5);
        hiss('bandpass', 1500 * p, 900, start + delay, 0.035, peak, 0.3, 1.5);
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
  };
}

/** How quickly the music box runs on a gear, for the turning of its cylinder. */
export function cylinderTurn(gear: number, drive: number): number {
  return (TUNES[gear].tempo / 60 / (TUNES[gear].chords.length * 3)) * Math.PI * 2 * drive;
}
