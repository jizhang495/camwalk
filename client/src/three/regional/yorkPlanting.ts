import type { Vec2 } from '../../geo'
import type { Yard } from './yardPlan'

/** Shrubs of 1.2 m or more stop a walker: a square of about two thirds of their width. */
export const trunks = (shrubs: NonNullable<Yard['shrubs']>) =>
  shrubs.flatMap(([x, z, size], i): [string, [Vec2, Vec2, Vec2, Vec2], number][] => {
    const half = 0.4 * size
    if (size * 0.95 < 1.2) return []
    return [
      [
        'shrub-' + i,
        [
          [x - half, z - half],
          [x + half, z - half],
          [x + half, z + half],
          [x - half, z + half],
        ],
        size,
      ],
    ]
  })
