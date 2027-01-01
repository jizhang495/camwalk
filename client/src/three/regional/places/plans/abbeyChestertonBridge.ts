import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import type { Floor } from '../../placeFloors'
import type { PlacePlan } from '../../places'

// Abbey–Chesterton Bridge. The 2019 Scheme gives 44 m clear between the
// abutments, 4.51–4.92 m clear across the deck and ramps at either end.
// https://www.legislation.gov.uk/uksi/2019/206/pdfs/uksi_20190206_en.pdf#page=3
// The local EA survey predates the deck. Its water level, 3.50 m ODN,
// gives 3.53 m from water to the soffit specified at 7.03 m ODN. Estimate
// the shallow camber and tie both ramps to the coarser ground.
type P3 = Floor['corners'][number]
type Row = [P3, P3]
export const length = Math.hypot(15, 43.2)
export const bays = 22
export const soffit = 3.53
export const deck = 'w508703888'

// Metres north along the span and east across it. The cycle lane faces
// the Fen Line to the west. Both banks also carry a path BELOW the deck.
export function at(s: number, u: number, y: number): P3 {
  return [2676.4 + (15 * s + 43.2 * u) / length, y, -1783.3 + (15 * u - 43.2 * s) / length]
}
export function bulge(t: number) {
  return 4 * t * (1 - t)
}
export const edge = (t: number) => 2.255 + 0.205 * bulge(t)
export const rise = (t: number) => 3.79 + 0.29 * bulge(t)

const span = Array.from({ length: bays + 1 }, (_, i): Row => {
  const t = i / bays
  return [at(t * length, -edge(t), rise(t)), at(t * length, edge(t), rise(t))]
})
function floor(way: string, [a, b]: Row, [d, c]: Row, rails = 3): Floor {
  return { way, corners: [a, b, c, d], rails }
}
const crossing = span.slice(1).map((row, i) => ({
  ...floor(deck, span[i], row),
  soffit,
}))

// Both approaches run from the raised end to grade. The two sides of
// the turn share one mitre. Close both rails except at the stair mouths
// and release them just before the paths come together at the foot.
type Knot = [x: number, z: number, y: number | null, half: number]
// In both profiles the fifth bay is the landing. The northern switchback
// joins the continuing way at the ninth station, where the trail turns east.
const gate = 4,
  switchback = 8
function ramp(top: Row, line: Knot[], north: boolean) {
  const normal = (a: Knot, b: Knot): Vec2 => {
    const x = a[1] - b[1],
      z = b[0] - a[0]
    const d = Math.hypot(x, z)
    return [x / d, z / d]
  }
  const rows = line.map(([x, z, y, half], i): Row => {
    if (!i) return top
    // The next 2.90 m segment (w1009144099) runs due south. Meet
    // its square end across the full width, including the west verge.
    const toe = !north && i === line.length - 1
    const [a, b] = toe ? [-1, 0] : normal(line[i - 1], line[i])
    const [c, d] = line[i + 1] ? normal(line[i], line[i + 1]) : [a, b]
    const scale = half / (1 + a * c + b * d)
    function point(side: number): P3 {
      const u = x + side * scale * (a + c),
        v = z + side * scale * (b + d)
      return [u, y ?? terrainHeight(u, v) - (toe ? 0.017 : 0.008), v]
    }
    return [point(-1), point(1)]
  })
  return rows.slice(1).map((row, i) => {
    const way = north ? (i < switchback ? 'w1024638285' : 'w508703894') : 'w508703891'
    const rails = i === line.length - 2 ? 0 : i === gate ? (north ? 1 : 2) : 3
    return floor(way, rows[i], row, rails)
  })
}

export const south = ramp(
  [span[0][1], span[0][0]],
  [
    [2676.4, -1783.3, 3.79, 2.255],
    [2675, -1778.5, 3.74, 2.18],
    [2673.74, -1774.19, 3.65, 2.09],
    // Flare the head of the south steps so a walker turning from the
    // risers clears the post on the bridge side of the opening.
    [2673.41, -1773.12, 3.6, 2.145],
    [2673.22, -1772.4, 3.58, 2.26],
    [2672.4, -1769.6, 3.58, 2.06],
    [2670.85, -1766.22, 3.46, 1.98],
    [2665.7, -1755.02, 3.02, 1.89],
    [2661, -1744.79, 2.61, 1.8],
    [2656.4, -1734.78, 2.16, 1.78],
    [2651, -1723.03, 1.58, 1.62],
    [2649.1, -1718.9, 1.34, 1.52],
    [2648, -1716.5, null, 1.45],
  ],
  false
)
export const north = ramp(
  span.at(-1)!,
  [
    [2691.4, -1826.5, 3.79, 2.255],
    [2693, -1830.85, 3.74, 2.18],
    [2694.81, -1835.78, 3.64, 2.05],
    [2695.32, -1837.17, 3.6, 2.01],
    [2695.57, -1837.84, 3.58, 2.01],
    [2696.3, -1840.2, 3.58, 1.99],
    [2697.3, -1844, 3.43, 1.9],
    [2696.1, -1857.2, 2.98, 1.82],
    [2699.5, -1860, 2.81, 1.78],
    [2703.2, -1857.5, 2.64, 1.76],
    [2706.7, -1854.5, 2.47, 1.75],
    [2718.4, -1839.8, 1.76, 1.74],
    [2721.2, -1834.2, 1.47, 1.7],
    [2722.78, -1828.52, 1.14, 1.6],
    [2723.7, -1825.2, null, 1.45],
  ],
  true
)

function flight(link: string, stairs: string, opening: Row, head: Vec2, toe: Vec2) {
  const dx = toe[0] - head[0],
    dz = toe[1] - head[1]
  const scale = 1.08 / Math.hypot(dx, dz)
  function step([x, z]: Vec2, side: number, high: boolean): P3 {
    const u = x - side * dz * scale,
      v = z + side * dx * scale
    return [u, high ? 3.58 : terrainHeight(u, v) - 0.008, v]
  }
  const top: Row = [step(head, -1, true), step(head, 1, true)]
  const foot: Row = [step(toe, -1, false), step(toe, 1, false)]
  return [floor(link, opening, top), floor(stairs, top, foot)]
}
const s = south[gate].corners,
  n = north[gate].corners
// Backless timber seats n9362240922 and n9362240921. OSM puts both at
// the downstream lip of the deck. Fit the cap between the end of the
// sloping cheek and the stair opening, as seen in Geograph 7056787.
function seat(a: P3, b: P3, side: number) {
  const dx = b[0] - a[0],
    dz = b[2] - a[2],
    d = Math.hypot(dx, dz)
  const strip = (out: number): Row => {
    const shift = ([x, y, z]: P3): P3 => [x - (out * side * dz) / d, y, z + (out * side * dx) / d]
    return [shift(a), shift(b)]
  }
  const flat = ([x, , z]: P3): Vec2 => [x, z]
  // The deck rail already closes the rear. Keep the collision face
  // just inside its mitred edge so walkHeight at the guard centre
  // picks up the raised path beneath the front of the plank.
  const [p, q] = strip(-0.085),
    [r, t] = strip(-0.055)
  const points: [Vec2, Vec2, Vec2, Vec2] = [flat(p), flat(q), flat(t), flat(r)]
  if (side < 0) points.reverse()
  return { strip, points }
}
export const seats = [seat(south[2].corners[0], s[0], -1), seat(north[2].corners[1], n[1], 1)]

export const flights = [
  flight('w1013754913', 'w1013754912', [s[0], s[3]], [2676.3, -1770.89], [2684.5, -1776]),
  flight('w1013754915', 'w1013754914', [n[2], n[1]], [2700.4, -1837.7], [2703.7, -1828.4]),
]
// Five receding beds flank the north steps in Geograph 7064995.
// Run the curb down the planter side of the stair, just beyond its
// closed edge. The bottom bed stops short of the turn from w1324475015.
const westOfSteps = ([x, , z]: P3): Vec2 => [x - 0.113, z + 0.04]
function curb([x, z]: Vec2, end: Vec2) {
  return (i: number): Vec2 => [x + ((end[0] - x) * i) / 5, z + ((end[1] - z) * i) / 5]
}
const left = curb([2697.68, -1837.18], [2694.16, -1826.93])
const right = curb(westOfSteps(flights[1][1].corners[1]), westOfSteps(flights[1][1].corners[2]))
export const beds = Array.from({ length: 5 }, (_, i) => {
  const points: [Vec2, Vec2, Vec2, Vec2] = [left(i), right(i), right(i + 1), left(i + 1)]
  return { points, y: 3.53 - i * 0.432 }
})
// Each curb has its own top. A single guard would leave an invisible
// ledge above the lower beds on the way down to the towpath.
const bedSolids: NonNullable<PlacePlan['solids']> = beds.map(({ points, y }, i) => {
  const [a, , c] = points
  const ground = terrainHeight((a[0] + c[0]) / 2, (a[1] + c[1]) / 2)
  return ['bed-' + i, points, y + 0.07 - ground, 'ground']
})
// Beyond the steps the ramps sit on planted banks. Give the outer
// slopes matching walking surfaces and keep the timber rails on the
// path edges. The widths are estimates from the downstream elevation.
function toe([x, y, z]: P3, opposite: P3, tip: boolean): P3 {
  const dx = x - opposite[0],
    dz = z - opposite[2]
  const width = tip ? 0.18 : Math.min(2.5, Math.max(0.25, y - terrainHeight(x, z)) * 1.4)
  const t = width / Math.hypot(dx, dz)
  const u = x + dx * t,
    v = z + dz * t
  return [u, terrainHeight(u, v) - 0.027, v]
}
export const banks = [south, north].flatMap((run) =>
  run.slice(gate + 1, -1).flatMap(({ way, corners: [a, b, c, d] }, i, slopes) => {
    const last = i === slopes.length - 1
    return [
      floor(way, [toe(a, b, i === 0), a], [toe(d, c, last), d], 0),
      floor(way, [b, toe(b, a, i === 0)], [c, toe(c, d, last)], 0),
    ]
  })
)
export const abbeyFloors: Floor[] = [...crossing, ...south, ...north, ...flights.flat(), ...banks]

// Stop the supports before the Chisholm Trail Jetty and Cam Towpath.
export const bearing = (length - 44) / 2
const outline = (from: number, to: number): [Vec2, Vec2, Vec2, Vec2] => {
  const corner = (s: number, u: number): Vec2 => {
    const [x, , z] = at(s, u, 0)
    return [x, z]
  }
  return [corner(from, -2.66), corner(from, 2.66), corner(to, 2.66), corner(to, -2.66)]
}
export default {
  bounds: [2644, -1865, 2728, -1714],
  ways: [...new Set(abbeyFloors.map((f) => f.way))],
  solids: [
    ['south', outline(-0.65, bearing), 2.6, 'ground'],
    ['north', outline(length - bearing, length + 0.65), 2.4, 'ground'],
    ['n9362240922', seats[0].points, 0.47, 'deck'],
    ['n9362240921', seats[1].points, 0.47, 'deck'],
    ...bedSolids,
  ],
} satisfies PlacePlan
