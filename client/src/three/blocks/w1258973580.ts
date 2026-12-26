import type { Feature } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { brickFace, casement, darkLead, downpipe, hole, run, type UV } from '../regional/parkerBrick'
import { house } from '../regional/parkerCollegePlan'
import { cover } from '../regional/wallFrame'
import type { Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Gardens Department of Emmanuel College, behind the grey wall at the corner
// of Parker Street. The map gives its outline, name and one storey. It is newer
// than the 2022 surface and no photograph was found, so its height, materials
// and openings are plain estimates. The wall hides most of it from the street.
const eaves = 2.55,
  ridge = 3.5
const walls = 'stock:#c2ab8f',
  green = '#3d4f46'
// Corners as [along the front of the House, back into the garden].
const NE: UV = [21.03, 3.88],
  NW: UV = [34.42, 5.07],
  SW: UV = [33.14, 11.98],
  SE: UV = [20.97, 12.11]
const slates = coat('slate:#6d7072')

function mass(k: Kit, site: Feature) {
  const [x, z] = house.origin,
    level = foundationLevel(site)
  let base = 0
  const sides: [UV, UV][] = [
    [NE, NW],
    [NW, SW],
    [SW, SE],
    [SE, NE],
  ]
  if (k.scope === 'district')
    base = Math.min(...sides.map(([a, b]) => wallProfile(house.at(...a), house.at(...b), level, -0.12).base))
  k.at(x, 0, z, house.yaw, () => {
    sides.forEach(([a, b], i) =>
      run(k, a, b, (w) => {
        // Two stores with double doors and an office face the garden.
        const garden = i === 2,
          windows = garden ? [1.6, 11] : i === 3 ? [5.6] : [],
          stores = garden ? [4.6, 8.2] : [],
          doors = i === 3 ? [2.4] : []
        const holes = [
          ...windows.map((u) => hole(u, 1.5, 1.1, 2.15)),
          ...stores.map((u) => hole(u, 2.3, 0.05, 2.25, 0.12)),
          ...doors.map((u) => hole(u, 0.95, 0.05, 2.15, 0.12)),
        ]
        brickFace(k, 0, w, base, eaves, walls, holes, '#a59a86')
        holes.forEach((o, j) => {
          k.box(o.x, o.head + 0.1, 0.004, o.w + 0.26, 0.2, 0.03, 'portland:#a89f8e')
          if (j < windows.length) {
            casement(k, o, 3, 1, 2)
            k.box(o.x, o.sill - 0.04, 0.03, o.w + 0.14, 0.07, 0.14, 'portland:#a89f8e')
            return
          }
          k.box(o.x, (o.sill + o.head) / 2, -0.09, o.w, o.head - o.sill, 0.06, green)
          const n = Math.round(o.w / 0.16)
          for (let t = 1; t < n; t++)
            k.box(
              o.x - o.w / 2 + (t * o.w) / n,
              (o.sill + o.head) / 2,
              -0.058,
              0.012,
              o.head - o.sill - 0.04,
              0.008,
              '#2f3e37'
            )
          if (o.w > 2) k.box(o.x, (o.sill + o.head) / 2, -0.05, 0.05, o.head - o.sill, 0.03, green)
        })
        k.box(w / 2, eaves + 0.03, 0.12, w + 0.3, 0.09, 0.12, darkLead)
        for (const u of garden ? [0.3, w - 0.3] : []) downpipe(k, u, base, eaves - 0.1, false)
      })
    )
    // Low hipped slates.
    const out = 0.2
    const corner = ([u, v]: UV, s: number, t: number): Point => [u + s * out, eaves + 0.02, -(v + t * out)]
    const [ne, nw, sw, se] = [corner(NE, -1, -1), corner(NW, 1, -1), corner(SW, 1, 1), corner(SE, -1, 1)]
    const e: Point = [24.2, ridge, -8.05],
      w: Point = [30.6, ridge, -8.45]
    for (const ring of [
      [ne, nw, w, e],
      [nw, sw, w],
      [sw, se, e, w],
      [se, ne, e],
    ])
      cover(k, ring, slates)
    k.box(
      (e[0] + w[0]) / 2,
      ridge + 0.02,
      (e[2] + w[2]) / 2,
      6.5,
      0.09,
      0.22,
      '#696b6d',
      0,
      Math.atan2(e[2] - w[2], w[0] - e[0])
    )
    if (k.scope === 'district')
      terrain(k, () =>
        k.convexGround(
          [
            [SE[0], -SE[1] - 1.6],
            [SW[0], -SW[1] - 1.6],
            [SW[0], -SW[1]],
            [SE[0], -SE[1]],
          ],
          0.01,
          'asphalt:#a79a84'
        )
      )
  })
  return true
}

export default {
  id: 'w1258973580',
  name: 'Gardens Department, Emmanuel College',
  partOf: 'w161131061',
  view: [549, -61, 547.6, -66.2, 1.6],
  mass,
} satisfies BuildingDetail
