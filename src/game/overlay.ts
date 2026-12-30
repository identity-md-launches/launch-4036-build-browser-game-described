// The one thing drawn over the view: a small label by the finger that says
// what it is on and what a press does. It keeps to the room the kit reports.
import type { HudLayout } from '../platform/kit/types';

export interface Label { title: string; hint: string }

const TITLE = '600 15px system-ui, -apple-system, Segoe UI, sans-serif';
const HINT = '500 13px system-ui, -apple-system, Segoe UI, sans-serif';

export class Overlay {
  private shown = 0;
  private last: Label = { title: '', hint: '' };

  constructor(private readonly canvas: HTMLCanvasElement) {}

  clear(): void {
    const ctx = this.canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.shown = 0;
  }

  /** `reach` is the size of the ring the label must stay clear of. */
  draw(dt: number, layout: HudLayout, x: number, y: number, reach: number, label: Label | null): void {
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    if (label) this.last = label;
    this.shown += ((label ? 1 : 0) - this.shown) * (1 - Math.exp(-dt * 14));
    if (this.shown < 0.03) return;
    const { free } = layout;
    const { title, hint } = this.last;
    ctx.font = TITLE;
    let wide = ctx.measureText(title).width;
    ctx.font = HINT;
    if (hint) wide = Math.max(wide, ctx.measureText(hint).width);
    const w = Math.ceil(wide) + 24;
    const h = hint ? 46 : 30;
    const margin = 8;
    if (free.right - free.left < w + margin * 2 || free.bottom - free.top < h + margin * 2) return;
    let left = x - w / 2;
    // Above the ring; below it where there is no room above.
    let top = y - reach - h - 8;
    if (top < free.top + margin) top = y + reach + 8;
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
    ctx.restore();
  }
}
