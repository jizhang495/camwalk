import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { stroke } from './botolphMasonry'

// Very light cuts in the ashlar, seen nearly square-on in John Sutton's
// photograph of 12 August 2019. The ends of a few lines are behind a lamp.
// https://www.geograph.org.uk/photo/6236289
const cuts = '#9d9078'
// prettier-ignore
const figures: Record<string, Vec2[]> = {
  0: [[1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6], [0, 5], [0, 1], [1, 0]],
  1: [[0, 1], [2, 0], [2, 6]],
  2: [[0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [0, 6], [4, 6]],
  3: [[0, 0], [4, 0], [2, 3], [3, 3], [4, 4], [4, 5], [3, 6], [0, 6]],
  6: [[4, 0], [2, 0], [0, 2], [0, 5], [1, 6], [3, 6], [4, 5], [4, 4], [3, 3], [0, 3]],
  7: [[0, 0], [4, 0], [1, 6]],
  8: [[1, 3], [0, 2], [0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [3, 3], [1, 3], [0, 4], [0, 5], [1, 6], [3, 6], [4, 5], [4, 4], [3, 3]],
  9: [[0, 6], [2, 6], [4, 4], [4, 1], [3, 0], [1, 0], [0, 1], [0, 2], [1, 3], [4, 3]],
}

// Origin at the root of the gnomon. Distances in metres across the wall
// and down from the fixing. Do not stretch the fan to fit each map segment.
export function foundressDial(k: Kit) {
  function line(points: Vec2[], width = 0.018) {
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1]
      const [u, v] = points[i]
      stroke(k, x, -y, u, -v, 0.012, width, cuts)
    }
  }
  const ends = [-4.15, -2.82, -1.9, -1.32, -0.85, -0.42, 0, 0.48, 1.14, 2.38]
  ends.forEach((x, i) => {
    const y = i ? 2.31 : 1.7
    line([
      [x * 0.11, y * 0.11],
      [x * 0.94, y],
    ])
    const hour = String(i < 7 ? i + 6 : i - 6)
    for (const [j, c] of [...hour].entries()) {
      const at = x + (j - (hour.length - 1) / 2) * 0.146
      line(
        figures[c].map(([u, v]) => [at + (u - 2) * 0.03, y + 0.075 + v * 0.038]),
        0.018
      )
    }
  })
  line(
    [
      [-3.9, 0.65],
      [2.16, 0.65],
    ],
    0.015
  )
  line(
    [
      [-3.9, 1.73],
      [-1.16, 1.32],
      [-0.49, 1.29],
      [0.16, 1.51],
      [1.02, 2.34],
    ],
    0.014
  )
  line(
    [
      [-1.39, 0.66],
      [-0.1, 1.01],
      [1.27, 1.36],
      [2.23, 1.66],
    ],
    0.014
  )
  line(
    [
      [-1.22, 0.64],
      [-0.53, 0.78],
      [0.2, 0.8],
      [1.66, 0.6],
    ],
    0.014
  )

  // A south-pointing rod falls at approximately Cambridge's latitude.
  // The wall normal is about 19° east of south.
  const metal = 'metal:#e0eaef'
  k.cyl(0, 0, 0.025, 0.064, 0.064, 0.059, metal, 10, Math.PI / 2)
  k.rod(0, 0, 0.045, -0.36, -1.44, 1.11, 0.027, metal, 8)
  k.rod(-0.145, -0.58, 0.474, -0.156, -0.624, 0.507, 0.048, '#594e40', 8)
}
