import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { endBay } from '../regional/edenEndBay'
import { over, plot, sides, type Plot } from '../regional/fitzroyParts'
import { level, light, wall, type Hole } from '../regional/fitzroySouthParts'
import { pitch } from '../regional/magdaleneRiver'
import { strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Eden Court, 63a Eden Street: a former Higher Grade school, later a warehouse and since
// 1979 eight flats (Kite Conservation Area Appraisal, draft of November 2013, city council).
// One white painted gable to the street with narrow strips of glass, a tall dark entrance
// in the side wall and slates with a gentler lower slope on the left.
// https://www.geograph.org.uk/photo/6524161 (1 July 2020, gable and side from the north)
// https://www.geograph.org.uk/photo/7305661 (7 October 2022, the same side)
// https://www.geograph.org.uk/photo/8199633 (23 November 2025, bare brick on the south side)
// Ridge, eaves and the bend of the slope follow the 1 m survey. It ends the building 9.4 m
// from the north corner. The map runs on to 12.1 m, which is the end of No. 64 (edenEndBay.ts).
// The windows at the side and rear are estimates.
const white = 'paintedStock:#eeebe2',
  bare = 'gault:#b7a271',
  frame = 'enamel:#33383a',
  trim = 'enamel:#ecebe4',
  slate = 'slate:#8b8c90'
const ridge: Vec2 = [5.6, 12.3],
  right: Vec2 = [9.4, 8.95],
  bend: Vec2 = [2.6, 9.75],
  shoulder: Vec2 = [0, 8.1],
  inner: Vec2 = [1.9, 9.31],
  back = 20.55,
  step = 7.28
/** Height of the slates over a place along the front. */
function roof(x: number) {
  const line = [shoulder, bend, ridge, right],
    i = Math.max(1, line.findIndex((p) => p[0] >= x)),
    [a, b] = [line[i - 1], line[i]]
  return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])
}
const top = ([x]: Vec2) => roof(Math.min(right[0], Math.max(0, x)))

/** Narrow fixed light with one bar for every floor it passes. */
const slot = (bars: number[]) => (k: Kit, h: Hole) => {
  light({ paint: frame, deep: 0.16, jamb: 'gault:#e9e5da', sill: trim, glass: 'glass:#3e4c53', stile: 0.05 })(k, h)
  for (const y of bars) k.box((h.l + h.r) / 2, y, -0.115, h.r - h.l - 0.05, 0.06, 0.06, frame)
}
/** Two-storey entrance: a dark glazed screen set back in the wall with the front door in it. */
const entrance = (k: Kit, h: Hole) => {
  const x = (h.l + h.r) / 2,
    w = h.r - h.l,
    z = -0.75
  for (const s of sides) k.box(x + s * (w / 2 - 0.01), (h.b + h.t) / 2, z / 2, 0.02, h.t - h.b, -z, 'paintedStock:#dedacf')
  k.box(x, h.t - 0.01, z / 2, w, 0.02, -z, 'paintedStock:#d2cec3')
  k.box(x, h.b - 0.06, z / 2 + 0.05, w - 0.03, 0.16, 0.9, 'stone:#a9a498')
  k.box(x, (h.b + h.t) / 2, z - 0.02, w - 0.03, h.t - h.b, 0.03, 'glass:#3a464c')
  for (const u of [-0.5, -0.17, 0.17, 0.5]) k.box(x + u * (w - 0.08), (h.b + h.t) / 2 + 1.1, z + 0.02, 0.05, h.t - h.b - 2.2, 0.08, frame)
  for (const y of [h.b + 2.16, h.b + 3.2, h.t - 0.04]) k.box(x, y, z + 0.02, w - 0.03, 0.08, 0.08, frame)
  k.box(x, h.b + 1.07, z + 0.015, 0.92, 2.1, 0.05, 'enamel:#2b3b45')
  for (const s of sides) k.box(x + s * 0.49, h.b + 1.07, z + 0.02, 0.06, 2.12, 0.08, frame)
  k.box(x + 0.34, h.b + 1.05, z + 0.055, 0.03, 0.3, 0.04, 'metal:#c4c6c4')
}
const small = light({ cols: 2, paint: trim, deep: 0.1, jamb: 'gault:#e9e5da', sill: trim, glass: 'glass:#3f4b50' })
const brickSmall = light({ cols: 2, paint: trim, deep: 0.1, jamb: bare, sill: trim, glass: 'glass:#3f4b50' })

function paint(k: Kit, { base, grade }: Plot) {
  const g = grade(5)
  // Street gable: one strip up the left side and two sets of three strips in the middle.
  const strips = [4.6, 5.6, 6.6]
  wall(k, [0, 0], [right[0], 0], base, top, white, [
    { l: 0.55, r: 0.98, b: g + 0.45, t: g + 7.3, paint: slot([g + 2.75, g + 5.05]) },
    ...strips.map((x): Hole => ({ l: x - 0.2, r: x + 0.2, b: g + 0.5, t: g + 3.75, paint: slot([g + 2.7]) })),
    ...strips.map((x): Hole => ({ l: x - 0.2, r: x + 0.2, b: g + 5.55, t: g + 9.05, paint: slot([g + 7.9]) })),
  ])
  // Boards join the two sets of windows floor by floor.
  for (const x of strips) k.box(x, g + 4.65, 0.012, 0.4, 1.76, 0.03, 'enamel:#dcd9cf')
  // Brick courses under the slopes, in steps, below a plain white edge.
  const line = [shoulder, bend, ridge, right]
  line.slice(1).forEach((q, i) => {
    const p = line[i],
      n = Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.34)
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      k.box(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t - 0.3, 0.03, 0.17, 0.13, 0.07, 'stock:#efece3')
    }
    strip(k, [p[0], p[1] - 0.1, 0.03], [q[0], q[1] - 0.1, 0.03], 0.2, 0.12, trim)
    strip(k, [p[0], p[1] + 0.05, 0], [q[0], q[1] + 0.05, 0], 0.06, 0.26, slate)
  })

  // North side. The entrance stands before the front of No. 63.
  const n = grade(-0.6)
  wall(k, [0, step], [0, 0], base, shoulder[1], white, [
    { l: step - 2.45, r: step - 1.05, b: n + 0.06, t: n + 4.35, paint: entrance },
  ])
  wall(k, [inner[0], back], [inner[0], step], base, inner[1], white, [
    ...[2, 5, 8, 11].flatMap((x) => [3.4, 6.2].map((y): Hole => ({ l: x - 0.55, r: x + 0.55, b: g + y, t: g + y + 1.25, paint: small }))),
    ...[3.5, 9.5].map((x): Hole => ({ l: x - 0.55, r: x + 0.55, b: g + 0.95, t: g + 2.2, paint: small })),
  ])
  wall(k, [inner[0], step], [0, step], base, top, white)

  // South side in bare brick, the rear gable, and the low rooms beside it.
  wall(k, [right[0], 0], [right[0], back], base, right[1], bare, [
    ...[9.2, 12.4, 15.6].map((x): Hole => ({ l: x - 0.55, r: x + 0.55, b: g + 6.1, t: g + 7.4, paint: brickSmall })),
    ...[9.2, 12.4, 15.6].map((x): Hole => ({ l: x - 0.55, r: x + 0.55, b: g + 3.5, t: g + 4.75, paint: brickSmall })),
  ])
  wall(k, [right[0], back], [inner[0], back], base, top, bare, [
    ...[1.6, 3.75, 5.9].flatMap((x) => [0.95, 3.6, 6.3].map((y): Hole => ({ l: x - 0.55, r: x + 0.55, b: g + y, t: g + y + 1.3, paint: brickSmall }))),
  ])
  const low = 3
  wall(k, [12.7, 11.1], [12.7, back], base, low, bare)
  wall(k, [12.7, back], [right[0], back], base, low, bare, [{ l: 1, r: 2.2, b: g + 0.9, t: g + 2.2, paint: brickSmall }])
  wall(k, [right[0], 11.1], [12.7, 11.1], base, low, bare)
  level(k, [[right[0], 11.1], [12.7, 11.1], [12.7, back], [right[0], back]], low, 'metal:#83878a', 1)
  for (const [a, b] of [[[12.7, 11.1], [12.7, back]], [[12.7, back], [9.4, back]], [[9.4, 11.1], [12.7, 11.1]]] as [Vec2, Vec2][])
    strip(k, over(a, low + 0.02), over(b, low + 0.02), 0.12, 0.28, 'stone:#c2bbab')

  // Slates: the south slope, the steep north slope and its gentler foot.
  const out = 0.16
  const eave = (p: Vec2, s: number): Vec2 => [p[0] + s * out, p[1] - out * 0.8]
  const south = eave(right, 1),
    north = eave(inner, -1),
    west = eave(shoulder, -1)
  const rear = back + 0.1
  pitch(k, [over([south[0], -0.12], south[1]), over([south[0], rear], south[1]), over([ridge[0], rear], ridge[1]), over([ridge[0], -0.12], ridge[1])], slate)
  pitch(k, [over([bend[0], rear], bend[1]), over([bend[0], -0.12], bend[1]), over([ridge[0], -0.12], ridge[1]), over([ridge[0], rear], ridge[1])], slate)
  pitch(k, [over([west[0], step], west[1]), over([west[0], -0.12], west[1]), over([bend[0], -0.12], bend[1]), over([bend[0], step], bend[1])], slate)
  pitch(k, [over([north[0], rear], north[1]), over([north[0], step], north[1]), over([bend[0], step], bend[1]), over([bend[0], rear], bend[1])], slate)
  k.box(ridge[0], ridge[1] + 0.03, -(back - 0) / 2, 0.24, 0.12, back + 0.3, 'slate:#a4604a')
  // Kneeler where the gable meets the lower eaves, and the gutters.
  k.box(0.02, shoulder[1] - 0.18, 0.02, 0.34, 0.42, 0.18, trim)
  k.box(right[0] - 0.02, right[1] - 0.18, 0.02, 0.34, 0.42, 0.18, trim)
  for (const [x, y, a, b] of [
    [south[0] + 0.05, south[1], 0, rear],
    [west[0] - 0.05, west[1], 0, step],
    [north[0] - 0.05, north[1], step, rear],
  ])
    k.box(x, y - 0.05, -(a + b) / 2, 0.12, 0.1, b - a, 'metal:#2b2d2e')
  for (const [x, d] of [[-0.07, step - 0.4], [right[0] + 0.07, 13.9], [inner[0] - 0.07, 19.8]]) k.cyl(x, 4.3, -d, 0.045, 0.045, 8.2, 'metal:#2b2d2e', 7)
  // Two roof lights in the north slope, which the photograph of 2020 shows from the street.
  for (const d of [11, 15.5]) {
    const x = 3.7,
      s = Math.atan2(ridge[1] - bend[1], ridge[0] - bend[0])
    k.at(x, roof(x) + 0.06, -d, 0, () => {
      k.box(0, 0, 0, 1.25, 0.1, 1.5, 'enamel:#c9ccca', 0, 0, s)
      k.box(-0.03, 0.05, 0, 1.05, 0.04, 1.3, 'glass:#8a9aa2', 0, 0, s)
    })
  }
}

const model: BuildingDetail = {
  id: 'w171230692',
  name: 'Eden Court',
  aliases: ['63a Eden Street', 'Higher Grade School'],
  view: [861.6, -196.8, 861.4, -184.6, 5],
  wall: 'stock:#eeebe2',
  roof: 'slate:#8b8c90',
  eaves: 8.95,
  mass(k, site) {
    plot(k, site, 5, (p) => {
      paint(k, p)
      endBay(k, right[0], 11.877, foundationLevel(site))
    })
    return true
  },
}
export default model
