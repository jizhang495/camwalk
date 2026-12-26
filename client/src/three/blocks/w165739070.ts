import { plate, rect } from '../regional/magdaleneRiver'
import {
  darkStone,
  eaves,
  gable,
  gault,
  inset,
  kink,
  rearWall,
  rearWing,
  sash,
  slate,
  sooty,
  terraceFront,
  type Roof,
} from '../regional/portugalStreet'
import { lining } from '../regional/quaysideLaneParts'
import { evenFits, evenId, evenRow } from '../regional/quaysideLanePlan'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 4 to 10 Portugal Street, the late Victorian terrace on the south-east side. The corner by
// New Park Street has a stone bay of two storeys. The dormers have flat stone caps.
// https://www.geograph.org.uk/photo/6586631 (31 August 2020)
// https://www.geograph.org.uk/photo/5712022 (November 2017)
// https://www.geograph.org.uk/photo/7795857 (April 2024)
// The rear has not been photographed. Its walls follow the map, its windows are estimates.
const roof: Roof = { depth: 9.1, ridge: 11.6 }

const model: BuildingDetail = {
  id: evenId,
  name: '4–10 Portugal Street',
  view: [106.2, -661.4, 113.2, -660.6, 4.6],
  wall: gault,
  roof: slate,
  eaves,
  mass(k, site) {
    const p = site.points
    if (!evenFits || p.length !== 24) return false
    const base = k.scope === 'building' ? -0.12 : -0.5,
      w = evenRow.front.w
    along(k, p[6], p[23], () => {
      terraceFront(
        k,
        evenRow,
        {
          roofs: [{ l: 0, r: w, roof }],
          doors: ['matte:#2465a8', 'matte:#2f5b8a', 'matte:#23352f'],
          flatDormers: true,
        },
        base
      )
      const verge = (d: number) => {
        for (const [a, b] of [
          [
            [0, eaves],
            [inset, kink],
          ],
          [
            [inset, kink],
            [d / 2, roof.ridge],
          ],
          [
            [d / 2, roof.ridge],
            [d - inset, kink],
          ],
          [
            [d - inset, kink],
            [d, eaves],
          ],
        ] as [number, number][][]) {
          const [u, v] = [b[0] - a[0], b[1] - a[1]]
          k.box(
            (a[0] + b[0]) / 2,
            (a[1] + b[1]) / 2,
            0.05,
            Math.hypot(u, v) + 0.06,
            0.14,
            0.14,
            '#3a3d42',
            0,
            0,
            Math.atan2(v, u)
          )
        }
      }
      // The gable on New Park Street, with its door at the far end from the corner.
      along(k, [0, -roof.depth], [0, 0], (d) => {
        const lights = [
          { x: 6.75, sill: 1.35, w: 1.05, h: 2.05 },
          { x: 6.75, sill: 4.85, w: 1.05, h: 1.9 },
          { x: 6.95, sill: 8.2, w: 1, h: 1.35 },
          { x: 3.6, sill: 1.35, w: 0.95, h: 2.05 },
          { x: 3.6, sill: 4.85, w: 0.95, h: 1.9 },
        ]
        const [dl, dr] = [1, 1.92]
        plate(
          k,
          gable(roof, base),
          [
            ...lights.map((o) => rect(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h)),
            rect(dl, 0.42, dr, 2.94),
          ],
          sooty
        )
        for (const o of lights) {
          lining(k, o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h, 0, -0.14, sooty)
          sash(k, o.x, o.sill, o.w, o.h)
        }
        lining(k, dl, 0.42, dr, 2.94, 0, -0.2, darkStone)
        k.box((dl + dr) / 2, 1.45, -0.16, 0.82, 2.06, 0.06, 'matte:#23352f')
        k.box((dl + dr) / 2, 2.7, -0.16, 0.82, 0.4, 0.04, 'glass:#3b4650')
        k.box((dl + dr) / 2, 3.08, 0.02, 1.2, 0.26, 0.08, darkStone)
        for (const [i, y] of [0.42, 0.24].entries())
          k.box(
            (dl + dr) / 2,
            (y + base) / 2,
            0.14 + i * 0.14,
            1.25,
            y - base,
            0.28 + i * 0.28,
            'portland:#a69d8d'
          )
        k.box(d / 2, 4.3, 0.02, d, 0.09, 0.05, sooty)
        k.box(7.9, 2.35, 0.02, 0.9, 0.42, 0.04, 'stone:#d8d0bd')
        verge(d)
      })
      along(k, [w, 0], [w, -roof.depth], (d) => {
        plate(k, gable(roof, base), [], sooty)
        verge(d)
      })
      rearWall(k, 0, w, roof.depth, base, [2.4, 6.4, 15.6, 19.6])
      rearWing(k, 8.5, 13.24, roof.depth, 10.38, base, 6.6)
    })
    return true
  },
}
export default model
