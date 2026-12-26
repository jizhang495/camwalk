import type { PlacePlan } from './places'

// Sections from north to south. The last number is the height of the
// grassy lip above local ground. Zero lets it die away under a bridge.
export type Reach = [x: number, z: number, width: number, lip: number][]
type Solid = NonNullable<PlacePlan['solids']>[number]

/** Keep the same widening as the water. Stop where each bridge rail
 * covers the last few centimetres of the surface under the deck. */
export function waterEdges(runs: Reach[]) {
  const guards: Solid[] = []
  for (const run of runs) {
    for (let i = 1; i < run.length; i++) {
      const [x, z, w, h] = run[i - 1],
        [X, Z, W, H] = run[i]
      const n = Math.ceil((Z - z) / 4)
      const section = (j: number) => {
        const inset = !j && !h ? 0.27 : j === n && !H ? -0.27 : 0
        const t = j / n + inset / (Z - z)
        const half = (w + t * (W - w)) / 2
        const mid = x + t * (X - x),
          at = z + t * (Z - z)
        return [mid - half, mid + half, at]
      }
      for (let j = 0; j < n; j++) {
        const [a, b, c] = section(j),
          [d, e, f] = section(j + 1)
        guards.push([
          'brook-' + guards.length,
          [
            [a, c],
            [d, f],
            [e, f],
            [b, c],
          ],
          Math.max(h, H),
        ])
      }
    }
  }
  return guards
}
