import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import { block, bracket, face, rect, sweep } from './regional/judgeParts'
import { coat } from './regional/homeFinish'
import { limestone } from './limestone'
import { windowGlass } from './wallPanel'

// Market Square, Peas Hill and the side streets share a palette and
// three-light bronze casements. The surrounding stone is much warmer at
// pavement level. https://historicengland.org.uk/listing/the-list/list-entry/1268372
export const brick = coat('gault:#a49784:#978b78:0.57').tint
export const cap = 'honedStone:#c8b79d'
export const dress = 'honedStone:#af997a'
export const bronze = 'metal:#51605b'
const jamb = 'honedStone:#786653'
const frame = 'enamel:#473f36'
const foot = limestone('#897c6d', 0.21)
const blocks = [
  'honedStone:#c7aa81',
  'honedStone:#b59670',
  'honedStone:#aa9073',
  'honedStone:#c3aa8d',
  'honedStone:#bfa17a',
  'honedStone:#a5896b',
]
const lower = ['honedStone:#c4b297', 'honedStone:#baab93', 'honedStone:#b9a386']
const glass = ['glass:#a4b9c7', 'glass:#b9c8d1', 'glass:#93aebe', 'glass:#abbac6']
// Below the balcony the transoms still pick up daylight across the
// square, even when the rooms behind the lower panes read as dark.
const lowGlass = ['glass:#798487', 'glass:#616f77', 'glass:#778083', 'glass:#55636c']
const transoms = ['glass:#a0acb1', 'glass:#939ea2', 'glass:#aeb5b5', 'glass:#849399']

// The lowest two courses are paler in both the November 2017 and
// September 2020 views. Break up the repeated half-bond diagonals.
export function courseStone(row: number, seed: number) {
  const palette = row < 2 ? lower : blocks
  return palette[Math.floor(Math.abs(Math.sin(seed * 12.9898 + row * 78.233)) * 43758) % palette.length]
}

// The pale courses end at the sill, then four deeper courses lead up
// to the splayed lintel. Keep the corner and porch on these same beds.
const lightHeight = 2.09
export function guildCourses(head: number, ledge: number, length: number) {
  const sill = head - lightHeight
  const beds = [0.34, (0.34 + sill) / 2, sill]
  for (let i = 1; i <= 4; i++) beds.push(sill + (i * lightHeight) / 4)
  beds.push(ledge - 0.17)
  return { head, ledge, length, beds }
}

/** Local +Z faces outside. Only the footing follows the falling street. */
export function guildWall(
  k: Kit,
  left: number,
  right: number,
  base: number,
  courses: ReturnType<typeof guildCourses>,
  top: number,
  corners: Vec2 = [0, 0]
) {
  const width = right - left
  const { beds, ledge } = courses
  // At the two projecting corners the adjacent elevations meet at
  // the outside of each course. Vary the mitre with the moulding depth.
  const span = (z: number): Vec2 => [left - corners[0] * (z - 0.077), right + corners[1] * (z - 0.077)]
  block(k, span(0.143), [base - 0.06, 0.344], [-0.06, 0.143], foot, 'flrt')
  rect(k, ...span(0.032), 0.32, ledge, 0.032, 'honedStone:#806952')
  const count = Math.max(1, Math.round(width / courses.length)),
    length = width / count
  for (let row = 0; row < beds.length - 1; row++) {
    const bottom = beds[row] + 0.009,
      high = beds[row + 1] - 0.035
    for (let j = 0; j <= count; j++) {
      const a = left + length * (j - (row % 2) * 0.5)
      const u = j === 0 ? left : a + 0.015,
        v = a + length >= right - 0.001 ? right : a + length - 0.015
      if (v - u < 0.018) continue
      const tint = courseStone(row, j + Math.round(width * 10))
      const wear = Math.sin(5.37 * u + 3.2 * row)
      const z = u === left || v === right ? 0.077 : 0.077 + 0.008 * wear
      if (k.scope === 'building') rect(k, u, v, bottom, high, z, tint)
      else {
        // Grade the existing faces in linear light. Accumulation above
        // the plinth and under the drip is strongest at the bed joint.
        const lo = row === 0 ? 0.65 : 0.91
        const hi = row === 6 ? 0.51 : 1.05
        const drift = 0.097 * wear
        // Damp is strongest in the re-entrant angle at either wing.
        const leftShade = drift - (u === left && corners[1] && !corners[0] ? 0.21 : 0)
        const rightShade = -drift - (v === right && corners[0] && !corners[1] ? 0.21 : 0)
        k.tri([u, bottom, z], [v, bottom, z], [v, high, z], tint, undefined, [
          lo + leftShade,
          lo + rightShade,
          hi + rightShade,
        ])
        k.tri([u, bottom, z], [v, high, z], [u, high, z], tint, undefined, [
          lo + leftShade,
          hi + rightShade,
          hi + leftShade,
        ])
      }
      face(
        k,
        [
          [u, high, z],
          [v, high, z],
          [v, high + 0.02, z - 0.018],
          [u, high + 0.02, z - 0.018],
        ],
        'honedStone:#81684d'
      )
    }
  }
  rect(k, ...span(0.048), ledge - 0.1, top, 0.048, brick)
  sweep(
    k,
    ...span(0.025),
    [
      [0.025, ledge - 0.244],
      [0.17, ledge - 0.197],
      [0.17, ledge - 0.107],
      [0.254, ledge - 0.092],
      [0.254, ledge + 0.061],
      [0.043, ledge + 0.105],
    ],
    [jamb, 'honedStone:#9c8b74', jamb, cap, cap],
    corners
  )
}

// A heavy transom divides the opening lights from three tall casements.
// The broad middle light has another, much finer bar. The glass darkens
// low in the reveal and varies between rooms.
function casement(
  k: Kit,
  x: number,
  bottom: number,
  head: number,
  w: number,
  seed: number,
  principal: boolean,
  ground = false
) {
  const l = x - w / 2,
    r = x + w / 2,
    h = head - bottom
  const rail = head - h * (principal ? 0.285 : 0.243)
  // The brick backing of the upper windows is shallower than the
  // ground-floor ashlar. Return the lining all the way to the frame.
  const z = ground ? 0.112 : 0.069
  rect(k, l, r, bottom, head, z, frame)
  windowGlass(
    k,
    x,
    (bottom + 0.077 + rail) / 2,
    z + 0.012,
    w - 0.148,
    rail - bottom - 0.077,
    seed,
    true,
    (ground ? lowGlass : glass)[seed % 4]
  )
  windowGlass(
    k,
    x,
    (head - 0.077 + rail) / 2,
    z + 0.012,
    w - 0.148,
    head - rail - 0.077,
    seed + 3,
    false,
    (ground ? transoms : glass)[(seed + 1) % 4]
  )
  // The outer casement is often lighter than the fixed centre, as in
  // the September 2020 reflection from the west side of Market Square.
  if (seed % 3 !== 1) {
    const a = seed % 2 ? l + 0.078 : x + w * 0.258
    const b = seed % 2 ? x - w * 0.258 : r - 0.078
    rect(k, a, b, bottom + 0.078, rail, z + 0.022, ground ? 'glass:#969f9d' : 'glass:#c1cbcf')
  }
  // Keep the load-bearing bars heavier than the internal pane divisions.
  for (const side of [-1, 1]) {
    const a = x + side * w * 0.258
    rect(k, a - 0.024, a + 0.024, bottom + 0.057, head - 0.057, z + 0.036, frame)
    const b = x + (side * w) / 2
    const j = b + side * 0.118
    const span: [number, number] = side < 0 ? [j, b] : [b, j]
    const depth = ground ? 0.256 : 0.209
    block(
      k,
      span,
      [bottom, head],
      [z - 0.007, depth],
      ground ? 'honedStone:#614f3d' : jamb,
      side < 0 ? 'r' : 'l'
    )
    block(k, span, [bottom - 0.079, head + 0.069], [0.045, depth], dress, side < 0 ? 'fl' : 'fr')
  }
  rect(k, x - 0.014, x + 0.014, bottom + 0.045, head - 0.046, z + 0.03, frame)
  rect(k, l, r, rail - 0.046, rail + 0.046, z + 0.043, frame)
  const rows = principal ? 4 : 3
  for (let i = 1; i < rows; i++) {
    const y = bottom + ((rail - bottom) * i) / rows
    rect(k, l, r, y - 0.015, y + 0.015, z + 0.039, frame)
  }
  block(k, [l - 0.13, r + 0.13], [bottom - 0.088, bottom], [0.042, ground ? 0.294 : 0.23], dress, 'ftu')
  const lintel: Vec2 = [l - 0.13, r + 0.13]
  const out: Vec2 = [0.041, ground ? 0.264 : 0.213]
  block(k, lintel, [head, head + 0.082], out, ground ? jamb : dress, 'f')
  block(k, lintel, [head, head + 0.082], out, jamb, 'u')
  if (principal) {
    block(k, [l - 0.182, r + 0.182], [head + 0.077, head + 0.394], [0.044, 0.249], dress, 'flru')
    block(k, [l - 0.268, r + 0.268], [head + 0.364, head + 0.445], [0.043, 0.381], jamb, 'flru')
  }
}

export function lowerLight(k: Kit, x: number, w: number, head: number, seed: number) {
  casement(k, x, head - lightHeight, head, w, seed, false, true)
  // Five canted lintel stones and a slightly deeper keystone.
  const cut = (j: number) => x + ((j - 2.5) * w) / 5
  for (let j = 0; j < 5; j++) {
    const a = cut(j) + 0.014,
      b = cut(j + 1) - 0.014
    const z = j === 2 ? 0.224 : 0.173
    const top = head + (j === 2 ? 0.738 : 0.681)
    face(
      k,
      [
        [a, head + 0.034, z],
        [b, head + 0.034, z],
        [x + (b - x) * 1.34, top, z],
        [x + (a - x) * 1.34, top, z],
      ],
      j === 2 ? cap : courseStone(6, seed * 5 + j)
    )
  }
}

export function upperBay(k: Kit, x: number, pitch: number, seed: number, trim: boolean, wing = false) {
  const w = wing ? 1.298 : Math.min(pitch * 0.57, 1.916)
  casement(k, x, wing ? 4.965 : 4.202, 7.663, w, seed, trim)
  topBays(k, x, w, seed)
}

export function topBays(k: Kit, x: number, w: number, seed: number) {
  casement(k, x, 9.308, 11.688, w, seed + 1, false)
  casement(k, x, 13.355, 15.376, w, seed + 2, false)
}

export function cornice(k: Kit, left: number, right: number, y: number) {
  // Seen most clearly from Peas Hill looking back to Market Square.
  // https://www.geograph.org.uk/photo/5367980
  sweep(
    k,
    left,
    right,
    [
      [0.014, y - 0.341],
      [0.19, y - 0.286],
      [0.19, y - 0.227],
      [0.609, y - 0.216],
      [0.609, y - 0.027],
      [0.694, y - 0.011],
      [0.694, y + 0.056],
      [0.019, y + 0.108],
    ],
    ['honedStone:#998773', dress, 'honedStone:#746352', dress, cap, cap, cap],
    [1, 1]
  )
  const n = Math.max(1, Math.round((right - left) / 0.943))
  for (let i = 0; i < n; i++) {
    const x = left + ((right - left) * (i + 0.5)) / n
    block(k, [x - 0.076, x + 0.076], [y - 0.311, y - 0.209], [0.118, 0.583], dress, 'flu')
  }
}

export function drain(k: Kit, x: number, base: number, top: number) {
  const finish = 'metal:#494440'
  k.cyl(x, (base + top) / 2, 0.159, 0.059, 0.059, top - base, finish, 8)
  for (let y = base + 1.24; y < top; y += 3.08) k.box(x, y, 0.123, 0.213, 0.068, 0.225, finish)
}

// Cast rail with paired brackets under the slab. Each fine upright is
// a narrow strip on the long runs. Return the ends back into the wall.
export function balcony(
  k: Kit,
  left: number,
  right: number,
  z: number,
  bays: number,
  endLeft = true,
  endRight = true
) {
  const w = right - left
  k.box((left + right) / 2, 4.117, z / 2, w, 0.194, z + 0.065, dress)
  for (const y of [4.238, 5.086]) k.box((left + right) / 2, y, z, w, 0.079, 0.074, bronze)
  const count = Math.round(w / 0.17)
  for (let j = 0; j <= count; j++) {
    const x = left + (w * j) / count
    if (j % 6 === 0 || j === count) k.box(x, 4.65, z, 0.038, 0.855, 0.042, bronze)
    else rect(k, x - 0.014, x + 0.014, 4.244, 5.076, z, bronze)
  }
  for (const x of [left, right]) {
    if ((x === left && !endLeft) || (x === right && !endRight)) continue
    for (const y of [4.238, 5.086]) k.box(x, y, z / 2, 0.064, 0.074, z, bronze)
    for (let t = 0.18; t < z - 0.025; t += 0.17) k.box(x, 4.657, t, 0.031, 0.839, 0.026, bronze)
  }
  for (let j = 0; j <= bays; j++) {
    const x = left + 0.272 + ((w - 0.544) * j) / bays
    for (const side of [-1, 1]) bracket(k, x + side * 0.145, 0.144, [3.724, 4.022], [0.134, z - 0.149], jamb)
  }
}
