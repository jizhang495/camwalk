import type { Vec2 } from '../../geo'
import { chimney, joinery, reds, sooty } from '../regional/cityRoadTerraces'
import { eavesGutter, pierced, sash, scanOf, slate, slopes, crest, stack, wallOn } from '../regional/johnStreetParts'
import { axes } from '../regional/quaysidePlan'
import { box } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// The Eden Centre, 47 City Road, behind the street: the house of the builder Emily Hicks in 1891,
// later a printer's, the Friendly Societies Institute of 1970 and a dance centre (Kite Conservation
// Area Appraisal, Cambridge City Council, draft of 26 November 2013).
// https://www.geograph.org.uk/photo/7773541 (14 May 2024) and
// https://www.geograph.org.uk/photo/864715 (29 June 2008): the blank wall of brown gault over the
// roofs of 44 to 46, a stack at each end, the slates falling away at the south.
// Outline and heights follow the survey of 2019: a wall 11.3 m high in front of a roof whose ridge
// runs away from the street, and low rooms round it. All doors and windows are estimates.
const wall = 'gault:#9a8862',
  low = 'gault:#a5946f'
const model: BuildingDetail = {
  id: 'w171421254',
  name: 'Eden Centre',
  aliases: ['47 City Road'],
  view: [944.6, -232.2, 927.6, -232.6, 5.4],
  wall: scanOf(wall),
  roof: scanOf(slate),
  eaves: 9.6,
  mass(k, site) {
    const p = site.points
    if (p.length !== 8) return false
    const f = axes(p[2], p[3]),
      [s0, s1] = [4.5, 16],
      deep = 2.2,
      high = 11.3,
      back = 10
    // The tall wall and its narrow roof.
    wallOn(k, site, f, [s0, 0], [s1, 0], ({ w, base, ground }) => {
      const foot = ground(8.6) + 0.1
      pierced(k, box(0, base, w, high), wall, [
        { ...sash(8.6, foot, 1.5, 2.35, { cols: 2, rails: [0.45], paint: 'enamel:#2b3a44', reveal: undefined, ledge: false, head: 'gault:#8a7852' }), leaves: 2 },
        ...[1.6, 4.4].map((x) => sash(x, 1, 1.1, 1.5, { cols: 2, paint: joinery, reveal: joinery, head: 'gault:#8a7852' })),
      ])
      k.box(w / 2, high + 0.04, -0.1, w + 0.1, 0.12, 0.42, '#97907f')
    })
    wallOn(k, site, f, [s1, 0], [s1, deep], ({ w, base }) => pierced(k, [[0, base], [w, base], [w, back], [0, high]], wall, []))
    wallOn(k, site, f, [s0, deep], [s0, 0], ({ w, base }) => pierced(k, [[0, base], [w, base], [w, high], [0, back]], wall, []))
    wallOn(k, site, f, [s1, deep], [s0, deep], ({ w }) => pierced(k, box(0, 2.5, w, back), wall, []))
    slopes(k, f, [[[s0 - 0.04, 0.05, high - 0.02], [s1 + 0.04, 0.05, high - 0.02], [s1 + 0.04, deep + 0.12, back - 0.06], [s0 - 0.04, deep + 0.12, back - 0.06]]], slate)
    stack(k, f, [s0 + 0.62, 0.62], [9.8, 12.9], [1.15, 1.05], sooty, reds(4, 1), 2)
    stack(k, f, [s1 - 0.62, 0.62], [9.8, 12.75], [1.15, 1.05], sooty, reds(6, 3), 2)
    // Gabled part behind, its ridge away from the street.
    const [a, b, mid] = [6.6, 16.1, 12.4],
      [ea, eb, top] = [7.6, 9.6, 12.05],
      far = 11.2
    wallOn(k, site, f, [b, deep - 0.02], [b, far], ({ w, base }) => {
      pierced(k, box(0, base, w, eb), wall, [2.4, 6.2].flatMap((x) => [sash(x, 4.6, 1, 1.6, { cols: 2 }), sash(x, 7.3, 1, 1.5, { cols: 2 })]))
      eavesGutter(k, [0, w], eb, 0.15)
    })
    wallOn(k, site, f, [b, far], [a, far], ({ w, base }) =>
      pierced(k, [[0, base], [w, base], [w, ea], [b - mid, top], [0, eb]], wall, [
        ...[1.8, 4.7, 7.6].map((x) => sash(x, 4.3, 1, 1.6, { cols: 2 })),
        sash(2.2, 7.2, 0.95, 1.5, { cols: 2 }),
        sash(5, 7.2, 0.95, 1.5, { cols: 2 }),
      ])
    )
    wallOn(k, site, f, [a, far], [a, deep - 0.02], ({ w, base }) => {
      pierced(k, box(0, base, w, ea), wall, [2.6, 6.4].map((x) => sash(x, 4.6, 1, 1.6, { cols: 2 })))
      eavesGutter(k, [0, w], ea, 0.15)
    })
    // Front gable above the narrow roof.
    wallOn(k, site, f, [a, deep + 0.02], [b, deep + 0.02], ({ w }) => pierced(k, [[0, ea - 0.4], [w, ea - 0.4], [w, eb], [mid - a, top], [0, ea]], wall, []))
    const fa = (top - ea) / (mid - a),
      fb = (top - eb) / (b - mid)
    slopes(
      k,
      f,
      [
        [[a - 0.15, far + 0.1, ea - 0.15 * fa], [a - 0.15, deep, ea - 0.15 * fa], [mid, deep, top], [mid, far + 0.1, top]],
        [[b + 0.15, deep, eb - 0.15 * fb], [b + 0.15, far + 0.1, eb - 0.15 * fb], [mid, far + 0.1, top], [mid, deep, top]],
      ],
      slate
    )
    crest(k, f, [mid, deep, top], [mid, far + 0.1, top], 'matte:#55555a', 0.08)
    chimney(k, f, [mid, far - 0.7], top, reds(3), 1)
    // Low rooms round the house. Each entry: corners in the plan, wall height and roof rise inwards.
    const room = (ring: Vec2[], h: number, open: number[] = []) => {
      ring.forEach((from, i) =>
        wallOn(k, site, f, from, ring[(i + 1) % ring.length], ({ w, base }) => {
          pierced(k, box(0, base, w, h), low, open.includes(i) && w > 2 ? [sash(w / 2, 1, 1.2, 1.3, { cols: 2 })] : [])
          k.box(w / 2, h + 0.03, -0.06, w + 0.04, 0.1, 0.22, '#8f897c')
        })
      )
      slopes(k, f, [ring.map(([s, d]): [number, number, number] => [s, d, h])], 'metal:#6d7174')
    }
    room([[0, 0], [s0, 0], [s0, 4.08], [0, 4.08]], 2.6, [0])
    room([[-2.3, 4.1], [a, 4.1], [a, 12.9], [-2.3, 12.9]], 3.4, [0, 2, 3])
    room([[s1, 0], [18.96, 0], [18.9, 11.2], [s1, 11.2]], 3.5, [0])
    room([[a, far], [15.6, far], [15.6, 12.9], [a, 12.9]], 3.1, [2])
    return true
  },
}
export default model
