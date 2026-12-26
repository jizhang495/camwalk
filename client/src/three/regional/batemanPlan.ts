import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'

// Plan of Bishop Bateman Court on New Park Street and Thompson's Lane. Two ranges of one section
// meet at a sharp corner, and a round corner building fills their joint. The map gives the street
// fronts. The 2022 height survey gives the depth of the slopes, the step in the eaves of the north
// range 25.6 m from the round corner and its east end, 4.3 m inside the mapped one. A low store and
// a yard fill the rest. Nothing in this file draws anything, so that navigation can read it.
export const batemanId = 'w27539153'

/** A street front. Q runs along it from the round corner, D runs into the building. */
export type Range = {
  at: (q: number, d: number) => Vec2
  /** Q and D of a map point. */
  local: (p: Vec2) => Vec2
  end: number
}
export type Court = {
  lane: Range
  street: Range
  /** Middle of the round corner, and the heading of its axis to the street. */
  centre: Vec2
  yaw: number
  /** Half of the angle between the two fronts, in radians. */
  half: number
  /** A point of the round corner: degrees to the right of its axis, metres from its middle. */
  round: (turn: number, r: number) => Vec2
}
/** Distance from the middle of the round corner to both fronts, and where the fronts end beside it. */
export const reach = 7.25,
  corner = -1.96,
  depth = 12.5
/** The open ground floor on the lane: where it starts, its depth and the brick piers before it. */
export const undercroft = { from: 10.94, deep: 2, clear: 2.35, pier: 0.65 }
export const piers: Vec2[] = [
  [14.24, 14.94],
  [18.24, 18.94],
]
/** Round shop front: ends in degrees, face of the glass and foot of the brick plinth. */
export const shop = { left: -31, right: 23, glass: 6.15, plinth: 6.6 }
export const stair = { wide: 1.2, long: 4.4 }
export const step = 23.65
/** Doorways that stand back in the brick: middle and width in metres from the outer corner, and depth. */
export type Recess = { s: number; w: number; deep: number }
export const laneDoor: Recess = { s: 11.6, w: 1.3, deep: 0.95 }
export const streetDoors: Recess[] = [
  { s: 11.6, w: 1.6, deep: 0.95 },
  { s: 15.2, w: 1.7, deep: 0.95 },
]
/** Gateway in the low east end, as far as its iron gate. */
export const gateway: Recess = { s: 31.86, w: 2.6, deep: 1.45 }
/** Covered stair before the south gable: from the lane along the gable, and its depth. */
export const porch = { l: 3, r: 9.4, out: 1.75 }

const less = (a: Vec2, b: Vec2): Vec2 => [a[0] - b[0], a[1] - b[1]]
const dot = (a: Vec2, b: Vec2) => a[0] * b[0] + a[1] * b[1]
const unit = (a: Vec2): Vec2 => [a[0] / Math.hypot(...a), a[1] / Math.hypot(...a)]

/** The survey of the site, or nothing after a change of the map that needs a new plan. */
export function courtPlan(site: Feature): Court | undefined {
  const p = site.points
  if (p.length !== 16) return
  const u = unit(less(p[15], p[14])),
    v = unit(less(p[9], p[10])),
    turn = u[0] * v[1] - u[1] * v[0]
  // Where the lines of the two fronts cross, and from there into the building.
  const w = less(p[10], p[14]),
    t = (w[0] * v[1] - w[1] * v[0]) / turn,
    tip: Vec2 = [p[14][0] + u[0] * t, p[14][1] + u[1] * t]
  const half = Math.acos(dot(u, v)) / 2,
    axis = unit([u[0] + v[0], u[1] + v[1]]),
    far = reach / Math.sin(half)
  const centre: Vec2 = [tip[0] + axis[0] * far, tip[1] + axis[1] * far]
  const range = (along: Vec2, end: Vec2): Range => {
    let inward: Vec2 = [-along[1], along[0]]
    if (dot(inward, axis) < 0) inward = [along[1], -along[0]]
    const at = (q: number, d: number): Vec2 => [
      centre[0] + along[0] * q + inward[0] * (d - reach),
      centre[1] + along[1] * q + inward[1] * (d - reach),
    ]
    const local = (p: Vec2): Vec2 => {
      const c = less(p, centre)
      return [dot(c, along), dot(c, inward) + reach]
    }
    return { at, local, end: dot(less(end, centre), along) }
  }
  const street = range(v, p[9])
  street.end -= 4.3
  const right: Vec2 = [-axis[1], axis[0]]
  return {
    lane: range(u, p[15]),
    street,
    centre,
    yaw: Math.atan2(-right[1], right[0]),
    half,
    round: (turn, r) => {
      const a = (turn * Math.PI) / 180,
        [x, z] = [r * Math.sin(a), r * Math.cos(a)]
      return [centre[0] + right[0] * x - axis[0] * z, centre[1] + right[1] * x - axis[1] * z]
    },
  }
}

/** Ground floor for walkers: the round shop front, the open floor and its piers. */
export const batemanOpen = new Map<Feature, OpenFloor>()
const site = region.buildings.find((b) => b.id === batemanId)
const plan = site && courtPlan(site)
if (site && plan) {
  const { lane, street, round } = plan,
    { from, deep, pier } = undercroft,
    p = site.points,
    n = 8
  const bow = Array.from({ length: n + 1 }, (_, i) =>
    round(shop.left + ((shop.right - shop.left) * i) / n, shop.plinth)
  )
  const box = (l: number, r: number): Vec2[] => [
    lane.at(l, 0),
    lane.at(r, 0),
    lane.at(r, pier),
    lane.at(l, pier),
  ]
  const notch = (range: Range, { s, w, deep: d }: Recess) => {
    const [l, r] = [corner + s - w / 2, corner + s + w / 2]
    return [range.at(l, 0), range.at(l, d), range.at(r, d), range.at(r, 0)]
  }
  batemanOpen.set(site, {
    solid: [
      [
        street.at(corner, 0),
        ...bow,
        lane.at(corner - stair.wide, 0.1),
        lane.at(corner, 0),
        ...notch(lane, laneDoor),
        lane.at(from, 0),
        lane.at(from, deep),
        lane.at(lane.end, deep),
        ...p.slice(0, 10),
        ...[gateway, ...[...streetDoors].reverse()].flatMap((r) => notch(street, r).reverse()),
      ],
      [
        lane.at(lane.end - 0.1, porch.l),
        lane.at(lane.end - 0.1, porch.r),
        lane.at(lane.end + porch.out, porch.r),
        lane.at(lane.end + porch.out, porch.l),
      ],
      ...piers.map(([l, r]) => box(l, r)),
      box(lane.end - 0.7, lane.end),
    ],
    ceilings: [
      [lane.at(from, 0), lane.at(lane.end, 0), lane.at(lane.end, deep), lane.at(from, deep)],
      [street.at(corner, 0), round(-6, 7.4), round(18, 7.4), lane.at(corner, 0)],
    ],
    walks: [],
  })
}
