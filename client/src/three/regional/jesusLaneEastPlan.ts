import type { Vec2 } from '../../geo'
import { bayRing, frameOf, solidBox, solidQuad, type Frame, type Solid } from './solidSpans'

// 62 to 72 Jesus Lane in figures: fronts, doors, bays, steps, areas and the
// outline of the corner house. The painters and the route planner both read
// them, so this file holds no drawing code. Openings were measured in
// photographs of 2000, 2008 and 2013 fitted together to the mapped party
// lines. The sources stand with the painters. Distances on a front run from
// its left end as seen from the street, which is the east end.

/** Corners of the outlines along the street, from the corner house to Belmont Place, and behind it. */
const front: Vec2[] = [
  [636.8, -416.3],
  [632, -417.4],
  [626.1, -418.7],
  [620.3, -420],
  [614.4, -421.3],
  [608.6, -422.6],
  [602.7, -423.9],
  [596.8, -425.2],
  [591, -426.5],
  [585.1, -427.8],
  [579.2, -429.1],
  [573.6, -430.3],
]
const back: Vec2[] = [
  [632.1, -407.7],
  [630, -408.2],
  [624.1, -409.5],
  [618.2, -410.8],
  [612.4, -412.1],
  [606.5, -413.4],
  [600.6, -414.7],
  [594.8, -416],
  [588.9, -417.3],
  [583, -418.6],
  [577.2, -419.9],
  [571.6, -421.1],
]

export type Line = { at: Frame; w: number; a: Vec2; b: Vec2 }
/** A wall from its left to its right end as seen from outside. U runs along it, V out of it. */
export function lineOf(a: Vec2, b: Vec2): Line {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    mid = frameOf(a, b)
  return { at: (u, v) => mid(u - w / 2, v), w, a, b }
}

export type House = {
  number: number
  /** Place in the row, counted from the corner house. */
  place: number
  /** End of the front at which the doors of a pair stand side by side. */
  door: 'left' | 'right'
  /** One gable over both houses of the pair, or a dormer on each. */
  gable?: boolean
  /** Rear wing under the eaves, or a low one under a tall gable. */
  wing: 'high' | 'low'
}
export const houses: Record<string, House> = {
  w100355812: { number: 71, place: 1, door: 'right', gable: true, wing: 'high' },
  w100355813: { number: 70, place: 2, door: 'left', gable: true, wing: 'high' },
  w100355814: { number: 69, place: 3, door: 'right', wing: 'low' },
  w100355815: { number: 68, place: 4, door: 'left', wing: 'low' },
  w100355816: { number: 67, place: 5, door: 'right', gable: true, wing: 'high' },
  w100355817: { number: 66, place: 6, door: 'left', gable: true, wing: 'high' },
  w100355818: { number: 65, place: 7, door: 'right', wing: 'low' },
  w100355811: { number: 64, place: 8, door: 'left', wing: 'low' },
}
export const cornerId = 'w100355820'
/** The listed pair of about 1830. */
export const pair: Record<string, { number: number; place: number; door: 'left' | 'right' }> = {
  w100355810: { number: 63, place: 9, door: 'right' },
  w100355809: { number: 62, place: 10, door: 'left' },
}
export const frontLine = (place: number) => lineOf(front[place], front[place + 1])
export const rearLine = (place: number) => lineOf(back[place + 1], back[place])
export const westLine = (place: number) => lineOf(front[place + 1], back[place + 1])

/** Height zero of all figures: the pavement before Nos 64 to 68. The terrace itself is level. */
export const datum = 2.34
/** Canted bay: middle from the party line between the doors, half widths, depth. */
export const bay = { at: 3.85, half: 1.33, front: 0.77, out: 0.6 }
/** Half of the steps that a pair shares, the landing and the foot. */
export const steps = { half: 1.38, landing: 1.08, deep: 0.45, reach: 1.46 }
/** The railings stand this far from the wall. */
export const area = 1.4
/** Rear wings: half their width and their depth. */
export const wings = { high: { half: 2.7, out: 1.5 }, low: { half: 2.4, out: 1.3 } }
export const along = (door: 'left' | 'right', w: number) => (t: number) => (door === 'left' ? t : w - t)

// The corner house has a splayed corner, a range that stands back for its door
// and another that stands forward to King Street. The map draws one splay
// there. The outline comes from the photographs of the front and of King Street
// and from the Environment Agency surface of 2022, to about 0.3 m.
const street = frontLine(0)
export const spot = (s: number, v: number): Vec2 => street.at(s, v)
export const cornerPlan = {
  east: [0, 0],
  splay: [-0.6, -1.25],
  nook: [-1.25, -4.1],
  wing: [-2.9, -4.25],
  point: [-2.95, -6.6],
  fold: [-1.1, -8.4],
  bend: [-0.95, -9.84],
  south: [0.05, -11.85],
} satisfies Record<string, Vec2>
export const southWest: Vec2 = [631.6, -405.1]
export const cornerRing: Vec2[] = [
  back[0],
  southWest,
  ...[
    cornerPlan.south,
    cornerPlan.bend,
    cornerPlan.fold,
    cornerPlan.point,
    cornerPlan.wing,
    cornerPlan.nook,
    cornerPlan.splay,
    cornerPlan.east,
  ].map(([s, v]) => spot(s, v)),
  front[1],
  back[1],
]
const mapped = (from: Vec2, to: Vec2) => lineOf(spot(...from), spot(...to))
/** Walls of the corner house that carry a bay of their own. */
export const sideWall = mapped(cornerPlan.nook, cornerPlan.splay)
export const foldWall = mapped(cornerPlan.fold, cornerPlan.point)
export const cornerBay = { at: 2.7, half: 1.33, front: 0.77, out: 0.6 }
export const sideBay = { at: 1.02, half: 0.76, front: 0.5, out: 0.45 }
export const foldBay = { at: 1.25, half: 0.76, front: 0.5, out: 0.45 }
/** Stone step in the angle before the door, as distances from the nook along the wall and out of it. */
export const doorStep: Vec2[] = [
  [0, 0],
  [1.62, 0],
  [1.52, 0.5],
  [1.18, 0.86],
  [0.66, 1.02],
  [0, 1.02],
]
export const nookWall = mapped(cornerPlan.wing, cornerPlan.nook)

/** Nos 62 and 63: the flight they share, and the railings round the corner of Belmont Place. */
export const pairSteps = { half: 1.34, landing: 0.98, deep: 0.5, reach: 1.74 }
export const pairArea = 1.68

/**
 * Paving from the areas to the kerb before the row, and round the corner of King Street.
 * Distances along the front and out of it. Each piece is convex.
 */
const edge: Vec2[] = [
  [-3.6, 5.75],
  [-5.9, 5.1],
  [-7.9, 4],
  [-8.2, 1.3],
  [-7.7, -1.2],
  [-7.4, -3],
  [-6.9, -4.4],
  [-6.4, -5.6],
  [-5.5, -7.5],
  [-4.6, -9.9],
  [-3.9, -11.3],
  [-2.8, -12.6],
]
const { east, splay, nook, wing, point, fold, bend, south } = cornerPlan
export const forecourt: Vec2[][] = [
  [[0.1, 1.48], [0.1, 5.8], edge[0], edge[1]],
  [east, [0.1, 1.48], edge[1], edge[2], edge[3]],
  [splay, east, edge[3], edge[4]],
  [nook, splay, edge[4], edge[5]],
  [wing, nook, edge[5], edge[6]],
  [point, wing, edge[6], edge[7], edge[8]],
  [fold, point, edge[8], edge[9]],
  [bend, fold, edge[9], edge[10]],
  [south, bend, edge[10], edge[11]],
  [[-0.2, -11.83], edge[11], [-1.2, -13.8], [1.4, -13.25]],
].map((piece) => piece.map(([s, v]) => spot(s, v)))
/** Outer edge of the paving: the service road up to No. 65, then the mapped footway. */
const outer: Vec2[] = [
  [0.1, 5.85],
  [20, 5.55],
  [35, 5.35],
  [41, 5.95],
  [44.5, 6.4],
  [47, 4.8],
  [53, 4.3],
  [64.7, 4.1],
]
/** Pieces of that paving before one house, from a distance off its wall, or of the kerb along its edge. */
export function paving(place: number, near: number, kerb = false): Vec2[][] {
  const own = frontLine(place),
    away = (p: Vec2) => Math.hypot(p[0] - front[0][0], p[1] - front[0][1]),
    [from, to] = [Math.max(0.1, away(front[place])), away(front[place + 1])]
  const far = (s: number) => {
    const i = Math.max(
        1,
        outer.findIndex(([u]) => u >= s) >= 0 ? outer.findIndex(([u]) => u >= s) : outer.length - 1
      ),
      [[a, b], [c, d]] = [outer[i - 1], outer[i]]
    return b + ((d - b) * (s - a)) / (c - a)
  }
  const stops = [from, ...outer.map(([s]) => s).filter((s) => s > from && s < to), to]
  return stops.slice(1).map((b, i) => {
    const a = stops[i],
      // The front bends back a little from house to house, so the inner edge keeps to the house itself.
      back = (s: number) => (kerb ? spot(s, far(s) - 0.3) : own.at(s - away(front[place]), near)),
      edge = (s: number) => spot(s, far(s) - (kerb ? 0.12 : 0))
    return [back(a), back(b), edge(b), edge(a)]
  })
}

type Bay = { at: number; half: number; front: number; out: number }
const bays = (id: string, { at }: Line, b: Bay, height: number): Solid => {
  const [p, q, r, s] = bayRing(b.at, b).map(([u, v]) => at(u, -v))
  return solidQuad(id, [p, q, r, s], height)
}
const span = (id: string, { at }: Line, l: number, r: number, near: number, far: number, height: number) =>
  solidBox(id, at, (l + r) / 2, (near + far) / 2, r - l, far - near, height)

function terrace(): Solid[] {
  return Object.values(houses).flatMap(({ number, place, door, wing }) => {
    const line = frontLine(place),
      rear = rearLine(place),
      { half, out } = wings[wing],
      x = along(door, line.w),
      z = along(door === 'left' ? 'right' : 'left', rear.w)
    const sides = (t: number, u: number, f: typeof x): [number, number] => [
      Math.min(f(t), f(u)),
      Math.max(f(t), f(u)),
    ]
    return [
      span(`${number}-steps`, line, ...sides(0, steps.half, x), 0, steps.reach, steps.landing),
      span(`${number}-area`, line, ...sides(steps.half, line.w, x), 0, area + 0.1, 1.2),
      span(`${number}-wing`, rear, ...sides(0, half, z), 0, out, 7),
    ]
  })
}
function cornerHouse(): Solid[] {
  const step = doorStep.map(([u, v]) => nookWall.at(nookWall.w - u, v))
  return [
    span('72-area', street, 0.1, street.w, 0, area + 0.1, 1.2),
    bays('72-side-bay', sideWall, sideBay, 4.4),
    bays('72-fold-bay', foldWall, foldBay, 4.4),
    solidQuad('72-step', [step[0], step[1], step[3], step[5]], 0.5),
  ]
}
function listed(): Solid[] {
  return Object.values(pair).flatMap(({ number, place, door }) => {
    const line = frontLine(place),
      x = along(door, line.w),
      [a, b, c] = [x(0), x(pairSteps.half), x(line.w)]
    return [
      span(`${number}-steps`, line, Math.min(a, b), Math.max(a, b), 0, pairSteps.reach, pairSteps.landing),
      span(`${number}-area`, line, Math.min(b, c), Math.max(b, c), 0, pairArea + 0.1, 1.2),
    ]
  })
}
export const jesusLaneEastSolids: Solid[] = [...terrace(), ...cornerHouse(), ...listed()].map((s) => ({
  ...s,
  id: 'jesus-lane-east-' + s.id,
}))
