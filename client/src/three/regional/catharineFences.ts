import type { Vec2 } from '../../geo'

// Fences of the back gardens of Sedgwick Street and Catharine Street as data, for the plans and the painter.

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
