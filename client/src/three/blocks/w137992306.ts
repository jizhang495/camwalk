import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { framedSash, stack } from '../regional/magdaleneStreet'
import { axes } from '../regional/quaysidePlan'
import { downpipe, smallPanes } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Benson M and N, two parallel ranges of Magdalene College behind the Pickerel.
// https://www.geograph.org.uk/photo/7906682 (28 July 2023), lower sashes.
// https://commons.wikimedia.org/wiki/File:1126161_II_31,_MAGDALENE_STREET_Cambridge_20260523_0002.jpg
// Tilman2007, 23 May 2026. The low wall above the water belongs visually
// to No. 31. The valley, ridges and low link follow the 2022 lidar surface.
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
      // The pink parapet masks a short flat at the end of the river
      // range. The ridge and the meeting line with the valley stay fixed.
      const lip = 0.79,
        flatEnd = end + 0.45
      pitch(
        k,
        [at(joint, 7.303, lip), at(flatEnd, 7.303, lip), at(end + 0.85, ridge, 3.4), at(joint, ridge, 3.4)],
        tile
      )
      pitch(
        k,
        [
          at(q[5][0], 7.303, 0),
          at(joint, 7.303, q[6][1]),
          at(q[7][0], 7.303, q[7][1]),
          at(flatEnd, 7.303, lip),
          at(joint, 7.303, lip),
        ],
        'metal:#8b9196'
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
      along(k, [0, -8.2], [0, 0], (run) => {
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
        // The paired lights below the transom and the small attic window
        // are aligned in the May 2026 view from the opposite bank.
        const x = run - 3.4
        smallPanes(k, x, 3.43, 1.39, 1.98, 2, { cols: 1, rows: 4, frame })
        k.box(x, 4.91, 0.059, 1.39, 0.07, 0.078, frame)
        k.box(x, 5.51, 0.064, 1.85, 0.085, 0.195, frame)
        smallPanes(k, x, 6.7, 0.58, 0.67, 2, { cols: 1, rows: 2, frame })
      })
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
      // Close the cheek where the white pitched range meets the flat.
      plate(k, rect(q[5][0], eaves - 0.211, joint, 7.94), [], 'matte:#e5c0b1')
      along(k, [joint, -3.4], [joint, 0], (run) =>
        plate(
          k,
          [
            [0, ridge - 0.02],
            [3.4, eaves - 0.15],
            [3.4, 7.941],
            [3.4 - lip, 7.941],
            [3.4 - lip, 7.303],
          ],
          [],
          'matte:#e5c0b1'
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
    // The 2026 view from the Cam places No. 31's last bay in this
    // outline. Its sill and the stepped rear cheek lie below the cornice.
    const pink = 'matte:#e5c0b1',
      coping = 'stone:#8c857a',
      high = 7.94,
      course = 5.96,
      pipe = 'enamel:#332f2e'
    along(k, p[6], p[7], (w) => {
      plate(k, rect(0, base, w, high), [], pink)
      framedSash(k, 1.891, 1.584, 1.061, 1.789, '#a26155')
      k.box(1.891, 0.646, 0.062, 1.19, 0.145, 0.185, 'matte:#725953')
      for (const [y, h, front, deep, tint] of [
        [course, 0.12, 0.06, 0.2, 'matte:#c4958a'],
        [course + 0.09, 0.06, 0.09, 0.26, coping],
        [high + 0.04, 0.1, -0.08, 0.36, coping],
      ] as const)
        k.box(w / 2, y, front, w + 0.119, h, deep, tint)
      // Step down inside the coping to the flat covering.
      plate(k, rect(0, 7.271, w, high), [], 'matte:#b99185', -0.083)
      downpipe(k, 0.259, base, course + 0.067, pipe, 0.097)
    })
    along(k, p[5], p[6], (w) => {
      plate(k, rect(0, base, w, high), [], pink)
      smallPanes(k, 0.553, 3.956, 0.825, 1.045, 2, { cols: 2, rows: 3, frame })
      k.box(w / 2, high + 0.04, -0.04, w + 0.125, 0.099, 0.228, coping)
      k.box(w / 2, course, 0.027, w + 0.08, 0.12, 0.132, 'matte:#c4958a')
      downpipe(k, w - 0.191, 3.041, high + 0.608, pipe, 0.104)
      k.cyl(w - 0.191, high + 0.629, 0.104, 0.107, 0.102, 0.105, pipe, 8)
      for (const y of [3.313, 4.724]) k.box(1.186, y, 0.068, 0.15, 0.113, 0.17, '#615555')
      // A shallow lean-to over the small rear opening.
      k.box(0.894, 1.051, 0.122, 1.044, 2.635, 0.272, pink)
      k.box(0.894, 2.384, 0.143, 1.204, 0.057, 0.397, 'slate:#896056', 0.37)
    })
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
          [2.589, 7.301],
          [0, 7.301],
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
