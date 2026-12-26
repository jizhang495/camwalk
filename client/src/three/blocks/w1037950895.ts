import type { Vec2 } from '../../geo'
import { backFront, plot, side } from '../regional/fitzroyParts'
import { cover, light, Roof, wall } from '../regional/fitzroySouthParts'
import { fronts, iron, opening, pane, range, render, sash, slates, solid } from '../regional/burleighParts'
import type { BuildingDetail } from './types'

// 21 Burleigh Street, an old house one room wide: white render, two sashes with
// black sills, and a long low range behind. It stands a metre in front of no. 23.
// https://www.geograph.org.uk/photo/919198 (12 August 2008, front and end wall)
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, round blue sign)
// Heights follow the 2019 survey. The rear is an estimate and the sign is blank.
const head = 2.75,
  eaves = 5.15,
  blue = 'enamel:#3f8fb4'

const model: BuildingDetail = {
  id: 'w1037950895',
  name: '21 Burleigh Street',
  view: [1047.8, -214.4, 1053.2, -220.7, 3.3],
  wall: render,
  eaves,
  roofRise: 1.4,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 3, (p) => {
      const { w, ring: r, base } = p
      const [a, b]: Vec2[] = [[4.45, 8], [0.12, 8]]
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
      wall(k, r[0], r[1], head, top, render, [1.2, 3.1].map((x) => opening(x, 0.8, 3.52, 4.82, sash('enamel:#f3f3f1', ''))))
      for (const x of [1.2, 3.1]) k.box(x, 3.44, 0.07, 1.02, 0.16, 0.2, iron)
      wall(k, r[1], a, base, top, render)
      wall(k, a, b, 3.1, top, render, [opening(2.2, 1.1, 3.4, 4.35, light({ cols: 2, paint: 'enamel:#f3f3f1', jamb: render, glass: pane }))])
      wall(k, b, r[0], base, top, render)
      fronts(
        k,
        p,
        [{ l: 0.4, r: 3.75, goods: 'prints', trim: 'enamel:#55524d', door: [2.75, 1.2], board: { low: 2.4, high: 3.12, tint: blue }, over: [0.12, 3.9], deep: 0.45 }],
        head,
        render
      )
      // Round sign on a bracket.
      k.box(3.95, 3.3, 0.5, 0.05, 0.05, 1, iron)
      k.cyl(3.95, 3.3, 0.72, 0.42, 0.42, 0.08, blue, 20, 0, 0, Math.PI / 2)
      range(k, { ring: [b, a, r[2], r[3]], low: base, top: 3.2, tint: 'gault:#a8916f', skip: [0] })
      side(k, r[2], r[3], (long) => backFront(k, long, base, 3.2, { every: 3.6 }))
      k.box(3.7, 6.9, -4.5, 0.6, 1.3, 0.9, solid('gault:#8d6f59'))
      for (const d of [4.25, 4.75]) k.cyl(3.7, 7.7, -d, 0.11, 0.13, 0.4, 'matte:#b5623f', 8)
    })
    return true
  },
}
export default model
