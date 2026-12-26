import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'

// The recessed glass front of Pound Hill House, w146356316. The painter in
// blocks/w146356316.ts and the outline for walkers read the same figures.
// Metres along the front to the car park from its left end, then into the house.
export const office = 'w146356316'
export const porch = { from: 0.32, to: 9.47, deep: 1.25, ceiling: 2.62 }
export const column = { at: 0.95, out: 0.22, r: 0.16 }

const ring = region.buildings.find((b) => b.id === office)?.points ?? []
const [a, b] = ring.length === 4 ? ring.slice(1) : ([[0, 0], [1, 0]] as Vec2[])
const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
  [x, z] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
export const inside = (u: number, v: number): Vec2 => [a[0] + u * x + v * z, a[1] + u * z - v * x]

const recess: Vec2[] = [
  inside(porch.from, 0),
  inside(porch.from, porch.deep),
  inside(porch.to, porch.deep),
  inside(porch.to, 0),
]
export const officeRings: [string, Vec2[]][] =
  ring.length === 4 ? [[office, [...ring.slice(0, 2), ...recess, ...ring.slice(2)]]] : []
const floor = ring.length === 4 ? terrainHeight(...inside(5, 0.5)) : 0
export const officeCeilings =
  ring.length === 4 ? [{ roof: recess, low: floor + porch.ceiling - 0.1, high: floor + 3.6 }] : []
