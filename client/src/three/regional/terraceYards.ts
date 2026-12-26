import type { Vec2 } from '../../geo'
import { boxAt, type Ruler } from './laidStreet'

// Walled gardens behind terraces, in the frame of the street before them: the
// party lines by distance along it, then metres to its right. Figures only.
export type Fence = { line: Vec2[]; kind: 'brick' | 'boards'; high: number }
export type Shrub = [x: number, z: number, size: number, tint: string]
export type Yards = {
  fences: Fence[]
  /** Slabs or bricks behind the houses. */
  paved: { outline: Vec2[]; finish: string }[]
  shrubs: Shrub[]
  trees: [x: number, z: number, height: number, crown: number][]
}
const greens = ['#5d7f45', '#4f7038', '#6f8a45', '#7f9a48', '#58783f'],
  slabs = ['pavement:#c6bfb0', 'pavers:#d8c4b4', 'pavement:#bdb8ab', 'aggregate:#cbb99b']

/**
 * One wall on each party line and one along the far end. Which plots are paved,
 * planted or fenced with boards is illustrative and follows from their order.
 */
export function gardens(street: Ruler, lines: number[], near: number, far: number, seed = 0): Yards {
  const side = Math.sign(far - near),
    long = Math.abs(far - near)
  const at = (s: number, d: number): Vec2 => street.at(s, near + side * d)
  const fences = lines.map((s, i): Fence => {
    const boards = (i * 5 + seed) % 3 === 1
    return { line: [at(s, 0), at(s, long)], kind: boards ? 'boards' : 'brick', high: boards ? 1.75 : 1.6 }
  })
  const plots = lines
    .slice(1)
    .map((b, i) => ({ a: Math.min(lines[i], b), b: Math.max(lines[i], b), i: i + seed }))
  return {
    fences,
    paved: plots.map(({ a, b, i }) => {
      const deep = Math.min(long - 0.3, [3.2, 5.4, 4, long - 0.3][(i * 3) % 4])
      return {
        outline: [at(a + 0.12, 0), at(b - 0.12, 0), at(b - 0.12, deep), at(a + 0.12, deep)],
        finish: slabs[(i * 7) % 4],
      }
    }),
    shrubs: plots.flatMap(({ a, b, i }) => {
      const wide = b - a
      if (long < 8) return []
      return Array.from({ length: 5 }, (_, j): Shrub => {
        const u = j % 2 ? wide - 0.75 : 0.75,
          d = long * (0.36 + j * 0.13) + ((i * 7 + j * 3) % 5) * 0.2 - 0.4,
          [x, z] = at(a + u, d)
        return [+x.toFixed(2), +z.toFixed(2), 1.15 + ((i * 3 + j * 5) % 7) * 0.19, greens[(i + j * 2) % 5]]
      })
    }),
    trees: plots.flatMap(({ a, b, i }) => {
      if (long < 9 || i % 2) return []
      const [x, z] = at((a + b) / 2, long * 0.8)
      return [[+x.toFixed(1), +z.toFixed(1), 4 + (i % 4) * 0.7, 3.4 + (i % 3) * 0.5]] as Yards['trees']
    }),
  }
}
export const together = (...all: Yards[]): Yards => ({
  fences: all.flatMap((y) => y.fences),
  paved: all.flatMap((y) => y.paved),
  shrubs: all.flatMap((y) => y.shrubs),
  trees: all.flatMap((y) => y.trees),
})
export const wallsOf = (fences: Fence[]) =>
  fences.map(({ line, kind, high }, i): [string, Vec2[], number, number] => [
    'yard-' + i,
    line,
    kind === 'brick' ? 0.24 : 0.1,
    high,
  ])
/** The thick part of every shrub that `shrub` in placeParts.ts draws over waist height. */
export const bushesOf = (shrubs: Shrub[]) =>
  shrubs
    .filter(([, , size]) => size > 1)
    .map(([x, z, size], i): [string, ReturnType<typeof boxAt>, number] => [
      'bush-' + i,
      boxAt([x, z], 0, 0.84 * size, 0.84 * size),
      0.95 * size,
    ])
