import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import { axes } from './quaysidePlan'

// Plan of the Varsity Hotel, the old warehouse and the pavilion of the gym on Thompson's Lane.
// The map draws all of them as one outline. The 2022 height survey and the view of 15 October
// 2019 divide it: https://www.geograph.org.uk/photo/6297012
// Nothing in this file draws anything, so that navigation can read it.
export const varsityId = 'w151527567'

/** Metres along the hotel front from its south corner to the north one, and to the back wall. */
export const front = 14,
  setBack = 4.5,
  north = 19.5,
  rear = 16.3
/** Depth of the terrace behind the brick front, and of the warehouse. */
export const terrace = 2.4,
  store = 7.7
/** The warehouse is one storey higher for this length beside the pavilion. */
export const raised = 4.6
/** Low range in the yard, from the warehouse wall outward, which the map leaves out. */
export const yard = { from: 12.75, to: 34.2, near: 7.7, far: 12.2, high: 5.4 }

/** Planters beside the three doors: metres along the wall and out from it. */
export const pots = {
  hotel: [
    [9.55, 0.38],
    [13.62, 0.38],
  ],
  gym: [
    [0.12, 0.34],
    [6.15, 0.34],
  ],
  bar: [[22.95, 0.31]],
} as const

export function varsityPlan(site: Feature) {
  const p = site.points
  // A new survey of the outline needs a new plan.
  if (p.length !== 11) return
  const tower = axes(p[4], p[5]),
    range = axes(p[7], p[8])
  return {
    p,
    /** Tower: metres along the lane, and in behind it. */
    at: (s: number, d: number) => tower.map([s, d]),
    /** Warehouse: metres along the alley from the pavilion, and in behind it. */
    by: (t: number, n: number) => range.map([t, n]),
  }
}
export type Varsity = NonNullable<ReturnType<typeof varsityPlan>>

export const varsityOpen = new Map<Feature, OpenFloor>()
type Edge = Feature & { height: number }
export const varsityEdges: Edge[] = []
const site = region.buildings.find((b) => b.id === varsityId)
const plan = site && varsityPlan(site)
if (site && plan) {
  const { p, at, by } = plan
  // The straight front leaves the outline by half a metre beside the pavilion.
  varsityOpen.set(site, { solid: [[...p.slice(0, 5), at(front, 0), ...p.slice(6)]], ceilings: [], walks: [] })
  const { from, to, near, far, high } = yard
  varsityEdges.push({
    id: 'varsity-yard-range',
    points: [by(from, near), by(to, near), by(to, far), by(from, far)],
    tags: {},
    height: high,
  })
  const pot = (id: string, x: number, z: number) => {
    const r = 0.22
    varsityEdges.push({
      id: 'varsity-pot-' + id,
      points: [
        [x - r, z - r],
        [x + r, z - r],
        [x + r, z + r],
        [x - r, z + r],
      ],
      tags: {},
      height: 1.1,
    })
  }
  const gym = axes(p[6], p[7])
  for (const [i, [s, out]] of pots.hotel.entries()) pot('hotel-' + i, ...at(s, -out))
  for (const [i, [s, out]] of pots.gym.entries()) pot('gym-' + i, ...gym.map([s, -out]))
  for (const [i, [t, out]] of pots.bar.entries()) pot('bar-' + i, ...by(t, -out))
}
