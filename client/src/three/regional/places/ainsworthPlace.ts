import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { homePlans, type HomePlan } from '../homePlan'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { along, boardFence, hedge as clipped, pave } from '../placeParts'
import { beds, cars, gardens, hedge, paving, shrubs, strips } from './plans/ainsworthPlace'

// The balconies of the town houses, the lane and what grows beside it.
// Seen in an undated photograph of Chancellors Court next door,
// https://www.rightmove.co.uk/properties/167440616 (online on 26 December 2026): brown-grey
// herringbone blocks from wall to wall with a flush edge, evergreen beds, and at the end of
// the east row a balcony in a frame of blue-green steel before four white glazed doors.
// The Environment Agency 1 m height survey of 11 December 2019 has the tall hedge across
// the north end, both groups of evergreens and four cars on the drives.
// Estimated: that every house has such a balcony, the fences behind the houses, the narrow strips between the doors,
// each plant and the cars.
const blocks = 'herringbone:#cfc3b8',
  edge = 'pavers:#85766c',
  soil = 'soil:#56473a',
  steel = '#68aeaa',
  white = '#f0eee8'
const leaf = ['#4f6d3c', '#5f7f42', '#466338', '#6d8747']

/** Balcony and glazed doors on the first floor. X from the left end of the front, Z out from it. */
function balcony(k: Kit, { frame, datum, wide, door }: HomePlan) {
  const right = door > wide / 2
  const u = (s: number) => (right ? wide - s : s)
  const floor = 3,
    head = 5.24,
    middle = u(0.65 * wide)
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      // Four lights in one white frame, in front of the opening of the kit
      k.box(middle, (floor + head) / 2, 0.02, 2.14, head - floor, 0.06, white)
      for (let i = 0; i < 4; i++) {
        const x = middle + (i - 1.5) * 0.51
        k.box(x, floor + 1.14, 0.045, 0.39, 2, 0.03, 'glass:#55636a')
        k.box(x, floor + 1.14, 0.05, 0.4, 0.035, 0.035, white)
      }
      k.box(middle, head + 0.03, 0.05, 2.2, 0.05, 0.06, '#26292c')
      const c = u(0.59 * wide),
        half = 1.38,
        out = 1.12
      k.box(c, floor - 0.06, out / 2, 2 * half, 0.1, out, steel)
      k.box(c, floor - 0.005, out / 2, 2 * half - 0.1, 0.02, out - 0.08, '#8d9595')
      for (const s of [-1, 1]) {
        k.box(
          c + s * (half - 0.03),
          (floor + 5.4) / 2 - 0.04,
          out - 0.03,
          0.06,
          5.4 - floor + 0.08,
          0.06,
          steel
        )
        k.box(c + s * (half - 0.03), 5.38, out / 2, 0.06, 0.06, out, steel)
        for (const y of [floor + 0.12, floor + 1.05])
          k.box(c + s * (half - 0.03), y, out / 2, 0.035, 0.035, out, steel)
        for (let i = 1; i < 9; i++)
          k.box(c + s * (half - 0.03), floor + 0.58, (i * out) / 9, 0.016, 0.92, 0.016, steel)
      }
      k.box(c, 5.38, out - 0.03, 2 * half, 0.06, 0.06, steel)
      for (const y of [floor + 0.12, floor + 1.05]) k.box(c, y, out - 0.03, 2 * half, 0.035, 0.035, steel)
      for (let i = 1; i < 22; i++)
        k.box(c - half + (i * 2 * half) / 22, floor + 0.58, out - 0.03, 0.016, 0.92, 0.016, steel)
    })
  )
}
const plant = (k: Kit, [x, z]: Vec2, wide: number, high: number, seed: number, cards = 130) =>
  rigid(k, k.ground(x, z), () =>
    leafyShrub(k, [x, -0.04, z], wide, high, foliage(leaf[seed % 4]), { seed: seed * 1.7, cards, size: 0.36 })
  )

export default {
  ribbon(k, f, index, { point, half, d }) {
    streetParking(k, f.id, index)
    const n = Math.max(1, Math.ceil(d / 6))
    const band = (l: number, r: number, y: number, finish: string) => {
      for (let i = 0; i < n; i++) {
        const [t, u] = [i / n, (i + 1) / n]
        const a = point(t, l, y),
          b = point(u, r, y)
        k.tri(a, point(t, r, y), b, finish)
        k.tri(a, b, point(u, l, y), finish)
      }
    }
    band(-half, half, -0.009, blocks)
    for (const s of [-1, 1]) band(s * half - 0.11, s * half + 0.11, -0.004, edge)
  },
  *paint(k) {
    for (const ring of paving) pave(k, ring, -0.0115, blocks)
    yield
    for (const id of ['w37652060', 'w134468507', 'w134468505'])
      for (const plan of homePlans.get(id) ?? []) {
        balcony(k, plan)
        yield
      }
    for (const [i, ring] of [...strips, ...beds].entries()) {
      pave(k, ring, 0.008, soil)
      along(k, [...ring, ring[0]], 2, (size) => k.box(0, 0, 0, size + 0.04, 0.1, 0.09, edge))
      if (i >= strips.length) continue
      const [a, b, c] = ring
      const [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      for (let j = 0; j < 4; j++) {
        const t = (j + 0.5) / 4
        plant(k, [x + (c[0] - b[0]) * t, z + (c[1] - b[1]) * t], 0.62, 0.5 + ((i + j) % 3) * 0.12, i + j, 45)
      }
      yield
    }
    for (const [i, [at, wide, high]] of shrubs.entries()) {
      plant(k, at, wide, high, i, 210)
      yield
    }
    for (const line of gardens) boardFence(k, line, 1.75, '#8b7760')
    yield
    clipped(k, hedge, 2.1, 0.8, '#4f6b3c')
    yield
    for (const car of cars) {
      parkedCar(k, car)
      yield
    }
  },
} satisfies Place
