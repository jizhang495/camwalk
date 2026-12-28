import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { planes } from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { fronts, gault, gaultArch } from '../regional/portugalDoors'
import { brick, crown, eaves, edge, hytheFront, leadFlat, plateTop, slope, tile } from '../regional/portugalHythe'
import { fronts as plan } from '../regional/portugalPlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Hythe House, 21 Portugal Place, the north-east end of the red-brick row. Its end
// wall is in brown gault brick with an orange quoin at the front.
// https://www.geograph.org.uk/photo/1012119 (Sebastian Ballard, 11 October 2008)
// The further white bay and dormer stand just before the change to gault brick.
// https://www.geograph.org.uk/photo/6224647 (John Sutton, 30 July 2019)
// The view past the Hawks' Club shows the arched doorway and the orange quoin.
// Windows on the obscured end wall and rear wing are estimates.
const end = 'stock:#d3cbba',
  wing = 8.2

const model: BuildingDetail = {
  id: 'w172401330',
  name: 'Hythe House, 21 Portugal Place',
  aliases: ['Hythe House'],
  view: [88.1, -636.6, 83, -634.9, 3.4],
  wall: brick,
  roof: tile,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 7) return false
    const base = k.scope !== 'building' ? -0.6 : -0.12
    along(k, p[2], p[3], (w) => {
      hytheFront(k, { w, base, b: plan.hythe21.bays[0], door: 4.45, paint: 'enamel:#2c3a33' })
      slope(k, 0, w)
      downpipe(k, 3.42, 0, eaves - 0.2, '#2a2c2b', 0.07)
      stack(k, 0.1, -3.2, 0.75, 1.9, 7.6, 10.4, brick, 4)
      stack(k, w - 0.45, -4.6, 0.75, 1.5, 7.6, 10.2, 'brick:#d19b80', 3)
    })
    along(k, p[3], p[4], (w) => {
      const lights = [
        { x: 3.1, sill: 1.35, w: 0.85, h: 1.4, lights: 2 as const },
        { x: 3.1, sill: 4.1, w: 0.85, h: 1.3, lights: 2 as const },
        { x: 5.7, sill: 4.1, w: 0.85, h: 1.3, lights: 2 as const },
      ]
      fronts(k, base, eaves, [{ l: 0, r: w, tint: end, head: gaultArch }], lights)
      const verge: Vec2[] = [
        [w, crown + 0.22],
        [edge, crown + 0.22],
        [0, plateTop + 0.22],
      ]
      plate(k, [[0, eaves], [w, eaves], ...verge], [], end)
      // Quoin of the front brick, a corbel under the eaves and a brick coping.
      k.box(0.17, (base + eaves) / 2, 0.005, 0.36, eaves - base, 0.03, brick)
      k.box(-0.1, eaves - 0.12, -0.1, 0.5, 0.36, 0.24, brick)
      for (let i = 1; i < verge.length; i++) {
        const [a, b] = [verge[i - 1], verge[i]],
          d = Math.hypot(b[0] - a[0], b[1] - a[1])
        k.at((a[0] + b[0]) / 2, 0, -0.11, 0, () => {
          k.box(0, (a[1] + b[1]) / 2 - 0.1, 0, d + 0.06, 0.24, 0.26, brick, 0, 0, Math.atan2(a[1] - b[1], a[0] - b[0]))
        })
      }
      downpipe(k, w - 0.3, 0, crown, '#2a2c2b', 0.07)
    })
    along(k, p[1], p[2], (w) =>
      plate(k, [[0, base], [w, base], [w, plateTop], [w - edge, crown], [0, crown]], [], brick)
    )
    const flat = (ring: Vec2[], y: number) => planes(k, [ring.map(([x, z]) => [x, y, z])], leadFlat)
    // The flat roof starts behind the slope of the front.
    const u: Vec2 = [(p[3][0] - p[2][0]) / 6, (p[3][1] - p[2][1]) / 6],
      behind = ([x, z]: Vec2): Vec2 => [x + u[1] * edge, z - u[0] * edge]
    flat([behind(p[2]), behind(p[3]), p[4], p[1]], crown)
    flat([p[0], p[1], p[4]], wing)
    flat([p[0], p[4], p[5], p[6]], wing)
    along(k, p[4], p[1], (w) => plate(k, [[0, wing - 0.4], [w, wing - 0.4], [w, crown], [0, crown]], [], gault))
    for (const [a, b, xs] of [
      [p[4], p[5], [2.2, 5.8]],
      [p[5], p[6], [2.2]],
      [p[6], p[0], [2, 5]],
      [p[0], p[1], []],
    ] as [Vec2, Vec2, number[]][])
      along(k, a, b, (w) => {
        fronts(
          k,
          base,
          wing,
          [{ l: 0, r: w, tint: gault, head: gaultArch }],
          xs.flatMap((x) => [1.2, 4, 6.35].map((sill) => ({ x, sill, w: 0.9, h: 1.3, lights: 2 as const })))
        )
        k.box(w / 2, wing + 0.02, -0.06, w, 0.1, 0.24, 'stone:#a9a294')
      })
    return true
  },
}
export default model
