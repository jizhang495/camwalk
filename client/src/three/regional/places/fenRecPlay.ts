import type { Kit } from '../../kit'
import { bench } from '../kiteFurniture'
import { springRocker, timberBench } from '../matthewsGroundParts'
import type { Place } from '../placePainters'
import { sheet, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { picnicTable } from '../wolfsonFlatsParts'
import { stand } from '../yardParts'
import {
  beam,
  bin,
  boat,
  bridge,
  hedge,
  keel,
  logs,
  mound,
  ramp,
  rockers,
  run,
  seats,
  swings,
  table,
  yaw,
} from './plans/fenRecPlay'

const oak = 'weatheredOak:#865d3f'
const timber = 'weatheredOak:#936944'
const dark = 'matte:#47393a'
const blue = 'metal:#23686a'
const rope = 'matte:#256357'
const red = 'metal:#ad4031'
const steel = 'metal:#b8c2c1'
const both = [-1, 1]

// The landing rests on a grass bank above a perforated rubber bed.
// Photographs 3, 14 and 15. The steps point back towards the bench.
function slide(k: Kit) {
  const rings = [
    [0.63, 1.303],
    [1.119, 1.167],
    [2.451, 0.313],
    [2.938, -0.049],
  ]
  const point = (i: number, r: number, y: number): P3 => {
    const a = (i * Math.PI) / 9
    return [Math.sin(a) * r * 0.962, y, Math.cos(a) * r]
  }
  for (let i = 0; i < 18; i++) {
    const lane = i === 0 || i === 17 || i === 8 || i === 9
    const mat = lane ? 'aggregate:#484c3e' : 'grass:#7a894a'
    let a: P3 = [0, 1.356, 0],
      b = a
    for (const [r, y] of rings) {
      const c = point(i, r, y),
        d = point(i + 1, r, y)
      k.tri(a, c, d, mat)
      if (a !== b) k.tri(a, d, b, mat)
      a = c
      b = d
    }
  }
  k.box(0, 1.396, 0, 1.295, 0.082, 1.313, oak)
  for (const s of both) {
    k.box(s * 0.586, 1.152, 0, 0.101, 0.478, 1.191, timber)
    k.rod(0.552 * s, 1.39, -0.624, 0.552 * s, 0.104, -2.889, 0.048, timber, 5)
  }
  for (let i = 0; i < 6; i++) k.box(0, 1.28 - i * 0.211, -0.847 - i * 0.38, 1.12, 0.131, 0.118, oak)
  // The return under the flanges turns up into the seat.
  const line = [
    [0.14, 1.445],
    [0.655, 1.44],
    [0.892, 1.371],
    [3.121, 0.196],
    [3.357, 0.124],
    [3.93, 0.126],
  ]
  for (let i = 1; i < line.length; i++) {
    const [z, h] = line[i - 1],
      [q, g] = line[i]
    sheet(
      k,
      [
        [-0.239, h, z],
        [-0.239, g, q],
        [0.239, g, q],
        [0.239, h, z],
      ],
      steel
    )
    for (const side of both) {
      const wall = side * 0.234,
        H = i === 1 ? 0.228 : 0.096
      sheet(
        k,
        [
          [wall, h, z],
          [wall, h + H, z],
          [wall, g + H, q],
          [wall, g, q],
        ],
        steel
      )
      k.rod(wall, h + H, z, wall, g + H, q, 0.016, steel, 5)
    }
  }
  k.box(0, 0.011, 4.191, 1.121, 0.021, 1.152, 'aggregate:#41433d')
}

// The pointed ends are made of upright logs. Four oars on each side
// run down into the grass. There is just a mast, with no canvas sail.
function ship(k: Kit) {
  k.box(0, 0.328, 0, 4.579, 0.104, 1.114, 'aggregate:#453d39')
  k.cyl(0, 1.595, 0, 0.064, 0.068, 3.355, oak, 7)
  for (const s of both) {
    k.box(0, 0.385, s * 0.541, 4.455, 0.421, 0.098, oak)
    for (let i = -11; i <= 11; i++) {
      const h = 0.604 + 0.088 * Math.pow(i / 11, 4)
      k.box(i * 0.198, h / 2 - 0.027, s * 0.564, 0.192, h + 0.054, 0.112, i % 4 === 1 ? timber : oak)
    }
    for (let i = -3; i <= 3; i++) {
      const h = 0.927 - Math.abs(i) * 0.074
      k.box(s * 2.251, h / 2 - 0.03, i * 0.166, 0.138, h + 0.06, 0.157, i % 3 === 0 ? timber : oak)
    }
    for (const x of [-1.32, -0.44, 0.44, 1.32])
      k.rod(x, 0.482, s * 0.529, x, -0.05, s * 1.462, 0.063, timber, 6)
  }
}

// Two flat seats, a blue nest and a pair of child seats, in that order.
function swing(k: Kit, i: number) {
  const { span, high, spread } = swings[i],
    end = span / 2
  k.rod(-end - 0.089, high, 0, end + 0.089, high, 0, 0.073, oak, 7)
  for (const s of both) {
    for (const t of both)
      k.rod(s * end, -0.091, t * spread, s * end, high + 0.104, -t * 0.057, 0.074, timber, 7)
    k.rod(s * end, high, -0.161, s * end, high, 0.161, 0.059, blue, 6)
  }
  if (i === 1) {
    k.cyl(0, 0.457, 0, 0.518, 0.267, 0.231, dark, 10)
    for (let j = 0; j < 12; j++) {
      const a = (Math.PI * j) / 6,
        b = (Math.PI * (j + 1)) / 6
      k.rod(
        0.506 * Math.sin(a),
        0.582,
        0.506 * Math.cos(a),
        0.506 * Math.sin(b),
        0.582,
        0.506 * Math.cos(b),
        0.049,
        '#294c80',
        6
      )
    }
    for (const s of both) {
      k.rod(s * 0.712, high, 0, s * 0.49, 1.123, 0, 0.016, dark, 4)
      for (const t of both) k.rod(s * 0.49, 1.123, 0, s * 0.36, 0.59, t * 0.36, 0.019, dark, 4)
    }
  } else
    for (const x of [-0.815, 0.815]) {
      k.box(x, 0.509, 0, 0.452, 0.056, i === 2 ? 0.357 : 0.192, dark)
      for (const s of both) {
        k.rod(x + s * 0.253, high, 0, x + s * 0.201, 0.51, 0, 0.011, steel, 4)
        k.rod(x + s * 0.253, high, -0.075, x + s * 0.253, high, 0.075, 0.037, blue, 6)
        if (i === 2) {
          k.box(x + s * 0.193, 0.694, 0, 0.045, 0.373, 0.307, red)
          k.box(x + s * 0.213, 0.912, 0, 0.051, 0.063, 0.459, dark)
          k.box(x, 0.912, s * 0.206, 0.467, 0.061, 0.051, dark)
          k.rod(x, 0.914, s * 0.206, x, 0.511, s * 0.132, 0.011, steel, 5)
        }
      }
    }
}

// The suspended logs and the rope bridge meet nose-to-tail along
// the eastern hedge. Two different stepping exercises flank the logs.
function trail(k: Kit) {
  stand(k, bridge, yaw, () => {
    for (const s of both) {
      for (const t of both) k.cyl(s * 1.223, 0.639, t * 0.448, 0.065, 0.064, 1.432, timber, 6)
      k.rod(s * 1.223, 0.412, -0.447, s * 1.223, 0.412, 0.447, 0.07, oak, 6)
      k.rod(-1.223, 1.184, s * 0.448, 0, 0.994, s * 0.448, 0.018, rope, 5)
      k.rod(0, 0.994, s * 0.448, 1.223, 1.184, s * 0.448, 0.018, rope, 5)
      for (const x of [-0.716, 0, 0.716])
        k.rod(x, 0.274, 0, x, 1.056 + Math.abs(x) * 0.113, s * 0.448, 0.016, rope, 4)
      k.rod(0, 0.274, 0, s * 1.223, 0.49, 0, 0.037, rope, 6)
    }
  })
  stand(k, logs, yaw, () => {
    k.rod(-1.72, 1.948, 0, 1.72, 1.948, 0, 0.083, timber, 7)
    for (const s of both) k.cyl(s * 1.676, 0.941, 0, 0.082, 0.082, 2.114, timber, 7)
    for (let i = 0; i < 5; i++) {
      const x = -1.508 + i * 0.602
      k.rod(x, 0.295, i % 2 ? 0.097 : -0.097, x + 0.551, 0.295, i % 2 ? -0.097 : 0.097, 0.063, oak, 6)
      k.rod(x + 0.282, 0.293, 0, x + 0.282, 1.952, 0, 0.013, rope, 5)
    }
    for (let i = 0; i < 4; i++)
      k.cyl(-0.48 + i * 0.399, 0.119, 0.691, 0.102, 0.107, 0.323 + i * 0.031, timber, 6)
    k.rod(-0.711, 0.431, 1.137, 0.944, 0.431, 1.137, 0.072, oak, 6)
    for (const x of [-0.632, 0.893]) k.cyl(x, 0.181, 1.137, 0.063, 0.064, 0.473, timber, 6)
  })
}

// Child-height approach to the climbing bars. From the field the
// fire pole is on the left and the knotted green net on the right.
function frame(k: Kit) {
  const rise = 1.159,
    depth = 3.514
  for (const s of both) {
    for (const z of [-depth, 0]) k.cyl(0.581 * s, 1.159, z, 0.069, 0.069, 2.536, timber, 7)
    k.rod(0.581 * s, 2.321, 0, 0.581 * s, 2.321, -depth, 0.064, oak, 7)
  }
  for (const z of [-depth, 0]) k.rod(-0.561, 2.345, z, 0.561, 2.345, z, 0.062, timber, 7)
  for (let i = 0; i < 9; i++) {
    const z = -0.347 - i * 0.35
    k.rod(-0.577, 2.313, z, 0.577, 2.313, z, 0.024, blue, 5)
  }
  // Net to the right, short ladder across the far end.
  k.cyl(2.55, 0.856, -0.082, 0.068, 0.067, 1.906, timber, 7)
  k.rod(0.568, 1.745, 0, 2.55, 1.745, -0.082, 0.065, oak, 6)
  for (let i = 1; i < 7; i++) {
    const x = 0.58 + i * 0.28
    k.rod(x, 0.24, (-0.081 * i) / 7, x, 1.742, (-0.081 * i) / 7, 0.014, rope, 4)
    k.rod(0.58, i * 0.227, 0, 2.55, i * 0.227, -0.08, 0.013, rope, 4)
    k.rod(-0.585, 0.026 + i * 0.246, -depth, 0.585, 0.026 + i * 0.246, -depth, 0.023, blue, 5)
  }
  k.cyl(0.582, 0.808, -0.944, 0.067, 0.064, 1.813, timber, 6)
  for (let i = 0; i < 5; i++)
    k.rod(0.58, 0.229 + 0.294 * i, -depth, 0.58, 0.229 + 0.294 * i, -0.944, 0.019, blue, 5)
  k.cyl(-1.109, 1.182, 0, 0.031, 0.033, 2.466, red, 6)
  k.rod(-1.109, 2.392, 0, -0.581, 2.32, 0, 0.029, red, 6)
  k.box(0, rise - 0.049, -0.24, 1.161, 0.091, 0.527, oak)
  const angle = Math.atan2(rise, 1.201)
  k.box(0, 0.552, 0.627, 1.051, 0.076, 1.717, dark, angle)
  for (let i = 0; i < 4; i++) {
    const t = i / 3
    k.rod(
      -0.548,
      rise - 1.113 * t,
      0.044 + 1.19 * t,
      0.548,
      rise - 1.113 * t,
      0.044 + 1.19 * t,
      0.056,
      timber,
      7
    )
  }
  k.rod(0, 2.35, 0.019, 0, 1.22, 0.072, 0.017, rope, 5)
  k.rod(0, 1.22, 0.072, 0, 0.198, 1.168, 0.017, rope, 5)
  for (const x of [-2.554, -1.583, -0.629]) k.cyl(x, 0.731, -3.085, 0.061, 0.063, 1.673, timber, 6)
  k.rod(-2.554, 1.121, -3.085, -1.582, 1.121, -3.085, 0.026, red, 5)
  k.rod(-1.582, 0.827, -3.085, -0.629, 0.827, -3.085, 0.026, red, 5)
}

export default {
  *paint(k) {
    for (const { line, depth, height } of hedge) {
      thicket(k, line, depth, height, { sprays: 1.4 })
      yield
    }
    stand(k, table, yaw, () => picnicTable(k))
    bench(k, seats[0], yaw)
    timberBench(k, seats[1], yaw, 1.795)
    stand(k, bin, 0, () => {
      k.cyl(0, 0.394, 0, 0.257, 0.235, 0.885, blue, 9)
      k.cyl(0, 0.829, 0, 0.26, 0.26, 0.101, dark, 9)
      k.cyl(0, 0.919, 0, 0.236, 0.257, 0.101, blue, 9)
    })
    stand(k, mound, run, () => slide(k))
    yield
    trail(k)
    stand(k, ramp, yaw, () => frame(k))
    yield
    stand(k, boat, keel, () => ship(k))
    for (let i = 0; i < swings.length; i++) stand(k, swings[i].at, beam, () => swing(k, i))
    yield
    springRocker(k, rockers[0], yaw + 0.244, '#dfb142')
    springRocker(k, rockers[1], yaw - 0.344, '#daca8b')
  },
} satisfies Place
