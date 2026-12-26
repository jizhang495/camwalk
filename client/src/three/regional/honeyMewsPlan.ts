import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'

// Honey Hill Mews: the open car ports below the flats. The painters in blocks/ and the
// outlines for walkers read the same figures. Metres along one mapped wall from its left
// end as seen from outside, then into the building.
export type Port = { id: string; edge: number; from: number; to: number; deep: number; ceiling: number }
export const ports: Port[] = [
  { id: 'w146351814', edge: 5, from: 1.35, to: 6.55, deep: 4.7, ceiling: 2.42 },
  { id: 'w146351814', edge: 5, from: 7.2, to: 9.85, deep: 4.7, ceiling: 2.42 },
  { id: 'w192246622', edge: 1, from: 0.45, to: 3.95, deep: 5, ceiling: 2.36 },
  { id: 'w192246622', edge: 1, from: 7.3, to: 12.5, deep: 5, ceiling: 2.36 },
]
/** Level above the sea of the drawings of each pair of linked blocks. */
export const levels = { front: 8.3, back: 8.4 }

const outlines = new Map<string, Vec2[]>()
for (const b of region.buildings) if (ports.some((p) => p.id === b.id)) outlines.set(b.id, b.points)

/** A place in the frame of one wall of a ring: along it, then into the building. */
export function inside(ring: Vec2[], edge: number, u: number, v: number): Vec2 {
  const a = ring[edge],
    b = ring[(edge + 1) % ring.length]
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
  return [a[0] + u * x + v * z, a[1] + u * z - v * x]
}
const recess = ({ id, edge, from, to, deep }: Port) => {
  const ring = outlines.get(id)!
  return [inside(ring, edge, from, 0), inside(ring, edge, from, deep), inside(ring, edge, to, deep), inside(ring, edge, to, 0)]
}
const found = ports.filter(({ id, edge }) => (outlines.get(id)?.length ?? 0) > edge)
/** Outlines of the ground floor with the car ports open to the mews. */
export const mewsRings: [string, Vec2[]][] = [...new Set(found.map((p) => p.id))].map((id) => {
  const ring = outlines.get(id)!
  return [id, ring.flatMap((p, i) => [p, ...found.filter((port) => port.id === id && port.edge === i).flatMap(recess)])]
})
export const mewsCeilings = found.map((port) => {
  const roof = recess(port),
    floor = terrainHeight(...roof[0])
  return { roof, low: floor + port.ceiling - 0.1, high: floor + 5 }
})
