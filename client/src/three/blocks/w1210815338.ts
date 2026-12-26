import type { Kit } from '../kit'
import { cottage, doorcase, dormer, gutter, iron, lantern, lower, sash, tile } from './littleStMarysLane'

// No. 2. The cream pargetting has small curls in the two large fields
// beside the windows and in the narrow band below the sills.
// https://www.cambridge2000.com/cambridge2000/html/2012/P51356184e.html
// https://www.geograph.org.uk/photo/7477226
const render = 'plaster:#f2e6cd'
function curl(k: Kit, x: number, y: number) {
  const point = (i: number, r: number): [number, number, number] => {
    const a = i * 0.786
    return [x + (r - 0.004 * i) * Math.cos(a), y + (r - 0.004 * i) * Math.sin(a), 0.033]
  }
  for (let i = 0; i < 8; i++) {
    const a = point(i, 0.116),
      b = point(i + 1, 0.116)
    k.tri(a, b, point(i, 0.089), 'plaster:#dfd1b9')
    k.tri(b, point(i + 1, 0.089), point(i, 0.089), 'plaster:#f7ebd2')
  }
}
export default cottage({
  id: 'w1210815338',
  name: '2 Little St Mary’s Lane',
  view: [27.079, 307.294, 24.826, 302.145, 3.035],
  wall: render,
  roof: tile,
  corners: [3, 4, 1, 0],
  pavement: 0.093,
  eaves: 5.655,
  rise: 2.747,
  backs: [[0, 1, 2]],
  backLights: 3,
  backBrick: 'stock:#d9bf9d',
  front(k, w, h) {
    lower(k, w, 2.589, 'stock:#e7cbab')
    k.box(0, 2.598, 0.046, w, 0.058, 0.094, '#867963')
    k.box(w / 2 - 0.072, 1.288, 0.048, 0.156, 2.674, 0.116, '#5c4939')
    doorcase(k, -w / 2 + 0.684, 'enamel:#eae0c9')
    lantern(k, -w / 2 + 1.456, 2.132)
    sash(k, 0.259, 1.478, 1.104, 1.624, 3)
    for (const x of [-0.749, 0.52]) sash(k, x, 4.055, 0.852, 1.488, 3)
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 2; j++) curl(k, s * (1.436 + 0.285 * j) - 0.063, 3.452 + i * 0.291)
    }
    for (let i = 0; i < 12; i++) curl(k, -1.711 + i * 0.302, 2.989)
    k.box(-0.055, 2.628, 0.077, w - 0.125, 0.024, 0.05, iron)
    gutter(k, w, h)
    dormer(k, -0.131, h, 1.436, 'flat')
  },
})
