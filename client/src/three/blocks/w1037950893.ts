import type { Vec2 } from '../../geo'
import { backFront, plot, side, type Plot } from '../regional/fitzroyParts'
import { apron, light, wall } from '../regional/fitzroySouthParts'
import { framed, fronts, iron, opening, orange, pane, range, white } from '../regional/burleighParts'
import { deluna } from './burleighCafes'
import { redCrossFashion } from './burleighCharity'
import { helens } from './burleighSalon'
import type { BuildingDetail } from './types'

// 24 to 26 Burleigh Street: three shops in orange brick between narrow black
// piers. The right one keeps its strip of high windows under a timber edge. The
// other two have been raised by one storey.
// https://www.geograph.org.uk/photo/1558146 (28 October 2009, all three, still one height)
// https://www.geograph.org.uk/photo/7036340 (29 October 2021, middle and right, new windows)
// The survey of 2019 shows 9.3 m over the two left shops and 6.2 m over the right one.
// No photograph of the added storey was found: its brick and windows continue
// those below. The rear is an estimate.
const ink = 'paintedStock:#33312f',
  split = 10.9,
  deep = 12,
  head = 3.05

const model: BuildingDetail = {
  id: 'w1037950893',
  name: '24–26 Burleigh Street',
  view: [1062.4, -201.8, 1067.9, -208.8, 4.6],
  wall: orange,
  eaves: 9.3,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 4) return false
    // Tarmac from the back of nos 13 to 26 to the middle of Burleigh Place.
    apron(
      k,
      'asphalt:#a5a29b',
      [[1055.7, -256.2], [1049.7, -249.5], [1052.3, -247], [1059.2, -253.8]],
      [[1055.7, -256.2], [1059.2, -253.8], [1059, -255.4], [1055.3, -258.8]],
      [[1070, -241.8], [1079.1, -233], [1079.5, -236.4], [1070.7, -244.6]],
      [[1079.1, -233], [1075, -228.8], [1086.7, -217.6], [1090.5, -226.2], [1079.5, -236.4]]
    )
    plot(k, site, 3, (p: Plot) => {
      const { w, ring: r, base } = p
      const [a, b, c]: Vec2[] = [[split, 0], [split, deep], [0.12, deep]],
        d: Vec2 = [w, deep]
      const lights = framed({ paint: white, edge: white, rim: 0.04 }),
        rear = [2, 5.4, 8.8].flatMap((x) => [opening(x, 1.4, 4.5, 5.7, lights), opening(x, 1.4, 7.2, 8.4, lights)])
      range(k, { ring: [r[0], a, b, c], low: (i) => (i === 0 ? head : i === 1 ? 6.2 : i === 2 ? 3.5 : base), top: 9.3, tint: orange, skip: [0], holes: { 2: rear } })
      wall(k, r[0], a, head, 9.3, orange, [1.35, 4.3, 6.8, 9.75].flatMap((x) => [opening(x, 0.95, 4.42, 5.72, lights), opening(x, 0.95, 7.15, 8.4, lights)]), iron)
      range(k, { ring: [a, r[1], d, b], low: (i) => (i === 2 ? 3.5 : base), top: 6.2, tint: orange, skip: [0, 3] })
      wall(k, a, r[1], head, 5.98, orange, [{ l: 0.4, r: 5.2, b: 5.36, t: 5.94, paint: light({ cols: 4, paint: white, jamb: orange, glass: pane, deep: 0.08 }) }])
      k.box((split + w) / 2, 6.1, 0.08, w - split - 0.3, 0.3, 0.26, 'matte:#8b867e')
      range(k, { ring: [c, b, d, r[2], r[3]], low: base, top: 3.6, tint: orange, skip: [0, 1] })

      // Black piers from the pavement to the roof.
      for (const [x, q, y] of [[0, 0.38, 9.3], [5.35, 5.73, 9.3], [split - 0.19, split + 0.19, 6.3], [w - 0.38, w, 6.3]]) k.box((x + q) / 2, (base + y) / 2 + 0.02, 0.01, q - x, y - base, 0.12, ink)
      const pearl = '#edeeed'
      fronts(
        k,
        p,
        [
          { l: 0.4, r: 5.33, goods: 'clear', clearDoor: true, trim: 'enamel:#3b3f43', door: [4.55, 1.1], board: { low: 2.78, high: 3.62, tint: pearl, text: 'Deluna Café', ink: '#276c70', at: [2.865, 3.2, 2.7, 0.493], font: 'Georgia,serif' } },
          { l: 5.75, r: split - 0.21, goods: 'clear', clearDoor: true, trim: 'enamel:#cfd1d0', door: [9.9, 1.1], board: { low: 2.78, high: 3.62, tint: pearl, text: 'Helen’s Hair & Nails', ink: '#664856', at: [8.23, 3.2, 3.758, 0.428] } },
          { l: split + 0.21, r: w - 0.4, goods: 'clear', clearDoor: true, trim: 'enamel:#d9d8d2', door: [12.95, 0.95], board: { low: 2.78, high: 3.62, tint: pearl, text: 'BritishRedCross', ink: '#26282a', at: [14.1, 3.2, 2, 0.36] } },
        ],
        head,
        ink
      )
      // Follow the black piers straight back from the three independent bays.
      // Lettering on the two left boards is an estimate.
      const cafe = p.grade(4.55) + 0.06, salon = p.grade(9.9) + 0.06, fashion = p.grade(12.95) + 0.06
      k.at(0.4, cafe, 0, 0, () => deluna(k, 2.806 - cafe))
      k.at(5.75, salon, 0, 0, () => helens(k, 2.806 - salon))
      k.at(split + 0.21, fashion, 0, 0, () => redCrossFashion(k, w - split - 0.61, 2.806 - fashion))
      for (const [u, v] of [[0.36, 0.12], [0.12, 0.36]]) k.box(12.8, 3.2, 0.13, u, v, 0.012, 'enamel:#d8232a')
      side(k, r[2], r[3], (long) => backFront(k, long, base, 3.6, { every: 3.2 }))
      k.box(4, 9.35, -7, 2, 1, 1.4, 'metal:#a4a8a8')
    })
    return true
  },
}
export default model
