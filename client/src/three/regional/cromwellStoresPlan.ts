import type { Vec2 } from '../../geo'
import { plot, type Quad, type Yard } from './yardPlan'

// Garages and long stores on the lanes behind Cromwell Road. The map has only three of them.
// Plain walls, a flat felt roof or a low pitched one, and up-and-over doors in the front.
export type Store = {
  at: Vec2
  /** Local +Z faces out of the doors. */
  yaw: number
  /** The width lies across the front. A ridge over the eaves gives two slopes with gables at front and back. */
  size: [wide: number, deep: number, eaves: number, ridge?: number]
  wall: string
  /** Up-and-over doors side by side, and their colour. */
  doors: number
  paint: string
}
export const storeSolids = (stores: Store[]): [string, Quad, number][] =>
  stores.map(({ at, yaw, size: [wide, deep, eaves] }, i) => ['store-' + i, plot(at, yaw, wide, deep), eaves])

/** The dense middle of each bush stops a walker. */
export const bushSolids = ({ shrubs = [] }: Yard): [string, Quad, number][] =>
  shrubs.map(([x, z, size], i) => ['bush-' + i, plot([x, z], 0, size * 0.9, size * 0.9), size])
