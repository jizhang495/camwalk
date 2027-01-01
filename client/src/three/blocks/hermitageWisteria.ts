import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { foliage, leafCard, leafSprays } from '../plants'

type Point = [number, number, number]

// Paren, 23 April 2014. Work from the corner between the two left-hand
// sashes of the bow. The wall turns back behind the two ends of each arm.
export function hermitageWisteria(k: Kit) {
  const rand = rng(27090727)
  const leaves = foliage('#99a84b')
  const blooms = ['#b4a0dd', '#e2d8f0', '#9681bd'].map(foliage)

  function wood(a: Point, b: Point, r: number) {
    k.rod(...a, ...b, r, rand() < 0.45 ? '#6a5944' : '#897a69', 5)
  }
  // A raceme narrows towards the last buds. Several downward-facing sprays
  // from a single twig catch the light on different sides of the pendant.
  function flowers([x, y, z]: Point) {
    leafSprays(k, [x, y, z], 0.33, leaves, rand, 22)
    for (let i = 0; i < 7; i++) {
      const a = i * 2.4 + rand(0.6),
        dx = Math.cos(a),
        dz = Math.sin(a)
      const r = 0.04 + rand(0.22),
        length = 0.24 + rand(0.22)
      const u = x + dx * r,
        v = y - rand(0.12),
        w = z + dz * r
      for (let j = 0; j < 3; j++) {
        const angle = a + 2.09 * j
        const across = Math.cos(angle),
          out = Math.sin(angle)
        const { tints, light = 1 } = blooms[j]
        const width = 0.058 + rand(0.031)
        leafCard(
          k,
          (p, t) => [
            u + dx * t * 0.055 + width * (p * across + 0.4 * out),
            v - t * length * (j === 1 ? 0.7 : 1),
            w + dz * t * 0.055 + width * (p * out - 0.4 * across),
          ],
          tints[i % 4],
          [light * 1.1, light * 0.72]
        )
      }
    }
  }

  // A few stout winding stems, with paired arms trained along the courses.
  function stem(...points: Point[]) {
    for (let i = 1; i < points.length; i++) wood(points[i - 1], points[i], 0.056 - i * 0.004)
  }
  function arm(start: Point, ...tips: Point[]) {
    for (const p of tips) {
      wood(start, p, 0.018)
      flowers(p)
      start = p
    }
  }
  const foot: Point = [-0.09, 0.02, 0.12],
    fork: Point = [0.04, 1.55, 0.2],
    elbow: Point = [-0.19, 3.59, 0.12],
    crown: Point = [0.08, 5.38, 0.3]
  const lower: Point = [1.43, 1.09, 0.17],
    side: Point = [1.01, 2.63, 0.23],
    high: Point = [1.72, 4.53, 0.41]
  stem(
    foot,
    [0.15, 0.62, 0.13],
    fork,
    [-0.32, 2.21, 0.03],
    [-0.07, 2.68, 0.19],
    elbow,
    [0.02, 4.18, 0.26],
    [-0.12, 4.74, 0.17],
    crown
  )
  stem(
    [-0.26, 0.03, 0.01],
    [-0.03, 0.79, 0.21],
    [-0.29, 1.57, 0.02],
    [-0.17, 2.03, 0.17],
    [0.14, 2.76, 0.3],
    elbow
  )
  stem(
    [0.47, 0.06, 0.14],
    [0.49, 0.71, 0.2],
    fork,
    [0.42, 2.28, 0.21],
    side,
    [1.86, 3.46, 0.32],
    high,
    [1.89, 5.02, 0.3]
  )
  stem([1.43, 0.05, 0.14], [1.12, 0.57, 0.21], lower, [1.68, 1.76, 0.22], [1.31, 2.14, 0.32], side)
  stem(lower, [0.75, 1.47, 0.13], [0.32, 1.15, 0.19], foot)
  arm(fork, [-0.25, 0.73, 0.08], [-0.63, 0.57, -0.19])
  arm(lower, [0.47, 0.71, 0.23])
  arm(lower, [1.04, 0.97, 0.24], [2, 0.88, 0.24])
  arm(fork, [-0.45, 2.38, 0.1], [-0.78, 2.52, -0.21])
  arm(side, [0.52, 2.42, 0.46], [-0.01, 2.55, 0.39])
  arm(side, [1.46, 2.27, 0.4], [2.27, 2.44, 0.55], [2.93, 2.6, 0.35])
  arm(side, [1.05, 3.62, 0.47], [1.74, 3.54, 0.5], [2.53, 3.33, 0.62], [3.18, 3.52, 0.4])
  arm(elbow, [0.36, 3.13, 0.38], [-0.21, 3.19, 0.26], [-0.71, 3.26, -0.06])
  arm(crown, [-0.4, 4.91, 0.25], [-0.74, 4.96, 0.01], [-1.09, 4.72, -0.32])
  arm(
    elbow,
    [0.16, 4.73, 0.43],
    [0.76, 4.7, 0.42],
    high,
    [1.9, 4.12, 0.65],
    [2.6, 4.46, 0.68],
    [3.2, 4.19, 0.44]
  )
  arm(crown, [1.13, 5.74, 0.58], [1.8, 5.95, 0.63], [2.46, 5.61, 0.63], [2.78, 5.1, 0.53])
  arm(crown, [-0.35, 6.04, 0.18], [-0.75, 6.14, -0.11])
  arm(crown, [-0.04, 6.52, 0.46], [0.38, 6.49, 0.52], [0.88, 6.28, 0.64])
}
