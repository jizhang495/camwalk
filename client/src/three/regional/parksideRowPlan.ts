import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frontFrame } from './parkerPlan'
import { solidBox, solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// Lines shared by the painters and the route planner for 20 to 25 Parkside. Distances run from
// the left end of a front as seen from the road, then out from it. This file holds no drawing
// code, because the planner loads it first. Widths follow the photographs named in
// parksideRow.ts, depths and heights the 2022 height survey.
export const corner = { id: 'w171421241', edge: 3, flank: 2 }
export const pediment = { id: 'w1054161938', edge: 3 }
export const tall = { id: 'w171421246', edge: 5 }

const outlines = new Map<string, Vec2[]>()
export function outlineOf(id: string) {
  let p = outlines.get(id)
  if (!p) outlines.set(id, (p = region.buildings.find((f) => f.id === id)!.points))
  return p
}
/** 20 and 21 Parkside. */
export const cornerAt = frontFrame(outlineOf(corner.id), corner.edge)
/** 22 Parkside. */
export const pedimentAt = frontFrame(outlineOf(pediment.id), pediment.edge)
/** The survey shows 23 to 25 further forward than the map, by as much as in the photographs. */
export const forward = 1.7
const mapped = frontFrame(outlineOf(tall.id), tall.edge)
export const tallAt: Frame = (u, v) => mapped(u, v + forward)

/** Square porches of 20 and 21: both ends along the front, how far they stand out, and their piers. */
export const porches = [
  { l: 0.02, r: 2.66, out: 1.5, pier: 0.62, high: 3.62 },
  { l: 7.42, r: 10.02, out: 1.42, pier: 0.58, high: 3.42 },
]
/** Area railings of 20 and 21, and the brick pier against 22. */
export const low = {
  rail: 1.28,
  high: 1.08,
  runs: [
    [2.68, 7.4],
    [10.04, 14.1],
  ] as Vec2[],
  pier: 14.36,
}

/** Lean-to behind No. 20 along Clarendon Street, seen in the photograph of 22 February 2008. */
export const lean = { l: -0.6, r: 3.6, far: -13.7, low: 4.8, high: 6 }
/** Old brick wall of the garden, from the lean-to to the garage wall of the studio. */
export const gardenWall: { line: Vec2[]; high: number } = {
  line: [
    [lean.l + 0.1, lean.far],
    [-0.1, -21],
    [0.74, -28.5],
  ],
  high: 2.35,
}
/** Bushes behind it: place, width and height. */
export const gardenBushes: [u: number, v: number, wide: number, high: number][] = [
  [1.7, -16.6, 2.4, 3.5],
  [1.9, -20.4, 2.8, 4.2],
  [2.3, -24.6, 2.2, 3.2],
]

/** The rails of 22 curve in to its steps. */
export const steps = { at: 6.42, half: 1.15, top: 0.5, out: 1.25 }
const railOut = (u: number) => 1.24 + 0.058 * u
/** One side of the curve from the rail to the wall beside the door, seen from the road. */
const curl = (side: 1 | -1): Vec2[] =>
  Array.from({ length: 5 }, (_, i): Vec2 => {
    const t = (i * Math.PI) / 8,
      u = steps.at + side * (steps.half + 0.55 - 0.45 * Math.sin(t))
    return [u, 0.95 + (railOut(u) - 0.95) * Math.cos(t)]
  })
export const pedimentRails: Vec2[][] = [
  [[0.35, railOut(0.35)], ...curl(-1), [steps.at - steps.half - 0.1, 0.3]],
  [[12.3, railOut(12.3)], ...curl(1), [steps.at + steps.half + 0.1, 0.3]],
]
export const pedimentPiers: [u: number, v: number, high: number][] = [[12.52, railOut(12.5), 1.75]]

/** 23 to 25: the three-storey part, the lower wing beside the drive and the rear rooms. */
export const range = { l: 1, r: 20.2, deep: 9.3, wing: 23.2, back: 0.9, rear: 18.2, inner: 15.8 }
export const doors = [2.15, 13.25, 19.05]
/** The front area of 23 to 25 reaches to the line of the rails of its neighbours. */
export const area = {
  out: (u: number) => 3.42 - 0.016 * u,
  high: 1.12,
  gate: 0.62,
  end: 23.05,
}
/** Railings of 23 to 25 between the open ways to the three doors. */
export const tallRails: Vec2[] = [
  [0.95, doors[0] - area.gate],
  [doors[0] + area.gate, doors[1] - area.gate],
  [doors[1] + area.gate, doors[2] - area.gate],
  [doors[2] + area.gate, area.end],
]
/** Clipped bushes in that area: place, width and height. */
export const bushes: [u: number, v: number, wide: number, high: number][] = [
  [5.6, 2.35, 1.5, 1.45],
  [7, 2.2, 1.6, 1.85],
  [14.9, 2.2, 1.5, 1.5],
]
/** Climber on the wall between the door of 24 and the window of 25. */
export const climber = { u: 14.75, w: 1.5, high: 5.6 }
/** Bicycles and wheeled bins behind those railings, each with its finish. */
export const bicycles: [u: number, v: number, kind: number][] = [
  [3.6, 2.75, 1],
  [15.95, 2.75, 2],
  [17.5, 2.7, 0],
]
export const wheeled: [u: number, v: number, kind: number][] = [
  [9.6, 2.55, 1],
  [11.75, 2.55, 0],
  [22.3, 2.3, 2],
]
/** Shut door of the passage between 22 and 23. */
export const passage = { l: 0.02, r: 0.98, v: -0.5, high: 2.75 }

/** Outlines for walkers where the drawn walls leave the map. */
export const parksideRings: [string, Vec2[]][] = [
  [
    corner.id,
    (
      [
        [0, 0],
        [-0.54, -11.57],
        [lean.l, lean.far],
        [lean.r, lean.far],
        [lean.r, -11.71],
        [13.95, -12.05],
        [14.65, 0],
      ] as Vec2[]
    ).map(([u, v]) => cornerAt(u, v)),
  ],
  [
    tall.id,
    (
      [
        [range.l, 0],
        [range.l, -range.deep],
        [range.inner, -range.deep],
        [range.inner, -range.rear],
        [range.wing, -range.rear],
        [range.wing, -range.back],
        [range.r, -range.back],
        [range.r, 0],
      ] as Vec2[]
    ).map(([u, v]) => tallAt(u, v)),
  ],
  [
    pediment.id,
    (
      [
        [0, 0],
        [0, -15.6],
        [8, -15.6],
        [8, -14.2],
        [10.7, -14.2],
        [10.7, -18.05],
        [12.79, -18.05],
        [12.79, 0],
      ] as Vec2[]
    ).map(([u, v]) => pedimentAt(u, v)),
  ],
]

function solids(): Solid[] {
  return [
    ...porches.flatMap(({ l, r, out, pier, high }, i) => [
      // Three closed sides on the left, open to the road and on the right.
      ...solidLine(`porch-${i}`, [cornerAt(l + 0.14, 0), cornerAt(l + 0.14, out)], 0.28, high),
      solidPost(`pier-${i}`, cornerAt(r - pier / 2, out - pier / 2), pier, high, Math.PI / 6),
      solidPost(`pier-in-${i}`, cornerAt(l + pier / 2, out - pier / 2), pier, high, Math.PI / 6),
      ...solidLine(`porch-right-${i}`, [cornerAt(r - 0.1, 0), cornerAt(r - 0.1, out)], 0.2, high),
    ]),
    ...low.runs.flatMap(([l, r], i) =>
      solidLine(`low-${i}`, [cornerAt(l, low.rail), cornerAt(r, low.rail)], 0.2, low.high)
    ),
    ...solidLine(
      'garden-wall',
      gardenWall.line.map(([u, v]) => cornerAt(u, v)),
      0.3,
      gardenWall.high
    ),
    ...gardenBushes.map(([u, v, wide, high], i) => solidPost(`shrub-${i}`, cornerAt(u, v), 0.8 * wide, high)),
    solidPost('low-pier', cornerAt(low.pier, low.rail), 0.5, 1.7),
    ...pedimentRails.flatMap((line, i) =>
      solidLine(
        `rail-${i}`,
        line.map(([u, v]) => pedimentAt(u, v)),
        0.18,
        1.1
      )
    ),
    ...pedimentPiers.map(([u, v, high], i) => solidPost(`post-${i}`, pedimentAt(u, v), 0.52, high)),
    solidBox('steps', pedimentAt, steps.at, steps.out / 2, 2 * steps.half, steps.out, steps.top),
    ...tallRails.flatMap(([l, r], i) =>
      solidLine(`area-${i}`, [tallAt(l, area.out(l)), tallAt(r, area.out(r))], 0.2, area.high)
    ),
    ...solidLine('area-end', [tallAt(area.end, -0.6), tallAt(area.end, area.out(area.end))], 0.18, area.high),
    ...bushes.map(([u, v, wide, high], i) => solidPost(`bush-${i}`, tallAt(u, v), 0.75 * wide, high)),
    ...bicycles.map(([u, v], i) => solidBox(`bike-${i}`, tallAt, u, v, 1.7, 0.35, 1)),
    ...wheeled.map(([u, v], i) => solidBox(`bin-${i}`, tallAt, u, v, 0.58, 0.68, 1.05)),
    ...solidLine(
      'passage',
      [tallAt(passage.l - 0.4, passage.v), tallAt(passage.r, passage.v)],
      0.24,
      passage.high
    ),
  ]
}
export const parksideSolids: Solid[] = solids().map((s) => ({ ...s, id: 'parkside-' + s.id }))
