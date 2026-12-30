import type { Vec2 } from '../../geo'
import { backFront, pipe, plot, side } from '../regional/fitzroyParts'
import { cover, light, Roof, wall } from '../regional/fitzroySouthParts'
import { framed, fronts, iron, opening, pane, range, render, slates, solid } from '../regional/burleighParts'
import { shangWei } from './burleighCafes'
import type { BuildingDetail } from './types'

// 21 Burleigh Street, an old house one room wide: white render, two sashes with
// black sills, and a long low range behind. It stands a metre in front of no. 23.
// https://www.geograph.org.uk/photo/919173 (12 August 2008, left return, recess and sashes)
// https://www.geograph.org.uk/photo/919198 (12 August 2008, front and end wall)
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, round blue sign)
// Heights follow the 2019 survey. The rear and the lettering on the 2024 board are estimates.
const head = 2.75,
  eaves = 5.15,
  blue = 'enamel:#3f8fb4',
  recess = 0.97

const model: BuildingDetail = {
  id: 'w1037950895',
  name: '21 Burleigh Street',
  view: [1049.5, -214.8, 1053.4, -220.8, 3.3],
  wall: render,
  eaves,
  roofRise: 1.4,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 3, (p) => {
      const { w, ring: r, base } = p
      const [a, b]: Vec2[] = [
        [4.45, 8],
        [0.12, 8],
      ]
      const roof = new Roof(
        [
          { a: r[0], b: r[1], h: eaves, slope: 0.33, out: 0.12 },
          { a: r[1], b: a, out: 0.06 },
          { a, b, h: 4.6, slope: 0.55, out: 0.15 },
          { a: b, b: r[0], out: 0.06 },
        ],
        slates
      )
      const top = cover([roof])
      roof.paint(k, iron, iron)
      const sashes = [1.2, 3.1]
      const upper = framed({
        cols: 2,
        rows: 2,
        meet: [1],
        edge: 'matte:#66605a',
        sill: iron,
        deep: 0.12,
        rim: 0.028,
      })
      wall(
        k,
        r[0],
        r[1],
        head,
        top,
        render,
        sashes.map((x) => opening(x, 0.81, 3.51, 4.82, upper))
      )
      for (const x of sashes) {
        k.box(x, 3.43, 0.065, 0.97, 0.17, 0.17, iron)
        for (const y of [3.346, 3.511]) k.box(x, y, 0.075, 1.025, 0.042, 0.219, iron)
        k.box(x, 4.842, 0.022, 0.922, 0.053, 0.074, iron)
      }
      pipe(k, 0.048, base, eaves - 0.057, 0.071, iron)
      wall(k, r[1], a, base, top, render)
      wall(k, a, b, 3.1, top, render, [
        opening(2.2, 1.1, 3.4, 4.35, light({ cols: 2, paint: 'enamel:#f3f3f1', jamb: render, glass: pane })),
      ])
      // The narrow door in the left return is visible beside Oxfam
      // in 919173. Its present finish is uncertain.
      wall(k, b, r[0], base, top, render)
      side(k, b, r[0], (length) => {
        const x = length - 0.635
        const low = p.grade(0)
        k.box(x, low + 1.033, 0.012, 0.67, 2.066, 0.03, iron)
        k.box(x, low + 1.164, 0.035, 0.568, 1.608, 0.021, 'glass:#384049')
        k.box(x, low + 0.922, 0.054, 0.6, 0.067, 0.031, iron)
        k.box(x - 0.243, low + 1.073, 0.075, 0.029, 0.236, 0.044, 'metal:#b6854e')
      })
      fronts(
        k,
        p,
        [
          {
            l: 0.4,
            r: 3.75,
            goods: 'clear',
            clearDoor: true,
            trim: render,
            door: [2.75, 1.2],
            board: { low: 2.4, high: 3.12, tint: blue, text: 'SHANG WEI', at: [2.032, 2.76, 2.323, 0.415] },
            over: [0.12, 3.9],
            deep: recess,
          },
        ],
        head,
        render
      )
      // Deep reveal between the white piers. The sill and plinth wrap
      // the display at the back of the recess, clear of the entrance.
      for (const [l, r] of [
        [0, 0.4],
        [3.75, w],
      ]) {
        const high = p.grade((l + r) / 2) + 0.122
        k.box((l + r) / 2, (base + high) / 2, -recess / 2, r - l + 0.042, high - base, recess + 0.05, iron)
      }
      const grade = Math.min(p.grade(0.4), p.grade(2.15))
      k.box(1.275, grade + 0.407, 0.31 - recess, 1.78, 0.067, 0.124, 'enamel:#412f27')
      k.box(1.275, grade + 0.058, 0.312 - recess, 1.75, 0.125, 0.042, iron)
      const foot = p.grade(2.75) + 0.076
      k.at(0, foot, 0.45 - recess, 0, () => shangWei(k, 2.421 - foot))
      // Round sign on a bracket.
      k.box(3.95, 3.3, 0.5, 0.05, 0.05, 1, iron)
      k.cyl(3.95, 3.3, 0.72, 0.42, 0.42, 0.08, blue, 20, 0, 0, Math.PI / 2)
      // White keyline on both faces. The artwork in the centre is indistinct.
      k.cyl(3.95, 3.3, 0.72, 0.37, 0.37, 0.087, render, 20, 0, 0, Math.PI / 2)
      k.cyl(3.95, 3.3, 0.72, 0.352, 0.352, 0.094, blue, 20, 0, 0, Math.PI / 2)
      range(k, { ring: [b, a, r[2], r[3]], low: base, top: 3.2, tint: 'gault:#a8916f', skip: [0] })
      side(k, r[2], r[3], (long) => backFront(k, long, base, 3.2, { every: 3.6 }))
      k.box(3.7, 6.9, -4.5, 0.6, 1.3, 0.9, solid('gault:#8d6f59'))
      for (const d of [4.25, 4.75]) k.cyl(3.7, 7.7, -d, 0.11, 0.13, 0.4, 'matte:#b5623f', 8)
    })
    return true
  },
}
export default model
