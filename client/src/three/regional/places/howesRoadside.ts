import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { blockPlans } from '../homeBlockPlan'
import { sheet } from '../homeFinish'
import { balustrade } from '../homeModern'
import { toWorld } from '../homePlan'
import { busShelter, busStop, guardRail, lamp } from '../huntingdonFurniture'
import { kerbed, lifted, path, redLane, stone, white } from '../huntingdonRoad'
import { arrow, bollard, cycle, signal } from '../madingleyFurniture'
import { bend, dropped, kerb, landing, lip, low, pairs, patch, road, strip, stripe } from '../madingleyRoad'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { boardFence, hedge, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import {
  at,
  bollards,
  cars,
  fence,
  lamps,
  planting,
  rails,
  shelter,
  signals,
  stops,
  yaw,
} from './plans/howesRoadside'

// Stanley Howe, Whitehouse Lane, King's Court and Lawrence Weaver Road,
// 29 June 2013. https://www.geograph.org.uk/photo/3536077
// https://www.geograph.org.uk/photo/3536028
// https://www.geograph.org.uk/photo/3536019
// The Hotel Felix signs are historical. Follow the later cycle bypass,
// stop boxes and crossings on the December 2026 map. Approximate radii,
// widths, railings and road paint from these views and the steps in
// the 2019 EA terrain. Both ends meet the mapped 8 m carriageway.
const line = (...coords: number[]) => pairs(coords).map(([u, v]) => at(u, v))
const turn = (...coords: number[]) => bend(coords).map(([u, v]) => at(u, v))
const tar = 'asphalt:#aba9a6'
const paving = 'asphalt:#a29f97'
const eastbound = yaw - Math.PI / 2,
  westbound = yaw + Math.PI / 2

// Start on the ends of huntingdonJunction's two kerbs. The southwest
// edge of w1032682138 eases from 7.2 m out to 4 m over the first 21 m.
// Beyond that, open the lanes again towards the Whitehouse crossing.
const field = [
  ...line(-172, -7.08, -151.01, -6.03, -143, -4.84, -128, -2.91),
  ...turn(-119, -2.06, 0, -111.1, -1.23, 4.1, -111.69, 4.6, 0),
]
const court = [
  ...turn(-105.76, 4.66, 0, -105.14, -0.58, 4, -97.4, 2.48, 0),
  ...line(-91, 4.68, -69, 7.38, -44, 10.04),
]
// Side road flares either side of the staggered crossing. The straight
// below the flats leaves room for the line of parked cars.
const west = [
  ...turn(-44, 10.04, 0, -8.34, 10.55, 6.45, -7.18, 28.8, 0),
  ...line(-5.7, 45, -3.81, 55, -0.5, 66.39),
]
const east = [...line(5.5, 66.39, 8.13, 52, 8.6, 36), ...turn(8.98, 24.29, 0, 9.46, 9.55, 6.51, 35, 6.13, 0)]
const institute = line(35, 6.13, 54, 4.97, 71, 3.12, 85.74, -0.68, 97.68, -3.25)
const south = line(
  -171.37,
  -18.27,
  -150.61,
  -14.02,
  -128,
  -12.48,
  -98,
  -12.17,
  -83,
  -10.2,
  -67,
  -9.34,
  -44,
  -8.2
)
// Widen the south side to include the loop w434898540. The narrow
// separator runs to rounded ends clear of both entrances.
const loop = turn(
  -44,
  -8.2,
  0,
  -39.7,
  -8.07,
  1.8,
  -39.45,
  -13.18,
  1.98,
  22.08,
  -13.46,
  1.95,
  22.18,
  -7.57,
  1.9,
  35,
  -8.43,
  0
)
const leaving = line(35, -8.43, 53, -9.84, 78, -11.65, 97.48, -11.26)

function* carriageway(k: Kit) {
  pave(k, [...field, ...court, ...[...south].reverse()], road, tar)
  yield
  pave(k, [...west, ...east, ...[...loop].reverse()], road, tar)
  yield
  pave(k, [...institute, ...[...leaving].reverse()], road, tar)
  yield
  const walkway = (edge: Vec2[], side: 1 | -1, width: number, drops: Vec2[] = [], tactile = drops) => {
    const profile = dropped(edge, drops)
    kerb(k, low(profile, 0.52), side, false, stone)
    lip(k, low(profile, 0.19), side, width, 0.002, path)
    for (const p of tactile) landing(k, edge, p, side * 1.15)
  }
  terrain(k, () => {
    walkway(field, -1, 2.36, line(-128.25, -2.93, -111.62, 4.04))
    walkway(court, -1, 2.12, line(-105.7, 4.06, -91.98, 4.34), line(-105.7, 4.06))
    walkway(south, 1, 1.91, line(-128, -12.43, -72.5, -9.96, -67.6, -9.33), line(-128, -12.43))
  })
  yield
  terrain(k, () => {
    walkway(west, -1, 2.95, line(-17.53, 10.38, -8.02, 17.82))
    walkway(east, -1, 2.54, line(9.44, 13.37))
    walkway(loop, 1, 1.24)
    walkway(institute, -1, 2.21, line(65.68, 3.71))
    walkway(leaving, 1, 1.96)
  })
  yield
}

function* islands(k: Kit) {
  // Crossing in front of the court, and the matching refuge viewed
  // end-on in 3536019. The railings leave alternate sides open.
  const island = (...coords: number[]) =>
    kerbed(
      k,
      bend(coords, true).map(([u, v]) => at(u, v)),
      paving
    )
  island(-24.22, 0.58, 0.93, -12.52, 0.58, 0.93, -12.52, -1.5, 0.93, -24.22, -1.5, 0.93)
  island(14.63, 0.48, 0.86, 26.42, 0.45, 0.86, 26.42, -1.52, 0.86, 14.63, -1.47, 0.86)
  island(-1.73, 9.64, 0.78, 2.5, 9.64, 0.78, 2.5, 21.72, 1.1, -1.48, 21.72, 1.1)
  yield
  island(-35.6, -7.89, 0.69, 18.14, -7.37, 0.86, 18.14, -10.28, 0.78, -35.6, -9.88, 0.7)
  // The bypass behind the inbound bus stop. The break in the island
  // at u=65.68 is the marked crossing n9514692008.
  island(
    37.24,
    2.72,
    0.43,
    57.81,
    2.54,
    0.28,
    64.05,
    1.62,
    0.39,
    64.05,
    -0.13,
    0.4,
    49.7,
    0.8,
    0.48,
    37.24,
    1.56,
    0.46
  )
  island(67.35, 1.32, 0.34, 72.81, 0.41, 0.37, 83.21, -2.29, 0.33, 83.21, -3.14, 0.34, 67.35, -0.56, 0.34)
  yield
}

// The surface of a cycle lane stands just below the white lining.
function* markings(k: Kit) {
  terrain(k, () => {
    const lane = (centre: Vec2[], side: 1 | -1) => {
      strip(k, centre, -0.8, 0.8, patch - 0.002, patch - 0.002, redLane)
      stripe(k, centre, side * 0.8, 0.1, white)
    }
    lane(line(-160, -7.54, -151, -7.09, -143, -5.9, -119, -3.12, -111.81, -2.36), 1)
    strip(k, line(-111.81, -2.36, -104.87, -1.61), -0.8, 0.8, patch - 0.002, patch - 0.002, redLane)
    lane(line(-104.87, -1.61, -97.4, 1.42, -91, 3.62, -69, 6.32, -44, 8.98, -20.46, 9.33), 1)
    lane(line(28.35, -6.97, 53, -8.8, 78, -10.62, 93, -10.34), -1)
    // This line follows the outward traffic. Its painted edge is on the right.
    lane(
      line(
        -26.31,
        -6.78,
        -44,
        -7.14,
        -67,
        -8.27,
        -83,
        -9.13,
        -98,
        -11.12,
        -128,
        -11.42,
        -150.61,
        -12.96,
        -160,
        -14.87
      ),
      1
    )
    stripe(k, line(-111.36, -2.9, -104.85, -2.45), 0, 0.1, white, 1, 0.8)
    stripe(k, line(-111.72, -1.35, -104.92, -0.88), 0, 0.1, white, 1, 0.8)
    stripe(k, turn(-110.18, 14.3, 0, -108.48, 0.26, 3.9, -106.4, -0.64, 0), 0, 0.11, white, 2.3, 2.2)
    stripe(k, line(-166, -11.95, -151, -10.03, -141, -9.02, -132, -7.81), 0, 0.1, white, 4, 2)
    stripe(
      k,
      line(-124, -7.39, -108, -6.32, -89, -3.6, -66, -1.65, -46, -0.63, -24.28, -0.49),
      0,
      0.1,
      white,
      4,
      2
    )
    stripe(k, line(26.47, -0.65, 34, -0.98, 58, -3.99, 73, -5.77, 94, -7.11), 0, 0.1, white, 4, 2)
    stripe(k, line(-55, 3.22, -39, 4.41, -20.7, 4.54), 0, 0.1, white, 4, 2)
    stripe(k, line(0.58, 22, 1.86, 46, 2.48, 63), 0, 0.1, white, 3, 3)
  })
  yield
  for (const [u, v, w, a] of [
    [-22.11, 4.64, 8.26, eastbound],
    [28.55, -4.08, 6.83, westbound],
    [5.81, 20.16, 5.94, yaw + Math.PI],
  ]) {
    const [x, z] = at(u, v)
    terrain(k, () =>
      k.at(x, 0, z, a, () => {
        const side = w / 2
        strip(
          k,
          [
            [0, 2],
            [0, -2],
          ],
          -side,
          side,
          patch,
          patch,
          redLane
        )
        for (const z of [-2, 2])
          stripe(
            k,
            [
              [-side, z],
              [side, z],
            ],
            0,
            0.24,
            white
          )
        cycle(k, 0, 0, 0)
      })
    )
    yield
  }
  terrain(k, () => {
    for (const [u, v, V] of [
      [-131.52, -7.72, -3.48],
      [-124.45, -11.93, -7.62],
    ])
      stripe(k, line(u, v, u, V), 0, 0.21, white)
    for (const u of [-129.7, -126.41, -19.1, -15.86])
      stripe(k, line(u, u < -100 ? -12.18 : -7.55, u, u < -100 ? -3.28 : 10.19), 0, 0.14, white, 0.16, 0.54)
    for (const v of [12.23, 15.13]) stripe(k, line(2.76, v, 9.46, v), 0, 0.15, white, 0.16, 0.56)
    for (const u of [64.58, 65.2, 65.82, 66.44]) stripe(k, line(u, 1.36, u, 3.54), 0, 0.34, white)
    for (const [u, v] of [
      [-115, -2.7],
      [-52, 8.24],
      [47, 3.72],
      [77, 0.11],
    ])
      cycle(k, ...at(u, v), eastbound)
    for (const [u, v] of [
      [-100, -11.07],
      [-36, -6.83],
      [64, -9.66],
    ])
      cycle(k, ...at(u, v), westbound)
    for (const u of [-47, -32]) {
      arrow(k, ...at(u, 6.41), eastbound, -1)
      arrow(k, ...at(u, 2.38), eastbound, 0)
    }
    arrow(k, ...at(-105, -8.59), westbound, 0)
    arrow(k, ...at(40, -4.91), westbound, 0)
  })
  yield
}

// Weatherboarding around the tall lights. The corner oriel carries
// a glass balcony above the windows on its two exposed faces.
function oriels(k: Kit) {
  const { frame, datum, volumes } = blockPlans.get('w155192065')!
  rigid(k, datum, () => {
    for (const bay of volumes.slice(1))
      for (const wall of bay.walls) {
        if (!wall.openings.length) continue
        const a = toWorld(frame, wall.p),
          b = toWorld(frame, wall.q)
        const w = length(a, b)
        k.at(a[0], 0, a[1], yawOf(a, b), () => {
          for (let y = bay.floors[0] + 0.16; y < bay.deck - 0.24; y += 0.157) {
            const opening = wall.openings.find((o) => o.low < y + 0.02 && o.top > y)
            const joint = (l: number, r: number) => sheet(k, l, r, y, y + 0.015, 0.008, '#504a46')
            if (!opening) joint(0, w)
            else {
              joint(0, opening.x - opening.w / 2)
              joint(opening.x + opening.w / 2, w)
            }
          }
          if (bay !== volumes.at(-1)) return
          balustrade(k, 0, w, bay.deck, 0, 'glass:#333638')
          for (const x of [0, w / 2, w]) k.box(x, bay.deck + 0.54, 0, 0.044, 1.09, 0.044, 'metal:#363538')
        })
      }
    const [x, z] = toWorld(frame, [20.25, 5.76])
    k.at(x, 14.08, z, yaw, () => {
      const steel = 'metal:#747573'
      k.cyl(0, 0.48, 0, 0.017, 0.022, 1.14, steel, 6)
      k.box(0, 0.9, 0, 0.03, 0.032, 1.18, steel)
      for (const v of [-0.44, -0.22, 0, 0.22, 0.44]) k.box(0, 0.9, v, 0.37, 0.023, 0.021, steel)
    })
  })
}

function* furniture(k: Kit) {
  terrain(k, () => {
    for (const [u, v, a] of lamps) {
      const [x, z] = at(u, v)
      k.at(x, 0, z, yaw + a, () => lamp(k))
    }
    for (const [u, v, a] of stops) {
      const [x, z] = at(u, v)
      k.at(x, 0, z, yaw + a, () => busStop(k))
    }
    k.at(shelter[0], 0.014, shelter[1], yaw, () => busShelter(k, 3.18, 1.17))
  })
  yield
  terrain(k, () => {
    for (const [u, v, a] of signals) signal(k, ...at(u, v), yaw + a)
    for (const [u, v, a] of bollards) bollard(k, ...at(u, v), yaw + a)
    for (const [a, b] of rails) guardRail(k, a, b)
    const [x, z] = at(17.48, 19.13)
    k.sign(x, 1.21, z, 1.73, 0.215, 'LAWRENCE WEAVER ROAD', '#e8e6db', '#273136', eastbound, {
      border: true,
      weight: 700,
    })
  })
  yield
  for (const car of cars) {
    parkedCar(k, car)
    yield
  }
}

export default {
  *paint(k) {
    for (const stage of [carriageway, islands, markings]) yield* lifted(k, stage(k))
    yield* furniture(k)
    oriels(k)
    boardFence(k, fence, 1.85, '#635e5b')
    yield
    for (const [name, edge, depth, height] of planting) {
      if (name === 'lane' || name === 'playing-field')
        thicket(k, edge, depth, height, { sprays: 4, rough: 0.15, size: 0.89 })
      else hedge(k, edge, height, depth, name === 'institute' ? '#476334' : '#4b613b')
      yield
    }
  },
} satisfies Place
