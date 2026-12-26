import { terrainHeight } from '@camwalk/shared'
import { region } from '../../geo/region'
import type { Vec2 } from '../../geo'
import { frontFrame } from './parkerPlan'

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
