import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import { area, bounds, clip, toLocal, toWorld, type Frame, type OpenFloor, type Plane } from './homePlan'
import { solidBox, type Solid } from './solidSpans'

// Plans of the council flats with stair links on the Golding Road estate, about
// 1975. Two brick bars under low roofs meet at a link with an open passage below
// and a boarded stair box above. The same parts stand in Ashbury Close. To add a
// block there, give it a row in `stairFlats` and a model that calls
// `paintStairFlats` from goldingFlats.ts. Everything else follows from the outline.
//
// U runs along the side with the stair box from the viewer's left. V runs into the
// block. Nothing in this file draws anything, because navigation reads the open
// passages from here.

export type StairFlats = {
  /** Edge of the outline on the side with the stair box. */
  edge: number
  /** Passage between the two bars, in metres along that edge. */
  link: Vec2
  /** Direction of the ridge of the bar on the left and on the right. */
  ridge: ['u' | 'v', 'u' | 'v']
  /** End of the box with the tall glazed bay. The foot of the stairs is below it. */
  bay: -1 | 1
  /** How far the other side of the link stands behind the shallower bar. */
  recess?: number
  /** Common level of joined blocks. Their roofs run on in one line. */
  datum?: number
}

// The Environment Agency survey flown on 11 December 2019 has one ridge over the
// five blocks on the south-east side of the road, at 18.3 to 18.4 m above the sea.
const east = 6.02
// The same way for two rows in Ashbury Close: 18.36 and 18.27 m.
const close = 6.03,
  lawn = 5.94
export const stairFlats: Record<string, StairFlats> = {
  // 13–19 and 21–27 Golding Road
  w172659374: { edge: 2, link: [7.7, 10.9], ridge: ['u', 'u'], bay: 1, datum: east },
  w172659386: { edge: 5, link: [7.5, 10.7], ridge: ['v', 'u'], bay: -1, datum: east },
  // 49–55, 57–63 and 65–71
  w172659393: { edge: 3, link: [7.75, 10.95], ridge: ['u', 'v'], bay: 1, datum: east },
  w172659383: { edge: 2, link: [5.27, 8.47], ridge: ['u', 'u'], bay: 1, datum: east },
  w172659377: { edge: 5, link: [7.25, 10.45], ridge: ['v', 'u'], bay: -1, recess: 0.9, datum: east },
  // 18–24, 34–40 and 44–50
  w172660657: { edge: 5, link: [7.05, 10.05], ridge: ['u', 'v'], bay: -1, recess: 0.8 },
  w173038157: { edge: 3, link: [7.25, 10.45], ridge: ['v', 'u'], bay: -1 },
  w173038162: { edge: 4, link: [7.1, 9.75], ridge: ['u', 'v'], bay: 1, recess: 1 },
  // Ashbury Close: 9–12, 13–16, 17–20 and 21–24 under one ridge, then 35–38, 39–42 and 43–46
  // under another, and 49–52.
  w173033832: { edge: 1, link: [0, 3.1], ridge: ['v', 'u'], bay: -1, datum: close },
  w173033831: { edge: 2, link: [7.1, 10.3], ridge: ['u', 'u'], bay: 1, recess: 0.9, datum: close },
  w173033833: { edge: 2, link: [7.6, 10.8], ridge: ['u', 'u'], bay: 1, recess: 1, datum: close },
  w173034791: { edge: 3, link: [7.5, 10.6], ridge: ['u', 'v'], bay: 1, datum: close },
  w173034796: { edge: 0, link: [0, 3.1], ridge: ['v', 'u'], bay: -1, datum: lawn },
  w173034795: { edge: 2, link: [5.7, 8.9], ridge: ['u', 'u'], bay: 1, recess: 0.8, datum: lawn },
  w172659384: { edge: 3, link: [8.1, 11.2], ridge: ['u', 'v'], bay: 1, datum: lawn },
  w172659397: { edge: 0, link: [7.4, 10.6], ridge: ['u', 'v'], bay: 1, recess: 1, datum: 6.45 },
}

/** Heights over the datum: eaves, ridge, passage ceiling, upper floor, underside and top of the box. */
export const heights = { eaves: 5.1, ridge: 7.1, head: 2.3, floor: 2.48, box: 1.92, roof: 5.16 }
/** The box: how far it stands out, how far it covers the brick beside the passage, slot and bay. */
export const box = { out: 0.5, over: 0.62, slot: 0.9, bay: 1.05, past: 0.1 }
/** The flight, from the brick beside the slot: top step, width behind the box and number of risers. */
export const stairs = { top: 0.35, from: -0.38, to: 0.74, risers: 13 }
/** First bin under the flight, and the pair beside the wall at its foot. */
export const bin = { from: 1.17, wide: 0.56, deep: 0.62, at: 0.42, rear: 1.72 }

export type Bar = {
  /** Corners in order: box side left and right, then the far side right and left. */
  ring: Vec2[]
  ridge: 'u' | 'v'
  planes: [Plane, Plane]
  /** Walls in the order of the corners which another building stands against. */
  joined: boolean[]
}
export type StairPlan = {
  site: Feature
  row: StairFlats
  frame: Frame
  level: number
  bars: [Bar, Bar]
  /** Passage: its two walls and its far side. */
  l: number
  r: number
  back: number
}

const between = ([a, b]: Vec2, [c, d]: Vec2, t: number): Vec2 => [a + t * (c - a), b + t * (d - b)]
function inside([x, z]: Vec2, ring: Vec2[]) {
  let result = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) result = !result
  })
  return result
}
/** Slope that rises to the inside from the wall P to Q. */
function rising(p: Vec2, q: Vec2, pitch: number): Plane {
  const d = Math.hypot(q[0] - p[0], q[1] - p[1])
  const a = (-(q[1] - p[1]) / d) * pitch,
    b = ((q[0] - p[0]) / d) * pitch
  return [a, b, heights.eaves - a * p[0] - b * p[1]]
}
function corners(ring: Vec2[]) {
  const far = (u: number, v: number) =>
    ring.reduce((best, p) => (p[0] * u + p[1] * v > best[0] * u + best[1] * v ? p : best))
  return [far(-1, -1), far(1, -1), far(1, 1), far(-1, 1)]
}

const plans = new Map<string, StairPlan>()
export function planStairFlats(site: Feature): StairPlan {
  const known = plans.get(site.id)
  if (known) return known
  const row = stairFlats[site.id]
  const { points } = site
  const a = points[row.edge],
    b = points[(row.edge + 1) % points.length]
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  const frame = { x: a[0], z: a[1], dx: (b[0] - a[0]) / d, dz: (b[1] - a[1]) / d }
  const outline = points.map((p) => toLocal(frame, p))
  if (area(outline) < 0) throw new Error('Outline runs the other way: ' + site.id)
  const [l, r] = row.link
  const near = region.buildings.filter(({ id, points }) => {
    const p = points[0]
    // Most buildings are much further away, which one look tells.
    return Math.abs(p[0] - a[0]) < 60 && id !== site.id && Math.hypot(p[0] - a[0], p[1] - a[1]) < 60
  })
  // Just outside the wall, at a quarter, a half and three quarters.
  const taken = (p: Vec2, q: Vec2) => {
    const out = 0.35 / Math.hypot(q[0] - p[0], q[1] - p[1])
    return (
      [0.25, 0.5, 0.75].filter((t) => {
        const [u, v] = between(p, q, t)
        const at = toWorld(frame, [u + (q[1] - p[1]) * out, v - (q[0] - p[0]) * out])
        return near.some((o) => inside(at, o.points))
      }).length > 1
    )
  }
  const bars = row.ridge.map((ridge, side): Bar => {
    const ring = corners(clip(outline, side ? [1, 0, -r] : [-1, 0, l]))
    const [p, q, s, t] = ring
    // The slopes rise from the two long walls to a ridge in the middle.
    const deep = ridge === 'u' ? (t[1] - p[1] + s[1] - q[1]) / 2 : (q[0] - p[0] + s[0] - t[0]) / 2
    const pitch = (heights.ridge - heights.eaves) / (deep / 2)
    return {
      ring,
      ridge,
      planes:
        ridge === 'u' ? [rising(p, q, pitch), rising(s, t, pitch)] : [rising(q, s, pitch), rising(t, p, pitch)],
      joined: ring.map((c, i) => taken(c, ring[(i + 1) % 4])),
    }
  }) as [Bar, Bar]
  const back = Math.min(...bars.map(({ ring }) => bounds(ring).v1)) - (row.recess ?? 0.6)
  const plan = { site, row, frame, level: row.datum ?? foundationLevel(site), bars, l, r, back }
  plans.set(site.id, plan)
  return plan
}

/** Position across the passage, from the brick beside the slot towards the bay. */
export const across = ({ l, r, row }: StairPlan, s: number) => (row.bay > 0 ? l + s : r - s)
export const width = ({ l, r }: StairPlan) => r - l

const world = ({ frame }: StairPlan, line: Vec2[]) => line.map((p) => toWorld(frame, p))
/** Rectangle between two positions across the passage and two depths. */
export function patch(plan: StairPlan, s0: number, s1: number, v0: number, v1: number): Vec2[] {
  const [a, b] = [across(plan, s0), across(plan, s1)].sort((x, y) => x - y)
  return [
    [a, v0],
    [b, v0],
    [b, v1],
    [a, v1],
  ]
}
/** The flight with the bin below it, where nobody can walk. */
const flightRing = (plan: StairPlan) => patch(plan, bin.from, width(plan), stairs.from, stairs.to)
/** In beside the bin, straight on past the flight and out at the far side. */
function passage(plan: StairPlan): Vec2[] {
  const way = bin.from / 2,
    clear = (width(plan) - bin.deep) / 2
  // The planner cuts corners, so turn well behind the foot of the flight.
  const turn = stairs.to + 1.5
  return [
    [across(plan, way), -1.7],
    [across(plan, way), turn],
    [across(plan, clear), turn + 1.4],
    [across(plan, clear), plan.back + 1.9],
  ]
}

/** Solid parts of the ground floor, ceilings and ways through, for `openGround`. */
export const stairGround = new Map<Feature, OpenFloor>()
/** The bins which stand free in the passage. */
export const goldingSolids: Solid[] = []
for (const site of region.buildings) {
  if (!(site.id in stairFlats)) continue
  const plan = planStairFlats(site)
  stairGround.set(site, {
    solid: [plan.bars[0].ring, plan.bars[1].ring, flightRing(plan)].map((ring) => world(plan, ring)),
    ceilings: [world(plan, patch(plan, 0, width(plan), 0, plan.back))],
    walks: [world(plan, passage(plan))],
  })
  goldingSolids.push(
    solidBox(
      site.id + '-bins',
      (u, v) => toWorld(plan.frame, [across(plan, width(plan) - v), u]),
      bin.rear + bin.wide,
      bin.deep / 2 + 0.05,
      2 * bin.wide + 0.1,
      bin.deep,
      1.07
    )
  )
}
