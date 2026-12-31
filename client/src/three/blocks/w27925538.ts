import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { pier } from '../regional/brickWalls'
import { coat, panel as masonry } from '../regional/homeFinish'
import { pitched, sheet, walls, type P3 } from '../regional/placeParts'
import { court, posts, width, yaw } from '../regional/places/plans/highStreetResidence'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// 5 High Street, East Chesterton. Keep the banded brick, canopy and
// raised crossing visible in the earlier photograph. The 2026 planning
// record supersedes the former care home use, see w27925538.json.
const brick = coat('gault:#e0be89'),
  course = { ...coat('brick:#c37c56'), turn: Math.PI / 2 },
  trim = 'enamel:#efece1',
  roof = 'slate:#625f58',
  drain = 'metal:#373731'
const eaves = 5.571

// Paired white casements. Continue the red course at the sill around
// the returns of the block and the small projections in both wings.
function casement(k: Kit, x: number, y: number, seed: number) {
  const w = 1.246,
    h = 1.173
  panel(k, x, y + h / 2, 0.013, w, h, trim)
  for (const s of [-1, 1]) windowGlass(k, x + s * 0.294, y + h / 2, 0.021, 0.524, h - 0.113, seed)
  k.box(x, y - 0.021, 0.051, w + 0.042, 0.048, 0.131, trim)
}

function doors(k: Kit, x: number) {
  k.box(x, 1.123, 0.019, 2.003, 2.237, 0.084, trim)
  for (const s of [-1, 1]) {
    const u = x + s * 0.448
    panel(k, u, 1.097, 0.066, 0.882, 2.131, '#918673')
    panel(k, u, 1.097, 0.072, 0.842, 2.095, trim)
    for (let i = 0; i < 2; i++)
      for (const j of [-1, 1]) windowGlass(k, u + j * 0.18, 1.139 + i * 0.581, 0.091, 0.32, 0.534, 21 + s)
    k.box(x + s * 0.111, 1.045, 0.113, 0.039, 0.571, 0.078, 'metal:#8d846d')
  }
  panel(k, x + 0.451, 0.732, 0.093, 0.363, 0.077, '#61584a')
  k.box(x, 0.042, 0.116, 2.082, 0.072, 0.287, 'castConcrete:#a59986')
}

function elevation(k: Kit, edge: number, w: number, base: number) {
  const l = -w / 2,
    r = w / 2
  masonry(k, l, r, base, eaves, 0, brick, l, 0.847)
  masonry(k, l, r, 3.923, 4.129, 0.006, course)
  k.box(0, eaves - 0.109, 0.096, w + 0.041, 0.137, 0.267, trim)
  k.box(0, eaves - 0.061, 0.248, w + 0.147, 0.121, 0.139, drain)
  // The public drive sees these two walls most clearly. The positions
  // round the back follow the broad bays and the regular room pitch.
  const count = w < 2.54 ? 0 : Math.round(w / 3.35)
  const openings =
    edge === 0
      ? [2.417, 6.125, 9.639, 13.298, 16.83, 20.728]
      : edge === 43
        ? [1.883, 5.473, 8.716, 11.947, 15.084, 17.041]
        : Array.from({ length: count }, (_, i) => ((i + 0.5) * w) / count)
  for (const [i, d] of openings.entries()) {
    casement(k, l + d, 4.134, edge + 3 * i)
    if (!edge && i === 1) doors(k, l + d)
    else casement(k, l + d, 1.032, edge + 3 * i + 1)
  }
  for (const x of edge === 0 ? [l + 8.57, r - 0.47] : edge === 43 ? [r - 5.225] : w > 6 ? [r - 0.268] : []) {
    k.box(x, 2.887, 0.09, 0.091, 4.997, 0.096, drain)
    k.box(x + 0.126, 0.29, 0.09, 0.091, 0.396, 0.096, drain, 0, 0, 0.709)
    k.box(x + 0.242, 0.038, 0.09, 0.091, 0.263, 0.096, drain)
  }
}

// The valleys between the three intersecting roofs meet at two points.
// TL4555 last returns give the four hip ends and a taller central storey.
function wings(k: Kit, site: Feature) {
  const p = site.points.map(([x, z]): P3 => [x, eaves, z])
  const peak = (u: number, v: number, h = 8.914): P3 => {
    const [x, z] = court(u, v)
    return [x, h, z]
  }
  const south = peak(25.27, 16.264),
    centre = peak(25.35, 0.817),
    east = peak(61.567, 0.817),
    crossing = peak(25.61, -6.976),
    north = peak(25.843, -42.027),
    west = peak(6.933, -6.976)
  const slope = (...corners: (P3 | number)[]) =>
    sheet(
      k,
      corners.map((pt) => (typeof pt === 'number' ? p[pt] : pt)),
      roof
    )
  slope(0, 1, south, centre)
  slope(1, 2, south)
  slope(2, 3, centre, south)
  slope(3, 8, east, centre)
  slope(8, 9, east)
  slope(9, 10, east)
  slope(10, 11, east)
  slope(11, 18, centre, east)
  slope(18, 27, north, crossing)
  slope(18, crossing, centre)
  slope(27, 28, north)
  slope(28, 29, north)
  slope(29, 30, north)
  slope(30, 31, north)
  slope(31, 32, north)
  slope(32, 39, crossing, north)
  slope(39, 40, west, crossing)
  slope(40, 41, west)
  slope(41, 42, west)
  slope(42, 43, west)
  slope(43, 0, crossing, west)
  slope(0, centre, crossing)
  // The lower projections end in their own short hips.
  const cap = (start: number, end: number, point: P3) => {
    for (let i = start; i < end; i++) slope(i, i + 1, point)
  }
  cap(4, 7, peak(46.693, 4.197, 7.316))
  cap(12, 17, peak(45.217, -3.865, 7.314))
  cap(19, 22, peak(29.27, -18.24, 7.331))
  cap(23, 26, peak(29.61, -34.61, 7.292))
  cap(33, 36, peak(21.78, -34.67, 7.203))
  cap(37, 39, peak(21.573, -18.795, 7.608))
}

// At the inside corner the two lean-tos meet at a valley. Their outer
// ends are hipped, leaving the brick supports set in from both gutters.
function canopy(k: Kit) {
  const low = 2.489,
    high = 3.422
  const a: P3 = [12.475, low, -0.019],
    b: P3 = [12.475, low, 2.448],
    c: P3 = [16.048, low, 2.448],
    d: P3 = [16.048, low, 8.356],
    e: P3 = [18.558, low, 8.356],
    g: P3 = [14.889, high, -0.019],
    h: P3 = [18.558, high, -0.019],
    j: P3 = [18.558, high, 5.961]
  sheet(k, [a, b, g], roof)
  sheet(k, [b, c, h, g], roof)
  sheet(k, [c, d, j, h], roof)
  sheet(k, [d, e, j], roof)
  for (const [p, q] of [
    [b, g],
    [c, h],
    [d, j],
  ])
    k.rod(...p, ...q, 0.063, 'metal:#8e8a7f', 6)
  for (const [x, z] of posts) k.at(x, 0, z, 0, () => pier(k, width, width, -0.158, 2.412, brick))
  k.box(15.518, 2.421, 1.214, 6.086, 0.136, 2.468, trim)
  k.box(17.302, 2.421, 5.402, 2.509, 0.136, 5.909, trim)
  for (const [p, q] of [
    [a, b],
    [b, c],
    [c, d],
    [d, e],
  ])
    k.rod(...p, ...q, 0.075, drain, 8)
  k.box(16.067, 1.183, 7.947, 0.091, 2.684, 0.091, drain)
}

function upper(k: Kit) {
  const high = 8.567
  const side = (w: number, openings: number[]) => {
    const l = -w / 2,
      r = w / 2
    masonry(k, l, r, 5.58, high, 0, brick)
    masonry(k, l, r, 6.514, 6.718, 0.006, course)
    for (const x of openings) casement(k, x, 6.728, 6 + Math.round(4 * x))
  }
  // The return over the entrance is set back from the gutter below.
  k.at(25.421, 0, 0.681, -Math.PI / 2, () => {
    for (const s of [-1, 1]) {
      k.at(0, 0, s * 6.212, s > 0 ? 0 : Math.PI, () => side(14.926, [-5.771, 0.127, 5.429]))
      k.at(s * 7.463, 0, 0, (s * Math.PI) / 2, () => side(12.424, [-3.815, 0.095, 3.815]))
    }
    pitched(k, {
      w: 7.463,
      d: 6.212,
      eaves: high,
      ridge: 11.521,
      hips: [5.437, 5.437],
      wall: brick.tint,
      finish: roof,
      trim,
    })
  })
}

export default {
  id: 'w27925538',
  name: '5 High Street, East Chesterton',
  view: [1300.914, -1456.811, 1315.142, -1458.421, 3.636],
  mass(k, site) {
    if (site.points.length !== 44) return false
    walls(k, site, eaves, ({ w }, base, i) => elevation(k, i, w, base))
    wings(k, site)
    const [x, z] = court(0, 0)
    k.at(x, 0, z, yaw, () => {
      canopy(k)
      upper(k)
    })
    return true
  },
} satisfies BuildingDetail
