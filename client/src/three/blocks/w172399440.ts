import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { at, planes } from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { basket, lantern } from '../regional/mitreParts'
import {
  black,
  cage,
  fronts,
  gault,
  gaultArch,
  gutter,
  pink,
  sash,
  slate,
  stoop,
  streetName,
  trim,
  tub,
  yellow,
} from '../regional/portugalDoors'
import { fronts as plan, frontFrame, pinkFrom } from '../regional/portugalPlan'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import { spray } from './planting'
import type { BuildingDetail } from './types'

// 16 to 18 Portugal Place, Grade II, list entry 1126099, with the Hawks' Club. The
// early C19 No. 18 has three storeys of yellow gault brick with louvred shutters,
// 16 and 17 are two storeys in pale pink paint and turn the corner of the yard.
// https://commons.wikimedia.org/wiki/File:16-18_Portugal_Place,_Cambridge.jpg (31 October 2021)
// https://commons.wikimedia.org/wiki/File:16-18_Portugal_Place_from_north,_Cambridge.jpg (31 October 2021)
// https://www.geograph.org.uk/photo/5906321 (25 August 2018)
// https://www.geograph.org.uk/photo/4620769 (19 August 2015), the north end
// Openings are measured from the two photographs of 2021. The roofs follow the
// 2022 lidar surface. The yard side behind the houses is an estimate.
const high = 9.3,
  low = 6.02,
  crown = 10.3,
  ridge = 7.42,
  cement = 'plaster:#a9a69c',
  tall = plan.hawks.stoops[0].floor,
  floor = plan.hawks.stoops[1].floor,
  J = pinkFrom

const model: BuildingDetail = {
  id: 'w172399440',
  name: '16–18 Portugal Place',
  view: [81.9, -615.8, 86.2, -623.6, 3.2],
  wall: yellow,
  roof: slate,
  eaves: high,
  mass(k: Kit, site) {
    const p = site.points,
      lane = frontFrame(plan.hawks),
      yard = frontFrame(plan.yard)
    if (p.length !== 8 || !lane || !yard) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.6 : -0.12,
      level = foundationLevel(site),
      ground = (x: number, z = 0.6) => (inStreet ? walkHeight(...lane(x, z)) - level : 0),
      side = (x: number, z = 0.6) => (inStreet ? walkHeight(...yard(x, z)) - level : 0)
    const F = axes(p[6], p[7])
    along(k, p[6], p[7], (w) => {
      // No. 18: three bays with shutters on the ground floor.
      const bays = [1.45, 4.2, 6.75]
      fronts(
        k,
        base,
        high,
        [{ l: 0, r: J, tint: yellow, head: gaultArch }],
        [
          { x: bays[0], sill: 1.66, w: 1.02, h: 1.76 },
          { x: bays[2], sill: 1.66, w: 0.95, h: 1.76 },
          ...bays.map((x) => ({ x, sill: 4.62, w: 1, h: 1.7 })),
          ...bays.map((x) => ({ x, sill: 7.2, w: 0.98, h: 1.5 })),
        ],
        [{ x: bays[1], floor: tall, spring: 3.12, paint: 'enamel:#efeee9' }]
      )
      for (const x of [bays[0], bays[2]]) louvres(k, x, 1.66, 1, 1.76)
      stoop(k, plan.hawks.stoops[0], ground(3, 0.6), yellow)
      // Cellar light with a dark grille under the first window.
      k.box(1.5, 0.3, 0.012, 1, 0.5, 0.024, '#dcdad2')
      k.box(1.5, 0.28, 0.028, 0.86, 0.42, 0.016, 'glass:#2e3643')
      for (let i = 1; i < 7; i++) k.box(1.07 + i * 0.123, 0.28, 0.045, 0.014, 0.44, 0.014, black)
      k.box(6.75, ground(6.75) + 0.02, 0.32, 1, 0.05, 0.5, '#2c2f30')
      streetName(k, 1.12, 3.98, 1.36)
      downpipe(k, 0.12, ground(0), high - 0.12, '#e8e7e2', 0.08)
      downpipe(k, J - 0.14, ground(J), high - 0.12, '#e8e7e2', 0.08)
      k.box(J / 2, high - 0.03, 0.12, J + 0.1, 0.12, 0.14, '#e4e3dd')
      k.box(J / 2, high - 0.14, 0.03, J, 0.12, 0.08, '#d9d7cf')
      k.at(0.05, 0, 0, -0.5, () => lantern(k, 0, 3.62, 0.95, 1.15))

      // 16 and 17 in pink.
      fronts(
        k,
        base,
        low,
        [{ l: J, r: w, tint: pink }],
        [
          { x: J + 2.35, sill: 1.5, w: 0.88, h: 1.6 },
          { x: J + 7.2, sill: 1.5, w: 1.08, h: 1.68 },
          { x: J + 2.45, sill: 4.3, w: 0.88, h: 1.4, box: 'flowers' },
          { x: J + 4.7, sill: 4.3, w: 0.95, h: 1.45 },
          { x: J + 7.35, sill: 4.3, w: 1.05, h: 1.45 },
        ],
        [{ x: J + 4.85, floor, spring: 2.9, paint: 'enamel:#33254f' }]
      )
      stoop(k, plan.hawks.stoops[1], ground(J + 4.85, 0.85), pink)
      for (const c of plan.hawks.cages) cage(k, c, ground(c.x, 0.25))
      for (const s of [-1, 1]) basket(k, J + 4.85 + s * 0.8, 2.3, 0.36)
      lantern(k, J + 4.15, 2.78, 0.3, 0.7)
      eavesBoard(k, J, w + 0.1)
      downpipe(k, J + 0.12, ground(J), low - 0.1, '#dcc3b8', 0.07)
      // Ivy that climbs beside the steps.
      for (const [x, y, s] of [
        [J + 6.05, 0.55, 0.3],
        [J + 5.95, 0.95, 0.24],
        [J + 5.85, 1.35, 0.22],
        [J + 5.72, 1.75, 0.2],
      ])
        spray(k, x, y, 0.02, s)

      const [e, n, , s2, s3] = [p[5], p[4], p[3], p[2], p[1]].map(F.local),
        o = F.local(p[0]),
        t = 2.3 / e[1],
        slope = (d: number) => crown - (d - 2.3) * 0.32
      planes(
        k,
        [
          [at(0, high, -0.12), at(J + 0.05, high, -0.12), at(J + 0.05, crown, 2.3), at(e[0] * t, crown, 2.3)],
          [
            at(e[0] * t, crown, 2.3),
            at(J + 0.05, crown, 2.3),
            at(J + 0.05, slope(6.95), 6.95),
            at(4.78, slope(6.95), 6.95),
            at(n[0], slope(n[1]), n[1]),
            at(e[0], slope(e[1]), e[1]),
          ],
          // Hipped roof of 16 and 17, with a short ridge towards the yard.
          [at(J, low, -0.16), at(w + 0.16, low, -0.16), at(13.9, ridge, 3.45), at(J, ridge, 3.45)],
          [at(w + 0.16, low, -0.16), at(o[0] + 0.16, low, o[1]), at(13.9, ridge, 5.3), at(13.9, ridge, 3.45)],
          [at(J, low, 7.02), at(s2[0], low, 7.02), at(13.9, ridge, 5.3), at(13.9, ridge, 3.45), at(J, ridge, 3.45)],
          [at(s2[0], low, 7.02), at(s3[0], low, s3[1]), at(13.9, ridge, 5.3)],
          [at(s3[0], low, s3[1]), at(o[0] + 0.16, low, o[1]), at(13.9, ridge, 5.3)],
        ],
        slate
      )
      stack(k, J - 0.4, -4.1, 0.72, 1.9, 8.8, 12, 'stock:#a29a89', 4)
      stack(k, 12.6, -6.2, 1.5, 0.62, 5.6, 8.9, gault, 4)
    })
    // North end of No. 18: one window over another, with shutters below.
    along(k, p[5], p[6], (w) => {
      const x = 2.62
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, high],
          [w * (1 - 2.3 / 4.42), crown - 0.02],
          [0, crown - 2.12 * 0.32 - 0.02],
        ],
        [1.66, 4.62, 7.2].map((sill, i): Vec2[] => [
          [x - 0.5, sill],
          [x + 0.5, sill],
          [x + 0.5, sill + [1.76, 1.7, 1.5][i]],
          [x - 0.5, sill + [1.76, 1.7, 1.5][i]],
        ]),
        yellow
      )
      for (const [sill, h] of [
        [1.66, 1.76],
        [4.62, 1.7],
        [7.2, 1.5],
      ])
        sash(k, { x, sill, w: 1, h }, gaultArch)
      louvres(k, x, 1.66, 1, 1.76)
    })
    // The cement gable of No. 18 over the pink roof.
    along(k, F.map([J, 0]), F.map([J, 6.95]), (w) => {
      plate(
        k,
        [
          [0, 5.8],
          [w, 5.8],
          [w, crown - 4.65 * 0.32],
          [2.3, crown],
          [0, high],
        ],
        [],
        cement
      )
    })
    // Pink front to the yard.
    along(k, p[7], p[0], (w) => {
      fronts(
        k,
        base,
        low,
        [{ l: 0, r: w, tint: pink }],
        [
          { x: 2.2, sill: 1.5, w: 1.1, h: 1.7 },
          { x: 7.65, sill: 1.5, w: 0.95, h: 1.65 },
          { x: 2.2, sill: 4.3, w: 1.08, h: 1.45 },
          { x: 5.1, sill: 4.3, w: 0.95, h: 1.45 },
          { x: 7.5, sill: 4.3, w: 0.95, h: 1.45 },
        ],
        [{ x: 5.3, floor, spring: 2.9, paint: 'enamel:#3b2b38' }]
      )
      stoop(k, plan.yard.stoops[0], side(5.3, 0.85), pink)
      eavesBoard(k, -0.1, w)
      lantern(k, 6.2, 2.5, 0.42, 0.75)
      downpipe(k, 0.28, side(0), low - 0.1, '#dcc3b8', 0.07)
      k.box(0.36, 3.42, 0.07, 0.17, 0.44, 0.13, '#2b2d2f')
      for (const [x, z, size, y] of [
        [1.5, 0.3, 0.42, 0],
        [2.3, 0.34, 0.46, 0],
        [3.1, 0.36, 0.44, 0],
        [3.9, 0.32, 0.36, 0],
        [6.7, 0.3, 0.38, 0],
        [7.5, 0.32, 0.4, 0],
      ])
        tub(k, x, z, side(x, z) + y, size, '#6e4a37')
    })
    const slope = (d: number) => crown - (d - 2.3) * 0.32
    // Rear walls over the yards.
    along(k, p[4], p[5], (w) => {
      const [a, b] = [F.local(p[4])[1], F.local(p[5])[1]]
      plate(
        k,
        [
          [0, 6.5],
          [w, 6.5],
          [w, slope(b)],
          [0, slope(a)],
        ],
        [],
        yellow
      )
    })
    along(k, p[3], p[4], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, slope(4.78)],
          [0, slope(6.85)],
        ],
        [],
        yellow
      )
    )
    const [r, q] = [F.map([J, F.local(p[3])[1]]), p[2]]
    along(k, r, p[3], (w) =>
      fronts(
        k,
        base,
        slope(6.9),
        [{ l: 0, r: w, tint: yellow, head: gaultArch }],
        [4.4, 7].map((sill) => ({ x: w / 2, sill, w: 0.95, h: 1.4 }))
      )
    )
    along(k, q, r, (w) =>
      fronts(
        k,
        base,
        low,
        [{ l: 0, r: w, tint: gault, head: gaultArch }],
        [1.2, 3.6].map((x) => ({ x, sill: 4.1, w: 0.9, h: 1.3 }))
      )
    )
    for (const [a, b] of [
      [p[1], p[2]],
      [p[0], p[1]],
    ])
      along(k, a, b, (w) => fronts(k, base, low, [{ l: 0, r: w, tint: gault }], []))
    return true
  },
}
export default model

/** Reddish board and black gutter under the low roof. */
function eavesBoard(k: Kit, l: number, r: number) {
  k.box((l + r) / 2, low - 0.1, 0.07, r - l, 0.05, 0.16, 'matte:#94614a')
  gutter(k, l, r, low + 0.02, 0.2)
}

/** Pair of white shutters: louvres above, a sunk panel below. */
function louvres(k: Kit, x: number, sill: number, w: number, h: number) {
  for (const s of [-1, 1]) {
    const c = x + s * (w / 2 + 0.27),
      y = sill + h / 2
    for (const t of [-1, 1]) {
      k.box(c + t * 0.225, y, 0.045, 0.07, h + 0.08, 0.045, trim)
      k.box(c, y + t * (h / 2), 0.045, 0.4, 0.09, 0.045, trim)
    }
    k.box(c, y - 0.06, 0.045, 0.4, 0.09, 0.045, trim)
    k.box(c, y, 0.03, 0.42, h, 0.014, '#dedcd5')
    for (let i = 0; i < 8; i++) k.box(c, y + 0.06 + i * ((h / 2 - 0.12) / 8), 0.048, 0.39, 0.055, 0.012, trim, 0.5)
  }
}
