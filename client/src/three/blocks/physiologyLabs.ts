import type { Kit } from '../kit'

export const chalk = '#e6e7dc'
export const glass = 'glass:#495c68'
export const stone = 'portland:#dcc59d'
export const iron = 'enamel:#302f36'

// Wall-space rectangles for fine metal subdivisions. A whole light shares
// one reflective pane, even on the long steel-framed laboratory elevations.
export function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, color: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], color)
  k.tri([l, b, z], [r, t, z], [l, t, z], color)
}

type Frame = {
  paint?: string
  pane?: string
  surround?: string
  sill?: string
}

export function light(
  k: Kit,
  x: number,
  base: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  { paint = chalk, pane = glass, surround, sill }: Frame = {}
) {
  const y = base + h / 2
  if (surround) {
    k.box(x, y, 0.038, w + 0.29, h + 0.32, 0.098, surround)
    panel(k, x, y, 0.099, w + 0.09, h + 0.1, '#53453b')
  } else panel(k, x, y, 0.018, w + 0.12, h + 0.14, '#433832')
  const z = surround ? 0.115 : 0.069
  k.box(x, y, z / 2, w, h, z, paint)
  panel(k, x, y, z + 0.009, w - 0.11, h - 0.12, pane)
  for (let i = 1; i < cols; i++) {
    panel(k, x + w * (i / cols - 0.5), y, z + 0.021, i * 2 === cols ? 0.059 : 0.032, h - 0.04, paint)
  }
  for (let i = 1; i < rows; i++) {
    panel(k, x, base + (h * i) / rows, z + 0.016, w - 0.05, i * 2 === rows ? 0.06 : 0.032, paint)
  }
  if (sill) k.box(x, base - 0.073, 0.077, w + 0.34, 0.143, 0.195, sill)
}

// Radial crown and projecting eyebrow. The round and flattened arches
// on the east side of Downing Site have very different springing heights.
export function fan(
  k: Kit,
  x: number,
  y: number,
  w: number,
  rise: number,
  trim: string,
  spokes = 4,
  paint = chalk
) {
  const r = w / 2,
    n = rise > 0.48 ? 10 : 6
  function p(i: number, delta: number, z: number): [number, number, number] {
    const t = (Math.PI * i) / n
    return [x + (r + delta) * Math.cos(t), y + (rise + delta) * Math.sin(t), z]
  }
  let arc = 0
  for (let i = 0; i < n; i++) {
    const a = p(i, 0, 0.112),
      b = p(i + 1, 0, 0.112),
      c = p(i, 0.146, 0.112),
      d = p(i + 1, 0.146, 0.112)
    k.tri(a, c, d, trim)
    k.tri(a, d, b, trim)
    k.tri([x, y, 0.049], p(i, 0, 0.049), p(i + 1, 0, 0.049), glass)
    k.tri(a, b, p(i + 1, -0.045, 0.112), paint)
    k.tri(a, p(i + 1, -0.045, 0.112), p(i, -0.045, 0.112), paint)
    k.tri(p(i, 0, 0.049), a, b, '#625043')
    k.tri(p(i, 0, 0.049), b, p(i + 1, 0, 0.049), '#625043')
    // Unwrap the outer return by distance along the arch and depth from the wall.
    const next = arc + Math.hypot(d[0] - c[0], d[1] - c[1])
    k.tri(c, p(i, 0.146, 0), p(i + 1, 0.146, 0), trim, [
      [arc, c[2]],
      [arc, 0],
      [next, 0],
    ])
    k.tri(c, p(i + 1, 0.146, 0), d, trim, [
      [arc, c[2]],
      [next, 0],
      [next, d[2]],
    ])
    arc = next
  }
  for (let i = 1; i < spokes; i++) {
    const t = (Math.PI * i) / spokes
    const dx = Math.cos(t) * r,
      dy = Math.sin(t) * rise
    k.box(x + dx / 2, y + dy / 2, 0.081, Math.hypot(dx, dy), 0.035, 0.034, paint, 0, 0, Math.atan2(dy, dx))
  }
  k.box(x, y, 0.078, w, 0.071, 0.057, paint)
}

export function pairedDoor(
  k: Kit,
  x: number,
  base: number,
  w: number,
  h: number,
  color: string,
  glazingHeight: number
) {
  k.box(x, base + h / 2, 0.041, w + 0.18, h + 0.15, 0.113, '#332e2c')
  for (const s of [-1, 1]) {
    const cx = x + (s * w) / 4
    k.box(cx, base + h / 2, 0.09, w / 2 - 0.017, h, 0.057, color)
    panel(k, cx, base + h - 0.15 - glazingHeight / 2, 0.133, w / 2 - 0.23, glazingHeight, glass)
    const bottom = h - 0.43 - glazingHeight
    if (bottom > 0.12) {
      panel(k, cx, base + 0.14 + bottom / 2, 0.141, w / 2 - 0.24, bottom, '#352e2c')
      panel(k, cx, base + 0.14 + bottom / 2, 0.15, w / 2 - 0.32, bottom - 0.085, color)
    }
    k.box(x + s * 0.084, base + 1.03, 0.161, 0.032, 0.25, 0.053, 'metal:#dbc48c')
  }
  k.box(x, base + 0.025, 0.096, w + 0.28, 0.091, 0.247, 'stone:#aba38e')
}
