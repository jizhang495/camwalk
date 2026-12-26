import type { Vec2 } from '../../geo'
import {
  arch,
  chalk,
  cottage,
  door,
  dormer,
  gutter,
  lime,
  lower,
  pipe,
  rangeRoof,
  sash,
  stack,
  tile,
  trim,
} from './littleStMarysLane'

// No. 10. The rear wall of the street range meets the narrow outshot on
// the eastern boundary, on the line through the two corners of No. 11.
// https://commons.wikimedia.org/wiki/File:10-11_Little_St_Mary%27s_Lane,_Cambridge.jpg
// https://www.geograph.org.uk/photo/4076625
const corner: Vec2 = [-8.4204, 307.9245]
export default cottage({
  id: 'w1210815330',
  name: '10 Little St Mary’s Lane',
  view: [-3.23, 316.9, -8.864, 315.058, 2.925],
  wall: chalk,
  roof: tile,
  corners: [1, 0, 2, corner],
  pavement: 0.18,
  eaves: 5.6,
  rise: 3.1,
  mansard: true,
  backs: [[5, 4, 1]],
  front(k, w, h) {
    lower(k, w, 2.745, lime)
    k.box(0, 2.762, 0.046, w, 0.058, 0.082, trim)
    const x = w / 2 - 0.791
    arch(k, x, 2.365, 1.07, lime)
    door(k, x, 0.844, 0.275, 'enamel:#173c4b')
    sash(k, x, 4.663, 0.448, 0.76, 1)
    arch(k, -0.537, 2.358, 1.192, lime)
    sash(k, -0.537, 1.56, 1.121, 1.506, 2)
    sash(k, -0.559, 4.164, 1.182, 1.36, 2)
    pipe(k, w / 2 - 0.062, h, trim)
    gutter(k, w, h)
    dormer(k, -0.57, h, 1.285, 'mansard')
    stack(k, 2.363, h, -3.725, 3.835, 3, 'stock:#a49473')
  },
  sides(k, p, h) {
    rangeRoof(k, p, [3, corner, 4, 5], h, 0.734, 'slate:#99958f', chalk)
  },
})
