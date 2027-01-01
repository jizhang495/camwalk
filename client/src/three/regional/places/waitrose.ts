import type { Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import { terrain, type Kit } from '../../kit'
import { bench } from '../girtonGarden'
import { giveWay } from '../madingleyFurniture'
import { kerb, stripe } from '../madingleyRoad'
import { letterBox } from '../millFixtures'
import type { Place } from '../placePainters'
import { cycleStand, pave, shrub } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import {
  approachSign,
  arms,
  at,
  benchAt,
  bikes,
  carts,
  chargeBoard,
  chargePosts,
  chargers,
  crossingSign,
  lamps,
  letter,
  pickup,
  posts,
  rows,
  turn,
  yard,
  yaw,
} from './plans/waitrose'

const dark = 'enamel:#272c2a',
  steel = 'metal:#a6a9a6',
  stripePaint = 'marking:#dfdbc9',
  tarmac = 'asphalt:#726e67'
const pad = (k: Kit, ring: Vec2[], height: number, tint: string) => pave(k, ring.map(turn), height, tint)

// OSM w4079903. Keep the customer car park inside the north boundary
// beside Maris Lane. The photograph adds asphalt at the south end of the
// pickup bays, between the marked spaces and the roundabout w294323944.
function surface(k: Kit) {
  pad(
    k,
    [
      [-0.55, -3.52],
      [69.92, 0],
      [69.4, 27.53],
      [65.3, 36.14],
      [66.41, 38.82],
      [95.55, 28.97],
      [96.21, 17.32],
      [100.3, 17.3],
      [99.1, -37.81],
      [79.68, -37.55],
      [79.38, -40.66],
      [81.7, -40.84],
      [81.72, -45.46],
      [76.86, -45.39],
      [74.29, -49.51],
      [69.35, -50.85],
      [69.23, -55.93],
      [49.61, -55.78],
      [50.02, -51.18],
      [42.43, -51.5],
      [42.36, -54.37],
      [47.46, -54.57],
      [47.22, -59.7],
      [42.44, -59.77],
      [42.9, -97.19],
      [5.64, -97.32],
      [5.03, -80.17],
      [0.04, -80.05],
    ],
    -0.014,
    tarmac
  )
  pad(
    k,
    [
      [66.6, 38.71],
      [66.6, 36.73],
      [83.3, 30.2],
      [83.86, 37.86],
      [81.48, 39.59],
      [80.65, 42.24],
      [81.26, 45.02],
      [83.02, 47.13],
      [85.23, 48.36],
      [84.31, 52.14],
      [86.47, 58.58],
      [79.67, 58.55],
      [69.2, 54.65],
      [69.11, 44.68],
    ],
    -0.017,
    tarmac
  )
  // Grey flags beneath the canopy continue around its turn.
  pad(
    k,
    [
      [0, -3.48],
      [7.1, -5.55],
      [70, -5.55],
      [72.58, 1.15],
      [74.45, 25.74],
      [72.05, 28.51],
      [67.92, 38.1],
      [66.19, 38.24],
      [66.19, 3.78],
      [0, 3.78],
    ],
    -0.003,
    'pavement:#bcb6a7'
  )
  // Two crossings interrupt the footway. Keep the tactile edges flush.
  pad(
    k,
    [
      [46.42, -55.98],
      [50.63, -56.01],
      [50.74, -50.39],
      [46.35, -50.39],
    ],
    -0.019,
    tarmac
  )
  pad(
    k,
    [
      [42.61, -53.93],
      [46.71, -53.94],
      [46.63, -51.58],
      [42.58, -51.66],
    ],
    -0.013,
    'aggregate:#66584a'
  )
  const path = (v: number) => 49.66 + 0.0258 * v
  for (const [start, end] of [
    [-74, -50.9],
    [-45.87, -11.15],
    [-5.96, -4.8],
  ]) {
    pad(
      k,
      [
        [path(start) - 1.37, start],
        [path(start) + 1.37, start],
        [path(end) + 1.37, end],
        [path(end) - 1.37, end],
      ],
      -0.002,
      'asphalt:#b7a490'
    )
  }
  for (const [u, v] of [
    [48.61, -48.39],
    [49.48, -8.55],
  ]) {
    for (const d of [-2.81, 2.81])
      pad(
        k,
        [
          [u - 1.27, v + d - 0.29],
          [u + 1.27, v + d - 0.29],
          [u + 1.27, v + d + 0.29],
          [u - 1.27, v + d + 0.29],
        ],
        0.001,
        'pavers:#b77c67'
      )
    for (let i = -2; i <= 2; i++) {
      const z = v + i * 1.04
      pad(
        k,
        [
          [u - 1.29, z - 0.215],
          [u + 1.29, z - 0.215],
          [u + 1.29, z + 0.215],
          [u - 1.29, z + 0.215],
        ],
        0.003,
        stripePaint
      )
    }
  }
  pad(
    k,
    [
      [84.73, 1.12],
      [86.76, 1.12],
      [86.75, 16.09],
      [88.13, 16.95],
      [96.1, 22.27],
      [96.02, 26.75],
      [90.93, 23.25],
      [84.75, 19.44],
    ],
    -0.004,
    'asphalt:#aa9d8d'
  )
  // The August 2026 view shows broad white crossing bars at the
  // pedestrian approach from Hauxton Road. Keep w221621803 open.
  terrain(k, () => {
    const planter = [at(42.61, -53.93), at(46.71, -53.94), at(46.63, -51.58), at(42.58, -51.66)]
    kerb(k, { line: planter, lift: planter.map(() => 1) }, 1, true)
    const hedge = [at(69.1, 42.61), at(69.23, 48.1), at(69.42, 55.4)]
    kerb(k, { line: hedge, lift: hedge.map(() => 1) }, 1)
    for (let i = -2; i <= 2; i++)
      stripe(k, [at(93.51 + i, 22.54 + i * 0.65), at(93.51 + i, 25.65 + i * 0.65)], 0, 0.48, stripePaint)
    for (const { u, start, pitch, count } of rows) {
      for (let i = 0; i <= count; i++) {
        const v = start + pitch * i
        stripe(k, [at(u - 2.39, v), at(u + 2.39, v)], 0, 0.061, stripePaint)
      }
      stripe(k, [at(u - 2.39, start), at(u - 2.39, start + pitch * count)], 0, 0.05, stripePaint)
    }
    for (let i = 0; i < 8; i++)
      stripe(k, [at(50.4 + i * 2.55, -55.9), at(50.4 + i * 2.55, -51.19)], 0, 0.059, stripePaint)
    for (const [i, [u, v]] of pickup.entries()) {
      const a = Math.atan2(4.56 - i * 0.85, 3)
      const left = (s: number) =>
        at(u + s * Math.cos(a) + 1.22 * Math.sin(a), v + s * Math.sin(a) - 1.22 * Math.cos(a))
      stripe(k, [left(-2.26), left(2.26)], 0, 0.058, stripePaint)
    }
    for (const r of [0.21, 0.41])
      stripe(k, [at(69.12, 41.9), at(69.35, 44.27), at(69.46, 51.21)], -r, 0.081, 'marking:#d6b85a')
  })
}

function lamp(k: Kit, p: Vec2, twin: boolean) {
  stand(k, p, yaw, () => {
    k.cyl(0, 0.47, 0, 0.074, 0.092, 1.11, dark, 8)
    k.cyl(0, 2.45, 0, 0.036, 0.058, 3.69, dark, 8)
    if (twin) k.box(0, 4.09, 0, 1.28, 0.07, 0.074, dark)
    for (const x of twin ? [-0.58, 0.58] : [0]) {
      k.cyl(x, 4.147, 0, 0.112, 0.081, 0.133, dark, 8)
      k.cyl(x, 4.315, 0, 0.112, 0.103, 0.235, 'glass:#e1e5de', 10)
      for (const side of [-1, 1]) k.box(x + side * 0.114, 4.347, 0, 0.015, 0.312, 0.017, dark)
      k.cyl(x, 4.501, 0, 0.386, 0.358, 0.038, dark, 12)
      k.cyl(x, 4.542, 0, 0.108, 0.386, 0.053, dark, 12)
    }
  })
}

// The open gates of the customer drive, Geograph 8382853, 10 August 2026.
// Reflective diagonals face the aisle. The far side is plain black steel.
function gate(k: Kit, [a, b]: [Vec2, Vec2], side: number) {
  const span = Math.hypot(b[0] - a[0], b[1] - a[1])
  stand(k, a, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    for (const x of [0, span]) k.box(x, 0.496, 0, 0.115, 1.16, 0.128, dark)
    k.box(span / 2, 0.985, 0, span, 0.141, 0.089, dark)
    k.rod(span, 0.24, 0, span * 0.29, 0.947, 0, 0.029, dark, 6)
    k.box(span / 2, 0.984, side * 0.046, span - 0.205, 0.113, 0.009, ivory)
    const z = side * 0.052
    for (let x = 0.18; x < span - 0.22; x += 0.193) {
      const start = x - side * 0.044,
        end = start + 0.097
      k.tri([start, 0.928, z], [end, 0.928, z], [x + 0.097, 1.04, z], 'enamel:#c64639')
      k.tri([start, 0.928, z], [x + 0.097, 1.04, z], [x, 1.04, z], 'enamel:#c64639')
    }
  })
}

function approach(k: Kit) {
  gate(k, arms[0], 1)
  gate(k, arms[1], -1)
  stand(k, approachSign, yaw + 0.36, () => {
    // Only the back is legible in the current view. The red ring can
    // also be seen looking north from the pickup bays in 2015.
    k.cyl(0, 1.367, 0, 0.036, 0.043, 2.89, dark, 10)
    k.cyl(0, 2.629, 0.06, 0.247, 0.247, 0.035, 'metal:#697277', 24, Math.PI / 2)
    k.cyl(0, 2.629, 0.081, 0.243, 0.243, 0.012, 'enamel:#b63229', 24, Math.PI / 2)
    k.cyl(0, 2.629, 0.091, 0.191, 0.191, 0.012, ivory, 24, Math.PI / 2)
    for (const y of [2.522, 2.739]) k.box(0, y, 0.025, 0.398, 0.026, 0.039, steel)
  })
  stand(k, crossingSign, yaw - 2.16, () => {
    giveWay(k, 0, 0, 0)
    for (const [i, line] of ['GIVE', 'WAY'].entries())
      k.sign(0, 2.292 - 0.067 * i, 0.069, 0.197 - 0.047 * i, 0.071, line, 'transparent', '#282620', 0, {
        font: 'Arial,sans-serif',
        border: false,
        weight: 700,
      })
  })
  terrain(k, () => {
    stripe(k, [at(78.64, 15.49), at(79.69, 19.13), at(78.52, 29.71)], 0, 0.118, stripePaint, 1.37, 1.29)
    stripe(k, [at(78.44, 29.64), at(81.23, 30.05)], 0, 0.16, stripePaint, 0.57, 0.33)
    stripe(k, [at(79.17, 28.59), at(80.67, 28.78), at(80.11, 26.72), at(79.17, 28.59)], 0, 0.116, stripePaint)
    for (let i = 0; i < 7; i++)
      stripe(k, [at(96.04, 1.68 + i * 2.58), at(100.21, 1.68 + i * 2.58)], 0, 0.058, stripePaint)
    for (const line of [
      [at(75.15, 18.32), at(76.19, 20.94), at(76.05, 24.67)],
      [at(83.47, 20.72), at(84.25, 24.52), at(85.72, 24.41)],
      [at(95.99, 18.36), at(96.02, 24.73)],
    ])
      kerb(k, { line, lift: line.map(() => 1) }, 1)
  })
  for (const [u, v] of [
    [75.11, 19.32],
    [75.34, 20.31],
    [75.56, 21.49],
    [75.38, 22.86],
    [75.42, 23.84],
    [84.26, 21.89],
    [84.62, 23.49],
  ])
    shrub(k, ...at(u, v), 0.76, '#5e743e')
}

// Two parallel rows of nested wire baskets with small rubber wheels.
// Unroofed in the centre of the car park in Geograph 767547.
function trolleys(k: Kit) {
  for (const s of [-1, 1]) {
    const z = s * 0.803
    for (const x of [-2.11, 0, 2.11]) k.box(x, 0.442, z, 0.047, 0.96, 0.047, steel)
    for (const y of [0.45, 0.87]) k.box(0, y, z, 4.32, 0.041, 0.047, steel)
    k.box(0, 0.657, z * 0.424, 3.82, 0.416, 0.515, 'grate:#b1b4ae')
    for (const side of [-1, 1]) {
      const edge = z * 0.424 + side * 0.257
      for (const y of [0.232, 0.876]) k.box(0, y, edge, 3.89, 0.035, 0.037, steel)
      for (let j = -4; j <= 4; j++) {
        const x = j * 0.402
        k.box(x, 0.565, edge, 0.024, 0.847, 0.026, steel, 0, 0, 0.28)
        k.box(x + 0.153, 0.122, edge, 0.136, 0.211, 0.052, dark)
      }
    }
    for (let j = -4; j <= 4; j++)
      k.box(j * 0.402 - 0.13, 0.968, z * 0.424, 0.057, 0.058, 0.587, 'enamel:#366644')
  }
}

// Shell charging island in the east car park. Mr Ignavy, 12 February
// 2024, https://www.geograph.org.uk/photo/7736067. Keep the lettering
// generic where the photographed power figure could have changed.
const ivory = 'enamel:#f3f1e9',
  blue = 'enamel:#278ca3'
function chargePoint(k: Kit, rapid: boolean) {
  k.box(0, 0.012, 0, 0.94, 0.071, 1.27, 'castConcrete:#c6bda9')
  if (rapid) {
    k.box(0, 1.066, 0, 0.98, 2.132, 0.613, ivory)
    k.box(0, 1.42, 0.321, 0.83, 1.131, 0.052, dark)
    k.box(0, 1.438, 0.354, 0.416, 0.3, 0.018, blue)
    for (const s of [-1, 1]) {
      k.rod(s * 0.413, 1.792, 0.02, s * 0.6, 1.52, 0.06, 0.025, dark, 6)
      k.rod(s * 0.6, 1.52, 0.06, s * 0.61, 0.48, 0.113, 0.025, dark, 6)
      k.rod(s * 0.61, 0.48, 0.113, s * 0.52, 0.29, 0.211, 0.025, dark, 6)
      k.rod(s * 0.52, 0.29, 0.211, s * 0.36, 0.41, 0.354, 0.025, dark, 6)
      k.rod(s * 0.36, 0.41, 0.354, s * 0.334, 1.069, 0.426, 0.025, dark, 6)
      k.box(s * 0.334, 1.133, 0.407, 0.083, 0.224, 0.121, blue, -0.183)
    }
    return
  }
  k.box(0, 0.055, 0, 0.482, 0.054, 0.318, ivory)
  k.box(0, 0.563, 0, 0.335, 1.012, 0.178, ivory)
  k.box(0, 1.269, 0, 0.481, 0.443, 0.275, ivory)
  k.box(0, 1.269, 0.146, 0.404, 0.322, 0.035, dark)
  k.box(0, 1.234, 0.17, 0.291, 0.187, 0.016, blue)
  for (const s of [-1, 1]) {
    k.at(s * 0.23, 0, 0, (s * Math.PI) / 2, () => {
      k.box(0, 1.208, 0, 0.21, 0.329, 0.037, dark)
      k.cyl(0, 1.19, 0.028, 0.081, 0.081, 0.039, '#1c2528', 10, Math.PI / 2)
      k.box(0, 1.32, 0.023, 0.148, 0.014, 0.01, 'light:#b0d6c8')
    })
  }
}

function charging(k: Kit) {
  const edge: Vec2[] = [
    [84.33, -26.71],
    [85.87, -26.71],
    [85.87, -3.36],
    [84.33, -3.36],
  ]
  pad(k, edge, -0.003, 'aggregate:#614e3c')
  pad(
    k,
    [
      [79.76, -38.71],
      [89.25, -38.88],
      [89.11, -35.45],
      [80.3, -35.46],
    ],
    -0.019,
    tarmac
  )
  terrain(k, () => {
    kerb(k, { line: edge.map(turn), lift: [1, 1, 1, 1] }, 1, true)
    stripe(k, [at(90.41, -25.5), at(90.41, -3.74)], 0, 0.101, stripePaint)
    for (let i = 0; i <= 8; i++) {
      const v = -25.5 + i * 2.72
      stripe(k, [at(85.88, v), at(90.42, v)], 0, 0.081, stripePaint)
      stripe(k, [at(79.38, v), at(84.3, v)], 0, 0.072, stripePaint)
      if (!i) continue
      // White plug and flex point towards the island.
      const plug = (x: number, z: number) => at(88.64 + x, v - 1.36 + z)
      const arc = Array.from({ length: 11 }, (_, j) =>
        plug(0.46 * Math.sin((j * Math.PI) / 10), 0.475 * Math.cos((j * Math.PI) / 10))
      )
      stripe(k, [...arc, arc[0]], 0, 0.091, stripePaint)
      for (const s of [-1, 1]) stripe(k, [plug(0, s * 0.24), plug(-0.36, s * 0.24)], 0, 0.094, stripePaint)
      stripe(k, [plug(0.45, 0), plug(0.62, 0), plug(0.74, 0.18), plug(0.74, 0.46)], 0, 0.102, stripePaint)
    }
  })
  for (const p of chargePosts)
    stand(k, p, yaw, () => {
      k.cyl(0, 0.45, 0, 0.059, 0.061, 0.997, dark, 8)
      for (const y of [0.779, 0.863]) k.cyl(0, y, 0, 0.061, 0.061, 0.029, ivory, 8)
    })
  stand(k, chargeBoard, yaw + Math.PI / 2, () => {
    for (const x of [-0.44, 0.44]) k.box(x, 0.326, 0, 0.056, 0.82, 0.056, ivory)
    k.box(0, 1.218, 0, 1.197, 1.602, 0.092, ivory)
    k.box(0, 1.214, 0.051, 1.162, 0.776, 0.017, blue)
    const label = { font: 'Arial,sans-serif', weight: 600, border: false }
    k.sign(0, 1.81, 0.063, 1.03, 0.282, 'Shell Recharge', 'transparent', '#2b747d', 0, label)
    for (const [i, word] of ['Electric', 'vehicle', 'charging'].entries())
      k.sign(0, 1.424 - i * 0.202, 0.07, 1, 0.208, word, 'transparent', '#f4f6ee', 0, label)
  })
  for (const [i, v] of chargers.entries()) {
    stand(k, at(85.1, v), yaw + Math.PI / 2, () => chargePoint(k, !i))
    for (const t of [1.28, 2.25, 3.15, 4.13]) shrub(k, ...at(84.92, v + t - 5.44), 0.52 + 0.048 * t, '#526038')
  }
}

export default {
  *paint(k) {
    surface(k)
    yield
    charging(k)
    yield
    approach(k)
    yield
    for (const [i, p] of lamps.entries()) lamp(k, p, i !== 0)
    for (const p of posts)
      stand(k, p, yaw, () => {
        k.cyl(0, 0.416, 0, 0.072, 0.072, 0.98, dark, 8)
        for (const y of [0.718, 0.791]) k.cyl(0, y, 0, 0.074, 0.074, 0.026, 'enamel:#d8b44c', 8)
      })
    stand(k, benchAt, yaw + Math.PI / 2, () => bench(k, dark))
    stand(k, letter, yaw + Math.PI / 2, () => letterBox(k, false))
    for (const [u, v] of [
      [46.14, -52.24],
      [45.1, -52.43],
      [45.74, -52.88],
      [43.89, -52.53],
      [50.88, -58.38],
    ])
      shrub(k, ...at(u, v), 0.71, '#576641')
    yield
    // Cycle parking, pillar box and stored trolleys in the 2017 CB2 193 view.
    stand(k, bikes, yaw + Math.PI / 2, () => {
      for (let i = -2; i <= 2; i++) {
        cycleStand(k, i * 1.167, 0, steel)
        if (i !== 1)
          k.at(i * 1.167 + 0.18, 0, 0, i % 2 ? Math.PI + 0.045 : -0.039, () =>
            bicycle(k, i === 0 ? '#824530' : '#334246', i === -1)
          )
      }
    })
    for (const { at, yaw } of carts) {
      stand(k, at, yaw, () => trolleys(k))
      yield
    }
    yield* paintYard(k, yard)
  },
} satisfies Place
