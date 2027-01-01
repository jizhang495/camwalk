import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { stripe, yellow } from '../yardParts'
import { beds, bollards, lane, lights, office400 } from './plans/sciencePark400'

const white = 'marking:#e2ddd5',
  stone = 'flags:#bfb6aa',
  tarmac = 'asphalt:#797675'
const bronze = 'metal:#272728',
  silver = 'metal:#d2cecb'

function paving(k: Kit) {
  pave(
    k,
    [
      [-0.211, -0.039],
      [42.161, -0.039],
      [42.278, 2.419],
      [-0.23, 2.419],
    ],
    0.038,
    stone
  )
  pave(
    k,
    [
      [4.376, -19.469],
      [4.376, -15.206],
      [-2.216, -15.206],
      [-2.216, -19.469],
    ],
    0.032,
    stone
  )
  pave(
    k,
    [
      [-0.031, 2.419],
      [41.963, 2.419],
      [41.966, 7.316],
      [-0.031, 7.316],
    ],
    0.025,
    tarmac
  )
  // The service drive changes to warm block paving between the dark
  // rows of bays. The surrounding aisles continue on their mapped lines.
  pave(
    k,
    [
      [-0.034, 7.315],
      [41.961, 7.315],
      [41.195, 13.502],
      [-0.034, 13.502],
    ],
    0.032,
    'herringbone:#cea881'
  )
  for (const [l, r] of [
    [4.197, 10.166],
    [19.58, 25.522],
    [35.263, 41.364],
  ]) {
    pave(
      k,
      [
        [l, 13.491],
        [r, 13.491],
        [r + 0.482, 38.154],
        [l + 0.482, 38.154],
      ],
      0.03,
      'herringbone:#cbad91'
    )
  }
  for (const [left, right] of [
    [10.166, 19.58],
    [25.522, 35.263],
  ]) {
    const centre = (left + right) / 2
    pave(
      k,
      [
        [left, 13.492],
        [right, 13.492],
        [right + 0.482, 38.154],
        [left + 0.482, 38.154],
      ],
      0.026,
      tarmac
    )
    stripe(
      k,
      [
        [centre + 0.038, 15.982],
        [centre + 0.481, 38.101],
      ],
      [0, 22.123],
      0,
      { y: 0.043, wide: 0.093 }
    )
    for (let j = 0; j <= 9; j++) {
      const z = 15.823 + 2.471 * j,
        u = 0.044 + 0.048 * j
      stripe(
        k,
        [
          [left + u + 0.122, z],
          [right + u - 0.127, z],
        ],
        [0, right - left - 0.249],
        0,
        { y: 0.047, wide: 0.089 }
      )
    }
  }
  // The two right-hand bays have yellow hatching instead of the white
  // visitor markings to their left.
  for (let j = 0; j <= 13; j++) {
    const x = 0.181 + 2.622 * j
    stripe(
      k,
      [
        [x, 2.471],
        [x, 7.274],
      ],
      [0, 4.803],
      0,
      { wide: 0.086, y: 0.041, finish: j === 13 ? yellow : white }
    )
  }
  for (const x of [36.953, 38.074, 40.657, 41.803]) {
    stripe(
      k,
      [
        [x, 2.471],
        [x, 7.274],
      ],
      [0, 4.803],
      0,
      { wide: 0.091, y: 0.041, finish: yellow }
    )
  }
  for (const x of [36.953, 40.657])
    for (let i = 0; i <= 5; i++) {
      const z = 2.566 + i * 0.789
      stripe(
        k,
        [
          [x, z],
          [x + 1.11, z + 0.695],
        ],
        [0, 1.309],
        0,
        { wide: 0.089, y: 0.043, finish: yellow }
      )
    }
}

function furniture(k: Kit) {
  for (const x of lights)
    rigid(k, k.ground(x, lane), () => {
      k.cyl(x, 0.696, lane, 0.084, 0.104, 1.416, bronze, 8)
      k.cyl(x, 3.351, lane, 0.041, 0.063, 4.044, bronze, 7)
      k.box(x, 5.317, lane, 0.062, 0.079, 1.369, bronze)
      for (const z of [lane - 0.638, lane + 0.638]) {
        k.cyl(x, 5.425, z, 0.053, 0.045, 0.347, bronze, 6)
        k.ball(x, 5.699, z, 0.258, 0.242, 0.258, 'plateGlass:#a2b6bb')
        k.cyl(x, 5.622, z, 0.061, 0.089, 0.164, bronze, 8)
        k.ball(x, 5.713, z, 0.071, 0.087, 0.071, 'light:#e9dfc8')
        const hood = 'metal:#67696d'
        k.cyl(x, 5.768, z, 0.245, 0.261, 0.108, hood, 12)
        k.cyl(x, 5.866, z, 0.171, 0.245, 0.089, hood, 12)
        k.cyl(x, 5.935, z, 0.053, 0.171, 0.051, hood, 12)
      }
    })
  for (const x of bollards)
    rigid(k, k.ground(x, 2.134), () => {
      k.cyl(x, 0.464, 2.134, 0.079, 0.084, 0.891, silver, 8)
      k.cyl(x, 0.846, 2.134, 0.083, 0.084, 0.045, bronze, 8)
      k.ball(x, 0.907, 2.134, 0.09, 0.056, 0.09, silver)
    })
}

function planting(k: Kit) {
  for (const [l, r, z, w] of beds) {
    const a = z - w / 2,
      b = z + w / 2
    pave(
      k,
      [
        [l, a],
        [r, a],
        [r, b],
        [l, b],
      ],
      0.054,
      'matte:#725f4c'
    )
    const n = Math.ceil((r - l) / 1.143)
    for (let i = 0; i < n; i++) {
      const x = l + ((r - l) * (i + 0.5)) / n
      const seed = i + Math.round(l * 17)
      const edge = i === 0 || i === n - 1
      const high = edge && z === lane ? 2.213 : 1.133 + 0.29 * Math.sin(seed)
      const color = seed % 3 ? '#54672b' : '#888844'
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.047, z], edge ? 1.697 : 1.959, high, foliage(color), {
          seed,
          cards: 53,
          size: 0.493,
        })
      )
    }
  }
}

export default {
  *paint(k) {
    k.at(...office400, () => paving(k))
    yield
    k.at(...office400, () => furniture(k))
    yield
    k.at(...office400, () => planting(k))
  },
} satisfies Place
