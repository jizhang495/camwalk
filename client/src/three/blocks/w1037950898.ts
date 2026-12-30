import { pipe, plot } from '../regional/fitzroyParts'
import { cover, light, Roof, wall } from '../regional/fitzroySouthParts'
import { fronts, hanging, iron, opening, pane, sash, slates, solid, sooty } from '../regional/burleighParts'
import { admiral } from './burleighWestDisplays'
import type { BuildingDetail } from './types'

// 50 Burleigh Street: sooty brick, three sashes with stone sills and a slate roof
// over a shop as wide as the house.
// https://www.geograph.org.uk/photo/5997111 (28 August 2018, shop and first floor)
// https://www.geograph.org.uk/photo/4312679 (30 October 2014, row of windows)
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, sign of the same tenant)
// Heights follow the 2019 survey. The rear is an estimate.
const eaves = 6.05,
  slope = 0.5,
  head = 2.75,
  navy = 'enamel:#2d3659'

const model: BuildingDetail = {
  id: 'w1037950898',
  name: '50 Burleigh Street',
  view: [1077.2, -198.2, 1071.2, -192, 3.8],
  wall: sooty,
  eaves,
  roofRise: 2.3,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 1, (p) => {
      const { w, ring: r, base } = p
      const roof = new Roof(
        [
          { a: r[0], b: r[1], h: eaves, slope, out: 0.16 },
          { a: r[1], b: r[2], out: 0.02 },
          { a: r[2], b: r[3], h: eaves, slope, out: 0.16 },
          { a: r[3], b: r[0], out: 0 },
        ],
        slates
      )
      const top = cover([roof])
      roof.paint(k, iron, iron)
      wall(k, r[0], r[1], head, top, sooty, [1.35, 3.8, 6.15].map((x) => opening(x, 0.85, 4.1, 5.6, sash('enamel:#eceae4'))))
      wall(k, r[1], r[2], base, top, sooty)
      const back = light({ cols: 2, paint: 'enamel:#e6e4de', jamb: sooty, glass: pane })
      wall(k, r[2], r[3], base, top, sooty, [opening(2, 1.1, 3.9, 5.1, back), opening(5.6, 1.1, 3.9, 5.1, back), opening(3.8, 1.1, base + 0.2, base + 2.2, light({ paint: 'enamel:#5d5a55', glass: 'enamel:#5d5a55', jamb: sooty }))])
      wall(k, r[3], r[0], base, top, sooty)
      fronts(
        k,
        p,
        [{ l: 0.4, r: w - 0.35, goods: 'clear', trim: 'enamel:#4b4f55', clearDoor: true, door: [5.2, 1.6], board: { low: 2.62, high: 3.68, tint: navy, text: 'ADMIRAL', ink: '#dcdfe3', at: [4.2, 3.28, 3.2, 0.6] }, over: [0.03, w - 0.03] }],
        head,
        'enamel:#3f4246'
      )
      k.at(w / 2, p.grade(5.2) + 0.035, -0.36, 0, () => admiral(k))
      k.box(w / 2, 2.72, 0.122, w - 0.1, 0.12, 0.012, 'enamel:#e2c33f')
      hanging(k, w - 0.35, 3.55, 0.75, 1.05, navy, 'ADMIRAL')
      k.box(w - 0.35, 3.12, 0.535, 0.08, 0.1, 0.72, 'enamel:#e2c33f')
      pipe(k, w - 0.12, 3.8, eaves - 0.2, 0.09, iron)
      k.box(w - 0.35, 8.55, -4.4, 0.5, 1.1, 1, solid(sooty))
      for (const d of [4.1, 4.6]) k.cyl(w - 0.35, 9.25, -d, 0.11, 0.13, 0.36, 'matte:#b5623f', 8)
    })
    return true
  },
}
export default model
