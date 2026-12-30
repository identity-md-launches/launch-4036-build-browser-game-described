// The one thing drawn over the view: a small label by the finger that says
// what it is on and what a press does. On a gear it also shows all five, so
// the player can see which one the next press brings. It keeps to the room
// the kit reports.
import type { HudLayout } from '../platform/kit/types';
import { GEARS } from './machine';
import { drawBadge } from './textures';

export interface Label { title: string; hint: string; /** The gear in this place, to show the row of gears. */ gear?: number }

const TITLE = '600 15px system-ui, -apple-system, Segoe UI, sans-serif';
const HINT = '500 13px system-ui, -apple-system, Segoe UI, sans-serif';
const BADGE = 26;
const GAP = 8;
const ROW = GEARS.length * BADGE + (GEARS.length - 1) * GAP;

export class Overlay {
  private shown = 0;
  private last: Label = { title: '', hint: '' };
  /** Where the mark under the row of gears is, sliding from one to the next. */
  private mark = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {}

  clear(): void {
    const ctx = this.canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.shown = 0;
  }

  /** `reach` is what the label must stay clear of round the finger; `lift` is how much higher it would like to be, off the water. */
  draw(dt: number, layout: HudLayout, x: number, y: number, reach: number, lift: number, label: Label | null): void {
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (label) this.last = label;
    this.shown += ((label ? 1 : 0) - this.shown) * (1 - Math.exp(-dt * 14));
    if (this.shown < 0.03) return;
    const { free } = layout;
    const { title, hint, gear } = this.last;
    ctx.font = TITLE;
    let wide = ctx.measureText(title).width;
    ctx.font = HINT;
    if (hint) wide = Math.max(wide, ctx.measureText(hint).width);
    const margin = 8;
    const words = hint ? 46 : 30;
    // The row is left out where there is no room for it; the words come first.
    const row = gear !== undefined && free.right - free.left >= ROW + 24 + margin * 2 && free.bottom - free.top >= words + BADGE + 14 + margin * 2;
    if (row) wide = Math.max(wide, ROW);
    const w = Math.ceil(wide) + 24;
    const h = words + (row ? BADGE + 14 : 0);
    if (free.right - free.left < w + margin * 2 || free.bottom - free.top < h + margin * 2) return;
    let left = x - w / 2;
    // Above the ring; below it where there is no room above.
    let top = Math.min(y - reach - h - 8, Math.max(free.top + margin, y - reach - h - 8 - lift));
    if (top < free.top + margin) top = free.top + margin + h < y - 10 && lift > 0 ? free.top + margin : y + reach + 8;
    left = Math.min(free.right - margin - w, Math.max(free.left + margin, left));
    top = Math.min(free.bottom - margin - h, Math.max(free.top + margin, top));
    ctx.save();
    ctx.globalAlpha = this.shown;
    ctx.fillStyle = 'rgba(24, 15, 9, 0.86)';
    ctx.beginPath();
    ctx.roundRect(left, top, w, h, 8);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff1d6';
    ctx.font = TITLE;
    ctx.fillText(title, left + w / 2, top + 16);
    if (hint) {
      ctx.fillStyle = '#e2c796';
      ctx.font = HINT;
      ctx.fillText(hint, left + w / 2, top + 33);
    }
    if (row && gear !== undefined) {
      const from = left + (w - ROW) / 2;
      const line = top + words + 2;
      this.mark += (gear - this.mark) * (1 - Math.exp(-dt * 20));
      GEARS.forEach((info, i) => {
        ctx.globalAlpha = this.shown * (i === gear ? 1 : 0.5);
        drawBadge(ctx, from + i * (BADGE + GAP), line, BADGE, i, info.enamel);
      });
      ctx.globalAlpha = this.shown;
      ctx.strokeStyle = '#fff1d6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(from + this.mark * (BADGE + GAP) + BADGE / 2, line + BADGE / 2, BADGE / 2 + 2.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
}
