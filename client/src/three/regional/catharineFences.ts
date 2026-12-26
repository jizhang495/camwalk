import type { Vec2 } from '../../geo'

// Fences and shrubs of the back gardens of Sedgwick Street and Catharine Street as data, for the plans and the painter.

export type Fence = [name: string, line: Vec2[]]
/** Lines of posts, written as x and z in turn, as fences. */
export const pairs = (plots: [home: string, line: number[]][]) =>
  plots.map(
    ([home, line]): Fence => [
      home,
      Array.from({ length: line.length / 2 }, (_, i): Vec2 => [line[2 * i], line[2 * i + 1]]),
    ]
  )
/** Walls which stop a walker at the fences. */
export const fenceWalls = (fences: Fence[]) =>
  fences.map(([name, line]): [string, Vec2[], number, number] => [name, line, 0.08, 1.75])

/** Width of a shrub by its height. */
export const shrubWidth = (high: number) => 0.8 + 0.5 * high
/** Shrubs of 1.2 m or more stop a walker: a square of two thirds of their width. */
export const shrubSolids = (shrubs: [x: number, z: number, high: number][]) =>
  shrubs.flatMap(([x, z, high], i): [string, [Vec2, Vec2, Vec2, Vec2], number][] => {
    const half = shrubWidth(high) / 3
    if (high < 1.2) return []
    return [
      [
        'shrub-' + i,
        [
          [x - half, z - half],
          [x + half, z - half],
          [x + half, z + half],
          [x - half, z + half],
        ],
        high,
      ],
    ]
  })
