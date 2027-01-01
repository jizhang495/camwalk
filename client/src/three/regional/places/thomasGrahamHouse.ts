import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { parkedCar } from '../parking'
import { hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { bays, cars, chargers, gate, lamps, origin, turn } from './plans/thomasGrahamHouse'

const white = 'enamel:#e4e3dc',
  black = 'metal:#303539',
  mark = 'marking:#ece9db'

function signs(k: Kit) {
  // The 290–292 directory is on the grass between the two paths.
  // The open swing frame runs parallel to the drive, outside its mouth.
  terrain(k, () => {
    k.at(-37.142, 0, 4.495, -1.127, () => {
      for (const x of [-0.649, 0.649]) k.box(x, 0.701, 0, 0.085, 1.542, 0.136, black)
      k.sign(0, 1.333, 0.019, 1.243, 0.278, '290–292', '#1e1f24', '#ffffff')
      k.box(0, 0.841, 0, 1.238, 0.682, 0.082, white)
      k.sign(0.443, 0.717, 0.054, 0.211, 0.205, '→', 'transparent', '#141920')
      k.sign(-0.185, 0.753, 0.054, 0.612, 0.066, 'Science Park', 'transparent', '#485464')
    })
    k.at(-30.836, 0, 8.841, -0.711, () => {
      for (const x of [-0.653, 0.653]) k.box(x, 0.719, 0, 0.099, 1.492, 0.124, white)
      k.box(0, 0.959, 0, 1.289, 0.936, 0.089, white)
      k.box(-0.429, 0.956, 0.053, 0.172, 0.182, 0.041, '#205f8c', 0, 0, 0.731)
      for (const [i, label] of ['ROYAL SOCIETY', 'OF CHEMISTRY'].entries())
        k.sign(0.127, 1.038 - 0.122 * i, 0.077, 0.797, 0.12, label, 'transparent', '#234357', 0, {
          weight: 700,
          height: 0.93,
        })
    })
    for (const [x, z] of gate) k.box(x, 0.492, z, 0.096, 1.112, 0.104, white)
    const w = gate[1][0] - gate[0][0]
    k.box(gate[0][0] + w / 2, 1.006, gate[0][1], w, 0.106, 0.093, white)
    k.box(gate[0][0] + w / 2, 0.598, gate[0][1], w, 0.048, 0.049, white, 0, 0, -0.198)
    k.cyl(-20.991, 3.876, 6.992, 0.049, 0.077, 7.991, white)
    k.at(-27.306, 0, 8.947, -0.661, () => {
      k.cyl(0, 1.12, 0, 0.042, 0.046, 2.293, white)
      k.cyl(0, 2.121, 0.028, 0.367, 0.367, 0.076, 'enamel:#bb3432', 24, Math.PI / 2)
      k.cyl(0, 2.121, 0.089, 0.282, 0.282, 0.054, white, 24, Math.PI / 2)
      k.sign(0, 2.121, 0.125, 0.304, 0.409, '5', 'transparent', '#111114')
      k.box(0, 1.392, 0.081, 0.582, 0.629, 0.035, 'enamel:#d17f54')
    })
  })
  hedge(
    k,
    [
      [-26.672, -15.233],
      [-26.672, -30.227],
    ],
    1.694,
    0.719,
    '#45613c'
  )
}

function forecourt(k: Kit) {
  // Carter Jonas, March 2026, p.12. White lines flank the central
  // walk. Leave all of w1432565686 free, including the zebra crossing.
  pave(
    k,
    [
      [-25.056, 4.031],
      [38.936, 4.031],
      [41.681, 9.033],
      [41.615, 26.91],
      [-17.82, 26.91],
      [-17.82, 15.438],
      [-25.056, 10.669],
    ],
    0.012,
    'asphalt:#7e7977'
  )
  pave(
    k,
    [
      [7.351, 0.074],
      [9.943, 0.074],
      [10.192, 9.617],
      [7.488, 9.617],
    ],
    0.022,
    'flags:#c1bbae'
  )
  pave(
    k,
    [
      [7.789, 16.06],
      [10.035, 16.06],
      [10.18, 26.931],
      [7.969, 26.931],
    ],
    0.022,
    'flags:#c1bbae'
  )
  for (const [l, r] of [
    [-17.933, 5.323],
    [12.617, 37.692],
  ]) {
    for (let i = 0; i < (r - l) / 1.336; i++)
      shrub(
        k,
        l + 1.336 * i,
        4.019 + 0.317 * Math.sin(i),
        1.196 + 0.151 * Math.cos(i),
        i % 4 === 1 ? '#677833' : '#556439'
      )
  }
  for (const x of [7.091, 10.817]) {
    const line: Vec2[] = [
      [x, 16.375],
      [x + 0.125, 26.452],
    ]
    hedge(k, line, 0.605, 0.917, '#606d3a')
  }
  for (const x of [5.501, 11.974])
    for (let j = 0; j < 4; j++) shrub(k, x, 4.738 + j * 0.994, 1.193 - j * 0.069, '#4a5c33')
  terrain(k, () => {
    for (const x of bays) {
      k.box(x, 0.022, 21.104, 0.074, 0.009, 10.261, mark)
    }
    for (const l of [-16.93, 11.82])
      for (const z of [15.973, 21.104, 26.235]) {
        k.box(l + 11.525, 0.022, z, 23.051, 0.009, 0.071, mark)
      }
    for (const l of [-20.962, 15.591])
      for (let j = 0; j < 6; j++) {
        k.box(l + 3.718 * j, 0.024, 7.687, 0.081, 0.01, 6.862, mark, 0, -0.875)
      }
    for (const x of [7.641, 10.087]) k.box(x, 0.023, 12.895, 0.069, 0.01, 6.448, mark)
    for (let j = 0; j < 8; j++) k.box(8.862, 0.027, 9.981 + 0.819 * j, 2.416, 0.01, 0.384, mark)
    for (const x of [-1.57, 16.94])
      for (let j = 0; j < 5; j++)
        k.box(x + 1.286, 0.022, 17.026 + j * 0.747, 0.073, 0.009, 2.994, mark, 0, -1.058)
    for (const [x, z] of chargers) {
      k.box(x, 0.625, z, 0.241, 1.23, 0.221, white)
      k.box(x, 0.963, z + 0.102, 0.198, 0.318, 0.081, black)
      k.box(x, 0.961, z + 0.144, 0.097, 0.056, 0.012, 'light:#8ab9c0')
    }
    for (const [x, z] of lamps) {
      k.cyl(x, 2.359, z, 0.039, 0.057, 4.759, white, 7)
      k.cyl(x, 4.541, z, 0.128, 0.072, 0.206, black, 8)
      k.ball(x, 4.792, z, 0.226, 0.211, 0.226, 'light:#e3e0d9')
      k.cyl(x, 4.643, z, 0.246, 0.132, 0.092, black, 9)
    }
  })
}

export default {
  *paint(k) {
    for (const part of [signs, forecourt]) {
      k.at(origin[0], 0, origin[1], turn, () => part(k))
      yield
    }
    for (const car of cars) parkedCar(k, car)
  },
} satisfies Place
