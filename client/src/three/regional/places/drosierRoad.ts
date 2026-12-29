import { rng } from '../../../art/pixel'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub } from '../../plants'
import { yawOf } from '../../roadPlan'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, gardenWall, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { noWaiting, wheeledBin, yellow } from '../yardParts'
import {
  at,
  axis,
  bin,
  cars,
  corner,
  far,
  hinge,
  lamp,
  latch,
  middle,
  nearStem,
  privet,
  returnWall,
  secondStem,
  sign,
  tail,
  verge,
  wall,
} from './plans/drosierRoad'

// Drosier Road from Harvey Road, Sebastian Ballard, 30 July 2008.
// https://www.geograph.org.uk/photo/971703
// The pole and swan neck face the junction. Dimensions estimated from
// the kerb, the apertures of the flats and the first parked vehicle.
const facing = yawOf(at(0, 0), at(0, 1))

function noThroughRoad(k: Kit) {
  const steel = 'metal:#a2a5a3'
  rigid(k, k.ground(...sign), () =>
    k.at(sign[0], 0, sign[1], facing, () => {
      k.cyl(0, 1.13, 0, 0.027, 0.034, 2.42, steel, 8)
      for (const y of [2.01, 2.28]) k.box(0, y, 0.012, 0.328, 0.031, 0.084, steel)
      k.box(0, 2.145, 0.056, 0.429, 0.5, 0.023, '#d5d8cc')
      k.box(0, 2.145, 0.07, 0.399, 0.47, 0.009, 'enamel:#123872')
      k.box(0, 2.098, 0.081, 0.075, 0.305, 0.011, '#f6f4e8')
      k.box(0, 2.287, 0.081, 0.252, 0.092, 0.011, 'enamel:#c92b2c')
    })
  )
}

function swanNeck(k: Kit) {
  const steel = 'metal:#979183'
  rigid(k, k.ground(...lamp), () =>
    k.at(lamp[0], 0, lamp[1], facing, () => {
      k.cyl(0, 0.57, 0, 0.079, 0.096, 1.24, steel, 10)
      k.cyl(0, 2.34, 0, 0.039, 0.063, 2.39, steel, 8)
      let x = 0,
        y = 3.5
      for (const [u, v] of [
        [-0.02, 3.68],
        [-0.15, 3.87],
        [-0.15, 4.01],
        [-0.045, 4.13],
        [0.12, 4.13],
      ]) {
        k.rod(x, y, 0, u, v, 0, 0.024, steel, 6)
        x = u
        y = v
      }
      k.box(0.23, 4.118, 0, 0.39, 0.076, 0.165, 'enamel:#837f70')
      k.box(0.23, 4.056, 0, 0.343, 0.061, 0.132, '#e6debb')
    })
  )
}

// Carry the paired lines round the mouths. Harvey Road meets the two
// sides at slightly different angles. Keep both mapped pavements intact.
function noWaitingTurn(k: Kit, side: -1 | 1) {
  const radius = 0.86
  const start = 5.5 + radius + (side < 0 ? 0.193 : -0.135)
  noWaiting(k, axis, [start, side < 0 ? 9.48 : 24.6], side * 2.5)
  terrain(k, () => {
    for (const inset of [0.2, 0.38]) {
      const edge = (i: number, delta: number): P3 => {
        const r = radius + inset + side * delta
        const theta = Math.min(i, 6) * (Math.PI / 12)
        const extra = i === 7 ? 3.6 : 0
        const s = start - r * Math.sin(theta) + (side < 0 ? 0.057 : -0.04) * extra
        const [x, z] = at(s, side * (2.5 + radius - r * Math.cos(theta) + extra))
        return [x, -0.003, z]
      }
      for (let i = 0; i < 7; i++) {
        const a = edge(i, -0.0375),
          b = edge(i, 0.0375),
          c = edge(i + 1, 0.0375),
          d = edge(i + 1, -0.0375)
        k.tri(a, b, c, yellow)
        k.tri(a, c, d, yellow)
      }
    }
  })
}

// Low spreading limbs on the two existing trunks. The slight drift at
// the forks follows the lean of the seeded trees in the lane frame.
// Keep the lower shoots above the carriageway and out of the flats.
function streetBoughs(k: Kit, second: boolean) {
  const [x, z] = second ? secondStem : nearStem
  const next = rng(second ? 971704 : 971703)
  const bark = 'bark:#61523f'
  const green = foliage(second ? '#628740' : '#52783a')
  const cluster = (p: P3, q: P3, span: number, count: number) => {
    for (let j = 0; j < count; j++) {
      const t = (j + next()) / count
      const angle = 2.4 * j + next(0.72)
      const reach = span * (0.62 + next(0.55))
      const dx = Math.cos(angle) * reach,
        dz = Math.sin(angle) * reach
      const rise = next(1.91) - 0.79,
        turn = next(0.63) - 0.315
      leafCard(
        k,
        (u, v) => {
          const side = (u + 0.43 * (1 - v)) * 0.27
          return [
            p[0] + (q[0] - p[0]) * t + dx * v - dz * side,
            Math.max(4.66, p[1] + (q[1] - p[1]) * t + rise * v + turn * side),
            p[2] + (q[2] - p[2]) * t + dz * v + dx * side,
          ]
        },
        green.tints[j % 4],
        [0.57, 1.08]
      )
    }
  }
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, facing, () => {
      for (const [i, drift] of [-2.5, 1.73, -0.46].entries()) {
        const y = 2.86 + i * 1.11
        const stem: P3 = second ? [-0.014 * y, y, 0.125 * y] : [0.101 * y, y, -0.027 * y]
        const fork: P3 = [-1.18, 4.79 + i * 0.92, stem[2] + drift * 0.28]
        const knee: P3 = [-3.42, fork[1] + 0.61, stem[2] + drift]
        k.rod(...stem, ...fork, 0.129 - i * 0.023, bark, 7)
        k.rod(...fork, ...knee, 0.079 - i * 0.014, bark, 6)
        cluster(fork, knee, 1.68, 24)
        for (const side of [-1, 1]) {
          const tip: P3 = [
            -(second ? 6.36 : 5.81) + next(0.81),
            knee[1] + next(1.1) - 0.32,
            knee[2] + side * 1.34,
          ]
          k.rod(...knee, ...tip, 0.038, bark, 5)
          cluster(knee, tip, 1.81, 31)
        }
      }
    })
  )
}

// Match the square rear in Ballard's view using the shared cab, chassis
// and wheels. No business, registration or make identified here.
function vanDoors(k: Kit) {
  const paint = 'enamel:#a4b7bf'
  const rubber = '#30353a'
  rigid(k, k.ground(...tail) - 0.009, () =>
    k.at(tail[0], 0, tail[1], facing, () => {
      k.box(0, 1.215, -1, 1.661, 0.882, 2.026, paint)
      k.box(0, 1.656, -1, 1.59, 0.063, 1.91, paint)
      k.box(0, 0.952, -0.007, 1.698, 1.278, 0.097, paint)
      k.box(0, 0.344, 0.032, 1.758, 0.153, 0.123, rubber)
      k.box(0, 1.036, 0.049, 0.014, 1.196, 0.018, rubber)
      for (const side of [-1, 1]) {
        k.box(0.366 * side, 1.223, 0.049, 0.636, 0.435, 0.034, rubber)
        k.box(0.366 * side, 1.223, 0.067, 0.599, 0.397, 0.009, 'glass:#485b63')
        k.box(0.78 * side, 0.722, 0.049, 0.109, 0.45, 0.052, '#982b27')
        k.box(0.78 * side, 0.776, 0.076, 0.107, 0.093, 0.014, '#d7cbb3')
      }
      k.box(-0.342, 0.666, 0.057, 0.498, 0.113, 0.032, '#deb043')
      k.box(0.159, 0.901, 0.06, 0.166, 0.043, 0.051, rubber)
    })
  )
}

// The timber gate sits on the same closed return as the corner pier.
// Leave the wider break farther up the boundary open.
function garden(k: Kit) {
  const brick = 'brick:#b2987d:#94897a:0.84'
  gardenWall(k, wall.slice(0, 3), 0.8, brick, 'stone:#94866e', 0.25)
  gardenWall(k, wall.slice(3), 0.8, brick, 'stone:#94866e', 0.25)
  gardenWall(k, returnWall, 1.32, 'stock:#eadcbf', 'stone:#b9ad97', 0.24)
  rigid(k, k.ground(...corner), () =>
    k.at(corner[0], 0, corner[1], facing, () => {
      k.box(0, 0.42, 0, 0.325, 1.05, 0.325, brick)
      k.box(0, 0.978, 0, 0.39, 0.088, 0.39, 'stone:#897863')
    })
  )
  // Narrow hard margin, flush with the back of the existing flags.
  for (const line of [wall, returnWall])
    along(k, line, 2.3, (w) => k.box(0, -0.019, 0.235, w, 0.16, 0.48, 'aggregate:#a99681'))
  along(k, [hinge, latch], 2, (w) => {
    const oak = '#635442'
    for (const side of [-1, 1]) k.box(side * (w / 2 - 0.068), 0.43, 0, 0.135, 0.986, 0.17, oak)
    for (let i = -4; i <= 4; i++)
      k.box(i * 0.117, 0.49, 0.018, 0.108, 0.81 - 0.013 * i * i, 0.05, i % 2 ? oak : '#574637')
    for (const y of [0.22, 0.64]) k.box(0, y, -0.035, 1.06, 0.097, 0.066, oak)
    k.box(-0.414, 0.641, 0.062, 0.2, 0.044, 0.042, 'metal:#3c3933')
  })
}

// Round the hedge shoulder and let loose leaves obscure parts of the
// straight verge. Keep both paths and the kerb beneath the lamp clear.
function undergrowth(k: Kit) {
  const next = rng(971705)
  const dark = foliage('#456734'),
    pale = foliage('#678047')
  for (const [s, r, w, h] of [
    [8.64, -7.81, 2.29, 3.19],
    [8.51, -6.15, 2.05, 3.43],
    [9.95, -5.25, 1.77, 3.1],
    [8.22, 5.66, 1.31, 1.48],
    [8.64, 4.19, 1.48, 1.16],
    [10.13, 3.76, 1.32, 1.43],
    [12.03, 3.84, 1.46, 1.21],
    [18.02, 3.93, 1.48, 1.82],
    [25.69, 4.19, 1.68, 1.66],
  ]) {
    const [x, z] = at(s, r)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], w, h, r < 0 ? dark : pale, {
        size: w * 0.42,
        cards: r < 0 ? 67 : 42,
        seed: next(6),
      })
    )
  }
  for (let i = 0; i < 20; i++) {
    const [x, z] =
      i < 11 ? at(7.97 + i * 0.47, 3.17 + next(0.32)) : at(7.59 + next(0.36), 4.18 + (i - 11) * 0.47)
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, -0.04, z], 0.22 + next(0.33), 0.31 + next(0.24), '#98a669', { cards: 7, seed: next(6) })
    )
  }
}

export default {
  *paint(k) {
    garden(k)
    yield

    streetBoughs(k, false)
    yield
    streetBoughs(k, true)
    yield

    thicket(k, privet, 1.26, 2.95, {
      core: ['#3e6133', '#456730', '#466432'],
      rough: 0.119,
      sprays: 8,
      size: 0.73,
    })
    yield
    for (const [line, depth, height] of [
      [verge, 1.34, 1.26],
      [middle, 1.35, 1.41],
      [far, 1.28, 1.31],
    ] as const) {
      thicket(k, line, depth, height, { rough: 0.21, size: 0.78, sprays: 7 })
      yield
    }

    undergrowth(k)
    yield
    noThroughRoad(k)
    swanNeck(k)
    wheeledBin(k, ...bin, facing, '#6a8744')
    yield
    noWaitingTurn(k, -1)
    noWaitingTurn(k, 1)
    yield
    for (const car of cars) parkedCar(k, car)
    vanDoors(k)
  },
} satisfies Place
