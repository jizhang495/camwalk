import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { roadWidth } from '../../roadPlan'
import { strip } from '../madingleyRoad'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { alongParts, boardFence, hedge, lampColumn, pave, sheet, shrub } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { brown } from '../westRoadHousesPlan'
import {
  bikes,
  bin,
  cars,
  fence,
  fenceHigh,
  hedges,
  lampHigh,
  lamps,
  railing,
  railingHigh,
  shrubs,
  store,
} from './plans/westRoadGrounds'

// Ground between West Road, Grange Road and West-Bye Lane: the slab paths of Ann's Court, the
// gravel car park of 40 Grange Road, the yard north of the concert hall, hedges, fences, shrubs,
// cars, lamps and the walled store beside 21 West Road. Sources and estimates are in the plan.
const slabs = 'flags:#b3a78f',
  gravel = 'aggregate:#b9a582',
  chips = 'aggregate:#b7b2a6',
  tarmac = 'asphalt:#a19d97',
  iron = 'enamel:#1f2322',
  brick = 'brick:#cfab9b',
  tiles = 'slate:#c79b88',
  lead = 'metal:#4a4f55'

const way = (id: string) => region.roads.find((f) => f.id === id)!

function surfaces(k: Kit) {
  // Buff slabs along three sides of the lawn. Those on the west belong to the library.
  for (const id of ['w138996729', 'w138996731', 'w138996733']) {
    const f = way(id),
      half = Math.max(1.05, roadWidth(f) / 2 + 0.02)
    strip(k, f.points, -half, half, -0.012, -0.012, slabs)
  }
  const lane = way('w112682550'),
    half = roadWidth(lane) / 2 + 0.02
  strip(k, lane.points, -half, half, -0.012, -0.012, tarmac)
}

/** Loose stones of the car park, and of the yard with the wide doors of the hall. */
const carPark: Vec2[] = [
    [-819.9, 214.8],
    [-799, 215.6],
    [-799.35, 225.1],
    [-801.4, 226],
    [-801.8, 232.4],
    [-802.3, 233],
    [-814.2, 233.6],
    [-818.2, 232.6],
    [-821.9, 229.8],
    [-824.2, 229.5],
    [-824, 223.7],
    [-821.6, 223.6],
  ],
  bed: Vec2[] = [
    [-821, 214.9],
    [-817.8, 215],
    [-818.2, 222.6],
    [-819.4, 224.1],
    [-821.7, 223.3],
  ],
  landing: Vec2[] = [
    [-810.6, 178.9],
    [-807.2, 179.05],
    [-807.3, 181.35],
    [-810.7, 181.2],
  ],
  yard: Vec2[] = [
    [-727.4, 158.6],
    [-719.6, 158.4],
    [-713.6, 156.6],
    [-710.2, 156.8],
    [-709.4, 163.95],
    [-713.6, 164.35],
    [-713.1, 168.05],
    [-721.4, 169.05],
    [-726.6, 169.4],
  ],
  apron: Vec2[] = [
    [-713.6, 156.6],
    [-711.4, 153.6],
    [-694, 152],
    [-677.4, 150.3],
    [-677.1, 153.15],
    [-710.2, 156.75],
  ]

/** Black bars between posts, as in the railing on the Grange Road side. */
function* bars(k: Kit) {
  yield* alongParts(k, railing, 2.2, (size, _, last) => {
    for (const y of [0.12, railingHigh - 0.12]) k.box(0, y, 0, size, 0.045, 0.02, iron)
    const n = Math.round(size / 0.125)
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) / n - 0.5) * size, railingHigh / 2, 0, 0.018, railingHigh, 0.018, iron)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, railingHigh / 2, 0, 0.05, railingHigh + 0.12, 0.05, iron)
  })
}

/**
 * Brick store with a flat roof round an open middle and a tiled lean-to behind. It is seen from
 * the air only, https://www.sel.cam.ac.uk/alumni/anns-court-north. The door is an estimate.
 */
function walledStore(k: Kit) {
  const { u0, u1, v0, v1, high, deep, leanTo } = store,
    [x, z] = brown.at,
    level = Math.min(k.ground(-738, 157.5), k.ground(-732, 157), k.ground(-732, 164))
  rigid(k, level, () =>
    k.at(x, 0, z, brown.turn, () => {
      const t = 0.22,
        foot = -0.25,
        mid = (high + foot) / 2,
        tall = high - foot
      const wall = (a: number, b: number, c: number, d: number) => {
        k.box((a + b) / 2, mid, (c + d) / 2, b - a, tall, d - c, brick)
        k.box((a + b) / 2, high + 0.035, (c + d) / 2, b - a + 0.06, 0.07, d - c + 0.06, 'stone:#9a8d82')
      }
      wall(u0, u1, v0, v0 + t)
      wall(u0, u0 + t, v0 + t + 0.03, leanTo)
      wall(u1 - t, u1, v0 + t + 0.03, v1)
      // Flat roof on three sides, a hand below the coping.
      const y = high - 0.12,
        [a, b, c] = [u0 + t, u1 - t, v0 + t]
      k.box((a + b) / 2, y, c + deep / 2, b - a, 0.1, deep, lead)
      for (const u of [a + 0.55, b - 0.55])
        k.box(u, y, (c + deep + leanTo) / 2, 1.1, 0.1, leanTo - c - deep, lead)
      // Lean-to under clay tiles, from the yard down to the garden.
      const top = 2.95,
        low = 2.2,
        w0 = 11.52
      sheet(
        k,
        [
          [w0, low, v1 + 0.15],
          [u1 + 0.1, low, v1 + 0.15],
          [u1 + 0.1, top, leanTo],
          [w0, top, leanTo],
        ],
        tiles
      )
      k.box((w0 + u1) / 2, (foot + low) / 2, v1 - 0.12, u1 - w0, low - foot, 0.22, brick)
      k.box(
        (w0 + u1) / 2,
        (foot + top) / 2 - 0.01,
        leanTo + 0.11,
        u1 - w0 - 0.02,
        top - foot - 0.02,
        0.2,
        brick
      )
      k.box((w0 + u1) / 2, top, leanTo + 0.02, u1 - w0 + 0.1, 0.1, 0.16, 'slate:#a8735f')
      k.tri([u1, high - 0.15, leanTo + 0.02], [u1, low - 0.02, v1], [u1, top - 0.05, leanTo + 0.02], brick)
      // Boarded door towards the lane.
      k.box(u1 + 0.02, 1, v0 + 2.6, 0.05, 2.1, 1.15, 'enamel:#2b2f30')
      k.box(u1 + 0.05, 1.05, v0 + 2.2, 0.05, 0.14, 0.05, 'metal:#8d8f8d')
    })
  )
}

function* paint(k: Kit) {
  terrain(k, () => surfaces(k))
  yield
  pave(k, carPark, -0.0135, gravel)
  yield
  pave(k, bed, -0.0105, 'aggregate:#6d5a48')
  // Landing of the mapped steps at the north gable of the library.
  pave(k, landing, -0.012, slabs)
  pave(k, yard, -0.0105, chips)
  pave(k, apron, -0.0135, tarmac)
  yield
  for (const [, line, depth, height, tint] of hedges) {
    hedge(k, line, height, depth, tint)
    yield
  }
  boardFence(k, fence, fenceHigh, '#6a5344')
  yield* bars(k)
  for (const [x, z, size, tint] of shrubs) {
    shrub(k, x, z, size, tint)
    yield
  }
  for (const [centre, yaw, tone] of cars) {
    parkedCar(k, { centre, yaw, scale: 1, height: 1, paint: tone })
    yield
  }
  for (const [[x, z], yaw] of lamps) lampColumn(k, x, z, yaw, lampHigh)
  walledStore(k)
  for (const [i, [[x, z], yaw]] of bikes.entries())
    rigid(k, k.ground(x, z), () => k.at(x, 0.02, z, yaw, () => lightBicycle(k, 5 * i + 3)))
  const [x, z] = bin
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.42, z, 0.27, 0.25, 0.94, 'enamel:#24473a', 16)
    k.cyl(x, 0.92, z, 0.29, 0.29, 0.06, 'enamel:#2b5143', 16)
    k.cyl(x, 1.03, z, 0.17, 0.28, 0.14, 'enamel:#24473a', 16)
  })
}
export default { paint } satisfies Place
