import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { hoops } from '../sidgwickFurniture'
import { bins, benches, bollards, footway, lamps, north, south, stands, yard } from './plans/fitzroyStreet'

// Fitzroy Street, closed to traffic and paved from wall to wall.
// Red blocks with grey bands: Geograph 8159979 (25 August 2020), 8438685
// (19 October 2026) and 4512671 (6 June 2015). Pale slabs at the east end, the
// steel bollards, stands and lamps: 6448315 (20 April 2020) and 7305679
// (7 October 2022). Places of single stands, seats and lamps are estimates.
// The market stall by numbers 9 to 15 comes and goes, so it is left out.
const level = -0.016,
  block = 'herringbone:#f0d3bb',
  dark = 'pavers:#8f8780',
  slab = 'flags:#d6d2c8',
  header = 'flags:#9a9690',
  steel = 'metal:#b3b8b9',
  slate = 'metal:#3c4246'

const across = (line: Vec2[], x: number) => {
  const i = Math.max(1, line.findIndex(([u]) => u >= x)),
    [a, b] = [line[i - 1], line[i]]
  return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])
}

const middle: Vec2[] = [
  [806.4, -299.6],
  [833, -300.4],
  [873, -303.7],
  [920, -305.9],
  [957.6, -308],
]

function* paving(k: Kit) {
  const [from, to] = [north[0][0], north[north.length - 1][0]],
    pale = 925
  const stops = new Set([from, to, ...north.map(([x]) => x), ...south.map(([x]) => x)])
  const bands: number[] = []
  for (let x = from + 6; x < to - 1; x += 7.6) bands.push(x)
  for (const x of bands) stops.add(x).add(x + 0.46)
  for (let x = from; x < to; x += 3) stops.add(x)
  const xs = [...stops].filter((x) => x >= from && x <= to).sort((a, b) => a - b)
  let n = 0
  for (let i = 1; i < xs.length; i++) {
    const [a, b] = [xs[i - 1], xs[i]]
    if (b - a < 0.02) continue
    const mid = (a + b) / 2,
      east = mid > pale,
      banded = bands.some((x) => mid > x && mid < x + 0.46)
    // Two long bands run between the cross bands, either side of the middle.
    const cut = (x: number) => {
      const [s, t] = [across(south, x), across(north, x)],
        c = across(middle, x)
      return [s, c + 3.1, c + 2.66, c - 2.66, c - 3.1, t].map((z) => Math.min(s, Math.max(t, z)))
    }
    const [p, q] = [cut(a), cut(b)]
    terrain(k, () => {
      for (let j = 1; j < p.length; j++) {
        const line = banded || (mid > 822 && (j === 2 || j === 4))
        if (p[j - 1] - p[j] < 0.01 && q[j - 1] - q[j] < 0.01) continue
        k.convexGround(
          [
            [a, p[j]],
            [a, p[j - 1]],
            [b, q[j - 1]],
            [b, q[j]],
          ],
          level,
          line ? (east ? header : dark) : east ? slab : block
        )
      }
    })
    if (++n % 8 === 0) yield
  }
}

/** Steel column with a wide flat disc over the light. */
function mast(k: Kit) {
  k.cyl(0, 1.4, 0, 0.075, 0.085, 3, steel, 10)
  k.cyl(0, 3.9, 0, 0.05, 0.065, 2.2, steel, 10)
  k.cyl(0, 5.1, 0, 0.13, 0.06, 0.34, 'glass:#d9dcd6', 10)
  k.cyl(0, 5.33, 0, 0.4, 0.46, 0.05, slate, 18)
  k.cyl(0, 5.39, 0, 0.08, 0.4, 0.09, slate, 18)
}

const place: Place = {
  *paint(k) {
    yield* paving(k)
    // Footway beside the chapel, and tarmac from Fitzroy Lane to the walls. The
    // lane has not been photographed, so its surface is an estimate.
    pave(k, footway, -0.03, 'flags:#cfc9bd')
    for (let i = 1; i < yard.length; i++) {
      const [[a, s, t], [b, u, v]] = [yard[i - 1], yard[i]]
      terrain(k, () =>
        k.convexGround(
          [
            [a, t],
            [a, s],
            [b, u],
            [b, v],
          ],
          -0.024,
          'asphalt:#aeaaa3'
        )
      )
    }
    yield
    for (const [, a, b, count, pattern] of stands) {
      hoops(k, a, b, count, pattern)
      yield
    }
    terrain(k, () => {
      for (const [x, z] of lamps) k.at(x, 0, z, 0, () => mast(k))
      for (const [x, z] of bollards) {
        k.cyl(x, 0.46, z, 0.085, 0.085, 1.06, steel, 12)
        k.cyl(x, 1, z, 0.06, 0.085, 0.03, steel, 12)
        k.cyl(x, 0.84, z, 0.087, 0.087, 0.05, slate, 12)
      }
      for (const [[x, z], yaw] of benches)
        k.at(x, 0, z, yaw, () => {
          for (let i = 0; i < 3; i++) k.box(0, 0.45, 0.17 - i * 0.16, 1.7, 0.045, 0.13, slate)
          for (let i = 0; i < 3; i++) k.box(0, 0.58 + i * 0.12, -0.25 - i * 0.025, 1.7, 0.09, 0.03, slate, -0.2)
          for (const s of [-1, 1]) {
            k.box(s * 0.6, 0.18, -0.02, 0.09, 0.52, 0.12, steel)
            k.box(s * 0.6, 0.41, -0.02, 0.07, 0.05, 0.5, steel)
          }
        })
      for (const [x, z] of bins)
        for (const s of [-1, 1]) {
          k.box(x + s * 0.24, 0.53, z, 0.44, 1.1, 0.5, 'metal:#9aa0a2')
          k.box(x + s * 0.24, 1.12, z, 0.47, 0.09, 0.53, slate)
          k.box(x + s * 0.24, 0.92, z + 0.252, 0.3, 0.13, 0.01, 'matte:#17191a')
        }
    })
  },
  ribbon() {},
}
export default place
