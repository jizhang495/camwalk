import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { apart, meet, outOf, towards } from './matthewsCornerPlan'
import { matthewsPlantingEdges } from './matthewsPlantingPlan'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Outlines of the two entrance blocks of St Matthew's Gardens and of what stands in
// front of their mapped walls: the gabled wing towards the road, the stair wing in
// the yard, the outside stack, the canopies and the railings. A plan point is x to the east and y to
// the north, so it lies at (x, -y) on the map. This file holds no drawing code,
// because the route planner loads it.
//
// The blocks are mirror images. Each is a band of rooms bent twice. Its outer walls
// face the entrance lawn, the corner of the loop road and the loop road.

const sites = {
  // 1 to 15, north of the entrance.
  w884149437: { outer: [0, 1, 2, 3], inner: [7, 6, 5, 4], turned: false },
  // 235 to 249, south of it.
  w884149422: { outer: [7, 6, 5, 4], inner: [0, 1, 2, 3], turned: true },
}

export type Canopy = {
  /** Ends of the wall behind it, and the reach of the canopy along that wall. */
  p: Vec2
  q: Vec2
  from: number
  to: number
  /** Distance of its posts from the wall. */
  post: number
}
export type Lodge = {
  id: string
  turned: boolean
  /** Corners of the outer walls from the wall with the stack to the row of houses, and those of the yard. */
  outer: Vec2[]
  inner: Vec2[]
  /** The gabled wing: feet on the mapped wall, then its front corners. Named from the stack onwards. */
  gable: { from: number; to: number; feet: [Vec2, Vec2]; front: [Vec2, Vec2] }
  /** The stair wing in the yard, in the order of the walk round the building. */
  stair: { from: number; to: number; feet: [Vec2, Vec2]; back: [Vec2, Vec2] }
  canopies: [Canopy, Canopy]
  /** The outside stack: its corners on the end wall, then the ones in front of it. */
  stack: [Vec2, Vec2, Vec2, Vec2]
  rails: Vec2[][]
}

export const plus = ([x, y]: Vec2, [u, v]: Vec2, by: number): Vec2 => [x + u * by, y + v * by]
/** Half the width of the gabled wing and its length. Measured in the survey of 2019. */
export const gableHalf = 2.25,
  gableOut = 2.5
export const stairHalf = 0.95,
  stairOut = 3.3
/** Half the width of the outside stack in the middle of the end wall, and its depth. */
export const stackHalf = 1.42,
  stackOut = 0.42
/** Doors on both sides of the middle of the gable. */
export const doorsAt = 1.3
/** Railings before the lawn and along the loop road, where the footway is narrow. */
const railed = 1.2,
  close = 0.48

function plan(id: keyof typeof sites, points: Vec2[]): Lodge {
  const { outer: o, inner: n, turned } = sites[id]
  const at = (i: number): Vec2 => [points[i][0], -points[i][1]]
  const outer = o.map(at),
    inner = n.map(at)
  const wing = (p: Vec2, q: Vec2, half: number, by: number) => {
    const d = towards(p, q),
      out = outOf(d, turned)
    const middle = apart(p, q) / 2
    const feet = [middle - half, middle + half].map((t) => plus(p, d, t)) as [Vec2, Vec2]
    const ends = feet.map((m) => plus(m, out, by)) as [Vec2, Vec2]
    return { from: middle - half, to: middle + half, feet, ends }
  }
  const { ends: front, ...gable } = wing(outer[1], outer[2], gableHalf, gableOut),
    { ends: back, ...stair } = wing(inner[2], inner[1], stairHalf, stairOut),
    breast = wing(inner[0], outer[0], stackHalf, stackOut)
  const lawn = apart(outer[0], outer[1]),
    road = apart(outer[2], outer[3])
  const canopies: [Canopy, Canopy] = [
    { p: outer[0], q: outer[1], from: lawn * 0.115, to: lawn * 0.7, post: 1.08 },
    { p: outer[2], q: outer[3], from: road * 0.325, to: road * 0.915, post: close - 0.07 },
  ]
  // The railings follow the walls and end at the gabled wing.
  const [s, m, e] = [0, 1, 2].map((i) => {
    const d = towards(outer[i], outer[i + 1])
    return { d, out: outOf(d, turned) }
  })
  const ahead = (i: number, side: typeof s, by: number) => plus(outer[i], side.out, by)
  const rails = [
    [
      plus(ahead(0, s, 0.04), s.d, 0.06),
      plus(ahead(0, s, railed), s.d, 0.06),
      meet(ahead(1, s, railed), s.d, ahead(1, m, railed), m.d),
      plus(gable.feet[0], m.out, railed),
    ],
    [
      plus(gable.feet[1], m.out, railed),
      meet(ahead(2, m, railed), m.d, ahead(2, e, close), e.d),
      plus(ahead(3, e, close), e.d, -0.06),
      plus(ahead(3, e, 0.04), e.d, -0.06),
    ],
  ]
  return {
    id,
    turned,
    outer,
    inner,
    gable: { ...gable, front },
    stair: { ...stair, back },
    canopies,
    stack: [...breast.feet, breast.ends[1], breast.ends[0]],
    rails,
  }
}

let found: Map<string, Lodge> | undefined
/** The plans are drawn up on the first use. */
export function lodges() {
  if (!found) {
    found = new Map()
    for (const { id, points } of region.buildings)
      if (id in sites) found.set(id, plan(id as keyof typeof sites, points))
  }
  return found
}
/** Places of the trellis along a canopy. */
export const trellisAt = ({ from, to }: Canopy) => [from + 0.2, (from + to) / 2, to - 0.2]

// Bay of 211 at the south-west corner, which also stands before its mapped wall.
export const bayHalf = 1.05,
  bayOut = 0.8
/** Middle of the bay from the free end of the front, seen from the road at its left. */
export const bayAt = 1.75
export function cornerBay(): Vec2[] {
  const { points } = region.buildings.find((b) => b.id === 'w884149371')!
  const [p, q] = [points[2], points[3]].map(([x, z]): Vec2 => [x, -z])
  const d = towards(p, q),
    out = outOf(d, false)
  const splay = 0.55
  return [
    plus(p, d, bayAt - bayHalf),
    plus(plus(p, d, bayAt - bayHalf + splay), out, bayOut),
    plus(plus(p, d, bayAt + bayHalf - splay), out, bayOut),
    plus(p, d, bayAt + bayHalf),
  ]
}

const map = ([x, y]: Vec2): Vec2 => [x, -y]
type Quad = [Vec2, Vec2, Vec2, Vec2]
/** Wings, posts, railings, planting and the bay, which stand outside the outlines on the map. */
export const matthewsLodgeEdges: Solid[] = [
  ...[...lodges().values()].flatMap(({ id, turned, gable, stair, canopies, stack, rails }) => [
    solidQuad(`${id}-gable`, [...gable.feet, gable.front[1], gable.front[0]].map(map) as Quad, 8),
    solidQuad(`${id}-stair`, [...stair.feet, stair.back[1], stair.back[0]].map(map) as Quad, 4),
    solidQuad(`${id}-stack`, stack.map(map) as Quad, 9),
    ...canopies.flatMap((canopy, i) => {
      const d = towards(canopy.p, canopy.q),
        out = outOf(d, turned)
      return trellisAt(canopy).map((t, j) =>
        solidPost(`${id}-trellis-${i}-${j}`, map(plus(plus(canopy.p, d, t), out, canopy.post)), 0.12, 2.3)
      )
    }),
    ...rails.flatMap((line, i) => solidLine(`${id}-rail-${i}`, line.map(map), 0.06, 0.98)),
  ]),
  solidQuad('w884149371-bay', cornerBay().map(map) as Quad, 5),
  ...matthewsPlantingEdges,
]
