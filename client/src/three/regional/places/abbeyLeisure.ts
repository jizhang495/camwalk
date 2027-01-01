import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { length } from '../../streetPlan'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { cycleStand, lightBicycle } from '../stEdmundsCycles'
import { paintYard, stripe } from '../yardParts'
import { at, bins, bollards, hoops, lamp, racks, yard, yaw } from './plans/abbeyLeisure'

// Customer parking at the head of Pool Way. Keep the existing road ribbons
// and both approach lanes. Only the entrance end of w126619755 is studied.
// https://www.geograph.org.uk/photo/8390484
// https://www.geograph.org.uk/photo/8251721
const steel = 'metal:#9a9f9d'
const black = 'enamel:#292d2c'
const kerb = 'marking:#a79d8c'
const buff = 'marking:#cbb064'

function surfaces(k: Kit) {
  const uv = ([x, z]: Vec2): Vec2 => [
    (x - 2552.2) * Math.cos(yaw) - (z + 564) * Math.sin(yaw),
    (x - 2552.2) * Math.sin(yaw) + (z + 564) * Math.cos(yaw),
  ]
  const surface = (points: Vec2[], y: number, tint: string) =>
    pave(
      k,
      points.map(([x, z]) => at(x, z)),
      y,
      tint,
      uv
    )
  const line = (points: Vec2[], finish = kerb, wide = 0.13, y = 0.024) => {
    for (let i = 1; i < points.length; i++) {
      const a = at(...points[i - 1]),
        b = at(...points[i])
      stripe(k, [a, b], [0, length(a, b)], 0, { wide, y, finish })
    }
  }
  surface(
    [
      [-11.96, 3.32],
      [23.24, 3.32],
      [21.23, 20.46],
      [-10.52, 20.73],
      [-4.35, 19.93],
      [-4.15, 19.55],
      [-4.25, 14.13],
      [-4.58, 13.71],
      [-9.86, 13.33],
      [-10.99, 12.9],
    ],
    -0.018,
    'asphalt:#b1aaaa'
  )
  const flags = 'flags:#c6b9a7'
  surface(
    [
      [-12.87, -7.73],
      [0.04, -7.73],
      [0.04, -0.04],
      [21.16, -0.04],
      [23.47, 0.97],
      [23.28, 4.33],
      [12.05, 4.33],
      [11.63, 5.82],
      [6.28, 5.82],
      [5.88, 4.46],
      [-12.19, 4.46],
    ],
    0.01,
    flags
  )
  const island: Vec2[] = [
    [6.28, 5.82],
    [11.63, 5.82],
    [11.63, 18.88],
    [11.42, 19.51],
    [10.93, 19.95],
    [10.29, 20.2],
    [2.51, 20.31],
    [1.88, 20.15],
    [1.46, 19.78],
    [1.18, 19.06],
    [1.08, 17.89],
    [6.28, 17.89],
  ]
  surface(island, 0.013, flags)
  line([...island, island[0]])
  surface(
    [
      [3.54, 19.42],
      [9.14, 19.42],
      [9.14, 20.16],
      [3.54, 20.16],
    ],
    0.021,
    'tactile:#c1ad91'
  )
  surface(
    [
      [5.92, 19.17],
      [6.33, 19.17],
      [6.33, 20.19],
      [5.92, 20.19],
    ],
    0.029,
    'metal:#54565a'
  )
  for (let i = 0; i < 11; i++) {
    const z = 19.22 + i * 0.09
    line(
      [
        [5.96, z],
        [6.29, z],
      ],
      'marking:#303030',
      0.036,
      0.037
    )
  }
  // Marked spaces with striped access beside the central route.
  for (const row of [-9.57, 15.83]) {
    for (let i = 0; i < (row < 0 ? 4 : 6); i++) {
      const z = 4.79 + i * 2.84
      line(
        [
          [row, z],
          [row + 4.8, z],
        ],
        'marking:#c5bcaa',
        0.076,
        -0.006
      )
    }
  }
  // The photographed row has three spaces, separated by transfer strips.
  // AccessAble records 4.75 m long bays and a 1.20 m minimum clear strip.
  for (const z of [7.57, 11.31, 15.05]) {
    for (const edge of [z - 1.27, z + 1.27])
      line(
        [
          [1.39, edge],
          [6.14, edge],
        ],
        buff,
        0.079,
        -0.006
      )
    const stroke = (path: Vec2[], w = 0.074) =>
      line(
        path.map(([x, y]) => [2.59 - y, z + x]),
        buff,
        w,
        -0.003
      )
    stroke(
      Array.from({ length: 13 }, (_, i): Vec2 => {
        const a = 4.02 - i * 0.364
        return [-0.071 + 0.347 * Math.cos(a), 0.13 + 0.347 * Math.sin(a)]
      })
    )
    stroke([
      [-0.094, -0.333],
      [-0.04, 0.01],
      [0.307, 0.01],
      [0.464, 0.32],
      [0.558, 0.27],
    ])
    stroke([
      [-0.072, -0.19],
      [0.238, -0.19],
    ])
    stroke(
      [
        [-0.148, -0.475],
        [-0.051, -0.475],
      ],
      0.157
    )
  }
  for (const z of [4.83, 8.84, 12.58, 16.32]) {
    for (let i = 0; i < 4; i++) {
      const x = 1.49 + i * 1.16
      line(
        [
          [x, z],
          [x + 1.09, z + 1.16],
        ],
        buff,
        0.073,
        -0.005
      )
    }
  }
}

// The two west racks have unoccupied pull-out trays on a second tier.
// The east row of individual hoops is aligned towards the pool wall.
function* cycles(k: Kit) {
  for (const [i, x] of racks.entries()) {
    stand(k, at(x, -3.43), yaw, () => {
      const side = i === 0 ? -1 : 1
      for (const z of [-3.119, 0, 3.119]) {
        k.box(side * 0.897, 0.654, z, 0.091, 1.72, 0.102, steel)
        k.box(0, 1.288, z, 1.91, 0.094, 0.08, steel)
        k.rod(side * 0.89, 0.73, z, -side * 0.84, 1.31, z, 0.036, steel, 5)
      }
      for (const u of [-0.867, 0.867]) k.box(u, 1.37, 0, 0.093, 0.078, 6.33, steel)
      for (let j = 0; j < 10; j++) {
        const z = j * 0.626 - 2.817
        const y = j % 2 ? 1.51 : 1.439
        k.box(0, y, z, 2.01, 0.062, 0.135, steel)
        k.rod(-side * 0.77, y + 0.022, z, -side * 1.03, y + 0.209, z, 0.018, steel, 5)
        k.rod(side * 0.77, y + 0.022, z, side * 0.93, y + 0.251, z, 0.018, steel, 5)
      }
    })
    for (const j of [1, 4, 6, 7, 9]) {
      stand(k, at(x, -6.247 + j * 0.626), yaw + (i ? Math.PI : 0), () => lightBicycle(k, j + i * 11))
    }
    yield
  }
  for (const [i, x] of hoops.entries()) {
    stand(k, at(x, 1.43), yaw + Math.PI / 2, () => cycleStand(k, 27 + i, [2, 1, 2, 0, 1, 0, 1, 1][i]))
  }
}

function furniture(k: Kit) {
  stand(k, lamp, yaw, () => {
    k.box(0, 2.243, 0, 0.116, 4.803, 0.116, 'metal:#636461')
    k.box(0, 3.08, 0, 0.134, 0.103, 0.134, black)
    for (const s of [-1, 1]) {
      const y = s < 0 ? 4.28 : 4.58
      k.box(s * 0.115, y - 0.12, 0, 0.19, 0.031, 0.071, black)
      k.box(s * 0.194, y, 0, 0.223, 0.078, 0.289, black, 0, 0, s * 0.57)
      k.box(s * 0.216, y - 0.045, 0, 0.184, 0.023, 0.244, 'glass:#a2a18d', 0, 0, s * 0.57)
    }
  })
  for (const p of bollards)
    stand(k, p, yaw, () => {
      k.cyl(0, 0.446, 0, 0.075, 0.081, 1.028, black, 10)
      k.ball(0, 0.955, 0, 0.078, 0.083, 0.078, black)
      for (const y of [0.746, 0.813, 0.88]) k.cyl(0, y, 0, 0.079, 0.079, 0.022, 'enamel:#a52e2c', 10)
    })
  for (const [i, x] of bins.entries()) {
    stand(k, at(x, 2.47), yaw - 0.08, () => {
      const finish = i ? '#843f68' : '#245b86'
      for (const u of [-0.514, 0.514])
        for (const z of [-0.38, 0.38]) k.cyl(u, 0.098, z, 0.094, 0.094, 0.054, black, 8, 0, 0, Math.PI / 2)
      k.box(0, 0.67, 0, 1.215, 0.952, 0.906, finish)
      k.box(0, 1.18, 0, 1.281, 0.101, 1.012, i ? '#6e3259' : '#193a5f')
      k.box(0, 0.79, 0.46, 0.694, 0.308, 0.025, '#d4d0c9')
      for (const y of [0.703, 0.806]) k.box(-0.05, y, 0.478, 0.451, 0.031, 0.016, steel)
    })
  }
}

export default {
  *paint(k) {
    surfaces(k)
    yield
    yield* paintYard(k, yard)
    yield* cycles(k)
    furniture(k)
  },
} satisfies Place
