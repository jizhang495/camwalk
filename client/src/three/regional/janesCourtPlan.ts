import { terrainHeight } from '@camwalk/shared'
import { region } from '../../geo/region'
import type { Vec2 } from '../../geo'
import { frontFrame } from './parkerPlan'
import { solidLine } from './solidSpans'

// Open car ports on the ground floor of Janes Court. Painters and collision read the same figures.
export const portHead = 2.42
type Ports = { edge: number; deep: number; spans: Vec2[] }
/** Metres along a front from its left end as seen from the court, and how far each port runs back. */
export const ports: Record<string, Ports> = {
  // Three under the first floor of 27, as in the view of 24 January 2016.
  w245288030: {
    edge: 2,
    deep: 4.9,
    spans: [
      [0.35, 3.45],
      [5.9, 8.8],
      [11.2, 14.1],
    ],
  },
  // One beside the tower of 20.
  w895736591: { edge: 1, deep: 4.9, spans: [[0.15, 3]] },
}

export const janesRings: [string, Vec2[]][] = []
export const janesCeilings: { roof: Vec2[]; low: number; high: number }[] = []
for (const [id, { edge, deep, spans }] of Object.entries(ports)) {
  const p = region.buildings.find((b) => b.id === id)?.points
  // A resurvey of the map falls back to its own outline.
  if (p?.length !== 4) continue
  const at = frontFrame(p, edge)
  janesRings.push([
    id,
    [
      ...p.slice(0, edge + 1),
      ...spans.flatMap(([l, r]) => [at(l, 0), at(l, -deep), at(r, -deep), at(r, 0)]),
      ...p.slice(edge + 1),
    ],
  ])
  const floor = terrainHeight(...p[edge])
  for (const [l, r] of spans)
    janesCeilings.push({
      roof: [at(l, 0), at(r, 0), at(r, -deep), at(l, -deep)],
      low: floor + portHead,
      high: floor + 5,
    })
}

/**
 * Black railings round the strip of garden before the south flats, along the back of both
 * pavements, as in the views of 3 February 2014 and 22 February 2019.
 */
export const gardenRail: Vec2[] = [
  [2563.15, 686.2],
  [2563.05, 686.84],
  [2568.2, 687.86],
  [2570.85, 685.4],
  [2572.53, 678.1],
  [2569.25, 677.6],
]
/** Name board on two posts at the south entrance, with its middle and the way it faces. */
export const nameBoard = { at: [2566.2, 698.3] as Vec2, yaw: 1.67, posts: 0.36 }
const { at: spot, yaw, posts } = nameBoard
const along = (u: number): Vec2 => [spot[0] + u * Math.cos(yaw), spot[1] - u * Math.sin(yaw)]
export const janesSolids = [
  ...solidLine('janes-court-rail', gardenRail, 0.07, 1.05, 3),
  ...solidLine('janes-court-board', [along(-posts / 2 - 0.3), along(posts / 2 + 0.3)], 0.08, 1.25),
]
