import type { Vec2 } from '../../geo'
import { pipe, plot } from '../regional/fitzroyParts'
import { cover, light, Roof, wall } from '../regional/fitzroySouthParts'
import { dormer, fronts, hanging, iron, lead, opening, pale, pane, sash, slates, solid, sooty, white } from '../regional/burleighParts'
import { marcJason, tokoko } from './burleighReturnDisplays'
import type { BuildingDetail } from './types'

// 48 and 49 Burleigh Street: two brick houses under one slate roof with a gabled
// dormer each. The left one was rebuilt in pale mixed bricks with two brown
// windows. The right one is sooty, with one wide window.
// https://www.geograph.org.uk/photo/7036314 (29 October 2021, left house, both dormers)
// https://www.geograph.org.uk/photo/6221764 (3 May 2019, both fronts)
// https://www.geograph.org.uk/photo/5997111 (28 August 2018, right shop)
// Heights follow the 2019 survey, which also shows wide flat dormers at the rear.
const eaves = 6.2,
  slope = 0.48,
  split = 4.1,
  head = 2.75,
  bronze = 'enamel:#51463f'

const model: BuildingDetail = {
  id: 'w1037936461',
  name: '48–49 Burleigh Street',
  view: [1082.9, -192.6, 1076.9, -186.4, 4.4],
  wall: pale,
  eaves,
  roofRise: 2.2,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 1, (p) => {
      const { w, ring: r, base } = p,
        m: Vec2 = [split, 0]
      const roof = new Roof(
        [
          { a: r[0], b: r[1], h: eaves, slope, out: 0.18 },
          { a: r[1], b: r[2], out: 0 },
          { a: r[2], b: r[3], h: eaves, slope, out: 0.14 },
          { a: r[3], b: r[0], out: 0.02 },
        ],
        slates
      )
      const top = cover([roof])
      roof.paint(k, iron, iron)
      dormer(k, { x: 2.1, w: 1.6, d: 0.55, eaves: 7.72, apex: 8.36, base: eaves, slope, frame: bronze })
      dormer(k, { x: 6.2, w: 1.6, d: 0.55, eaves: 7.72, apex: 8.36, base: eaves, slope, verge: iron })
      // Flat dormers over the rear wall.
      for (const [x, wide] of [[2.1, 3], [6, 3]]) {
        const d = r[2][1] - 0.5
        k.box(x, 7.02, -(d - 1.2), wide, 1.3, 2.4, lead)
        k.box(x, 7.7, -(d - 1.1), wide + 0.2, 0.1, 2.8, 'matte:#6b7074')
        k.box(x, 7.12, -d - 0.02, wide - 0.6, 0.8, 0.04, pane)
        for (const u of [-1, 0, 1]) k.box(x + (u * (wide - 0.7)) / 2, 7.12, -d - 0.04, 0.09, 0.9, 0.06, white)
        for (const y of [6.7, 7.54]) k.box(x, y, -d - 0.04, wide - 0.6, 0.08, 0.06, white)
      }
      wall(k, r[0], m, head, top, pale, [1.45, 2.95].map((x) => opening(x, 0.78, 4.12, 5.6, sash(bronze))))
      wall(k, m, r[1], head, top, sooty, [opening(1.35, 1.4, 4.05, 5.6, sash(white, undefined, 2))])
      k.box(split / 2, eaves - 0.16, 0.03, split - 0.1, 0.2, 0.06, white)
      wall(k, r[1], r[2], base, top, sooty)
      const back = light({ cols: 2, paint: white, jamb: sooty, glass: pane })
      wall(k, r[2], r[3], base, top, sooty, [...[2, 6].map((x) => opening(x, 1.2, 3.8, 5, back)), opening(4, 1.1, base + 0.2, base + 2.2, light({ paint: 'enamel:#5d5a55', glass: 'enamel:#5d5a55', jamb: sooty }))])
      wall(k, r[3], r[0], base, top, pale)

      // The noodle bar: window and door in brickwork, menus beside them.
      fronts(
        k,
        p,
        [
          {
            l: 0.8,
            r: 3.4,
            goods: 'clear',
            trim: bronze,
            clearDoor: true,
            door: [2.92, 0.92],
            board: {
              low: 2.62,
              high: 3.62,
              tint: '#1f1e20',
              text: 'ToKoKo',
              ink: '#f88449',
              at: [1.72, 3.225, 1.694, 0.61],
            },
            over: [0.7, 3.5],
          },
        ],
        head,
        pale,
        0,
        split
      )
      k.sign(2.711, 2.801, 0.129, 1.331, 0.156, 'noodle & sushi', 'transparent', '#ee8a60', 0, {
        border: false,
        height: 0.84,
      })
      for (const x of [0.5, 3.68]) {
        k.box(x, 1.55, 0.03, 0.3, 1.5, 0.05, iron)
        k.box(x, 1.55, 0.058, 0.24, 1.4, 0.012, 'enamel:#e6dfd6')
        for (let row = 0; row < 6; row++) {
          const y = 2.147 - 0.232 * row
          k.box(x, y, 0.069, 0.203, 0.042, 0.009, row % 2 ? bronze : '#a33927')
          k.box(x, y - 0.073, 0.069, 0.151, 0.018, 0.009, bronze)
        }
      }
      const slate = 'enamel:#5d6368'
      fronts(k, p, [
        { l: 4.45, r: 6.75, goods: 'clear', trim: slate, board: { low: 2.6, high: 3.42, tint: '#33373b' } },
        { l: 6.75, r: 7.95, goods: 'clear', trim: slate, clearDoor: true, door: [7.35, 1], board: { low: 2.62, high: 3.4, tint: '#33373b', text: 'MARC JASON', ink: '#c9cdd0', at: [6.2, 3.03, 2.6, 0.42], font: 'Georgia,serif' }, over: [6.75, 7.96], deep: 0.75 },
      ], head, slate, split, w)
      k.at(2.1, p.grade(2.92) + 0.031, -0.36, 0, () => tokoko(k))
      k.at(6.15, p.grade(7.35) + 0.031, -0.36, 0, () => marcJason(k))
      hanging(k, split + 0.05, 3.95, 0.62, 0.62, 'enamel:#232326')
      hanging(k, w - 0.15, 3.9, 0.7, 0.62, 'enamel:#26282b', 'MARC JASON', '#cfd2d4')
      pipe(k, split + 0.02, base, eaves - 0.12, 0.09, iron)
      k.box(split, 8.75, -4.7, 0.9, 1.1, 0.55, solid(sooty))
      for (const u of [-0.25, 0.25]) k.cyl(split + u, 9.45, -4.7, 0.11, 0.13, 0.36, 'matte:#b5623f', 8)
    })
    return true
  },
}
export default model
