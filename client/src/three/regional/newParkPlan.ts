import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { Floor } from './placeFloors'
import { frameAt, solidBox, solidLine, solidPost, solidShrub, type Frame, type Solid } from './solidSpans'

// 14 to 20 New Park Street and 15 to 27 Portugal Street, by Barber Casanovas Ruffles, 1996:
// two rows of four houses and the corner block with three vaults between them, with the stairs,
// railings and raised forecourt that walkers go round or climb. newParkHouses.ts and
// newParkCorner.ts draw them. This file holds no drawing code, because the walk loads it first.
//
// The map draws the row on Portugal Street 2.8 m too near to the street. The 1 m height survey, the
// fence mapped along its back and the light wells in the photographs all put it farther back.

export const north = 'w172405864',
  south = 'w172403412',
  wingA = 'w172403410',
  corner = 'w172403409',
  wingB = 'w172403407'

type Line = [Vec2, Vec2]
const span = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const unit = (a: Vec2, b: Vec2): Vec2 => [(b[0] - a[0]) / span(a, b), (b[1] - a[1]) / span(a, b)]
const move = ([x, z]: Vec2, ...steps: [Vec2, number][]): Vec2 =>
  steps.reduce<Vec2>(([p, q], [[u, v], d]) => [p + u * d, q + v * d], [x, z])
/** Where two lines cross. */
function meet([a, b]: Line, [c, d]: Line): Vec2 {
  const [ux, uz, vx, vz] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]]
  const t = ((c[0] - a[0]) * vz - (c[1] - a[1]) * vx) / (ux * vz - uz * vx)
  return [a[0] + t * ux, a[1] + t * uz]
}
/** Mean ground at some places, which is the datum of a front. */
const datum = (places: Vec2[]) => places.reduce((sum, [x, z]) => sum + terrainHeight(x, z), 0) / places.length

/** Clear width of the open part of each house, and of the brick pier beside it. */
export const recess = 3.1,
  pier = 2.11
const pitch = recess + pier
/** Main levels of the rows in metres above the pavement. */
export const landing = 0.85
/** Outside stair to each front door: beside the pier, from the wall to the railing. */
export const stair = { wide: 1.1, run: 1.2, steps: 5 } as const

export type Row = {
  id: string
  /** Metres along the front from left to right, seen from the street, and out from it. */
  at: Frame
  start: Vec2
  yaw: number
  left: number
  right: number
  depth: number
  /** Distance of the railing from the front. */
  rail: number
  /** 1 where the glazed tower stands left of the balcony, -1 where it stands right of it. */
  hand: 1 | -1
  /** Left end of the open part of each house. */
  open: number[]
  level: number
}
function row(
  id: string,
  [a, b]: Line,
  back: number,
  rest: Omit<Row, 'id' | 'at' | 'start' | 'yaw' | 'level'>
): Row {
  const [dx, dz] = unit(a, b),
    yaw = Math.atan2(-dz, dx)
  const start = move(a, [[dz, -dx], back]),
    at = frameAt(start, yaw)
  const { left, right, rail } = rest
  const level = datum([0.1, 0.5, 0.9].map((t) => at(left + t * (right - left), rail + 0.4))) + 0.06
  return { id, at, start, yaw, level, ...rest }
}
export const rows = {
  north: row(
    north,
    [
      [82.5, -701.2],
      [99.5, -689.3],
    ],
    0,
    {
      left: 0,
      right: 21.2,
      depth: 9.75,
      rail: 1.5,
      hand: 1,
      open: [0, 1, 2, 3].map((i) => 0.35 + i * pitch),
    }
  ),
  south: row(
    south,
    [
      [121.4, -692.9],
      [133.6, -710.4],
    ],
    2.8,
    {
      left: -2.76,
      right: 20.44,
      depth: 9.4,
      rail: 1.85,
      hand: -1,
      open: [0, 1, 2, 3].map((i) => 20.44 - pier - recess - i * pitch).reverse(),
    }
  ),
}
/** Position in an open part, measured from the side of the tower. */
export const from = ({ hand }: Row, l: number, x: number) => (hand > 0 ? l + x : l + recess - x)
/** Middle and width of the stair of each house along the front. */
export const stairAt = (r: Row, l: number) => from(r, l, recess - stair.wide / 2)

// The corner block. Wing A runs back from New Park Street, wing B from Portugal Street. Each has a
// broad front part and a bay that stands back, and a narrow splay joins them in the inner corner.
const [a0, a1, a9]: Vec2[] = [
    [99.7, -688.6],
    [104.1, -685.5],
    [107.8, -690.9],
  ],
  [b0, b1, b9]: Vec2[] = [
    [117.7, -692.1],
    [114.8, -687.8],
    [110.5, -690.5],
  ],
  rear: Vec2 = [106.9, -699.3]
/** Into the block along each wing, and from the forecourt through its long wall. */
export const alongA = unit(a1, a9),
  alongB = unit(b1, b9)
export const inA: Vec2 = [alongA[1], -alongA[0]],
  inB: Vec2 = [-alongB[1], alongB[0]]
const setBack = 0.3,
  splay = 0.95
const a2 = move(a1, [alongA, 5.4]),
  b2 = move(b1, [alongB, 5.25])
const a3 = move(a2, [inA, setBack]),
  b3 = move(b2, [inB, setBack])
const inner = meet([a3, move(a3, [alongA, 1])], [b3, move(b3, [alongB, 1])])
export const block = {
  a0,
  a1,
  a2,
  a3,
  /** Ends of the splay. */
  c1: move(inner, [alongA, -splay]),
  c2: move(inner, [alongB, -splay]),
  b3,
  b2,
  b1,
  b0,
  /** Back of the front part of each wing. */
  backA: meet([a2, a3], [a0, rear]),
  backB: meet([b2, b3], [b0, rear]),
  rear,
}

/** Walking outlines: the walls that are drawn. */
export const newParkRings: [string, Vec2[]][] = [
  ...Object.values(rows).map(({ id, at, left, right, depth }): [string, Vec2[]] => [
    id,
    [at(left, 0), at(right, 0), at(right, -depth), at(left, -depth)],
  ]),
  [wingA, [block.a1, block.a2, block.backA, block.a0]],
  [corner, [block.a3, block.c1, block.c2, block.b3, block.backB, block.rear, block.backA]],
  [wingB, [block.b1, block.b0, block.backB, block.b2]],
]

// The forecourt fills the corner between the two railing lines.
const railA: Line = [rows.north.at(0, rows.north.rail), rows.north.at(30, rows.north.rail)],
  railB: Line = [rows.south.at(-30, rows.south.rail), rows.south.at(0, rows.south.rail)]
const street = meet(railA, railB),
  alongRailA = unit(railA[1], railA[0]),
  alongRailB = unit(railB[0], railB[1])
const inward = unit([0, 0], [alongRailA[0] + alongRailB[0], alongRailA[1] + alongRailB[1]])
/** Curved steps in the corner: sectors about one centre. */
export const steps = { n: 5, top: 1.7, run: 0.3, half: (50 * Math.PI) / 180, rise: 0.15 } as const
const foot = steps.top + (steps.n - 1) * steps.run
const reach = foot * Math.sin(steps.half)
export const stepsCentre = move(street, [inward, reach + foot * Math.cos(steps.half)])
/** A point at a radius about that centre. A positive angle turns towards Portugal Street. */
export function stepPoint(radius: number, turn: number): Vec2 {
  const side: Vec2 = [-inward[1], inward[0]]
  const s = side[0] * alongRailB[0] + side[1] * alongRailB[1] > 0 ? 1 : -1
  return move(stepsCentre, [inward, -radius * Math.cos(turn)], [side, s * radius * Math.sin(turn)])
}
export const courtRise = steps.n * steps.rise
export const courtLevel =
  datum([stepPoint(foot + 0.6, -0.5), stepPoint(foot + 0.6, 0), stepPoint(foot + 0.6, 0.5)]) + 0.06

const endB = -6.25
/** Dwarf walls with railings: from the back of each wing's street end round to the steps. */
export const courtWalls: Vec2[][] = [
  [
    a0,
    meet([a0, move(a0, [inA, 0], [alongA, 1])], railA),
    stepPoint(foot, -steps.half),
    stepPoint(steps.top, -steps.half),
  ],
  [
    rows.south.at(endB, rows.south.rail - 1.55),
    rows.south.at(endB, rows.south.rail),
    stepPoint(foot, steps.half),
    stepPoint(steps.top, steps.half),
  ],
]
/** Open gate at the head of the steps: half its width as an angle. */
export const gate = { half: 0.36, radius: steps.top - 0.12 }
/** Flags between the forecourt and the mapped pavement, round the corner of the two streets. */
const flagsFrom = (r: Row, u: number, out: number): Line => [r.at(0, r.rail + out), r.at(u, r.rail + out)]
const kerbCorner = meet(flagsFrom(rows.north, 30, 1.1), flagsFrom(rows.south, -30, 1.1))
export const courtFlags: Vec2[][] = [
  [
    rows.north.at(rows.north.right, rows.north.rail - 0.12),
    rows.north.at(rows.north.right, rows.north.rail + 1.1),
    kerbCorner,
    street,
  ],
  [rows.south.at(endB, rows.south.rail - 0.12), rows.south.at(endB, rows.south.rail + 1.1), kerbCorner, street],
  [stepPoint(foot, -steps.half), stepPoint(foot, 0), stepPoint(foot, steps.half), street],
]
export const wallTop = courtRise + 0.06,
  courtRail = 0.9

const high = (y: number) => courtLevel + y
const corners = (points: Vec2[], heights: number[]): Floor['corners'] => {
  // Anticlockwise from above, where Z points south.
  const area = points.reduce((sum, [x, z], i) => {
    const [u, v] = points[(i + 1) % 4]
    return sum + x * v - z * u
  }, 0)
  const ring = points.map(([x, z], i): [number, number, number] => [x, heights[i], z])
  return (area > 0 ? ring.reverse() : ring) as Floor['corners']
}
const onRail = (line: Line, p: Vec2, dir: Vec2) => meet(line, [p, move(p, [dir, 1])])
const footA = onRail(railA, a1, alongA),
  footB = onRail(railB, b1, alongB)
/** Strips of the forecourt before the round ends, as rings. */
export const courtEnds: Vec2[][] = [
  [a0, onRail(railA, a0, alongA), footA, a1],
  [rows.south.at(endB, 0.3), rows.south.at(endB, rows.south.rail), footB, b1],
]
/** Head of the steps, in pieces that match the flight. */
const third = [0, 1, 2, 3].map((i) => (i / 1.5 - 1) * steps.half)
const flag = (points: Vec2[]): Floor => ({
  way: 'new-park-court',
  corners: corners(
    points,
    points.map(() => high(courtRise))
  ),
  rails: 0,
})
const fan = (a: Vec2, b: Vec2): Floor => flag([stepsCentre, a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b])
/** The curved flight, the court between the wings and its strips along both streets. */
export const newParkFloors: Floor[] = [
  ...third.slice(1).map((r, i): Floor => {
    const l = third[i]
    const [low, top] = [foot + 0.22, steps.top]
    const ground = (p: Vec2) => terrainHeight(...p) + 0.05
    const p = [stepPoint(low, l), stepPoint(low, r), stepPoint(top, r), stepPoint(top, l)]
    return {
      way: 'new-park-steps',
      corners: corners(p, [ground(p[0]), ground(p[1]), high(courtRise), high(courtRise)]),
      rails: 0,
    }
  }),
  ...third.slice(1).map((r, i) => fan(stepPoint(steps.top, third[i]), stepPoint(steps.top, r))),
  fan(footA, stepPoint(foot, -steps.half)),
  fan(stepPoint(foot, steps.half), footB),
  fan(footB, b1),
  fan(b1, inner),
  fan(inner, a1),
  fan(a1, footA),
  ...courtEnds.map(flag),
]

/** Shrubs of the forecourt on the side of New Park Street: place, width and height above it. */
export const courtShrubs: [Vec2, number, number][] = [
  [rows.north.at(23.2, 0.98), 0.95, 1.5],
  [rows.north.at(24.4, 1), 1, 1.15],
  [rows.north.at(25.7, 0.95), 1.05, 1.6],
  [rows.north.at(27.3, 0.85), 1.25, 1.35],
  [rows.north.at(29, 0.8), 1.15, 0.95],
]
/** Low clipped hedge along Portugal Street. */
export const courtHedge: Vec2[] = [
  rows.south.at(endB - 0.3, rows.south.rail - 0.55),
  move(stepPoint(foot, steps.half), [alongRailB, 0.4], [inward, 0.75]),
]
/** Thin posts under the balconies and the eaves of the corner, from left to right. */
const outA: Vec2 = [-inA[0], -inA[1]],
  outB: Vec2 = [-inB[0], -inB[1]]
export const balconyDeep = 1.05
export const posts: Vec2[] = [
  ...[1.45, 3.95].map((d) => move(a1, [alongA, d], [outA, balconyDeep - 0.1])),
  ...[1.3, 3.8].map((d) => move(b1, [alongB, d], [outB, balconyDeep - 0.1])),
]
/** The splay: its middle, its direction from left to right and the way out of it. */
export const splayMid: Vec2 = [(block.c1[0] + block.c2[0]) / 2, (block.c1[1] + block.c2[1]) / 2]
export const splayAlong = unit(block.c1, block.c2)
export const splayOut: Vec2 = [-splayAlong[1], splayAlong[0]]
/** Its dormer and balcony stand forward on two posts that reach the eaves. */
export const dormer = { half: 0.64, out: 0.62 }
export const tallPosts: Vec2[] = [-1, 1].map((s) =>
  move(splayMid, [splayAlong, s * dormer.half], [splayOut, dormer.out - 0.06])
)

// Fences and walls behind the houses. The map has a fence along both backs.
export const yardWall: Vec2[] = [
  rows.north.at(0, -rows.north.depth),
  rows.north.at(0, -rows.north.depth - 2.1),
  rows.north.at(20.95, -rows.north.depth - 2.1),
]
export const pathWall: Vec2[] = [rows.north.at(0, -rows.north.depth - 2.1), [93.7, -717]]
export const yardHigh = 1.8

const walls = (r: Row, name: string): Solid[] => {
  const out: Solid[] = [],
    ends: Vec2[] = r.open.map((l) => {
      const m = stairAt(r, l)
      return [m - stair.wide / 2 - 0.06, m + stair.wide / 2 + 0.06]
    })
  let last = r.left
  for (const [l, u] of [...ends, [r.right, r.right] as Vec2]) {
    if (l - last > 0.1)
      out.push(...solidLine(`${name}-rail-${out.length}`, [r.at(last, r.rail), r.at(l, r.rail)], 0.16, 1.2))
    last = u
  }
  ends.forEach(([l, u], i) =>
    out.push(solidBox(`${name}-stair-${i}`, r.at, (l + u) / 2, (r.rail + 0.06) / 2, u - l, r.rail + 0.06, 1.1))
  )
  return out
}
/** Ends of the railings beside the pavement: at the path and at the garage drive. */
const returns: [string, Vec2, Vec2][] = [
  ['north-end', rows.north.at(0.06, 0), rows.north.at(0.06, rows.north.rail)],
  [
    'south-end',
    rows.south.at(rows.south.right - 0.06, 0),
    rows.south.at(rows.south.right - 0.06, rows.south.rail),
  ],
]
/** Railing before the end of wing B, over a light well. */
export const wellB: [number, number] = [endB, rows.south.left]
export const newParkSolids: Solid[] = [
  ...walls(rows.north, 'new-park-north'),
  ...walls(rows.south, 'new-park-south'),
  ...returns.flatMap(([id, a, b]) => solidLine('new-park-' + id, [a, b], 0.12, 1.2)),
  ...solidLine(
    'new-park-well',
    wellB.map((u) => rows.south.at(u, rows.south.rail)),
    0.16,
    1.2
  ),
  ...courtWalls.flatMap((line, i) => solidLine('new-park-court-' + i, line, 0.26, wallTop + courtRail, 3)),
  ...[-1, 1].flatMap((s) =>
    solidLine(
      'new-park-gate-' + s,
      [stepPoint(steps.top, s * steps.half), stepPoint(gate.radius, s * gate.half)],
      0.08,
      courtRise + 1
    )
  ),
  ...courtShrubs.flatMap(([p, w, h], i) => solidShrub('new-park-shrub-' + i, p, w, courtRise + h)),
  ...[...posts, ...tallPosts].map((p, i) => solidPost('new-park-post-' + i, p, 0.09, 3.5)),
  ...solidLine('new-park-yard', yardWall, 0.22, yardHigh),
  ...solidLine('new-park-path', pathWall, 0.22, yardHigh),
]
