import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { tSouth, rFront, purple, sFront, vFront, spires, tNorth } from './plans/wolfsonField'

// Make the upright stems legible through the red foliage. The clipped
// evergreens have a denser, tapered centre and little bare wood.
function crown(k: Kit, x: number, z: number, h: number, w: number, evergreen = false) {
  const leaves = foliage(evergreen ? '#527c39' : '#70415d')
  if (evergreen) k.cyl(x, h * 0.427, z, w * 0.052, w * 0.34, h * 0.911, leaves.core, 8)
  else {
    k.cyl(x, h * 0.403, z, 0.024, 0.069, 0.874 * h, '#503e34', 7)
    for (let i = 0; i < 9; i++) {
      const y = (0.175 + i * 0.061) * h,
        a = 2.4 * i + x
      k.rod(
        x,
        y,
        z,
        x + 0.217 * w * Math.cos(a),
        y + 0.181 * h,
        z + 0.217 * w * Math.sin(a),
        0.016,
        '#4f4238',
        4
      )
    }
  }
  const count = evergreen ? 169 : 239
  for (let j = 0; j < count; j++) {
    const t = j / count,
      a = 2.39996 * j + x,
      c = Math.cos(a),
      s = Math.sin(a)
    const scale = evergreen ? Math.sqrt(1 - 0.951 * t) : 0.32 + 0.68 * Math.sin(0.381 + 2.569 * t)
    const r = w * scale * (0.252 + 0.104 * Math.sin(7.63 * j))
    const y = h * (evergreen ? 0.861 * t : 0.184 + 0.667 * t)
    const length = h * (0.119 + 0.093 * (1 - t) + 0.043 * Math.sin(1.04 * j))
    const half = w * scale * (0.121 + 0.052 * Math.cos(1.731 * j)),
      lean = w * scale * (0.096 + 0.084 * Math.sin(0.85 * j))
    const turn = a + 0.719 * Math.cos(j * 7.164)
    leafCard(
      k,
      (u, v) => [
        x + c * (r + lean * v) - u * half * Math.sin(turn),
        y + length * v,
        z + s * (r + lean * v) + u * half * Math.cos(turn),
      ],
      leaves.tints[j % leaves.tints.length],
      [0.527, 1.381]
    )
  }
}

// The beds in the lawn have dark, narrow crowns surrounded by upright
// sprays of purple flowers. Species, season and exact widths are uncertain.
// https://www.wolfson.cam.ac.uk/sites/default/files/2024-10/Wolfson%20Review%202023_2024_Online.pdf#page=24
function island(k: Kit, [x, z]: Vec2, h: number, w: number, i: number) {
  const radius = i === 2 ? 1.137 : 0.996
  const soil = Array.from(
    { length: 12 },
    (_, j): Vec2 => [x + radius * Math.cos((j * Math.PI) / 6), z + radius * Math.sin((j * Math.PI) / 6)]
  )
  pave(k, soil, -0.012, 'soil:#594138')
  rigid(k, k.ground(x, z), () => {
    crown(k, x, z, h, w)
    for (let j = 0; j < 7; j++) {
      const a = 0.831 * i + (j * 2 * Math.PI) / 7
      const u = x + 0.739 * radius * Math.cos(a),
        v = z + 0.739 * radius * Math.sin(a)
      clump(k, [u, 0.011, v], 0.315 + 0.053 * Math.sin(a), 0.653, '#66823b', {
        cards: 16,
        seed: a,
        light: 1.12,
      })
      for (let stem = 0; stem < 2; stem++) {
        const b = 0.817 * j + 3.041 * stem
        const px = u + 0.137 * Math.cos(b),
          pz = v + 0.137 * Math.sin(b)
        const y = 0.422 + 0.154 * Math.sin(b + 0.59) + 0.034 * stem
        k.rod(u, 0.117, v, px, y, pz, 0.007, '#657748', 4)
        const r = 0.063 + 0.017 * Math.sin(b)
        k.ball(px, y, pz, r, r * 0.94, r, j % 2 ? '#ac6ea8' : '#9251ae')
      }
    }
  })
}

// R and S are bordered by low shrubs. Across the lawn, the beds below
// T narrow beside w117300020. The path to the card readers turns at
// each corner. Set the ends of the borders back from those turns.
// https://www.cambridge2000.com/cambridge2000/html/0007/P7211799.html
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=17
export default {
  *paint(k) {
    for (const [i, [p, h, w]] of purple.entries()) {
      island(k, p, h, w, i)
      yield
    }
    for (const [[x, z], h, w] of spires) {
      rigid(k, k.ground(x, z), () => {
        crown(k, x, z, h, w, true)
      })
      yield
    }
    const beds = [
      [
        rFront,
        0.46,
        18.11,
        1.22,
        [
          [1.33, 0.63],
          [3.21, 0.58],
          [6.43, 0.59],
          [7.11, 0.61],
          [11.94, 0.62],
          [12.71, 0.81],
          [15.82, 0.61],
          [17.4, 0.75],
        ],
      ],
      [
        rFront,
        21.52,
        33.45,
        1.28,
        [
          [22.01, 0.65],
          [22.68, 0.48],
          [25.98, 0.79],
          [26.74, 0.63],
          [28.52, 0.77],
          [31.17, 0.69],
          [32.81, 0.98],
        ],
      ],
      [
        sFront,
        2.71,
        28.27,
        1.194,
        [
          [3.12, 0.86],
          [3.88, 0.79],
          [4.58, 0.68],
          [5.264, 0.59],
          [9.05, 0.74],
          [10.41, 0.62],
          [11.12, 0.53],
          [14.7, 0.87],
          [15.22, 0.76],
          [18.34, 0.8],
          [24.23, 0.72],
          [24.81, 0.67],
          [27.73, 0.85],
        ],
      ],
      [
        tNorth,
        0.48,
        17.69,
        0.689,
        [
          [2.74, 0.42],
          [3.29, 0.54],
          [6.11, 0.51],
          [7.66, 0.53],
          [9.96, 0.47],
          [12.32, 0.53],
          [12.98, 0.52],
          [14.15, 0.58],
          [15.74, 0.5],
          [16.27, 0.5],
          [16.81, 0.57],
        ],
      ],
      [
        tSouth,
        3.11,
        19.7,
        1.12,
        [
          [3.64, 0.68],
          [4.47, 0.76],
          [8.96, 0.51],
          [9.75, 0.63],
          [12.12, 0.52],
          [15.51, 0.68],
          [18.97, 0.63],
        ],
      ],
      [
        vFront,
        0.72,
        13.06,
        0.926,
        [
          [3.23, 0.54],
          [6.19, 0.62],
          [9.74, 0.51],
          [10.28, 0.68],
        ],
      ],
    ] as const
    for (const [{ at }, l, r, d, plants] of beds) {
      pave(k, [at(l, 0), at(r, 0), at(r, d), at(l, d)], -0.014, 'soil:#695544')
      for (const [u, h] of plants)
        shrub(k, ...at(u, d * 0.539), Math.min(h * 1.284, d * 1.017), h > 0.71 ? '#58702e' : '#809245')
      // A narrow band of leaves links the shrubs without crossing the paving.
      for (let u = l + 0.301; u < r - 0.147; u += 0.492) {
        const [x, z] = at(u, d * 0.411)
        rigid(k, k.ground(x, z), () =>
          clump(k, [x, 0.006, z], 0.243 + 0.073 * Math.cos(u * 3), 0.59, '#6a823b', { seed: u, cards: 7 })
        )
      }
      yield
    }
  },
} satisfies Place
