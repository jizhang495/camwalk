import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { bronze, climber, deck, edge, lead, precast } from './queensWest'
import type { BuildingDetail } from './types'

type Point = [number, number, number]
const outline: Vec2[] = [
  [-7.62, -7.419],
  [-7.366, -4.001],
  [0, 0],
  [20.318, 0],
  [26.525, -4.88],
  [26.856, -7.007],
]
const trim = 'metal:#707980'

// In plan the five shallow pitches are parallel, but the two outer
// ones are cut short where the store steps round the curve of Fisher.
function roof(k: Kit) {
  const stations = [
    [-7.62, 2.73],
    [-7.366, 2.73],
    [-5.54, 2.73],
    [-2.34, 3.89],
    [0, 3.03],
    [0.84, 2.73],
    [4, 3.89],
    [7.15, 2.73],
    [10.3, 3.89],
    [13.45, 2.73],
    [16.6, 3.89],
    [19.75, 2.73],
    [20.318, 2.94],
    [22.9, 3.89],
    [26.05, 2.73],
    [26.525, 2.73],
    [26.856, 2.73],
  ]
  const sections = stations.map(([x, h]): Point[] => {
    const back = -7.419 + (0.412 * (x + 7.62)) / 34.476
    const front =
      x < -7.366
        ? -4.001 + ((x + 7.366) * 3.418) / 0.254
        : x < 0
          ? (x * 4.001) / 7.366
          : x < 20.318
            ? 0
            : x < 26.525
              ? (-(x - 20.318) * 4.88) / 6.207
              : -4.88 - ((x - 26.525) * 2.127) / 0.331
    const turn = Math.min(0.84, Math.max(0, (front - back) * 0.36))
    const knee = Math.min(h, 3.04)
    return [
      [x, 2.43, front],
      [x, knee, front - turn],
      [x, h, front - turn],
      [x, h, back + turn],
      [x, 2.52, back],
    ]
  })
  // The knee vanishes on the low folds, and the roof tapers to a
  // point at each end. Allow for rounding in the front and back lines.
  const hasEdge = (section: Point[], j: number) =>
    section[j][1] !== section[j + 1][1] || Math.abs(section[j][2] - section[j + 1][2]) > 1e-9
  for (let n = 1; n < sections.length; n++) {
    const previous = sections[n - 1],
      current = sections[n]
    for (let j = 0; j < 4; j++) {
      const finish = j === 1 ? 'metal:#718091' : j === 2 && n > 7 && n <= 11 ? 'glass:#7c8d90' : lead
      if (hasEdge(current, j)) k.tri(previous[j], current[j], current[j + 1], finish)
      if (hasEdge(previous, j)) k.tri(previous[j], current[j + 1], previous[j + 1], finish)
    }
    if (current[2][1] > 3.7) k.rod(...current[2], ...current[3], 0.051, trim, 6)
    k.rod(...previous[2], ...current[2], 0.052, trim, 6)
    // Standing seams follow the short folded edge, including the two turns.
    const count = Math.ceil(Math.abs(current[0][0] - previous[0][0]) / 0.797)
    if (n > 1 && n < sections.length - 1)
      for (let i = 0; i < count; i++) {
        const point = (j: number): Point => {
          const [x, y, z] = previous[j],
            [u, v, r] = current[j],
            f = i / count
          return [x + (u - x) * f, y + (v - y) * f + 0.014, z + (r - z) * f]
        }
        k.rod(...point(0), ...point(1), 0.024, trim, 6)
      }
  }
}

function panels(k: Kit, w: number) {
  k.box(0, 1.046, -0.139, w + 0.049, 2.817, 0.261, 'stone:#b6ac9a')
  k.box(0, 1.21, -0.069, w - 0.029, 1.47, 0.17, 'portland:#deded4')
  k.box(0, 2.436, -0.079, w + 0.071, 0.085, 0.219, trim)
  k.box(-w / 2 + 0.084, 1.119, -0.032, 0.156, 2.636, 0.173, precast)
  for (let n = 1; n < Math.ceil(w / 1.92); n++) {
    k.box(w * (n / Math.ceil(w / 1.92) - 0.5), 1.21, 0.02, 0.014, 1.462, 0.014, '#938c83')
  }
}

// Thin annular tyres keep the large row of parked cycles inexpensive.
function cycle(k: Kit, colour: string) {
  for (const hub of [-0.52, 0.52]) {
    const wheel = (i: number, r: number): Point => [
      0,
      0.352 + r * Math.cos((i * Math.PI) / 8),
      hub + r * Math.sin((i * Math.PI) / 8),
    ]
    for (let i = 0; i < 16; i++) {
      k.tri(wheel(i, 0.34), wheel(i + 1, 0.34), wheel(i, 0.294), '#272729')
      k.tri(wheel(i, 0.294), wheel(i + 1, 0.34), wheel(i + 1, 0.294), '#272729')
    }
    k.rod(...wheel(2, 0.311), ...wheel(10, 0.311), 0.007, trim, 5)
  }
  const seat: Point = [0, 0.862, -0.182],
    crank: Point = [0, 0.338, -0.027],
    handle: Point = [0, 0.841, 0.365]
  k.rod(0, 0.352, -0.52, ...crank, 0.021, colour, 6)
  k.rod(0, 0.352, -0.52, ...seat, 0.02, colour, 6)
  k.rod(...seat, ...crank, 0.024, colour, 6)
  k.rod(...seat, ...handle, 0.025, colour, 6)
  k.rod(...crank, ...handle, 0.025, colour, 6)
  k.rod(0, 0.352, 0.52, 0, 1.014, 0.341, 0.023, colour, 6)
  k.rod(-0.223, 1.017, 0.341, 0.223, 1.017, 0.341, 0.023, lead, 6)
  k.box(0, 0.893, -0.191, 0.147, 0.071, 0.266, '#372e28')
}

function entrance(k: Kit) {
  k.box(10.3, 2.372, -0.075, 12.94, 0.23, 0.39, precast)
  k.box(10.3, 2.49, -0.012, 13.04, 0.078, 0.289, trim)
  k.box(10.3, 2.288, -2.71, 12.73, 0.103, 5.48, '#716b61')
  k.box(10.3, 1.14, -4.69, 12.79, 2.37, 0.239, '#574e41')
  for (const x of [4, 16.6]) k.box(x, 1.16, -2.34, 0.21, 2.35, 4.73, 'stone:#b6ac9a')
  for (let i = 0; i <= 4; i++) {
    const x = 4 + i * 3.15
    k.box(x, 1.126, -0.151, 0.192, 2.421, 0.216, bronze)
    k.box(x, 0.173, -0.15, 0.238, 0.361, 0.261, precast)
  }
  const bikes = ['#9b4835', '#71818b', '#557053', '#355d79', '#a58051', '#944a41', '#828383', '#396e6e']
  for (let i = 0; i < bikes.length; i++) {
    const x = 4.77 + 1.578 * i
    k.at(x, 0.101, -1.169, i % 3 === 1 ? 2.19 : -0.668, () => cycle(k, bikes[i]))
    k.box(x - 0.34, 0.458, -0.524, 0.046, 0.831, 0.051, trim)
  }
  // Outer rails and a pair of closed grilles in the middle. Keep bicycle
  // wheels and door pulls inside the continuous mapped building line.
  for (const x of [5.58, 15.02]) for (const y of [0.54, 0.887]) k.box(x, y, -0.29, 3.177, 0.052, 0.059, trim)
  for (const x of [8.725, 11.875]) {
    for (const y of [0.19, 0.941, 2.129]) k.box(x, y, -0.064, 3.16, 0.068, 0.082, bronze)
    for (let j = -7; j <= 7; j++) k.box(x + j * 0.187, 1.165, -0.051, 0.028, 2.04, 0.035, bronze)
    k.box(x + (x < 10.3 ? 1.371 : -1.371), 1.18, 0.01, 0.038, 0.448, 0.107, lead)
  }
}

export default {
  id: 'w148215560',
  name: 'Cripps cycle stores, Queens’ College',
  view: [-207.837, 265.342, -211.615, 258.748, 1.81],
  wall: 'portland:#deded4',
  roof: lead,
  eaves: 2.43,
  roofRise: 1.46,
  mass(k) {
    k.at(-220.4, 0, 263.85, Math.atan2(10.1, 17.63), () => {
      deck(k, outline, 0.09, 'pavers:#a79d8d')
      roof(k)
      for (const i of [0, 1, 3, 4]) {
        edge(k, outline[i], outline[i + 1], (w) => {
          panels(k, w)
          if (i === 3) {
            climber(k, [
              [-0.04, -2.55, -1.41],
              [0.56, -3.31, 0.59],
              [1.15, -3.63, 0.91],
              [1.61, -3.55, 1.06],
              [2.16, -3.04, 0.55],
            ])
          }
        })
      }
      edge(k, [0, 0], [4, 0], (w) => panels(k, w))
      edge(k, [16.6, 0], [20.318, 0], (w) => panels(k, w))
      edge(k, outline[5], outline[0], (w) => k.box(0, 1.166, -0.109, w, 2.723, 0.244, 'stone:#b6ac9a'))
      entrance(k)
    })
    return true
  },
} satisfies BuildingDetail
