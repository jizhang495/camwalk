import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archedDoor,
  at,
  black,
  doorOrders,
  footway,
  front,
  gault,
  gaultArch,
  grating,
  halfRound,
  lining,
  planes,
  roundRing,
  shutters,
  slate,
  stone,
  wall,
  type Light,
} from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 30 Thompson's Lane, Grade II, list entry 1126058: the grandest house of the
// lane, about 1820, five bays of gault brick with the first-floor windows in
// round-headed recesses between bands of stone.
// https://commons.wikimedia.org/wiki/File:30_Thompson%27s_Lane,_Cambridge.jpg (27 October 2021)
// https://www.geograph.org.uk/photo/4368661 (20 February 2015)
// Parapet and roof follow the 2022 lidar surface. The yard side is an estimate.
const top = 9.6,
  foot = 0.14,
  bays = [2.4, 5.7, 9.4, 13.1, 16.4]

const model: BuildingDetail = {
  id: 'w1229099906',
  name: '30 Thompson’s Lane',
  view: [34.2, -649.6, 31, -656.3, 4],
  wall: gault,
  roof: slate,
  eaves: top,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 5) return false
    const base = k.scope === 'building' ? -0.12 : -0.6
    along(k, p[0], p[1], (w) => {
      // Flags to the kerb, as in the view of 2021. They end under the edge of the road.
      footway(k, w, 2.45)
      const ground = bays
        .filter((_, i) => i !== 2)
        .map((x): Light => ({ x, sill: 1.35, w: 1.12, h: 2.3, shutters: 'louvred' }))
      const spring = 7.35,
        r = 0.78,
        low = 4.86,
        x = 9.4,
        halves = [0.98, 0.7]
      const recess = bays.map((c) => roundRing(c, low, r * 2, spring))
      front(k, w, base, top, gault, ground, gaultArch, [
        ...recess,
        roundRing(x, foot + 0.3, halves[0] * 2, 2.55),
      ])
      bays.forEach((c, i) => {
        lining(k, recess[i], 0, -0.1, gault)
        halfRound(k, c, spring, r, 0.24, gaultArch)
        const o: Light = { x: r + 0.05, sill: 5.2, w: 1.04, h: 2 }
        k.at(c - r - 0.05, 0, -0.1, 0, () => front(k, r * 2 + 0.1, low - 0.05, spring + r + 0.05, gault, [o]))
        shutters(k, { ...o, x: c, shutters: 'louvred' })
      })
      // Stone bands, and imposts that join the arches.
      k.box(w / 2, 4.7, 0.02, w, 0.28, 0.08, stone)
      k.box(w / 2, 8.86, 0.03, w, 0.2, 0.1, stone)
      k.box(w / 2, top + 0.05, -0.1, w + 0.04, 0.1, 0.4, stone)
      const edges = [0, ...bays.flatMap((c) => [c - r, c + r]), w]
      for (let i = 0; i < edges.length; i += 2)
        k.box((edges[i] + edges[i + 1]) / 2, spring - 0.02, 0.012, edges[i + 1] - edges[i], 0.1, 0.05, stone)
      doorOrders(k, x, foot + 0.3, 2.55, halves, gault, gaultArch)
      for (const s of [-1, 1]) k.box(x + s * 1.02, 2.5, -0.02, 0.5, 0.2, 0.2, stone)
      archedDoor(k, x, foot + 0.3, 1.4, 2.55, -0.34)
      for (let i = 0; i < 3; i++)
        k.box(x, foot + 0.02 + i * 0.12, 0.3 - i * 0.2, 2.1 - i * 0.2, 0.13, 0.7, 'stone:#b9ae99')
      for (const c of [2.4, 5.7, 13.1, 16.4]) grating(k, c, 0.42, 0.42, 0.24)
      downpipe(k, w - 0.12, 0.15, top - 0.5, black, 0.09)

      // Slate roof behind the parapet, highest near the street.
      const e = top - 0.3
      const back = ([a, b]: Vec2, h: number): Point => {
        const [u, v] = [(p[1][0] - p[0][0]) / w, (p[1][1] - p[0][1]) / w]
        return [(a - p[0][0]) * u + (b - p[0][1]) * v, h, -((a - p[0][0]) * v - (b - p[0][1]) * u)]
      }
      const [b1, b2, b3, b4] = [1, 2, 3, 4].map((i) => back(p[i], 9.1))
      const [r0, r1] = [at(0.1, 11.85, 3.4), at(w - 0.1, 11.95, 3.4)]
      const [m0, m1] = [at(0.1, 11.05, 8.4), at(w - 0.6, 11.05, 8.4)]
      planes(
        k,
        [
          [at(0, e, 0.25), at(w, e, 0.25), r1, r0],
          [r0, r1, m1, m0],
          [m0, m1, b3, b4],
          [m1, b2, b3],
          [r1, b1, b2, m1],
        ],
        slate
      )
      stack(k, 0.55, -4.6, 0.8, 1.9, 9.6, 13, gault, 5)
      stack(k, w - 0.6, -3.6, 0.8, 1.7, 9.4, 13.1, gault, 5)
    })
    // The end walls stand above both neighbours.
    along(k, p[1], p[2], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, 9.1],
          [3.4, 11.94],
          [0.3, top],
          [0, top],
        ],
        [],
        gault
      )
    )
    along(k, p[4], p[0], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, top],
          [w - 0.3, top],
          [w - 3.4, 11.84],
          [w - 8.4, 11.04],
          [0, 9.1],
        ],
        [],
        gault
      )
    )
    wall(k, p[2], p[3], base, 9.15, gault, [
      { x: 2, sill: 1.4, w: 1, h: 1.7 },
      { x: 2, sill: 5.2, w: 1, h: 1.7 },
    ])
    wall(
      k,
      p[3],
      p[4],
      base,
      9.15,
      gault,
      [2.2, 5.8, 9.4, 13, 16.4].flatMap((x) => [1.4, 5.2].map((sill): Light => ({ x, sill, w: 1.05, h: 1.9 })))
    )
    return true
  },
}
export default model
