import { chisholmCut as cut, terrainHeight, terrainGrids } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import type { Floor } from '../../placeFloors'
import type { PlacePlan } from '../../places'

// D08 B359 to D07 G028. The mapped cycleway w923024318 passes
// under both carriageways and both public footways. Keep their IDs
// on the top, as the traffic and the walk below choose different floors.
const east = 'w4188083',
  west = 'w9678055'
export const trails = ['w1012633544', 'w508703893']
const walkNorth = 'w3875384',
  walkSouth = 'w1010295551'
export const span = 14
export const north = (r: number) => -0.22 - r * 0.245
export const south = (r: number) => cut.length + 0.22 - r * 0.385 + Math.max(0, -8 - r) * 0.17
type P3 = Floor['corners'][number]
export const station = (s: number, r: number, y: number): P3 => {
  const [x, z] = cut.point(s, r)
  return [x, y, z]
}

// The axes converge at the east end. The surveyed footways continue
// separately past the two kerbs. Widen the west tie at the dogleg in
// w1010295551 to give the pedestrian route a full metre to the rail.
function row(r: number) {
  const a = 9.09 - 0.248 * r + Math.max(0, -9 - r) * 0.196
  const b = 15.54 - 0.535 * r + Math.max(0, -r) * 0.042
  const l = a - 4.14,
    h = b + 4.48
  const footA = Math.min(l - 1.92, 3.32 - 0.336 * r)
  const footB = Math.max(h + 1.92, 23.02 - 0.482 * r + Math.max(0, -6 - r) * 0.116)
  return [
    north(r),
    footA,
    l - 0.14,
    l,
    l + 1.25,
    l + 1.4,
    (a + b) / 2,
    h - 1.4,
    h - 1.25,
    h,
    h + 0.14,
    footB,
    south(r),
  ]
}

const stations = [-span, -12, -9, -5.5, -2.63, 2.63, 5.5, 9, 12, span]
const strips = [
  walkNorth,
  walkNorth,
  walkNorth,
  east,
  east,
  east,
  west,
  west,
  west,
  walkSouth,
  walkSouth,
  walkSouth,
]

// Carry every change of grade from the original two ties into the deck.
// The 16 m terrain triangles change at x, z and their diagonal x−z.
const slopeBreaks = strips.map((_, i) => {
  const knots = [0, 1]
  const step = terrainGrids[0].step
  for (const r of [-span, span]) {
    const knotsAt = row(r)
    const [x, z] = cut.point(knotsAt[i], r),
      [a, b] = cut.point(knotsAt[i + 1], r)
    for (const [start, end] of [
      [x, a],
      [z, b],
      [x - z, a - b],
    ]) {
      const next = Math.ceil(Math.min(start, end) / step) * step
      if (next > Math.min(start, end) + 0.001 && next < Math.max(start, end) - 0.001)
        knots.push((next - start) / (end - start))
    }
  }
  return knots.sort((a, b) => a - b)
})

function section(r: number) {
  const sign = Math.sign(r)
  const knots = row(r),
    outer = row(sign * span)
  const tie = Math.max(0, (Math.abs(r) - 5.5) / (span - 5.5))
  return slopeBreaks.map((breaks, j) =>
    breaks.map((t): P3 => {
      const lerp = (points: number[]) => points[j] + t * (points[j + 1] - points[j])
      const s = lerp(knots),
        [x, z] = cut.point(s, r)
      const level = 3.79 - 0.029 * sign * Math.min(Math.abs(r), 5.5) + 0.003 * (s - 12)
      const join = terrainHeight(...cut.point(lerp(outer), sign * span))
      return [x, Math.max(terrainHeight(x, z), level + (join - level) * tie), z]
    })
  )
}

const rows = stations.map(section)
export const deck = rows.slice(1).map((right, i) => {
  const left = rows[i]
  const overTrail = stations[i] === -2.63
  const protectedEdge = Math.max(Math.abs(stations[i]), Math.abs(stations[i + 1])) <= 12
  return strips.flatMap((way, j) =>
    right[j].slice(1).map((p, t): Floor & { band: number } => ({
      way,
      band: j,
      corners: [left[j][t], left[j][t + 1], p, right[j][t]],
      rails: protectedEdge ? (!j && !t ? 1 : j === 11 && t + 2 === right[j].length ? 2 : 0) : 0,
      ...(overTrail ? { soffit: cut.soffit } : {}),
    }))
  )
})

// w1022659150 drops eight steps to the bend, with a handrail each
// side. End both just before the through path.
function step(t: number, r: number): P3 {
  const x = 2428 + t * 0.196 + r * 0.981,
    z = -1087.8 + t * 0.981 - r * 0.196
  return [x, terrainHeight(x, z), z]
}
export const steps: Floor = {
  way: 'w1022659150',
  corners: [step(0.28, 0.79), step(0.28, -0.79), step(4.31, -0.79), step(4.31, 0.79)],
  rails: 3,
}
export const newmarketFloors: Floor[] = [...deck.flat(), steps]

// The two portal faces turn outwards around planted banks. Follow the
// curved approach under the chapel hedge. Keep the stairs and the
// separate w1012633545 link to the road clear.
// https://www.geograph.org.uk/photo/7052722
// https://www.geograph.org.uk/photo/7359529
const solids: NonNullable<PlacePlan['solids']> = []
export const slopes: { corners: P3[]; last: boolean }[] = []
export const cheeks: { outer: boolean; side: number; rim: P3[] }[] = []
const L = cut.length
for (const side of [-1, 1]) {
  const r = side * 2.5
  const a = north(r),
    b = south(r)
  const inside = (s: number) => cut.point(s, r)
  const outside = (s: number) => cut.point(s, r + side * 0.33)
  solids.push(['under' + side, [inside(a), inside(b), outside(b), outside(a)], 2.82, 'ground'])
  function cheek(outer: boolean, line: P3[]) {
    const rim = line.map(([s, v, top]) => station(s, v, top))
    cheeks.push({ outer, side, rim })
    // Keep the ground at path level under the lintel. The bank behind
    // each wall rises to meet the deck over the same skew as its kerb.
    const edge = outer ? south : north
    const out = outer ? 1 : -1
    const sections = line.map(([s, r, y], i) => {
      const v = side * 11.8
      const d = i ? s - edge(r) : out * 0.08
      const x = r + side * 0.38
      const low = station(i ? s : edge(x) + d, x, i ? y - 0.29 : 3.72 - 0.029 * x)
      const at = cut.point(edge(v) + d, v)
      const far = station(edge(v) + d, v, terrainHeight(...at) - 0.05)
      return [low, far]
    })
    for (let i = 1; i < sections.length; i++) {
      const [a, b] = sections[i - 1],
        [d, c] = sections[i]
      const face = [a, b, c, d]
      slopes.push({ corners: face, last: i + 1 === sections.length })
      const map = ([x, , z]: P3): [number, number] => [x, z]
      const y = terrainHeight((a[0] + c[0]) / 2, (a[2] + c[2]) / 2)
      solids.push([
        (outer ? 'sb' : 'nb') + side + '-' + i,
        [map(a), map(b), map(c), map(d)],
        Math.max(1.22, (a[1] + d[1]) / 2 - y + 0.38),
        'ground',
      ])
    }
    for (let i = 1; i < line.length; i++) {
      const [s, v, y] = line[i - 1],
        [t, w, h] = line[i]
      const shoulder = side * 0.39
      // The first course finishes against the skew of the raised parapet.
      const foot = (v: number) => cut.point(i > 1 ? s : outer ? south(v) + 0.03 : north(v) - 0.03, v)
      const base = terrainHeight(...cut.point((s + t) / 2, (v + w + shoulder) / 2))
      solids.push([
        (outer ? 'south' : 'north') + side + '-' + i,
        [foot(v), cut.point(t, w), cut.point(t, w + shoulder), foot(v + shoulder)],
        Math.max(1.18, (h + y) / 2 - base + 1.07),
        'ground',
      ])
    }
  }
  cheek(
    false,
    side < 0
      ? [
          [a, r, 4.73],
          [-2.4, -2.71, 3.49],
          [-4.38, -2.58, 2.67],
          [-6.13, -2.06, 2.06],
          [-8, -0.88, 1.49],
        ]
      : [
          [a, r, 4.73],
          [-2.3, 2.89, 3.82],
          [-3.74, 3.61, 3],
          [-5.18, 4.79, 2.32],
          [-6.66, 6.78, 1.82],
          [-7.8, 9.12, 1.48],
        ]
  )
  cheek(true, [
    [b, r, 5.06],
    [L + 2.61, side * 3.28, 3.78],
    [L + 4.69, side * 4.28, 2.91],
    [L + 6.68, side * 5.32, 2.14],
    [L + 8.29, side * 5.46, 2.07],
  ])
}

// The black estate rail stands just inside the grass edge w1062471610.
// Estimate the ends from Geograph 7052722. Leave the stair landing open.
export const estate: Vec2[] = [
  [2432.12, -1086.47],
  [2435.02, -1086.4],
  [2442.93, -1094.1],
  [2447.16, -1099.8],
]
export default {
  bounds: [2393, -1101, 2449, -1042],
  walls: [['estate', estate, 0.075, 0.97]],
  ways: [walkNorth, walkSouth, east, west, ...trails, steps.way],
  unraised: [east, west],
  solids,
} satisfies PlacePlan
