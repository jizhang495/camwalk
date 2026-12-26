import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { face } from './littleStMarysLane'
import type { BuildingDetail } from './types'

// Cowper Griffith's parish centre. A glazed link against the tower, then
// vertical oak boards on the west door and horizontal boards on the apse.
// https://www.cowpergriffith.co.uk/little-st-marys
// https://www.cambridge2000.com/cambridge2000/html/2012/P51456211e.html
const metal = 'metal:#b5b5ad'
const roof = '#a4aab1'
const oak = ['#b88c61', '#b98e61', '#bc9065', '#b68b60', '#b78c63']
const seam = '#826143'
const h = 3.7
type Point = [number, number, number]

function link(k: Kit, w: number) {
  k.box(0, 1.781, -0.081, w + 0.021, 3.977, 0.173, 'glass:#38433f')
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.035), h / 2, 0.024, 0.073, h, 0.08, '#a17951')
    k.box(0, s === 1 ? h - 0.132 : 0.085, 0.033, w, 0.104, 0.112, s === 1 ? '#a17951' : metal)
  }
}

function door(k: Kit, w: number) {
  k.box(0, 1.748, -0.072, w, 3.947, 0.166, seam)
  for (let i = 0; i < 6; i++) {
    const x = w * ((i + 0.5) / 6 - 0.5)
    k.box(x, 1.206, 0.018, w / 6 - 0.007, 2.233, 0.041, oak[i % 5])
    k.box(x, 2.981, 0.019, w / 6 - 0.008, 1.272, 0.043, oak[(i + 2) % 5])
  }
  k.cyl(-w / 2 + 0.023, 1.784, 0.103, 0.037, 0.037, 3.812, metal, 8)
  k.box(-w / 2 + 0.167, 1.104, 0.096, 0.034, 0.054, 0.125, metal)
  k.box(-w / 2 + 0.222, 1.116, 0.165, 0.164, 0.03, 0.035, metal)
  for (const y of [0.437, 1.964]) k.box(w / 2 - 0.06, y, 0.052, 0.021, 0.204, 0.027, metal)
  k.box(0, 0.072, 0.038, w, 0.061, 0.195, metal)
}

function boards(k: Kit, w: number) {
  k.box(0, 1.733, -0.092, w + 0.018, 3.934, 0.184, seam)
  const spacing = 0.181
  for (let i = -1; i < 20; i++)
    panel(k, 0, 0.126 + i * spacing, 0.011, w + 0.006, spacing - 0.011, oak[(i + 6) % 5])
}

// The six small windows have widely splayed internal reveals but only
// a very short timber lining on the outside, cut across two boards.
function light(k: Kit, x: number, y: number) {
  k.box(x, y, 0.024, 0.283, 0.279, 0.051, '#d1ac80')
  k.box(x, y, 0.047, 0.235, 0.224, 0.029, '#402e24')
  panel(k, x, y, 0.063, 0.18, 0.184, 'glass:#384547')
  k.box(x, y - 0.134, 0.054, 0.287, 0.027, 0.094, metal)
}

const distance = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
function along(a: Vec2, b: Vec2, d: number): Vec2 {
  const t = d / distance(a, b)
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
const centre: Vec2 = [31.332, 326.55]
// The glazed head pitches down towards the church, in the same plane
// across all the standing seams.
function crown([x, z]: Vec2): Point {
  return [
    centre[0] + 0.237 * (x - centre[0]),
    5.701 + 0.079 * (0.391 * (x - centre[0]) + 0.92 * (z - centre[1])),
    centre[1] + 0.237 * (z - centre[1]),
  ]
}

function cone(k: Kit, a: Vec2, b: Vec2) {
  const u: Point = [a[0], h, a[1]],
    v: Point = [b[0], h, b[1]],
    l = crown(a),
    r = crown(b)
  k.tri(u, v, r, roof)
  k.tri(u, r, l, roof)
  k.tri(l, r, [centre[0], 5.701, centre[1]], 'glass:#82989f')
  k.rod(...l, ...r, 0.049, metal, 5)
  const w = distance(a, b),
    n = Math.ceil(w / 0.547)
  for (let i = 0; i < n; i++) {
    const p = along(a, b, (w * i) / n)
    k.rod(p[0], h, p[1], ...crown(p), 0.018, 'metal:#757e84', 5)
  }
}

export default {
  id: 'w1202822405',
  name: 'Oak apse at Little St Mary’s',
  view: [22.134, 329.815, 28.021, 327.629, 2.249],
  eaves: h,
  mass(k, { points: p }) {
    const bay = (a: Vec2, b: Vec2, wall = boards, windows?: (w: number) => void) => {
      face(k, a, b, (w) => {
        wall(k, w)
        windows?.(w)
        k.box(0, h - 0.058, 0.006, w + 0.049, 0.124, 0.168, metal)
      })
      cone(k, a, b)
    }
    const west = along(p[5], p[4], 1.976),
      east = along(p[0], p[1], 1.896)
    bay(p[5], west, link)
    const latch = along(west, p[4], 1.117)
    bay(west, latch, door)
    // Round just the four outside bends of the mapped plan. The straight
    // lengths alongside the church remain on its surveyed corners.
    let start = latch
    for (let i = 4; i >= 1; i--) {
      const radius = i === 4 || i === 1 ? 0.778 : 0.635
      const a = along(p[i], p[i + 1], radius),
        b = along(p[i], p[i - 1], radius)
      bay(start, a, boards, (w) => {
        if (i === 3 || i === 1) {
          light(k, 0, 1.097)
          light(k, 0, 2.724)
        }
        if (i === 2) for (const s of [-1, 1]) light(k, s * 0.333 * w, 1.955)
      })
      const mid: Vec2 = [(a[0] + 2 * p[i][0] + b[0]) / 4, (a[1] + 2 * p[i][1] + b[1]) / 4]
      bay(a, mid)
      bay(mid, b)
      start = b
    }
    bay(start, east)
    bay(east, p[0], link)
    bay(p[0], p[5], (k, w) => k.box(0, 1.757, -0.071, w, 3.885, 0.144, '#80786a'))
    return true
  },
} satisfies BuildingDetail
