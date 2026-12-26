import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'
import { plot } from './yardPlan'

// Shrubs and wooden pickets in the gardens of Brampton Road and Fairfax Road, as data.
// bramptonGarden.ts draws them.
export type Shrub = [x: number, z: number, size: number, tint: string]
export type Pale = { line: Vec2[]; tint: string }
export const paleHigh = 0.95

/** What stops a walker: the pickets, and the middle of every shrub of a metre and more. */
export function planted(shrubs: Shrub[], pales: Pale[]) {
  const walls = pales.map(({ line }, i): NonNullable<PlacePlan['walls']>[number] => [
    'pales-' + i,
    line,
    0.08,
    paleHigh,
  ])
  const solids = shrubs
    .filter(([, , size]) => size > 1)
    .map(([x, z, size], i): NonNullable<PlacePlan['solids']>[number] => [
      'shrub-' + i,
      plot([x, z], 0.4, size * 0.78, size * 0.78),
      size * 0.9,
    ])
  return { walls, solids }
}
