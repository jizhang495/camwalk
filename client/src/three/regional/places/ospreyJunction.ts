import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { ospreyFlats } from '../ospreyFlats'
import { ospreyGarage } from '../ospreyGarages'
import { ospreyHouse } from '../ospreyHouses'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { porterGable } from '../porterGables'
import { paintYard, rails } from '../yardParts'
import { offset, plot } from '../yardPlan'
import {
  at,
  cabinet,
  eastGarages,
  flats,
  houses,
  lamps,
  planting,
  porter,
  signs,
  trellis,
  westGarages,
  yards,
  yaw,
} from './plans/ospreyJunction'

const homes: NonNullable<Place['homes']> = {}
for (const id of flats) homes[id] = ospreyFlats
for (const [id, n, , , , left] of houses) homes[id] = (k, f) => ospreyHouse(k, f, n, left)
for (const id of westGarages) homes[id] = (k, f) => ospreyGarage(k, f, false)
for (const id of eastGarages) homes[id] = (k, f) => ospreyGarage(k, f, true)
for (const [id, n, eaves, ridge] of porter) homes[id] = (k, f) => porterGable(k, f, n, eaves, ridge)

const black = 'metal:#28292c'
const railings = yards.edges?.filter((e) => e.kind === 'rails') ?? []
const grounds = { ...yards, edges: yards.edges?.filter((e) => e.kind !== 'rails') }

// The last span of Hornet Road and the first stretch of Porter Road
// are dark interlocking blocks. Keep the crossing itself clear of
// overlays and use the surveyed centre line of each arm.
function apron(k: Kit, from: Vec2, to: Vec2, start: number, end: number, ramp: boolean) {
  const p = (s: number, r: number) => offset([from, to], s, r)
  const blocks = 'herringbone:#878689',
    rim = 'stone:#ddd8c8'
  pave(k, [p(start, -2.938), p(end, -2.938), p(end, 2.938), p(start, 2.938)], -0.001, blocks)
  for (const s of [-1, 1]) {
    pave(k, [p(start, 2.924 * s), p(end, 2.924 * s), p(end, 2.829 * s), p(start, 2.829 * s)], 0.004, rim)
    if (ramp) {
      const v = 1.443 * s
      pave(
        k,
        [p(start + 0.773, v), p(start + 1.772, v - 0.535), p(start + 1.772, v + 0.535)],
        0.004,
        'marking:#eee9d7'
      )
    }
  }
  const a = ramp ? start : end - 0.123
  pave(k, [p(a, -2.829), p(a + 0.123, -2.829), p(a + 0.123, 2.829), p(a, 2.829)], 0.004, rim)
}

function lamp(k: Kit, h: number, hydrant: boolean) {
  k.cyl(0, (h - 0.22) / 2, 0, 0.051, 0.074, h + 0.142, black, 9)
  k.cyl(0, 0.361, 0, 0.083, 0.096, 1.038, black, 9)
  // The head is a shallow disc on a curved metal bracket.
  for (let j = 0; j < 4; j++) {
    const a = (j * Math.PI) / 8,
      b = a + Math.PI / 8
    k.rod(
      0,
      h - 0.472 + 0.468 * Math.sin(a),
      0.667 * (1 - Math.cos(a)),
      0,
      h - 0.472 + 0.468 * Math.sin(b),
      0.667 * (1 - Math.cos(b)),
      0.033,
      black,
      6
    )
  }
  k.cyl(0, h, 0.723, 0.134, 0.284, 0.102, black, 12)
  k.cyl(0, h - 0.077, 0.723, 0.281, 0.254, 0.058, black, 12)
  k.cyl(0, h - 0.131, 0.723, 0.221, 0.208, 0.044, 'light:#eee4d7', 12)
  if (hydrant)
    k.at(0, 0, 0, Math.PI / 2, () => {
      k.box(0, 0.962, 0.087, 0.207, 0.273, 0.036, '#dec254')
      k.sign(0, 0.961, 0.108, 0.171, 0.211, 'H', 'transparent', '#24232a')
    })
}

function furniture(k: Kit) {
  for (const [i, { centre, turn, h }] of lamps.entries()) stand(k, centre, turn, () => lamp(k, h, i === 1))
  for (const { centre, turn, label } of signs)
    stand(k, centre, turn, () => {
      for (const x of [-0.505, 0.505]) k.box(x, 0.366, 0, 0.065, 1.016, 0.069, black)
      k.box(0, 0.811, 0, 1.343, 0.248, 0.083, black)
      k.box(0, 0.811, 0.046, 1.294, 0.211, 0.021, '#e9e8dc')
      k.sign(0, 0.811, 0.063, 1.227, 0.147, label, 'transparent', '#2a292f', 0, { weight: 500 })
    })
  // The little lattice against the wall is visible from the patio of 146.
  stand(k, trellis, yaw + Math.PI / 2, () => {
    const oak = 'matte:#b7a57e'
    for (const x of [-0.374, 0.374]) k.box(x, 0.611, 0, 0.043, 1.548, 0.047, oak)
    for (const y of [0.136, 1.313]) k.box(0, y, 0, 0.781, 0.042, 0.047, oak)
    for (const side of [-1, 1])
      for (let j = 0; j < 9; j++) {
        const y = j * 0.211 - 0.477
        const a = Math.max(0.152 - y, 0),
          b = Math.min(1.289 - y, 0.718)
        k.rod(side * (a - 0.359), y + a, 0, side * (b - 0.359), y + b, 0, 0.014, oak, 4)
      }
  })
  for (const x of [11.822, 10.841])
    stand(k, at(x, -20.501), yaw, () => {
      k.cyl(0, 0.124, 0, 0.129, 0.106, 0.251, black, 9)
      k.cyl(0, 0.233, 0, 0.144, 0.144, 0.039, black, 9)
      k.ball(0, 0.302, 0, 0.119, 0.101, 0.103, '#5b6533')
    })
  stand(k, cabinet, yaw - Math.PI / 2, () => {
    const grey = 'metal:#a7a39c'
    k.box(0, 0.501, 0, 1.027, 1.323, 0.436, grey)
    k.box(0, 1.168, 0, 1.069, 0.069, 0.458, 'metal:#908e89')
    for (const x of [-0.248, 0.248]) {
      k.box(x, 0.655, 0.221, 0.482, 0.955, 0.012, 'metal:#80807b')
      k.box(x, 0.654, 0.23, 0.464, 0.941, 0.014, grey)
      k.box(x - Math.sign(x) * 0.185, 0.615, 0.247, 0.028, 0.119, 0.029, black)
      for (let j = 0; j < 4; j++) k.box(x, 0.983 + j * 0.025, 0.242, 0.263, 0.012, 0.017, 'metal:#727673')
    }
  })
}

function bed(k: Kit, a: Vec2, b: Vec2, size: number, tint: string) {
  along(k, [a, b], size * 0.831, (_, j) => {
    shrub(k, 0, 0.094 * Math.sin(j), size * (0.822 + 0.05 * (j % 4)), tint)
  })
}

export default {
  homes,
  *paint(k) {
    yield* paintYard(k, grounds)
    for (const { line, height } of railings) {
      rails(k, line, height, 'gault:#d2b27d', 'gault:#dfc398', 0.267)
      yield
    }
    apron(k, [-1017.4, 4077.4], at(0, 0), 22.632, 32.512, true)
    apron(k, at(0, 0), [-942.3, 4082.3], 4.791, 26.473, false)
    yield
    furniture(k)
    for (const { centre } of planting) {
      pave(k, plot(centre, yaw, 1.22, 1.113), -0.013, 'aggregate:#957454')
      stand(k, centre, yaw, () => {
        for (const x of [-0.343, 0.343]) k.cyl(x, 0.444, 0, 0.034, 0.049, 1.153, 'matte:#ac8c62', 8)
        k.box(0, 0.921, 0.038, 0.785, 0.056, 0.059, 'matte:#a0825a')
      })
    }
    yield
    bed(k, at(6.636, -10.072), at(7.131, -20.481), 0.799, '#7d864c')
    bed(k, at(7.034, -20.621), at(6.566, -23.152), 0.837, '#7f853c')
    bed(k, at(6.569, -24.535), at(6.109, -33.282), 0.983, '#5d6c36')
    bed(k, at(7.356, 17.923), at(5.967, 26.624), 1.002, '#6f773e')
    bed(k, at(5.986, 27.46), at(5.933, 31.582), 0.872, '#656c37')
    bed(k, at(5.638, 41.271), at(10.304, 41.247), 0.761, '#657e3a')
    yield
    bed(k, at(-6.196, 19.088), at(-5.896, 24.602), 0.787, '#72743d')
    bed(k, at(-5.907, 26.127), at(-6.723, 26.487), 0.745, '#71854e')
  },
} satisfies Place
