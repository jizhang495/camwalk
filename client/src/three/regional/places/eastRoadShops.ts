import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, boardFence, pave, shrub } from '../placeParts'
import {
  cars,
  fence,
  ground,
  park,
  parkYaw,
  pavement,
  rows,
  screens,
  space,
  tables,
  terrace,
  terraceYaw,
} from './plans/eastRoadShops'

// The surface car park behind 174 to 184 East Road and the pavement before the shops.
// OpenStreetMap has the outline of the car park and its 46 spaces. How they lie, the
// cars, the fence and the shrubs behind it are estimates. The tables and the screens of
// the café are in N Chadwick’s view of 16 July 2023:
// https://www.geograph.org.uk/photo/7826233
const white = 'marking:#d6d4cb',
  steel = 'metal:#a9adaf',
  dark = 'matte:#2d3033'

const strip = (s0: number, s1: number, d0: number, d1: number): Vec2[] => [
  park(s0, d0),
  park(s1, d0),
  park(s1, d1),
  park(s0, d1),
]

/** Small round table between two chairs, along X. */
function table(k: Kit) {
  k.cyl(0, 0.73, 0, 0.34, 0.34, 0.03, 'matte:#6f5a48', 16)
  k.cyl(0, 0.37, 0, 0.025, 0.025, 0.7, dark, 6)
  k.cyl(0, 0.02, 0, 0.2, 0.22, 0.03, dark, 12)
  for (const s of [-1, 1]) {
    k.box(s * 0.56, 0.45, 0, 0.38, 0.035, 0.4, dark)
    k.box(s * 0.75, 0.68, 0, 0.03, 0.42, 0.38, dark, 0, 0, s * -0.1)
    for (const u of [0.4, 0.72]) for (const v of [-0.17, 0.17]) k.box(s * u, 0.22, v, 0.025, 0.44, 0.025, steel)
  }
}

export default {
  // The car park is one sheet of tarmac with the drive in the middle.
  ribbon() {},
  *paint(k) {
    pave(k, ground, -0.012, 'asphalt:#a9a196')
    yield
    pave(k, pavement, 0.03, 'flags:#b5afa6')
    yield
    for (const { from, count, d } of rows)
      for (let i = 0; i <= count; i++) {
        const s = from + i * space
        pave(k, strip(s - 0.05, s + 0.05, ...d), 0.002, white)
        if (i % 12 === 11) yield
      }
    yield
    boardFence(k, fence, 1.8, '#7d6b55')
    yield
    for (const [x, z, size, tint] of [
      [1082.6, -119.6, 1.5, '#5d7f45'],
      [1085.2, -122.3, 1.25, '#4f7040'],
      [1080.2, -122.8, 1.2, '#6a8748'],
      [1084.2, -113.4, 1.1, '#5d7f45'],
    ] as const)
      shrub(k, x, z, size, tint)
    yield
    for (const { s, d, paint, out } of cars) {
      parkedCar(k, {
        centre: park(s, d),
        yaw: parkYaw + (out ? 0 : Math.PI),
        scale: 1 - (paint % 3) * 0.05,
        height: paint % 2 ? 1.05 : 0.985,
        paint,
      })
      yield
    }
    for (const [s, d] of tables) {
      const [x, z] = terrace(s, d)
      terrain(k, () => k.at(x, 0, z, terraceYaw, () => table(k)))
    }
    for (const line of screens)
      along(k, line, Infinity, (size) => {
        for (const s of [-1, 1]) {
          k.cyl(s * (size / 2 - 0.03), 0.47, 0, 0.025, 0.025, 0.94, steel, 8)
          k.cyl(s * (size / 2 - 0.03), 0.015, 0, 0.15, 0.17, 0.03, steel, 12)
        }
        k.box(0, 0.52, 0, size - 0.14, 0.66, 0.015, 'matte:#3a3c3f')
      })
  },
} satisfies Place
