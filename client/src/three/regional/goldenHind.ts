import type { Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { sheet } from './placeParts'
import { arch, lattice, ribbon, segment, spandrel } from './regentShopParts'

// Brick and stone detail of the two public elevations, 355 Milton Road.
// Greene King, second close view of the beer garden, accessed December 2026.
// https://www.greeneking.co.uk/pubs/cambridgeshire/golden-hind
export const brick = 'brick:#a8785f',
  stone = 'stone:#c4bfae',
  clay = 'agedClay:#645349',
  green = 'enamel:#0a463f',
  lead = 'metal:#302d2c'
const cope = 'stone:#a89a82',
  white = '#efe8da',
  deep = '#6a5b4a'

// The upper lights have close leadwork. Below the transom the room can be
// seen through the larger panes, with one sheet of glass behind the mullions.
export function lights(k: Kit, o: Opening, count: number, upstairs = false) {
  const { x, w, sill, head, depth } = o
  const y = (sill + head) / 2,
    h = head - sill,
    short = h < 1.3,
    bar = short ? sill : head - 0.864
  lattice(k, o, count, 1, white, upstairs ? 'glass:#454647' : 'plateGlass:#a7aba0')
  for (let i = 0; i <= count; i++) {
    const x1 = x + (i / count - 0.5) * w
    k.box(x1, y, -0.037, 0.106, h + 0.08, 0.191, stone)
    k.box(x1, y, 0.062, 0.07, h + 0.086, 0.037, '#c8bda6')
  }
  const low = upstairs ? sill : bar
  for (let i = 0; i < count; i++)
    for (let j = 1; j < 4; j++)
      panel(
        k,
        x + ((i + j / 4) / count - 0.5) * w,
        (low + head) / 2,
        0.018 - depth,
        0.012,
        head - low,
        '#ada595'
      )
  const courses = Math.round((head - low) / 0.189)
  for (let i = 1; i < courses; i++)
    panel(k, x, low + (i * (head - low)) / courses, 0.018 - depth, w, 0.012, '#b0aa9b')
  if (!short) {
    k.box(x, bar, -0.04, w, 0.105, 0.164, stone)
    k.box(x, bar, -0.074, w, 0.157, 0.079, white)
  }
  k.box(x, sill - 0.084, 0.014, w + 0.173, 0.166, 0.238, stone)
  k.box(x, head + 0.081, -0.021, w + 0.2, 0.158, 0.246, stone)
  if (!short) k.box(x, head + 0.184, 0.031, w + 0.352, 0.074, 0.287, cope)
}

export function archway(k: Kit, { x, w, sill, head, depth }: Opening, door: boolean) {
  const spring = head - 0.54,
    rise = 0.494,
    tint = door ? green : white
  const profile = (u: number) => 0.79 * segment(u) + 0.21 * Math.sqrt(Math.max(0, 1 - u * u))
  const curve = arch(x, spring, w, rise, profile)
  spandrel(k, curve, head + 0.012, 0.005, brick)
  ribbon(k, curve, 0.228, -0.028, 0.165, 'brick:#ae7055')
  ribbon(k, curve, 0.073, 0.023, 0.111, 'brick:#944e37')
  ribbon(k, curve, 0.061, -depth + 0.039, 0.073, tint)
  const low = door ? 0.838 : sill
  panel(k, x, (head + low) / 2, -depth, w, head - low, 'plateGlass:#9ba69d')
  const count = door ? 2 : 3
  for (let i = 0; i <= count; i++) {
    const u = (i * 2) / count - 1
    const h = spring + rise * profile(u) - low
    k.box(x + u * (w / 2 - 0.044), low + h / 2, 0.045 - depth, 0.091, h, 0.092, tint)
  }
  k.box(x, spring - 0.049, 0.051 - depth, w, 0.092, 0.101, tint)
  if (door) {
    k.box(x, (low + sill) / 2, -depth, w, low - sill, 0.098, green)
    for (const s of [-1, 1]) {
      k.box(x + s * w * 0.237, (low + sill) / 2, 0.059 - depth, w * 0.384, low - sill - 0.157, 0.028, '#103932')
      k.box(x + s * 0.094, 1.289, 0.133 - depth, 0.036, 0.256, 0.042, 'metal:#b79863')
    }
    for (let step = 0; step < 3; step++) {
      const h = ((step + 1) * sill) / 3
      k.box(x, h * 0.5 - 0.071, 0.265 - 0.112 * step, w + 0.473, h + 0.142, 1.072 - 0.224 * step, stone)
    }
  } else k.box(x, sill - 0.056, 0.02, w + 0.162, 0.113, 0.286, stone)
}

// The same open roundels run around the street bay and over the side door.
export function parapet(k: Kit, w: number, y: number) {
  const count = Math.max(1, Math.round((w - 0.25) / 0.498))
  const step = (w - 0.163) / count,
    r = Math.min(0.239, step / 2)
  k.box(0, y + 0.066, 0.004, w + 0.102, 0.132, 0.353, stone)
  k.box(0, y + 0.634, -0.012, w + 0.085, 0.109, 0.324, stone)
  k.box(0, y + 0.709, 0.004, w + 0.122, 0.046, 0.36, cope)
  for (const s of [-1, 1]) k.box((s * (w - 0.111)) / 2, y + 0.344, 0, 0.136, 0.494, 0.281, stone)
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5 - count / 2) * step
    const point = (n: number, f: number, z: number): Point => [
      x + Math.cos((n * Math.PI) / 6) * r * f,
      y + 0.354 + Math.sin((n * Math.PI) / 6) * 0.247 * f,
      z,
    ]
    for (let j = 0; j < 12; j++) {
      const a = point(j, 0.732, 0.107),
        b = point(j + 1, 0.732, 0.107)
      sheet(k, [a, point(j, 1.024, 0.107), point(j + 1, 1.024, 0.107), b], stone)
      sheet(k, [b, a, point(j, 0.732, -0.111), point(j + 1, 0.732, -0.111)], '#998b76')
    }
  }
}

export function lettering(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.069, w, 0.761, 0.129, green)
  for (const s of [-1, 1]) k.box(x, y + s * 0.338, 0.141, w, 0.051, 0.046, '#113c37')
  k.sign(x, y, 0.161, w - 0.281, 0.618, 'GOLDEN HIND', 'transparent', '#c88152', 0, {
    font: 'Arial,sans-serif',
    raised: true,
    height: 0.88,
    tracking: 0.034,
    border: false,
  })
  k.box(x, y + 0.499, 0.316, w - 0.601, 0.062, 0.076, lead)
  for (const s of [-1, 1]) k.box(x + s * w * 0.333, y + 0.484, 0.164, 0.044, 0.047, 0.328, lead)
}

// Cut stone coping with a short return at the springing and an octagonal finial.
export function crest(k: Kit, x: number, y: number, ends: Vec2[]) {
  for (const [u, v] of ends) {
    const run = Math.hypot(x - u, y - v),
      angle = Math.atan2(y - v, x - u)
    k.box((x + u) / 2, (y + v) / 2, 0.052, run + 0.024, 0.245, 0.349, cope, 0, 0, angle)
    k.box((x + u) / 2, (y + v) / 2 + 0.124, 0.045, run + 0.036, 0.092, 0.408, stone, 0, 0, angle)
    k.box(u + 0.076 * Math.sign(u - x), v + 0.014, 0.056, 0.413, 0.217, 0.377, cope)
  }
  k.box(x, y + 0.077, 0.066, 0.277, 0.426, 0.358, cope)
  k.cyl(x, y + 0.331, 0.066, 0.152, 0.152, 0.139, stone, 8)
  k.cyl(x, y + 0.558, 0.066, 0.113, 0.163, 0.348, cope, 8)
  const vent = opening(x, 0.246, y - 2.208, y - 1.406, -0.02)
  lattice(k, vent, 1, 1, stone, deep)
  k.box(x, y - 1.367, 0.065, 0.481, 0.088, 0.218, cope)
}

export function stack(k: Kit, x: number, z: number, top: number, count: number) {
  const pale = 'brick:#885e4d',
    dark = 'brick:#6f4b3a'
  const size = count === 1 ? 0.343 : 0.577
  const base = top - (count === 1 ? 2.258 : 3.662)
  const w = count * size + 0.134
  k.box(x, (base + 4.123) / 2, z, w, base - 4.123, size + 0.174, dark)
  k.box(x, base, z, w + 0.139, 0.087, size + 0.249, deep)
  for (let i = 0; i < count; i++) {
    const u = x + (i + 0.5 - count / 2) * size
    k.cyl(u, (base + top) * 0.5 - 0.041, z, size * 0.451, size * 0.451, top - base - 0.041, pale, 8)
    for (const h of [base + 0.303, base + 0.534, top - 0.445])
      k.cyl(u, h, z, size * 0.515, size * 0.515, 0.132, dark, 8)
    k.cyl(u, top - 0.182, z, size * 0.603, size * 0.603, 0.098, dark, 8)
    k.cyl(u, top - 0.076, z, size * 0.573, size * 0.573, 0.149, cope, 8)
    k.cyl(u, top, z, size * 0.32, size * 0.32, 0.012, '#362d28', 8)
  }
}
