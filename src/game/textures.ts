// Every surface is drawn here on canvases: brushed metal, walnut, enamel
// scales, sand, the badge on each gear, the bookshelf behind the desk.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export type Rng = () => number;

export function makeRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, rng: Rng) => void;

export function paint(kit: Kit, w: number, h: number, seed: number, color: boolean, draw: Draw, repeat = true): THREE.CanvasTexture {
  const canvas = kit.canvas2d(w, h);
  // Drawn in memory, not on the graphics card: each is painted once and handed straight to three.
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) draw(ctx, w, h, makeRng(seed));
  const texture = new THREE.CanvasTexture(canvas);
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping; }
  texture.anisotropy = 4;
  return texture;
}

const grey = (v: number, a = 1): string => { const n = Math.round(Math.min(255, Math.max(0, v))); return `rgba(${n},${n},${n},${a})`; };

/** Soft blotches over the whole canvas, wrapped at the edges so the texture tiles. */
function blotches(ctx: CanvasRenderingContext2D, w: number, h: number, rng: Rng, count: number, size: number, ink: (r: number) => string): void {
  for (let i = 0; i < count; i += 1) {
    const x = rng() * w;
    const y = rng() * h;
    const r = size * (0.4 + rng());
    const color = ink(rng());
    for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {
      if (x + ox + r < 0 || x + ox - r > w || y + oy + r < 0 || y + oy - r > h) continue;
      const g = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
    }
  }
}

export interface Surface { map: THREE.Texture; bump: THREE.Texture; rough: THREE.Texture }

/** Brushed and handled metal: near white, so the material's own colour shows. */
export function metal(kit: Kit): Surface {
  const map = paint(kit, 512, 512, 11, true, (ctx, w, h, rng) => {
    ctx.fillStyle = '#efe9df';
    ctx.fillRect(0, 0, w, h);
    blotches(ctx, w, h, rng, 60, 70, (r) => (r < 0.6 ? 'rgba(88,58,28,0.16)' : 'rgba(255,250,235,0.2)'));
    blotches(ctx, w, h, rng, 26, 22, () => 'rgba(52,84,70,0.16)');
    for (let i = 0; i < 1500; i += 1) {
      ctx.fillStyle = rng() < 0.5 ? 'rgba(60,40,20,0.07)' : 'rgba(255,255,255,0.09)';
      ctx.fillRect(rng() * w, rng() * h, 30 + rng() * 170, 1);
    }
  });
  const bump = paint(kit, 512, 512, 12, false, (ctx, w, h, rng) => {
    ctx.fillStyle = grey(128);
    ctx.fillRect(0, 0, w, h);
    blotches(ctx, w, h, rng, 50, 40, (r) => grey(r * 255, 0.12));
    for (let i = 0; i < 1800; i += 1) {
      ctx.fillStyle = grey(rng() * 255, 0.12);
      ctx.fillRect(rng() * w, rng() * h, 20 + rng() * 150, 1);
    }
  });
  const rough = paint(kit, 256, 256, 13, false, (ctx, w, h, rng) => {
    ctx.fillStyle = grey(150);
    ctx.fillRect(0, 0, w, h);
    blotches(ctx, w, h, rng, 70, 34, (r) => grey(r < 0.5 ? 70 : 240, 0.22));
  });
  return { map, bump, rough };
}

export function wood(kit: Kit, seed: number, dark: string, light: string): Surface {
  const grain = (ctx: CanvasRenderingContext2D, w: number, h: number, rng: Rng, line: (r: number) => string) => {
    for (let i = 0; i < 420; i += 1) {
      const y = rng() * h;
      const sway = 3 + rng() * 9;
      const turns = 1 + Math.floor(rng() * 2);
      const shift = rng() * Math.PI * 2;
      ctx.strokeStyle = line(rng());
      ctx.lineWidth = 0.6 + rng() * 2.4;
      for (const oy of [-h, 0, h]) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 16) ctx.lineTo(x, y + oy + Math.sin((x / w) * Math.PI * 2 * turns + shift) * sway);
        ctx.stroke();
      }
    }
  };
  const map = paint(kit, 1024, 512, seed, true, (ctx, w, h, rng) => {
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 0.35;
    grain(ctx, w, h, rng, () => dark);
    ctx.globalAlpha = 1;
    blotches(ctx, w, h, rng, 26, 160, (r) => (r < 0.6 ? 'rgba(20,8,2,0.22)' : 'rgba(255,190,120,0.08)'));
  });
  const bump = paint(kit, 1024, 512, seed, false, (ctx, w, h, rng) => {
    ctx.fillStyle = grey(140);
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 0.3;
    grain(ctx, w, h, rng, () => grey(40));
  });
  const rough = paint(kit, 256, 256, seed + 1, false, (ctx, w, h, rng) => {
    ctx.fillStyle = grey(150);
    ctx.fillRect(0, 0, w, h);
    blotches(ctx, w, h, rng, 60, 40, (r) => grey(r < 0.5 ? 90 : 220, 0.3));
  });
  return { map, bump, rough };
}

/** Overlapping plates with a rivet in each, for the fishes' sides. */
export function scales(kit: Kit): { map: THREE.Texture; bump: THREE.Texture } {
  const draw = (relief: boolean): Draw => (ctx, w, h, rng) => {
    ctx.fillStyle = relief ? grey(90) : '#ffffff';
    ctx.fillRect(0, 0, w, h);
    const n = 8;
    const s = w / n;
    for (let row = n + 1; row >= -1; row -= 1) {
      for (let col = -1; col <= n; col += 1) {
        const x = (col + (((row % 2) + 2) % 2) * 0.5) * s;
        const y = row * s;
        const g = ctx.createRadialGradient(x, y, s * 0.1, x, y, s * 0.72);
        if (relief) { g.addColorStop(0, grey(200)); g.addColorStop(0.86, grey(150)); g.addColorStop(1, grey(20)); }
        else { const v = 236 + rng() * 19; g.addColorStop(0, grey(v)); g.addColorStop(0.8, grey(v - 14)); g.addColorStop(1, grey(120)); }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, s * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = relief ? grey(255) : 'rgba(255,240,205,0.9)';
        ctx.beginPath();
        ctx.arc(x, y + s * 0.42, s * 0.08, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };
  return { map: paint(kit, 256, 256, 21, true, draw(false)), bump: paint(kit, 256, 256, 21, false, draw(true)) };
}

export function sand(kit: Kit): { map: THREE.Texture; bump: THREE.Texture } {
  const draw = (relief: boolean): Draw => (ctx, w, h, rng) => {
    ctx.fillStyle = relief ? grey(110) : '#a98b5c';
    ctx.fillRect(0, 0, w, h);
    blotches(ctx, w, h, rng, 40, 50, (r) => (relief ? grey(r * 255, 0.25) : `rgba(${r < 0.5 ? '70,48,22' : '240,214,160'},0.2)`));
    for (let i = 0; i < 5200; i += 1) {
      const v = rng();
      ctx.fillStyle = relief ? grey(v * 255, 0.7) : v < 0.12 ? '#f3d58b' : v < 0.2 ? '#4f8d8f' : v < 0.3 ? '#8a4a2c' : `rgba(${v < 0.65 ? '96,72,40' : '226,200,150'},0.6)`;
      ctx.beginPath();
      ctx.arc(rng() * w, rng() * h, 0.8 + rng() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  return { map: paint(kit, 512, 512, 31, true, draw(false)), bump: paint(kit, 512, 512, 31, false, draw(true)) };
}

/** The enamel badge at the hub of a gear: what it does, as a picture. */
export function badge(kit: Kit, gear: number, enamel: string): THREE.Texture {
  return paint(kit, 256, 256, 41 + gear, true, (ctx, w) => {
    ctx.fillStyle = '#e8c67a';
    ctx.fillRect(0, 0, w, w);
    drawBadge(ctx, 0, 0, w, gear, enamel);
  }, false);
}

/** The same picture at any size, for the row of gears on the label. */
export function drawBadge(ctx: CanvasRenderingContext2D, left: number, top: number, size: number, gear: number, enamel: string): void {
  const w = 256;
  const c = w / 2;
  ctx.save();
  ctx.translate(left, top);
  ctx.scale(size / w, size / w);
  {
    ctx.fillStyle = enamel;
    ctx.beginPath();
    ctx.arc(c, c, c * 0.9, 0, Math.PI * 2);
    ctx.fill();
    const shine = ctx.createLinearGradient(0, 0, 0, w);
    shine.addColorStop(0, 'rgba(255,255,255,0.22)');
    shine.addColorStop(0.55, 'rgba(255,255,255,0)');
    ctx.fillStyle = shine;
    ctx.beginPath();
    ctx.arc(c, c, c * 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff3d6';
    ctx.fillStyle = '#fff3d6';
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const fish = (x: number, y: number, s: number) => {
      ctx.beginPath();
      ctx.ellipse(x, y, s, s * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x - s * 0.7, y);
      ctx.lineTo(x - s * 1.6, y - s * 0.6);
      ctx.lineTo(x - s * 1.6, y + s * 0.6);
      ctx.closePath();
      ctx.fill();
    };
    if (gear === 0) {
      ctx.beginPath();
      ctx.ellipse(c, c, 72, 34, 0, 0.5, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(c + 40, c - 50); ctx.lineTo(c + 78, c - 14); ctx.lineTo(c + 30, c - 6);
      ctx.fill();
    } else if (gear === 1) {
      for (const r of [68, 34]) { ctx.beginPath(); ctx.arc(c, c, r, 0, Math.PI * 2); ctx.stroke(); }
    } else if (gear === 2) {
      ctx.beginPath();
      for (let i = 0; i <= 64; i += 1) {
        const t = (i / 64) * Math.PI * 2;
        ctx.lineTo(c + Math.sin(t) * 78, c + Math.sin(t * 2) * 40);
      }
      ctx.closePath();
      ctx.stroke();
    } else if (gear === 3) {
      for (const x of [-50, 0, 50]) { ctx.beginPath(); ctx.moveTo(c + x - 22, c - 50); ctx.lineTo(c + x + 22, c); ctx.lineTo(c + x - 22, c + 50); ctx.stroke(); }
    } else {
      fish(c + 14, c - 34, 40);
      ctx.save();
      ctx.globalAlpha = 0.55;
      fish(c + 14, c + 44, 40);
      ctx.restore();
      ctx.fillStyle = enamel;
      ctx.beginPath(); ctx.arc(c + 32, c - 26, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(c + 32, c + 36, 6, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

/** Shelves of books, painted already out of focus. */
export function shelves(kit: Kit): THREE.Texture {
  return paint(kit, 1024, 512, 51, true, (ctx, w, h, rng) => {
    ctx.fillStyle = '#1a0f09';
    ctx.fillRect(0, 0, w, h);
    const inks = ['#5e2a1c', '#33442f', '#24364a', '#6b4c22', '#472236', '#7a6540', '#2d2a28', '#1f4a4a'];
    const rows = 4;
    const rowH = h / rows;
    for (let row = 0; row < rows; row += 1) {
      let x = 0;
      const floor = (row + 1) * rowH - 12;
      while (x < w) {
        if (rng() < 0.05) { x += 20 + rng() * 40; continue; }
        const bw = 9 + rng() * 20;
        const bh = rowH * (0.6 + rng() * 0.24);
        ctx.fillStyle = inks[Math.floor(rng() * inks.length)];
        ctx.fillRect(x, floor - bh, bw - 1, bh);
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(x + bw - 4, floor - bh, 3, bh);
        ctx.fillStyle = 'rgba(232,190,110,0.55)';
        if (rng() < 0.7) { ctx.fillRect(x + 2, floor - bh * 0.84, bw - 5, 2); ctx.fillRect(x + 2, floor - bh * 0.2, bw - 5, 2); }
        x += bw;
      }
      ctx.fillStyle = '#3d2413';
      ctx.fillRect(0, floor, w, 12);
      ctx.fillStyle = 'rgba(255,200,130,0.12)';
      ctx.fillRect(0, floor, w, 2);
    }
    for (let i = 0; i < 5; i += 1) { ctx.fillStyle = '#2f1b0e'; ctx.fillRect((i / 4) * w - 9, 0, 18, h); }
    // Soften it by drawing it over itself, a little to each side.
    ctx.globalAlpha = 0.16;
    for (let pass = 0; pass < 14; pass += 1) {
      const a = (pass / 14) * Math.PI * 2;
      ctx.drawImage(ctx.canvas, Math.cos(a) * 3.4, Math.sin(a) * 3.4);
    }
  });
}

/** A round soft spot, white on clear. */
export function glow(kit: Kit): THREE.Texture {
  return paint(kit, 128, 128, 61, true, (ctx, w) => {
    const g = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.36)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, w);
  }, false);
}

/** The maker's drawing of a fish, on the desk beside the tank. */
export function blueprint(kit: Kit): THREE.Texture {
  return paint(kit, 512, 384, 71, true, (ctx, w, h, rng) => {
    ctx.fillStyle = '#d9c69c';
    ctx.fillRect(0, 0, w, h);
    blotches(ctx, w, h, rng, 30, 80, (r) => (r < 0.5 ? 'rgba(120,80,30,0.14)' : 'rgba(255,245,210,0.2)'));
    ctx.strokeStyle = 'rgba(60,40,26,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(220, 170, 120, 62, 0, 0, Math.PI * 2); ctx.stroke();
    for (const x of [150, 200, 250, 300]) { ctx.beginPath(); ctx.ellipse(x, 170, 10, 50 - Math.abs(x - 215) * 0.32, 0, 0, Math.PI * 2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(338, 170); ctx.lineTo(420, 110); ctx.lineTo(402, 170); ctx.lineTo(420, 230); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(136, 154, 10, 0, Math.PI * 2); ctx.stroke();
    for (const [x, y, r] of [[90, 310, 34], [152, 322, 22], [430, 310, 40]]) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, r * 0.3, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 12; i += 1) { const a = (i / 12) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6)); ctx.stroke(); }
    }
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 7; i += 1) { ctx.beginPath(); for (let x = 210; x < 370 - (i % 3) * 24; x += 5) ctx.lineTo(x, 288 + i * 11 + rng() * 4); ctx.stroke(); }
  }, false);
}

/** The window at the back of the room: a moon over rooftops, painted out of focus. */
export function nightWindow(kit: Kit): THREE.Texture {
  return paint(kit, 512, 768, 81, true, (ctx, w, h, rng) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#16233f');
    g.addColorStop(0.6, '#2c456c');
    g.addColorStop(1, '#58708c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i += 1) {
      ctx.fillStyle = `rgba(226,236,255,${0.25 + rng() * 0.7})`;
      ctx.beginPath();
      ctx.arc(rng() * w, rng() * h * 0.72, 0.8 + rng() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    const moon = ctx.createRadialGradient(438, 392, 8, 438, 392, 190);
    moon.addColorStop(0, 'rgba(228,224,212,1)');
    moon.addColorStop(0.24, 'rgba(214,212,204,1)');
    moon.addColorStop(0.27, 'rgba(176,196,226,0.42)');
    moon.addColorStop(1, 'rgba(150,180,226,0)');
    ctx.fillStyle = moon;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(170,176,186,0.35)';
    for (const [x, y, r] of [[424, 380, 12], [454, 404, 9], [444, 372, 6]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
    // Thin cloud across it.
    ctx.fillStyle = 'rgba(120,146,184,0.3)';
    for (const [x, y, wide] of [[372, 428, 150], [470, 442, 110], [120, 300, 170]]) { ctx.beginPath(); ctx.ellipse(x, y, wide, 9, 0, 0, Math.PI * 2); ctx.fill(); }
    // Roofs, two rows deep, with a few lit windows.
    for (const [base, color, lamps] of [[610, '#22344e', 0], [660, '#0f1826', 0.5]] as Array<[number, string, number]>) {
      let x = -20;
      while (x < w) {
        const wide = 60 + rng() * 70;
        const up = base - rng() * 60;
        ctx.fillStyle = color;
        ctx.fillRect(x, up, wide, h - up);
        ctx.beginPath(); ctx.moveTo(x - 6, up); ctx.lineTo(x + wide / 2, up - 34 - rng() * 22); ctx.lineTo(x + wide + 6, up); ctx.fill();
        ctx.fillRect(x + wide * 0.68, up - 50, 12, 50);
        if (rng() < lamps) { ctx.fillStyle = 'rgba(255,190,96,0.95)'; ctx.fillRect(x + wide * 0.3, up + 18, 12, 16); if (rng() < 0.6) ctx.fillRect(x + wide * 0.3 + 18, up + 18, 12, 16); }
        x += wide;
      }
    }
    // Out of focus, then the bars, which are nearer.
    ctx.globalAlpha = 0.22;
    for (let pass = 0; pass < 10; pass += 1) { const a = (pass / 10) * Math.PI * 2; ctx.drawImage(ctx.canvas, Math.cos(a) * 3, Math.sin(a) * 3); }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#120b07';
    for (const x of [0, w / 2 - 11, w - 22]) ctx.fillRect(x, 0, 22, h);
    for (const y of [0, h / 3 - 10, (h / 3) * 2 - 10, h - 24]) ctx.fillRect(0, y, w, 22);
    ctx.fillStyle = 'rgba(255,190,120,0.16)';
    for (const y of [h / 3 - 10, (h / 3) * 2 - 10]) ctx.fillRect(0, y, w, 4);
    for (const x of [0, w / 2 - 11]) ctx.fillRect(x, 0, 4, h);
  }, false);
}
