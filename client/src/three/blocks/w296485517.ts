import { plate, rect } from '../regional/magdaleneRiver'
import { fiveFits, fiveFront, fiveId, recess } from '../regional/quaysideLanePlan'
import { deck, dim, lining, pane, pave, sides, steel } from '../regional/quaysideLaneParts'
import { along } from '../regional/wallFrame'
import type { Vec2 } from '../../geo'
import type { BuildingDetail } from './types'

// 5 Thompson's Lane, the former Myers Hall of the middle of the twentieth century: a blank
// brick upper floor over a white recessed entrance with a deep flat canopy, tall slot
// windows to the lane and a glazed lantern on the lower roof behind.
// https://www.geograph.org.uk/photo/2556549 (14 August 2011)
// https://www.geograph.org.uk/photo/5333092 (2 April 2017, the side to the lane)
// The college on the board of 2011 has left, so the board is not shown. Heights follow the
// 2022 lidar surface. The walls to the garden have not been photographed and are estimates.
const brick = 'stock:#ddcbb3',
  coping = 'portland:#cfcabd',
  white = 'matte:#eceae4',
  roofing = 'matte:#5e6365'
const high = 6.05,
  low = 4.5,
  last = 3.4,
  head = 2.75

const model: BuildingDetail = {
  id: fiveId,
  name: '5 Thompson’s Lane',
  view: [31.2, -616.6, 36.6, -623.4, 3.6],
  wall: brick,
  roof: roofing,
  eaves: high,
  mass(k, site) {
    const p = site.points
    if (!fiveFits || p.length !== 8) return false
    const base = k.scope === 'building' ? -0.12 : -0.5,
      at = (s: number, d: number) => fiveFront.map([s, d]),
      { deep, from } = recess
    const cap = (line: Vec2[], y: number) => {
      for (let i = 0; i + 1 < line.length; i++)
        along(k, line[i], line[i + 1], (w) => k.box(w / 2, y + 0.04, -0.13, w + 0.06, 0.1, 0.34, coping))
    }
    // The side to the lane: four slots from the ground to the parapet, and a cross in relief.
    along(k, p[6], p[7], (w) => {
      const slots = [1.1, 2.5, 3.9, 5.3]
      plate(
        k,
        rect(0, base, w, high),
        [
          ...slots.map((x) => rect(x - 0.22, 0.35, x + 0.22, high - 0.25)),
          rect(w - 2, 0, w - 0.05, head - 0.05),
        ],
        brick
      )
      for (const x of slots) {
        lining(k, x - 0.22, 0.35, x + 0.22, high - 0.25, 0, -0.12, brick)
        k.box(x, 3.1, -0.1, 0.44, 5.5, 0.03, 'glass:#39434c')
        for (const [y, t] of [
          [0.72, 0.74],
          [high - 0.8, 1.1],
          [3.05, 0.5],
        ])
          k.box(x, y, -0.075, 0.43, t, 0.03, white)
        for (const s of sides) k.box(x + s * 0.2, 3.1, -0.07, 0.04, 5.45, 0.05, steel)
      }
      // Projecting bricks draw the arms of the cross.
      k.box(7.1, 4.6, 0.02, 0.24, 2, 0.05, brick)
      k.box(7.1, 4.95, 0.021, 1.1, 0.24, 0.05, brick)
      lining(k, w - 2, 0, w - 0.05, head - 0.05, 0, -0.16, brick)
      k.box(w - 1.02, 1.35, -0.12, 1.95, 2.7, 0.03, dim)
      for (const x of [w - 1.97, w - 1.02, w - 0.08]) k.box(x, 1.35, -0.08, 0.06, 2.7, 0.08, steel)
    })
    // The entrance under the blank upper floor.
    along(k, p[7], p[0], (w) => {
      pane(k, 0, head, w, high, 0, brick)
      k.at(0, 0, -deep, 0, () => {
        const [l, r] = [1.75, 3.35]
        plate(k, rect(from, base, w, head), [rect(l, 0.02, r, 2.35)], white)
        lining(k, l, 0.02, r, 2.35, 0, -0.14, white)
        k.box((l + r) / 2, 1.18, -0.12, r - l, 2.34, 0.03, dim)
        for (const x of [l + 0.04, l + 1.08, r - 0.04]) k.box(x, 1.18, -0.07, 0.07, 2.3, 0.08, 'metal:#a9aeb1')
        for (const y of [0.1, 2.3]) k.box((l + r) / 2, y, -0.072, r - l, 0.1, 0.08, 'metal:#a9aeb1')
        k.rod(l + 0.2, 0.85, 0.02, l + 0.2, 1.35, 0.02, 0.018, 'metal:#c6cacc', 6)
        k.box(0.2, 1.35, 0.28, 0.05, 2.75, 0.5, steel)
      })
      pane(k, 0, base, from, head, 0, brick)
      along(k, [w, -deep], [w, 0], (n) => pane(k, 0, base, n, head, 0, white))
      k.box(w / 2, head - 0.01, -deep / 2, w, 0.03, deep, '#dedbd2')
      // Deep canopy with a white edge, round the corner to the lane.
      k.box(w / 2 - 0.3, head + 0.1, 0.35, w + 0.9, 0.3, 1.5, white)
      k.box(w / 2 - 0.3, head + 0.27, 0.35, w + 0.96, 0.05, 1.56, 'metal:#b9bdbf')
      for (const x of [0.7, 2, 3.3]) k.cyl(x, head - 0.055, 0.45, 0.06, 0.06, 0.015, '!#fff1d6', 10)
      k.box(0.55, high - 0.75, 0.09, 0.09, 0.26, 0.18, steel)
      k.box(2.9, high - 0.75, 0.09, 0.09, 0.26, 0.18, steel)
    })
    along(k, p[0], p[1], (w) => {
      // A dark slot closes the inner corner.
      k.box(w * 0.42, (high - 0.2) / 2, -0.06, w * 0.84, high - 0.2, 0.04, 'glass:#39434c')
      k.box(w * 0.42, high - 0.75, -0.02, w * 0.84, 1.15, 0.05, white)
      for (let i = 0; i < 5; i++) k.box(0.05 + i * 0.32, 2.3, 0, 0.04, 4.6, 0.08, 'metal:#8b9498')
      pane(k, w * 0.84, base, w, high, 0, brick)
    })
    // A brick pier of full height stands beside it, then the lower wing.
    const pier = 2.3
    along(k, p[1], p[2], (w) => {
      pane(k, 0, base, pier, high, 0, brick)
      const lights = [4, 6, 8].map((x) => ({ x, sill: 0.95, w: 1.4, h: 1.7 }))
      plate(
        k,
        rect(pier, base, w, low),
        lights.map((o) => rect(o.x - 0.7, o.sill, o.x + 0.7, o.sill + o.h)),
        brick
      )
      for (const { x, sill, h } of lights) {
        lining(k, x - 0.7, sill, x + 0.7, sill + h, 0, -0.1, brick)
        k.box(x, sill + h / 2, -0.09, 1.4, h, 0.02, 'glass:#46535f')
        for (const u of [-0.67, 0, 0.67]) k.box(x + u, sill + h / 2, -0.05, 0.06, h, 0.06, white)
        for (const y of [sill + 0.03, sill + h * 0.7, sill + h - 0.03])
          k.box(x, y, -0.052, 1.4, 0.06, 0.06, white)
        k.box(x, sill - 0.04, 0.03, 1.54, 0.08, 0.16, coping)
      }
    })
    along(k, at(10.47, 4.39 + pier), at(8.79, 4.39 + pier), (w) => pane(k, 0, low - 0.2, w, high, 0, brick))
    along(k, at(8.79, 4.4 + pier), at(8.79, 4.4), (w) => pane(k, 0, low - 0.2, w, high, 0, brick))
    along(k, at(8.79, 4.4), at(0, 4.4), (w) => pane(k, 0, low - 0.2, w, high, 0, brick))
    along(k, p[2], p[3], (w) => pane(k, 0, base, w, low, 0, brick))
    along(k, p[3], p[4], (w) => pane(k, 0, base, w, last, 0, brick))
    along(k, p[4], p[5], (w) => {
      pane(k, 0, base, w, last, 0, brick)
      k.box(w * 0.4, 1.7, 0.02, 2.4, 1.2, 0.06, white)
      k.box(w * 0.4, 1.7, 0.045, 2.2, 1, 0.04, 'glass:#46535f')
    })
    along(k, p[5], p[6], (w) => {
      pane(k, 0, base, 3.9, last, 0, brick)
      pane(k, 3.9, base, w - 4.4, low, 0, brick)
      pane(k, w - 4.4, base, w, high, 0, brick)
    })
    along(k, at(0, 13.8), at(9.88, 13.8), (w) => pane(k, 0, last - 0.2, w, low, 0, brick))
    along(k, at(9.88, 13.8), at(0, 13.8), (w) => k.box(w / 2, low + 0.04, -0.1, w, 0.1, 0.3, coping))
    deck(k, [at(0, 0), at(8.79, 0), at(8.79, 4.4), at(0, 4.4)], high - 0.12, roofing)
    deck(
      k,
      [at(8.79, 4.4), at(10.47, 4.39), at(10.47, 4.39 + pier), at(8.79, 4.39 + pier)],
      high - 0.12,
      roofing
    )
    deck(k, [at(0, 4.4), at(8.79, 4.4), at(10.47, 4.6), at(10.47, 13.8), at(0, 13.8)], low - 0.12, roofing)
    deck(k, [at(0, 13.8), at(9.88, 13.8), at(9.88, 17.7), at(-0.03, 17.68)], last - 0.1, roofing)
    cap([at(0, 4.4), p[6], p[7], p[0], p[1], at(10.47, 4.39 + pier)], high)
    cap([at(10.47, 4.39 + pier), p[2], p[3]], low)
    cap([p[3], p[4], p[5], at(-0.02, 13.8)], last)
    cap([at(-0.02, 13.8), at(0, 4.4)], low)
    // Brown blocks from the lane to this front and to the synagogue.
    pave(
      k,
      [
        [20, -609],
        [28.5, -634.5],
        [32.8, -634.8],
        [37.9, -631.9],
        [39.6, -622],
        [42.6, -617.5],
        [38.8, -608.8],
        [33.9, -606.6],
      ],
      'herringbone:#e3dccf'
    )
    // The same blocks close the wedge before the round corner of Wyng Gardens, just below its flags.
    pave(
      k,
      [
        [28.5, -634.5],
        [29.4, -637],
        [34.6, -636.4],
        [37.9, -631.9],
      ],
      'herringbone:#e3dccf',
      -0.039
    )
    // Lantern over the lower roof.
    const [x, z] = at(6.4, 7)
    k.at(x, 0, z, Math.atan2(p[6][1] - p[7][1], p[7][0] - p[6][0]), () => {
      k.box(0, low + 0.9, 0, 3, 2, 2.6, 'glass:#8fa3ae')
      for (const u of [-1.5, -0.5, 0.5, 1.5])
        for (const s of sides) k.box(u, low + 0.9, s * 1.31, 0.07, 2, 0.06, 'metal:#9fa6aa')
      for (const u of [-0.8, 0.8])
        for (const s of sides) k.box(s * 1.51, low + 0.9, u, 0.06, 2, 0.07, 'metal:#9fa6aa')
      k.box(0, low + 1.95, 0, 3.3, 0.14, 2.9, 'metal:#8d969b')
    })
    return true
  },
}
export default model
