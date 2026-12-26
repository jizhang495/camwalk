import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { framedSash, stack } from '../regional/magdaleneStreet'
import { axes } from '../regional/quaysidePlan'
import { downpipe, smallPanes } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Benson M and N, two parallel ranges of Magdalene College behind the Pickerel.
// Only the white wall to the river and its mossy tiles have been photographed.
// https://www.geograph.org.uk/photo/7906682 (28 July 2023, left edge)
// Ridges, the valley and the low link follow the 2022 lidar surface. The other
// walls and all doors are estimates.
const render = 'matte:#e4e2dc',
  tile = 'slate:#a08a76',
  frame = '#dcd9d0'
const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]
const at = (s: number, h: number, d: number): Point => [s, h, -d]

const model: BuildingDetail = {
  id: 'w137992306',
  name: 'Benson M and N, Magdalene College',
  view: [-65.9, -636.7, -84.3, -639.2, 4],
  wall: render,
  roof: tile,
  eaves: 5.8,
  mass(k: Kit, site) {
    const p = site.points,
      base = k.scope === 'building' ? -0.12 : -0.6
    if (p.length !== 14) return false
    const F = axes(p[4], p[5]),
      q = p.map(F.local)
    const eaves = 5.8,
      ridge = 9.2,
      valley = 5.55,
      low = 2.75
    along(k, p[4], p[5], () => {
      // River range: ridge 3.4 m behind this wall, a deeper slope on the part that stands forward.
      const joint = q[6][0],
        end = q[7][0] + 0.25
      pitch(
        k,
        [
          at(-0.15, eaves - 0.2, -0.22),
          at(joint, eaves - 0.2, -0.22),
          at(joint, ridge, 3.4),
          at(-0.15, ridge, 3.4),
        ],
        tile
      )
      pitch(
        k,
        [at(joint, 5.2, -2.1), at(end, 5.2, -2.1), at(end + 0.85, ridge, 3.4), at(joint, ridge, 3.4)],
        tile
      )
      pitch(
        k,
        [at(-0.15, ridge, 3.4), at(end + 0.85, ridge, 3.4), at(end + 1.6, valley, 8.2), at(-0.15, valley, 8.2)],
        tile
      )
      // Yard range.
      pitch(k, [at(0.9, valley, 8.2), at(end + 1.6, valley, 8.2), at(end + 2.3, 9, 12), at(0.9, 9, 12)], tile)
      pitch(
        k,
        [at(0.9, 9, 12), at(end + 2.3, 9, 12), at(end + 3, eaves - 0.1, 16.2), at(0.9, eaves - 0.1, 15.85)],
        tile
      )
      k.box(7.6, ridge + 0.04, -3.4, 15.8, 0.12, 0.26, 'slate:#8a7463')
      k.box(9, 9.04, -12, 16.4, 0.12, 0.26, 'slate:#8a7463')
      k.box(8, valley + 0.03, -8.2, 16, 0.08, 0.5, 'metal:#7d8286')
      stack(k, 12.5, -3.9, 1.1, 0.7, 8.2, 10.9, 'brick:#cfae9c', 3)
      stack(k, 5.4, -12.4, 1.1, 0.7, 8, 10.5, 'brick:#cfae9c', 3)
      // Low parts at the south-west end.
      const flat = [
        q[0],
        q[1],
        q[2],
        q[3],
        [0, 0.4] as Vec2,
        [0.95, 8.2] as Vec2,
        [0.95, 15.7] as Vec2,
        q[11],
        q[12],
        q[13],
      ]
      pitch(
        k,
        flat.map(([s, d]) => at(s, low, d)),
        'metal:#8b9196'
      )
      // Gables over them.
      along(k, [0, -8.2], [0, 0], (run) =>
        plate(
          k,
          [
            [0, low - 0.1],
            [run, low - 0.1],
            [run, eaves],
            [run - 3.4, ridge - 0.02],
            [0, valley],
          ],
          [],
          render
        )
      )
      along(k, [1, -15.7], [1, -8.2], (run) => {
        plate(
          k,
          [
            [0, low - 0.1],
            [run, low - 0.1],
            [run, valley],
            [run - 3.8, 8.98],
            [0, eaves],
          ],
          [],
          render
        )
        k.box(run - 3.8, 4.6, 0.02, 1, 1.3, 0.07, frame)
        k.box(run - 3.8, 4.6, 0.045, 0.84, 1.14, 0.03, 'glass:#3d4a5a')
      })
      // The two short walls between the gables and the front to the yard, above the low roof.
      along(k, [1, -8.2], [0, -8.2], (run) => plate(k, rect(0, low - 0.1, run, valley), [], render))
      along(k, [q[11][0] + 0.02, -q[11][1]], [1, -15.7], (run) =>
        plate(k, rect(0, low - 0.1, run, eaves), [], render)
      )
      along(k, [joint, 0], [joint, 1.72], (run) => plate(k, rect(0, base, run, 5.6), [], render))
      // Cheek between the two slopes where the front steps out.
      along(k, [joint, -3.4], [joint, 1.95], (run) =>
        plate(
          k,
          [
            [0, ridge - 0.02],
            [3.4, eaves - 0.15],
            [run, 5.15],
            [run, 5.28],
          ],
          [],
          render
        )
      )
    })
    // White wall to the river, with sashes and casements that follow no grid.
    along(k, p[4], p[5], (w) => {
      plate(k, rect(0, base, w, eaves), [], render)
      framedSash(k, 1.6, 4.1, 1.05, 1.7, frame)
      smallPanes(k, 4.3, 3.75, 0.85, 1.05, 2, { cols: 2, rows: 3, frame })
      framedSash(k, 7.3, 4.1, 1.05, 1.7, frame)
      framedSash(k, 1.6, 1.35, 1.05, 1.5, frame)
      smallPanes(k, 4.6, 0.95, 1.5, 1.15, 3, { cols: 2, rows: 3, frame })
      framedSash(k, 8.2, 1.35, 1.05, 1.5, frame)
      k.box(w / 2, eaves - 0.14, 0.14, w, 0.12, 0.16, 'enamel:#272a2b')
      downpipe(k, 6, base, eaves - 0.1)
    })
    along(k, p[6], p[7], (w) => {
      plate(k, rect(0, base, w, 5.35), [], render)
      framedSash(k, 1.3, 3.9, 1.05, 1.6, frame)
      smallPanes(k, 3.4, 3.6, 0.8, 1, 2, { cols: 2, rows: 3, frame })
      framedSash(k, 2.3, 1.3, 1.1, 1.5, frame)
      k.box(w / 2, 5.18, 0.14, w, 0.12, 0.16, 'enamel:#272a2b')
    })
    along(k, p[5], p[6], (w) => plate(k, rect(0, base, w, 5.6), [], render))
    // Against the houses in Magdalene Street.
    const deep = (i: number) => q[i][1]
    along(k, p[7], p[8], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, valley + 0.2],
          [w - 0.7, valley],
          [5.35, ridge - 0.02],
          [0, 5.2],
        ],
        [],
        render,
        -0.03
      )
    )
    along(k, p[8], p[9], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, eaves - 0.1],
          [12 - deep(8), 8.98],
          [0, valley + 0.4],
        ],
        [],
        render,
        -0.03
      )
    )
    // The yard behind the arch of the Pickerel.
    for (const i of [9, 10])
      along(k, p[i], p[(i + 1) % 14], (w) => {
        plate(k, rect(0, base, w, eaves), [], render)
        for (const x of [1.6, w - 1.7]) framedSash(k, x, 4.1, 0.95, 1.4, frame)
        framedSash(k, 1.6, 1.4, 0.95, 1.4, frame)
        k.box(w - 1.7, 1.2, 0.03, 0.95, 2.1, 0.08, 'matte:#2f4a3c')
        k.box(w / 2, eaves - 0.14, 0.14, w, 0.12, 0.16, 'enamel:#272a2b')
      })
    for (const i of [11, 12, 13, 0, 1, 2, 3])
      along(k, p[i], p[(i + 1) % 14], (w) => {
        plate(k, rect(0, base, w, low + 0.18), [], render)
        k.box(w / 2, low + 0.2, -0.04, w + 0.06, 0.08, 0.26, 'metal:#7d8286')
        if (w < 5) return
        for (let x = 1.6; x < w - 1; x += 3.1) framedSash(k, x, 1.45, 0.9, 1.2, frame)
      })
    return true
  },
}
export default model
