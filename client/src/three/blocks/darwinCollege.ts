import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

export const stock = 'stock:#dfd2b6'
export const gault = 'stock:#cfc3ae'
export const stone = 'stone:#dfd6c0'
export const sash = '#f1eee3'
export const iron = 'enamel:#2c302f'
export const slate = 'slate:#858993'
export const tile = 'slate:#b16d4c'
export const lead = 'metal:#83898e'

export function between(a: Vec2, b: Vec2, f = 0.5): Vec2 {
  return [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])]
}

// These buildings turn several times along the mill pond. Keep the actual
// waterline and set profiles in metres from the centre of each straight.
export function edge(k: Kit, a: Vec2, b: Vec2, draw: (w: number) => void) {
  const [x, z] = between(a, b)
  k.at(x, 0, z, Math.atan2(a[1] - b[1], b[0] - a[0]), () => draw(Math.hypot(b[0] - a[0], b[1] - a[1])))
}

export function wall(k: Kit, w: number, top: number, finish = stock, base = -1.3) {
  k.box(0, (base + top) / 2, -0.11, w + 0.018, top - base, 0.22, finish)
}

// Heights along each eave are level. Run the tile courses parallel to it,
// including the hips and valleys at the meeting of the two Granary ranges.
export function pitch(k: Kit, a: Vec2, b: Vec2, eave: number, l: Vec2, r: Vec2, top: number, finish: string) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const dx = (b[0] - a[0]) / w,
    dz = (b[1] - a[1]) / w
  const uv = ([x, z]: Vec2): Vec2 => [
    (x - a[0]) * dx + (z - a[1]) * dz,
    Math.hypot(top - eave, (z - a[1]) * dx - (x - a[0]) * dz),
  ]
  const p: [number, number, number] = [a[0], eave, a[1]]
  const q: [number, number, number] = [r[0], top, r[1]]
  k.tri(p, [b[0], eave, b[1]], q, finish, [[0, 0], [w, 0], uv(r)])
  if (l !== r) k.tri(p, q, [l[0], top, l[1]], finish, [[0, 0], uv(r), uv(l)])
}

// Coplanar thin glazing bars and balcony slats need only their outer faces.
// The deeper meeting rails and perimeter joinery still catch the light.
export function strip(k: Kit, x: number, y: number, z: number, w: number, h: number, colour: string) {
  const a = x - w / 2,
    b = x + w / 2,
    c = y - h / 2,
    d = y + h / 2
  k.tri([a, c, z], [b, c, z], [b, d, z], colour)
  k.tri([a, c, z], [b, d, z], [a, d, z], colour)
}

export function light(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  glass = 'glass:#42515b'
) {
  k.box(x, y, 0.016, w + 0.11, h + 0.09, 0.04, '#575347')
  k.box(x, y, 0.041, w, h, 0.042, sash)
  k.box(x, y, 0.065, w - 0.126, h - 0.13, 0.014, glass)
  for (let i = 1; i < cols; i++)
    strip(k, x + (w - 0.12) * (i / cols - 0.5), y, 0.077, cols === 2 ? 0.064 : 0.03, h - 0.095, sash)
  for (let i = 1; i < rows; i++) {
    const rail = y + (h - 0.12) * (i / rows - 0.5)
    if (i * 2 === rows) k.box(x, rail, 0.081, w - 0.064, 0.06, 0.038, sash)
    else strip(k, x, rail, 0.079, w - 0.1, 0.026, sash)
  }
  k.box(x, y - h / 2 - 0.051, 0.06, w + 0.23, 0.097, 0.19, stone)
}

export function tie(k: Kit, x: number, y: number, size = 0.37) {
  for (const turn of [-1, 1]) k.box(x, y, 0.045, 0.052, size, 0.04, iron, 0, 0, (turn * Math.PI) / 4)
  k.box(x, y, 0.073, 0.098, 0.098, 0.047, iron)
}

export function downpipe(k: Kit, x: number, top: number, bottom = 0.1) {
  k.box(x, (top + bottom) / 2, 0.077, 0.092, top - bottom, 0.087, iron)
  for (const y of [bottom + 0.43, top - 0.2]) k.box(x, y, 0.073, 0.138, 0.069, 0.15, iron)
}

export function stack(k: Kit, x: number, z: number, top: number, count: number) {
  const w = 0.33 * count + 0.27
  k.box(x, top - 1.49, z, w, 2.98, 0.67, stock)
  k.box(x, top - 0.22, z, w + 0.12, 0.125, 0.77, gault)
  k.box(x, top, z, w + 0.095, 0.1, 0.74, stone)
  for (let i = 0; i < count; i++)
    k.cyl(x + (i - (count - 1) / 2) * 0.34, top + 0.31, z, 0.11, 0.135, 0.54, '#b36d4e', 8)
}

// Shallow arches over the Granary casements and the deeper blocked arcade
// on Silver Street share a projecting outer ring and a dark soffit.
export function arch(k: Kit, x: number, y: number, w: number, rise: number, depth = 0.14) {
  const segments = rise > 0.5 ? 12 : 6
  for (let i = 0; i < segments; i++) {
    const point = (j: number, r: number, z: number): [number, number, number] => {
      const a = Math.PI * (1 - j / segments)
      return [x + (w / 2 + r) * Math.cos(a), y + (rise + r) * Math.sin(a), z]
    }
    const a = point(i, 0, 0.094),
      b = point(i + 1, 0, 0.094)
    const c = point(i + 1, depth, 0.097),
      d = point(i, depth, 0.097)
    const e = point(i, 0, 0.011),
      f = point(i + 1, 0, 0.011)
    const tint = i % 2 ? '#bfac8e' : '#ccb99c'
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
    k.tri(e, f, b, '#655646')
    k.tri(e, b, a, '#655646')
  }
}

export function granaryDoor(k: Kit, x: number, bottom: number, width: number, height: number) {
  k.box(x, bottom + height / 2, 0.021, width + 0.153, height + 0.128, 0.085, '#544b40')
  k.box(x, bottom + height / 2, 0.079, width, height, 0.092, sash)
  for (const side of [-1, 1])
    for (const f of [0.246, 0.724])
      k.box(
        x + side * width * 0.221,
        bottom + f * height,
        0.129,
        width * 0.361,
        height * 0.397,
        0.039,
        '#dfded4'
      )
  k.ball(x - width * 0.36, bottom + 1.087, 0.151, 0.046, 0.046, 0.052, iron)
  k.box(x, bottom, 0.054, width + 0.204, 0.127, 0.274, stone)
}

export function quay(k: Kit, w: number) {
  k.box(0, -0.472, -0.032, w + 0.037, 0.241, 0.321, 'stone:#c1b394')
  k.box(0, -0.091, 0.043, 0.157, 0.164, 0.08, iron)
}
