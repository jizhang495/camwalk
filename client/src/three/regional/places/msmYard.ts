import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { gardenWall, hedge, pave } from '../placeParts'
import plan, { cars, gate, lamps, planters, yard, yaw } from './plans/msmYard'

// North of the Materials Science labs w269589749. N Chadwick, 26 October 2018.
// https://commons.wikimedia.org/wiki/File:West_Cambridge_Site_-_Department_of_Materials_Science_-_geograph.org.uk_-_6438069.jpg
// https://www.mkg.msm.cam.ac.uk/Location/Directions
// The mapped pedestrian perimeter w370853942 gives the edges, with
// estimated bay spacing, tree sizes, barrier setback and planter depth.
const steel = 'metal:#a6acae',
  kerb = 'castConcrete:#87847e'

// Row centre, side facing the aisle and limits of the lines at 2.5 m pitch.
const bays = [
  [-27.8, 1, 10.45, 27.95],
  [-15.6, -1, 10.45, 27.95],
  [-5.05, 1, 7.95, 25.45],
  [9.4, -1, 10.45, 22.95],
  [14.1, 1, 10.45, 27.95],
  [23.6, -1, 10.45, 27.95],
]

function court(k: Kit) {
  // Keep the diagonal path w445049329 and the steps at the head of the
  // east aisle. Follow the terrain at the same level as the parked tyres.
  pave(
    k,
    [
      [-2251.5, -661.2],
      [-2225.8, -657.9],
      yard(-3.7, -4.6),
      yard(2, -4.6),
      [-2219, -657],
      yard(10.9, 0.16),
      yard(18.3, 6.2),
      yard(19.2, 5.2),
      yard(12.9, 0.3),
      [-2194.9, -653.8],
      [-2199.3, -620.2],
      [-2255.9, -627.7],
    ],
    -0.009,
    'asphalt:#ad9f93'
  )
  pave(k, [yard(-32, 33), yard(25.9, 34), yard(25.9, 41.8), yard(-32, 41)], -0.033, 'flags:#d0cbc2')
  // Darker entrance surfacing ends at the two barrier feet.
  const entry = [yard(-3.84, 0), yard(3.84, 0.1), yard(3.84, 7.84), yard(-3.84, 7.84)]
  pave(k, entry, -0.001, 'asphalt:#92867a')
  terrain(k, () => {
    const [x, z] = yard(0, 0)
    k.at(x, 0, z, yaw, () => {
      // Turn the bay lines at the aisle end. Break the rows before the tree pits.
      for (const [u, side, start, end] of bays) {
        for (let v = start; v <= end; v += 2.5) {
          k.box(u, 0.001, v, 4.6, 0.005, 0.106, 'marking:#b9b4ab')
          k.box(u + side * 2.35, 0.001, v, 0.1, 0.005, 0.58, 'marking:#b9b4ab')
        }
      }
    })
  })
}

// Both booms stand raised. The short guard rails flank a clear drive.
function barrier(k: Kit, u: number) {
  const [x, z] = yard(u, 7.6)
  const red = 'enamel:#80263b',
    white = 'enamel:#e6e6df',
    side = Math.sign(u)
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, 0.004, -1.66, 0.48, 0.11, 3.96, kerb)
      for (const v of [-3.54, -0.44]) k.cyl(0, 0.244, v, 0.025, 0.025, 0.45, steel, 8)
      k.box(0, 0.48, -1.99, 0.052, 0.052, 3.23, steel)
      k.cyl(0, 0.53, -1.37, 0.068, 0.068, 0.98, steel, 8)
      k.box(0, 1.057, -1.37, 0.18, 0.24, 0.22, red)
      k.box(-side * 0.094, 1.06, -1.37, 0.012, 0.195, 0.17, '#21232a')
      k.box(-side * 0.102, 1.09, -1.37, 0.009, 0.047, 0.12, '#829b94')
      k.box(0, 0.54, 0, 0.36, 1, 0.42, red)
      k.box(0, 1.08, 0, 0.37, 0.12, 0.43, white)
      k.box(0, 0.92, -0.228, 0.23, 0.15, 0.055, '#292833')
      k.cyl(0, 1.02, -0.23, 0.074, 0.074, 0.1, steel, 10, Math.PI / 2)
      for (let i = 0; i < 12; i++) {
        const t = (i + 0.5) * 0.28
        const colour = i % 2 ? white : red
        k.box(-side * t * 0.12, 1.02 + t * 0.993, -0.3, 0.088, 0.28, 0.079, colour, 0, 0, side * 0.12)
      }
      k.cyl(0, 1.183, 0, 0.043, 0.059, 0.088, 'enamel:#e16c25', 8)
    })
  )
}

function lighting(k: Kit) {
  for (const [u, v] of lamps) {
    const [x, z] = yard(u, v)
    terrain(k, () =>
      k.at(x, 0, z, yaw, () => {
        k.cyl(0, 2.83, 0, 0.052, 0.086, 5.86, steel, 8)
        for (const s of [-1, 1]) {
          k.rod(0, 5.34, 0, s * 0.94, 5.47, 0, 0.047, steel, 8)
          k.ball(s * 1.08, 5.46, 0, 0.31, 0.083, 0.15, steel)
          k.box(s * 1.08, 5.39, 0, 0.4, 0.026, 0.19, '#e3e5df')
        }
      })
    )
  }
}

function* planting(k: Kit) {
  for (const [x, z] of plan.trees) {
    terrain(k, () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, -0.02, 0, 1.45, 0.102, 1.45, kerb)
        k.box(0, 0.022, 0, 1.3, 0.041, 1.3, 'aggregate:#67583f')
        for (const u of [-0.39, 0.39]) k.box(u, 0.51, 0, 0.067, 1.14, 0.067, '#60523f')
        k.box(0, 1.02, -0.055, 0.88, 0.088, 0.066, '#62533f')
      })
    )
  }
  // The wall turns back on either side of the steps. Leave the raised
  // beds outside the through path w603618796 along the laboratory.
  const corner = ([x, z]: Vec2, side: number): Vec2 => [
    x + side * 0.55 * Math.sin(yaw),
    z + side * 0.55 * Math.cos(yaw),
  ]
  for (const line of planters) {
    const [a, b] = line
    const start = corner(a, -1)
    const edge = [start, corner(b, -1), corner(b, 1), corner(a, 1), start]
    gardenWall(k, edge, 0.78, 'concreteBlock:#d8d6d0', 'castConcrete:#d9d5ce', 0.18)
    hedge(k, line, 1.34, 0.94, '#54613e')
    const count = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]))
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count
      const x = a[0] + t * (b[0] - a[0]),
        z = a[1] + t * (b[1] - a[1])
      const look = foliage(['#4b553f', '#54563a', '#716049', '#5b683c', '#565439'][i % 5])
      const h = 1.32 + 0.38 * Math.sin(4.7 * i) + 0.26 * Math.cos(1.93 * i)
      rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0.86, z], 1.25, h, look, { seed: i, cards: 42 }))
      if (i % 8 === 7) yield
    }
  }
}

export default {
  *paint(k) {
    court(k)
    yield
    for (const u of gate) barrier(k, u)
    lighting(k)
    yield
    yield* planting(k)
    yield
    for (const [u, v, paint, direction, scale] of cars) {
      parkedCar(k, {
        centre: yard(u, v),
        yaw: yaw + (direction * Math.PI) / 2,
        paint,
        scale,
        height: paint === 1 ? 1.09 : 1,
      })
      yield
    }
  },
} satisfies Place
