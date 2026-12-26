import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'

// The open loggia of the flats on Honey Hill, w146626442. The painter in
// blocks/w146626442.ts and the outline for walkers read the same figures.
// Metres along the long front to the green from its left end, then into the house.
export const flats = 'w146626442'
export const arches = { at: [17.15, 19.25, 21.35], wide: 1.6, wall: 0.34 }
export const loggia = { from: arches.at[0] - 0.8, to: arches.at[2] + 0.8, deep: 1.95, ceiling: 2.62 }

const ring = region.buildings.find((b) => b.id === flats)?.points ?? []
const [a, b] = ring.length === 10 ? ring.slice(2) : ([[0, 0], [1, 0]] as Vec2[])
const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
  [x, z] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
export const inside = (u: number, v: number): Vec2 => [a[0] + u * x + v * z, a[1] + u * z - v * x]

const recess: Vec2[] = [
  inside(loggia.from, 0),
  inside(loggia.from, loggia.deep),
  inside(loggia.to, loggia.deep),
  inside(loggia.to, 0),
]
/** Outline of the ground floor, with the loggia open to the green. */
export const honeyRings: [string, Vec2[]][] =
  ring.length === 10 ? [[flats, [...ring.slice(0, 3), ...recess, ...ring.slice(3)]]] : []
const floor = ring.length === 10 ? terrainHeight(...inside(19, 0.5)) : 0
export const honeyCeilings =
  ring.length === 10 ? [{ roof: recess, low: floor + loggia.ceiling - 0.1, high: floor + 5.2 }] : []
/** Middle and width of the two brick piers between the arches. */
export const piers = [0, 1].map((i) => {
  const [l, r] = [arches.at[i] + arches.wide / 2, arches.at[i + 1] - arches.wide / 2]
  return { at: inside((l + r) / 2, arches.wall / 2), wide: r - l, line: [inside(l, arches.wall / 2), inside(r, arches.wall / 2)] as Vec2[] }
})
