import type { Vec2 } from '../../geo'
import type { BuildingDetail } from './types'
import { elevation, gable, tiles } from './swannTerrace'

// The EA 2022 composite steps up over the long, straight run. Section
// through 546427 E, 257640 N peaks near 25 m OD, against about 23 m
// on the splayed end. Model the break at the turn in the footprint.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://capturingcambridge.org/romsey/argyle-street/swanns-terrace-argyle-street/
// https://www.sopra.org.uk/download/DEVONSHIRE_GARDENS_DESIGN_AND_ACCESS_STATEMENT.pdf#page=11
const brick = 'stock:#e4c296',
  north = 'stock:#ead0a4'
const high = 7.68,
  low = 5.15
export default {
  id: 'w133171364',
  name: 'Stepped row at the head of Swann’s Terrace',
  view: [1632.83, 718.766, 1615.99, 718.85, 2.95],
  wall: brick,
  roof: tiles,
  eaves: high,
  roofRise: 1.42,
  mass(k, site) {
    const [corner, a, b, c, d, e, f, g] = site.points
    // Three wider fronts. The upper floor sits back behind the lower eaves.
    elevation(
      k,
      a,
      b,
      brick,
      low,
      [
        [
          [-8.26, 2.31, 0.83, 2.22],
          [-5.03, 1.04, 0.19, 2.23, '#465e66'],
          [-2.26, 1.05, 0.19, 2.23, '#6c4034'],
          [0.98, 2.45, 0.86, 2.22],
          [4.97, 2.25, 0.86, 2.22],
          [8.14, 1.04, 0.19, 2.23, '#315a4c'],
        ],
        [
          [-8.21, 2.12, 3.42, 4.62],
          [-5.09, 1.29, 3.72, 4.62],
          [-2.27, 1.29, 3.72, 4.62],
          [0.9, 2.12, 3.42, 4.62],
          [5.06, 2.12, 3.42, 4.62],
          [8.1, 1.29, 3.72, 4.62],
        ],
      ],
      -0.16,
      3.15
    )
    const south: Vec2 = [a[0] - 1.38, a[1] + 0.019]
    const bend: Vec2 = [b[0] - 1.38, b[1] - 0.185]
    elevation(
      k,
      south,
      bend,
      brick,
      high,
      [
        [
          [-6.73, 2.35, 5.99, 7.19],
          [-0.34, 2.37, 5.99, 7.19],
          [6.3, 2.42, 5.99, 7.19],
        ],
      ],
      low,
      -3.02
    )
    elevation(k, bend, f, brick, high, [], low)
    elevation(k, g, south, brick, high, [], low)
    elevation(k, g, corner, brick, low)
    elevation(k, corner, a, brick, low)
    // The two returns retain their own surveyed angles at the roof step.
    k.tri([a[0], low, a[1]], [b[0], low, b[1]], [bend[0], low + 0.42, bend[1]], tiles, [
      [0, 0],
      [19.9, 0],
      [20.08, 1.44],
    ])
    k.tri([a[0], low, a[1]], [bend[0], low + 0.42, bend[1]], [south[0], low + 0.42, south[1]], tiles, [
      [0, 0],
      [20.08, 1.44],
      [0, 1.44],
    ])
    k.tri([a[0], low, a[1]], [south[0], low + 0.42, south[1]], [south[0], low, south[1]], brick, [
      [0, low],
      [1.38, low + 0.42],
      [1.38, low],
    ])
    k.tri([b[0], low, b[1]], [bend[0], low, bend[1]], [bend[0], low + 0.42, bend[1]], brick, [
      [0, low],
      [1.39, low],
      [1.39, low + 0.42],
    ])
    k.tri([g[0], low, g[1]], [corner[0], low, corner[1]], [south[0], low, south[1]], tiles)
    gable(k, [south, bend, f, g], brick, high, 9.1)

    // Two lower, splayed fronts next to the path from Fletcher’s Terrace.
    elevation(
      k,
      b,
      c,
      north,
      low,
      [
        [
          [-4.72, 2.18, 0.91, 2.22],
          [-1.62, 1.02, 0.2, 2.23, '#704332'],
          [1.64, 1.02, 0.2, 2.23, '#3e5369'],
          [4.76, 2.18, 0.91, 2.22],
        ],
        [
          [-4.75, 2.08, 3.48, 4.65],
          [-1.6, 1.18, 3.69, 4.65],
          [1.61, 1.18, 3.69, 4.65],
          [4.75, 2.08, 3.48, 4.65],
        ],
      ],
      -0.16,
      0.04
    )
    elevation(k, c, d, north, low)
    elevation(
      k,
      d,
      e,
      north,
      low,
      [
        [
          [-4.78, 2.12, 0.8, 2.21],
          [-1.67, 1.25, 0.09, 2.21, '#705b48'],
          [1.51, 1.25, 0.09, 2.21, '#4d5650'],
          [4.56, 2.25, 0.8, 2.21],
        ],
        [
          [-3.89, 2.47, 3.43, 4.61],
          [3.01, 2.47, 3.43, 4.61],
        ],
      ],
      -0.16,
      -0.24
    )
    elevation(k, e, f, north, low)
    gable(k, [b, c, d, f], north, low, 6.94, e)

    elevation(
      k,
      f,
      g,
      brick,
      high,
      [
        [
          [-8.24, 2.45, 0.79, 2.18],
          [-5.08, 1.27, 0.09, 2.18, '#624b3f'],
          [-2.04, 1.26, 0.09, 2.18, '#3d4848'],
          [1.02, 2.36, 0.79, 2.18],
          [5.01, 2.41, 0.79, 2.18],
          [8.22, 1.27, 0.09, 2.18, '#5f493a'],
        ],
        [
          [-7, 2.83, 3.39, 4.62],
          [-0.16, 2.81, 3.39, 4.62],
          [6.76, 2.88, 3.39, 4.62],
        ],
        [
          [-7.1, 2.22, 6, 7.19],
          [-0.18, 2.22, 6, 7.19],
          [6.71, 2.22, 6, 7.19],
        ],
      ],
      -0.16,
      3.34
    )
    return true
  },
} satisfies BuildingDetail
