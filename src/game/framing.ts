// Where the camera stands. It never leaves the front of the desk: it only
// picks a distance and a shift that put the whole aquarium in the part of the
// view the kit's own pieces leave, whatever the shape of the screen.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';

/** What must be in view, on the plane of the front glass. */
const WIDE = { left: -4.15, right: 4.15, bottom: -0.3, top: 7.0 };
const PLANE = 1.7;
const EYE_Y = 5.1;
const LOOK_Y = 3.35;

export interface Frame { left: number; top: number; right: number; bottom: number }

/** The part of the view to fill while playing. */
export function playFrame(layout: HudLayout): Frame {
  const { width, height, inset, free, shape } = layout;
  if (shape === 'upright') return { left: inset.left + 6, right: width - inset.right - 6, top: Math.max(free.top, inset.top) + 8, bottom: free.bottom - 6 };
  if (shape === 'short') return { left: inset.left, right: (layout.actions ? layout.actions.left : width - inset.right) - 6, top: inset.top + 2, bottom: layout.meters ? layout.meters.top : height - inset.bottom - 2 };
  return { left: inset.left + 10, right: (layout.actions ? layout.actions.left : width - inset.right) - 10, top: inset.top + 6, bottom: height - inset.bottom - 88 };
}

/** The part to fill behind the title and other screens, clear of the kit's card. */
export function titleFrame(layout: HudLayout): Frame {
  const { width, height, shape } = layout;
  if (shape === 'upright') return { left: 10, right: width - 10, top: 6, bottom: height * 0.27 };
  const card = Math.min(460, width * 0.62) + Math.max(16, Math.min(64, width * 0.05));
  return width - card > 260 ? { left: card + 10, right: width - 8, top: 6, bottom: height - 20 } : { left: 0, right: width, top: 0, bottom: height };
}

export class Eye {
  readonly camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.5, 80);
  /** How far back it stands: further on a narrow screen. */
  distance = 16;
  /** Pixels to a unit at the front glass. */
  scale = 80;
  private readonly frame: Frame = { left: 0, top: 0, right: 0, bottom: 0 };
  private swayX = 0;
  private swayY = 0;
  private set = false;

  /** Moves toward `to`; `leanX` and `leanY`, -1 to 1, let the player peer round the glass. */
  update(dt: number, layout: HudLayout, to: Frame, leanX: number, leanY: number): void {
    const { width, height } = layout;
    const ease = this.set ? 1 - Math.exp(-dt * 5) : 1;
    this.set = true;
    this.frame.left += (to.left - this.frame.left) * ease;
    this.frame.right += (to.right - this.frame.right) * ease;
    this.frame.top += (to.top - this.frame.top) * ease;
    this.frame.bottom += (to.bottom - this.frame.bottom) * ease;
    this.swayX += (leanX - this.swayX) * (1 - Math.exp(-dt * 2.5));
    this.swayY += (leanY - this.swayY) * (1 - Math.exp(-dt * 2.5));

    const tall = WIDE.top - WIDE.bottom;
    const wide = WIDE.right - WIDE.left;
    const roomW = Math.max(60, this.frame.right - this.frame.left);
    const roomH = Math.max(60, this.frame.bottom - this.frame.top);
    this.scale = Math.min(roomW / wide, roomH / tall);
    this.distance = height / (2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.scale);
    // On a phone on its side the machine stands next to the buttons, clear of the meters in the other corner.
    const spare = roomW - wide * this.scale;
    const lean = layout.shape === 'short' && layout.actions ? spare * 0.46 : 0;
    const atX = (this.frame.left + this.frame.right) / 2 + lean;
    const atY = this.frame.bottom - (roomH - tall * this.scale) / 2 - (LOOK_Y - WIDE.bottom) * this.scale;

    this.camera.position.set(this.swayX * 1.5, EYE_Y + this.swayY * 0.6, PLANE + this.distance);
    this.camera.lookAt(0, LOOK_Y, PLANE);
    this.camera.setViewOffset(width, height, width / 2 - atX, height / 2 - atY, width, height);
    this.camera.updateMatrixWorld();
  }

  /** Forget where the last frame was, after the view turns. */
  snap(): void { this.set = false; }
}
