import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { solidLine, solidQuad, type Solid } from './solidSpans'

// Outlines of the eight corner blocks of St Matthew's Gardens and the railings in
// front of them. A plan point is x to the east and y to the north, so it lies at
// (x, -y) on the map. This file holds no drawing code, because the route planner
// loads it.
//
// The blocks are one design in two hands. The street door is in the wall between
// the turret and the row of houses. The other wall runs on from the turret to a
// blank end wall beside a court entrance, or to a low link with the next row.

type About = {
  /** Edge of the outline with the street door. */
  door: number
  /** The turret stands at the right end of that wall, seen from the street. */
  turned?: boolean
  /** The four on the green are rendered in cream and have a link. */
  cream?: boolean
  /** Distance of the railings from the wall round the corner, where the footway is narrow. */
  side?: number
}
const sites: Record<string, About> = {
  // Beside the court entrances: 2 to 8, 74 to 80, 82 to 88 and 160 to 166.
  w884149363: { door: 6 },
  w884149362: { door: 3, turned: true },
  w884149329: { door: 2, side: 0.42 },
  w884149342: { door: 6, turned: true, side: 0.42 },
  // On the green: 14 to 20, 60 to 66, 98 to 104 and 144 to 150.
  w884149359: { door: 1, cream: true },
  w884149351: { door: 0, turned: true, cream: true },
  w884149334: { door: 8, cream: true },
  w884149347: { door: 7, turned: true, cream: true },
}

export type Corner = {
  id: string
  turned: boolean
  cream: boolean
  /** Wall round the corner from its far end to the turret. */
  far: Vec2
  near: Vec2
  /** Wall with the street door from the turret to the houses. */
  door: Vec2
  party: Vec2
  /** The garden bay runs from the back of the party wall to this corner. */
  back: Vec2
  inner: Vec2
  /** The other corners, from the bay round to `far`. */
  rest: Vec2[]
  /** Turret from the wall round the corner to the wall with the door. */
  turret: Vec2[]
  /** Runs of railings, on both sides of the way to the door. */
  rails: Vec2[][]
}

const plus = ([x, y]: Vec2, [u, v]: Vec2, by: number): Vec2 => [x + u * by, y + v * by]
export const apart = ([x, y]: Vec2, [u, v]: Vec2) => Math.hypot(u - x, v - y)
export const towards = (p: Vec2, q: Vec2): Vec2 => {
  const l = apart(p, q)
  return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]
}
/** Direction out of the building for a wall which is met on the way round from `far`. */
export const outOf = ([u, v]: Vec2, turned: boolean): Vec2 => (turned ? [-v, u] : [v, -u])
/** Where two lines meet, each given by a point and a direction. */
export function meet(p: Vec2, d: Vec2, q: Vec2, e: Vec2): Vec2 {
  const t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / (d[0] * e[1] - d[1] * e[0])
  return plus(p, d, t)
}

/** Half the width of the turret, the length of its square sides and its depth. */
const half = 1.575,
  side = 0.8,
  splay = 0.85
/** Middle of the street door, from the splayed corner. */
export const doorAt = 1.12
/** Distance of the railings from the walls, and half the gap in front of the door. */
const railed = 1.1,
  gap = 0.72

function plan(id: string, points: Vec2[]): Corner {
  const { door: edge, turned = false, cream = false, side: close = railed } = sites[id]
  const n = points.length
  // Walk the ring so that the door comes after the turret.
  const at = (i: number): Vec2 => {
    const [x, z] = points[(((turned ? edge + 1 - i : edge + i) % n) + n) % n]
    return [x, -z]
  }
  const ring = Array.from({ length: n }, (_, i) => at(i))
  const [door, party, back, inner] = ring
  const near = ring[n - 1],
    far = ring[n - 2]
  const along = towards(near, door),
    out = outOf(along, turned)
  const middle: Vec2 = [(near[0] + door[0]) / 2, (near[1] + door[1]) / 2]
  const mark = (a: number, b: number) => plus(plus(middle, along, a), out, b)
  const turret = [
    mark(-half, 0),
    mark(-half, side),
    mark(splay - half, side + splay),
    mark(half - splay, side + splay),
    mark(half, side),
    mark(half, 0),
  ]
  const front = towards(door, party),
    beside = towards(far, near)
  const o = outOf(front, turned),
    s = outOf(beside, turned)
  // The railings follow both walls and cut across in front of the turret.
  const cut = mark(0, side + splay + Math.min(railed, close + 0.1))
  const a = meet(plus(door, o, railed), front, cut, along),
    b = meet(plus(far, s, close), beside, cut, along)
  const before = plus(plus(door, front, doorAt - gap), o, 0.04),
    after = plus(plus(door, front, doorAt + gap), o, 0.04)
  const end = plus(party, front, -0.06),
    start = plus(far, beside, 0.06)
  return {
    id,
    turned,
    cream,
    far,
    near,
    door,
    party,
    back,
    inner,
    rest: ring.slice(4, n - 2),
    turret,
    rails: [
      [plus(end, o, 0.04), plus(end, o, railed), plus(plus(door, front, doorAt + gap), o, railed), after],
      [
        before,
        plus(plus(door, front, doorAt - gap), o, railed),
        a,
        b,
        plus(start, s, close),
        plus(start, s, 0.04),
      ],
    ],
  }
}

let found: Map<string, Corner> | undefined
/** The plans are drawn up on the first use. */
export function corners() {
  if (!found) {
    found = new Map()
    for (const { id, points } of region.buildings) if (sites[id]) found.set(id, plan(id, points))
  }
  return found
}

export const railHigh = 0.98
const map = ([x, y]: Vec2): Vec2 => [x, -y]
/** Turrets, which stand outside the outlines on the map, and railings. */
export const matthewsCornerEdges: Solid[] = [...corners().values()].flatMap(({ id, turret, rails }) => [
  solidQuad(
    `${id}-turret`,
    [turret[0], turret[2], turret[3], turret[5]].map(map) as [Vec2, Vec2, Vec2, Vec2],
    8
  ),
  ...rails.flatMap((line, i) => solidLine(`${id}-rail-${i}`, line.map(map), 0.06, railHigh)),
])
