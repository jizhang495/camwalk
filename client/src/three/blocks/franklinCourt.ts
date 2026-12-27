import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'

// MJP's northern residences and the nursery in the gap. Keep the dark trim
// and cream ground storey in step with Fawcett Court across the nursery.
export const steel = 'metal:#303336'
export const frame = 'metal:#24272b'
const boards = ['#534139', '#483932', '#5a4840', '#574237', '#4b403b', '#423631', '#52453e']

export function panel(
  k: Kit,
  x: number,
  sill: number,
  z: number,
  width: number,
  height: number,
  finish: string
) {
  const l = x - width / 2,
    r = x + width / 2
  sheet(
    k,
    [
      [l, sill, z],
      [r, sill, z],
      [r, sill + height, z],
      [l, sill + height, z],
    ],
    finish
  )
}

// A single run of vertical boarding behind the floor bands. Leave an open
// joint every few widths. Flat coloured faces cost two triangles per board.
export function cladding(k: Kit, width: number, base: number, top: number, seed: number) {
  k.box(0, (base + top) / 2, -0.12, width, top - base, 0.24, '#342b26')
  let x = -width / 2
  for (let i = seed; x < width / 2 - 0.01; i++) {
    const w = Math.min(width / 2 - x, 0.19 + ((i * 11) % 15) * 0.012)
    const visible = w - (i % 4 === 0 ? 0.017 : 0)
    if (visible > 0.005)
      panel(
        k,
        x + visible / 2,
        base,
        0.012,
        visible,
        top - base,
        boards[(i * i + 3 * i + Math.floor(i / 4)) % boards.length]
      )
    x += w
  }
  k.box(0, top - 0.045, -0.06, width + 0.09, 0.15, 0.29, steel)
  k.box(0, base + 0.055, 0.01, width + 0.04, 0.11, 0.12, frame)
}

// The residential windows have small opening lights beside larger panes.
// A blind can drop part way down one pane without covering the other.
export function light(
  k: Kit,
  x: number,
  sill: number,
  width: number,
  split: number,
  box: boolean,
  seed: number
) {
  const h = width < 0.65 ? 1.17 : 1.35
  const d = box ? 0.135 : 0.072
  k.box(x, sill + h / 2, d / 2, width, h, d, frame)
  const post = x + width * split
  const panes = width < 0.65 ? [x - width / 2, x + width / 2] : [x - width / 2, post, x + width / 2]
  for (let i = 1; i < panes.length; i++) {
    const c = (panes[i - 1] + panes[i]) / 2,
      w = panes[i] - panes[i - 1] - 0.105
    const closed = (seed + i * 3) % 9
    panel(k, c, sill + 0.065, d + 0.012, w, h - 0.13, closed % 2 ? 'glass:#51616c' : 'glass:#435461')
    if (closed < 5) {
      const drop = (h - 0.13) * [1, 0.88, 0.63, 0.33, 0.5][closed]
      panel(k, c, sill + h - 0.065 - drop, d + 0.024, w, drop, closed === 4 ? 'glass:#aab2ad' : 'glass:#994855')
    }
  }
  if (!box) return
  for (const side of [-1, 1])
    k.box(x + side * (width / 2 - 0.03), sill + h / 2, d + 0.039, 0.06, h, 0.078, steel)
  k.box(x, sill - 0.17, d - 0.02, width, 0.39, 0.12, frame)
  panel(k, x, sill - 0.305, d + 0.053, width - 0.16, 0.215, 'glass:#41494d')
}

// Glass and metal set within cream blockwork. x is the centre of the
// opening and z is the depth of the front of the surrounding wall.
export function screen(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  lights: number,
  door = -1
) {
  k.box(x, y + h / 2, z + 0.025, w, h, 0.065, frame)
  const pitch = w / lights
  for (let i = 0; i < lights; i++) {
    const c = x + (i - (lights - 1) / 2) * pitch
    panel(
      k,
      c,
      y + 0.065,
      z + 0.069,
      pitch - 0.085,
      h - 0.13,
      i === door ? 'glass:#354650' : i % 2 ? 'glass:#62727b' : 'glass:#4c5e69'
    )
    if (i === door) {
      k.box(c, y + 0.14, z + 0.083, pitch - 0.08, 0.19, 0.025, 'metal:#737a7b')
      k.box(c + pitch * 0.33, y + 1.05, z + 0.11, 0.036, 0.48, 0.088, 'metal:#c2c4c1')
    }
  }
  // Start the steel jambs at the face of the frame so the side faces meet cleanly.
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.032), y + h / 2, z + 0.082, 0.064, h, 0.049, steel)
  k.box(x, y + 0.015, z + 0.055, w + 0.04, 0.07, 0.175, steel)
}
