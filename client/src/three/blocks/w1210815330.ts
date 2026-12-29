import type { Vec2 } from '../../geo'
import { arch, cottage, gutter, lower, pipe, rangeRoof, sash, trim } from './littleStMarysLane'
import {
  mansard,
  pairDoor,
  pairDormer,
  pairLight,
  pairStack,
  render,
  rise,
  tiles,
  whitewash,
} from './littleStMarysPair'

// No. 10. The rear wall of the street range meets the narrow outshot on
// the eastern boundary, on the line through the two corners of No. 11.
// https://commons.wikimedia.org/wiki/File:10-11_Little_St_Mary%27s_Lane,_Cambridge.jpg
// https://www.geograph.org.uk/photo/4076625
const corner: Vec2 = [-8.4204, 307.9245]
export default cottage({
  id: 'w1210815330',
  name: '10 Little St Mary’s Lane',
  view: [-3.23, 316.9, -8.864, 315.058, 2.925],
  wall: render,
  roof: tiles,
  corners: [1, 0, 2, corner],
  pavement: 0.18,
  eaves: 5.6,
  rise,
  mansard,
  backs: [[5, 4, 1]],
  front(k, w, h) {
    lower(k, w, 2.745, whitewash)
    k.box(0, 2.762, 0.024, w, 0.042, 0.052, trim)
    const x = w / 2 - 1.09
    arch(k, x, 2.384, 1.07, whitewash)
    pairDoor(k, x, 0.844, 0.275, false)
    sash(k, x, 4.737, 0.41, 0.753, 1)
    arch(k, -0.395, 2.358, 1.164, whitewash)
    pairLight(k, -0.395, 1.56, 1.082, 1.506, 'open', 4)
    pairLight(k, -0.395, 4.354, 1.123, 1.262, 'open', 1)
    pipe(k, w / 2 - 0.062, h, trim)
    gutter(k, w, h, undefined, '#51493e')
    pairDormer(k, -0.56, h, false)
    pairStack(k, 2.363, h, false)
  },
  sides(k, p, h) {
    rangeRoof(k, p, [3, corner, 4, 5], h, 0.734, 'slate:#99958f', render)
  },
})
