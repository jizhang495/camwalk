import type { Kit } from '../kit'

export const iron = 'enamel:#353839'
export const limestone = 'stone:#eddfc0'

// Glazing bars and joints have very little depth. Keep the reveal, frame and
// sill solid and lay these fine lines on the glass in the plane of the wall.
export function strip(k: Kit, x: number, y: number, z: number, w: number, h: number, paint: string) {
  const l = x - w / 2,
    r = x + w / 2
  const b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], paint)
  k.tri([l, b, z], [r, t, z], [l, t, z], paint)
}

export function factoryLight(
  k: Kit,
  x: number,
  base: number,
  w: number,
  h: number,
  across: number,
  up: number,
  frame = iron,
  pane = 'glass:#626d70'
) {
  const y = base + h / 2
  k.box(x, y, 0.025, w, h, 0.13, frame)
  strip(k, x, y, 0.1, w - 0.096, h - 0.1, pane)
  for (let i = 1; i < across; i++)
    strip(k, x + w * (i / across - 0.5), y, 0.108, i % 2 ? 0.031 : 0.053, h, frame)
  for (let j = 1; j < up; j++) strip(k, x, base + (h * j) / up, 0.112, w, 0.031, frame)
  k.box(x, base - 0.035, 0.067, w + 0.15, 0.07, 0.216, 'stone:#a49d8b')
}

export function downpipe(k: Kit, x: number, h: number, finish = iron) {
  k.cyl(x, h / 2, 0.125, 0.058, 0.058, h, finish, 8)
  k.box(x, h - 0.14, 0.123, 0.23, 0.23, 0.23, finish)
  for (let y = 0.74; y < h - 0.45; y += 3.18) k.box(x, y, 0.088, 0.202, 0.073, 0.217, finish)
}

// Linked lights in a single dressed reveal. Rayleigh has small leaded panes
// and a high transom. Hopkinson has fewer bars and different head heights.
export function stoneLights(
  k: Kit,
  x: number,
  base: number,
  w: number,
  h: number,
  n: number,
  transoms: number[],
  rows: number,
  stone = limestone,
  lead = '#837867'
) {
  const y = base + h / 2
  k.box(x, y, 0.03, w + 0.26, h + 0.25, 0.093, stone)
  strip(k, x, y, 0.096, w, h, 'enamel:#48433c')
  strip(k, x, y, 0.113, w - 0.084, h - 0.084, 'glass:#626864')
  for (let i = 0; i < n; i++) {
    const left = x + w * (i / n - 0.5)
    strip(k, left + w / (2 * n), y, 0.122, 0.022, h - 0.048, lead)
    if (i) k.box(left, y, 0.132, 0.107, h + 0.034, 0.129, stone)
  }
  for (let i = 1; i < rows; i++) strip(k, x, base + (h * i) / rows, 0.124, w - 0.038, 0.023, lead)
  for (const t of transoms) k.box(x, base + h * t, 0.136, w + 0.01, 0.101, 0.143, stone)
  k.box(x, base - 0.047, 0.088, w + 0.27, 0.109, 0.239, stone)
}
