import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archedDoor,
  at,
  black,
  cornice,
  doorOrders,
  flatDormer,
  footway,
  front,
  gault,
  gaultArch,
  grating,
  planes,
  roundRing,
  slate,
  wall,
  type Light,
} from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 31 Thompson's Lane, Grade II, list entry 1126059: a long gault house of about
// 1820 with solid black shutters, no two windows alike, now a hostel of
// Magdalene College.
// https://commons.wikimedia.org/wiki/File:31_Thompson%27s_Lane,_Cambridge.jpg (27 October 2021)
// https://www.geograph.org.uk/photo/4368661 (20 February 2015)
// Eaves and ridge follow the 2022 lidar surface. The yard side is an estimate.
const eaves = 7.85,
  ridge = 11.2,
  foot = 0.12

const model: BuildingDetail = {
  id: 'w1229099908',
  name: '31 Thompson’s Lane',
  view: [29.5, -633.2, 25.9, -638.3, 3.4],
  wall: gault,
  roof: slate,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const base = k.scope === 'building' ? -0.12 : -0.6
    along(k, p[0], p[1], (w) => {
      footway(k, w)
      const lights: Light[] = [
        { x: 1.6, sill: 1.7, w: 0.72, h: 1.85, lights: 2, shutters: 'solid', ledge: black },
        { x: 4.6, sill: 1.65, w: 1.6, h: 2.15, arch: 0.2, triple: true, shutters: 'solid', ledge: black },
        { x: 9.75, sill: 1.6, w: 1.08, h: 2.2, shutters: 'solid', ledge: black },
        { x: 13.4, sill: 1.55, w: 2, h: 2.4, arch: 0.26, triple: true, shutters: 'solid', ledge: black },
        { x: 17.6, sill: 1.5, w: 1.6, h: 2.4, frame: black, shutters: 'solid', ledge: black },
        { x: 1.75, sill: 5.35, w: 0.75, h: 1.6, lights: 2, frame: black, ledge: black },
        { x: 4.9, sill: 5.3, w: 1, h: 1.75, frame: black, ledge: black },
        { x: 7.5, sill: 5.3, w: 1.02, h: 1.8, frame: black, ledge: black },
        { x: 9.9, sill: 5.3, w: 1.02, h: 1.8, frame: black, ledge: black },
        { x: 11.75, sill: 5.3, w: 1.02, h: 1.8, frame: black, ledge: black, guard: true },
        { x: 13.55, sill: 5.3, w: 1.05, h: 1.8, frame: black, ledge: black, guard: true },
        { x: 17.5, sill: 5.05, w: 1.6, h: 2.1, frame: black, ledge: black },
      ]
      const x = 7.25,
        spring = 2.55
      const halves = [0.74, 0.52]
      front(k, w, base, eaves, gault, lights, gaultArch, [roundRing(x, foot + 0.12, halves[0] * 2, spring)])
      doorOrders(k, x, foot + 0.12, spring, halves, gault, gaultArch)
      archedDoor(k, x, foot + 0.12, 1.04, spring, -0.34)
      k.box(x, foot + 0.05, 0.12, 1.6, 0.17, 0.7, 'stone:#b9ae99')
      k.box(x - 1.02, 1.75, 0.03, 0.16, 0.42, 0.05, black)
      k.box(x + 1.02, 1.75, 0.03, 0.2, 0.5, 0.05, black)
      for (const [c, y, wide] of [
        [1.7, 0.32, 0.5],
        [4.6, 0.32, 0.6],
        [11.2, 0.36, 0.95],
        [16.8, 0.3, 1.3],
      ])
        grating(k, c, y, wide, 0.34)
      cornice(k, w, eaves)
      planes(
        k,
        [
          [at(0, eaves, -0.4), at(w, eaves, -0.4), at(w, ridge, 5.7), at(0, ridge, 5.7)],
          [at(0, ridge, 5.7), at(w, ridge, 5.7), at(w, 7.8, 11.25), at(0, 7.8, 11.45)],
        ],
        slate
      )
      k.box(w / 2, ridge + 0.02, -5.7, w, 0.1, 0.26, 'metal:#7f878d')
      for (const s of [1.9, 4.9, 7.9, 10.6, 13.4])
        flatDormer(k, s, 8.45, -0.75, 1.3, 1.35, 2.6, 'metal:#4b545b', 3)
      stack(k, 3.4, -4.4, 1.6, 0.75, 9.8, 12.9, gault, 5)
      stack(k, 6.5, -4.4, 1.3, 0.75, 9.8, 12.8, gault, 4)
      stack(k, w - 0.5, -4, 0.8, 1.9, 9, 12.9, gault, 5)
    })
    const end = (a: Vec2, b: Vec2, near: number) =>
      along(k, a, b, (w) =>
        plate(
          k,
          [
            [0, base],
            [w, base],
            [w, near < w / 2 ? 7.8 : eaves],
            [near, ridge],
            [0, near < w / 2 ? eaves : 7.8],
          ],
          [],
          gault
        )
      )
    end(p[1], p[2], 5.7)
    end(p[3], p[0], 11.3 - 5.7)
    wall(
      k,
      p[2],
      p[3],
      base,
      7.85,
      gault,
      [2, 5.4, 9, 12.6, 16.4].flatMap((x) => [1.5, 5.2].map((sill): Light => ({ x, sill, w: 1, h: 1.75 })))
    )
    return true
  },
}
export default model
