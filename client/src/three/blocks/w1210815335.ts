import type { Kit } from '../kit'
import {
  cottage,
  door,
  dormer,
  face,
  iron,
  lantern,
  lime,
  lower,
  pipe,
  sash,
  stack,
  trim,
} from './littleStMarysLane'

// Former Half Moon. The projecting silver crescent, black-faced ground
// floor, visible party wall, string and brick corbels survive conversion.
// https://www.geograph.org.uk/photo/492772
// https://www.geograph.org.uk/photo/7480224
// https://www.geograph.org.uk/photo/2740498
// https://capturingcambridge.org/museum-of-cambridge/museum-exhibit-stories/5-little-st-marys-lane/
// https://capturingcambridge.org/centre/little-st-marys-lane/5-little-st-marys-lane/
const black = 'enamel:#252326'
const brick = 'stock:#bca688'

function crescent(k: Kit, x: number, y: number) {
  k.box(x, y, 0.481, 0.096, 0.11, 1.007, iron)
  for (const [z, drop] of [
    [0.572, 0.473],
    [0.789, 0.372],
  ])
    k.rod(x, y, z, x, y - drop, z, 0.011, iron, 5)
  // Cut between two arcs in the vertical plane across the pavement.
  const arc = (i: number, r: number): [number, number, number] => {
    const angle = ((i / 8 - 1) * Math.PI) / 2
    return [x, y - 0.689 + 0.351 * Math.sin(angle), 0.898 - r * Math.cos(angle)]
  }
  for (let i = 0; i < 16; i++) {
    const a = arc(i, 0.383),
      b = arc(i + 1, 0.383),
      c = arc(i, 0.188),
      d = arc(i + 1, 0.188)
    if (i) k.tri(a, b, c, '#e0e0d8')
    if (i < 15) k.tri(b, d, c, '#e0e0d8')
  }
}

function bar(k: Kit, w: number) {
  const left = -w / 2,
    right = w / 2 - 1.013
  const mid = (left + right) / 2
  k.box(0, 1.554, 0.042, w, 3.274, 0.097, black)
  for (const s of [-1, 1]) {
    const u = mid + s * 1.182
    k.at(0, 0, 0.042, 0, () => sash(k, u, 1.89, 1.178, 1.695, 2))
    for (const dx of [-0.482, -0.241, 0, 0.241, 0.482])
      k.box(u + dx, 0.485, 0.104, 0.039, 0.933, 0.044, '#302e30')
    const post = s * (w / 2 - 0.102)
    k.box(post, 1.63, 0.114, 0.177, 3.199, 0.102, black)
    for (const [y, width, z] of [
      [2.781, 0.208, 0.169],
      [2.91, 0.234, 0.216],
      [3.156, 0.256, 0.268],
    ]) {
      k.box(post, y, 0.144, width, 0.188, z, black)
    }
  }
  k.at(mid, 0, 0.011, 0, () => door(k, 0, 0.814, 0.113, black, false, black))
  const sideDoor = w / 2 - 0.619
  door(k, sideDoor, 0.717, 0.123, 'enamel:#e6e0d2')
  for (const [x, width] of [
    [mid, 0.899],
    [sideDoor, 0.857],
  ]) {
    k.box(x, 2.469, 0.107, width, 0.561, 0.112, '#eee8d9')
    k.box(x, 2.469, 0.166, width - 0.091, 0.465, 0.04, 'glass:#3d413e')
  }
  k.box(0, 3.114, 0.116, w, 0.48, 0.178, black)
  k.box(0, 2.89, 0.13, w, 0.071, 0.233, '#383335')
  k.box(0, 3.381, 0.139, w + 0.025, 0.106, 0.32, '#393336')
  k.box(0, 3.469, 0.165, w + 0.084, 0.084, 0.351, black)
  k.box(right - 0.075, 1.38, 0.121, 0.147, 2.897, 0.067, black)
  lantern(k, right - 0.126, 1.911)
}

export default cottage({
  id: 'w1210815335',
  name: '5 Little St Mary’s Lane',
  view: [20.91, 308.39, 12.754, 307.154, 4.5],
  wall: brick,
  roof: 'slate:#787779',
  corners: [1, 0, 2, 6],
  pavement: 0.093,
  eaves: 9.983,
  rise: 2.315,
  backs: [[4, 3, 2]],
  backLights: 2,
  front(k, w, h) {
    lower(k, w, h, lime)
    bar(k, w)
    pipe(k, w / 2 - 0.077, h)
    pipe(k, -w / 2 + 0.054, h)
    crescent(k, 1.471, 5.746)
    sash(k, -0.061, 4.899, 1.384, 1.983, 2)
    for (const s of [-1, 1])
      k.box(-0.061 + s * 0.405, 6.038, 0.092, 0.826, 0.141, 0.171, trim, 0, 0, -s * 0.093)
    k.box(-0.061, 6.055, 0.126, 0.189, 0.231, 0.211, trim)
    k.box(0, 6.444, 0.072, w, 0.225, 0.161, black)
    k.box(0, 6.283, 0.113, w, 0.08, 0.239, black)
    sash(k, -0.046, 7.766, 1.357, 1.842, 2)
    for (let i = 0; i < 6; i++) {
      const x = ((i - 2.5) * (w - 0.421)) / 5
      for (let j = 0; j < 3; j++)
        k.box(x, h - 0.584 + j * 0.143, 0.071 + j * 0.042, 0.234 + 0.034 * j, 0.162, 0.154 + j * 0.062, black)
    }
    k.box(0, h - 0.159, 0.089, w, 0.235, 0.293, black)
    k.box(0, h - 0.019, 0.153, w + 0.117, 0.094, 0.378, iron)
    dormer(k, 0.072, h, 1.975, 'flat', 'slate:#787779')
    stack(k, -1.982, h, -2.996, 2.804, 3, 'stock:#c5a87a')
  },
  sides(k, p, h) {
    face(k, p[3], p[1], (w) => {
      sash(k, -w * 0.292, h - 1.83, 1.019, 1.63, 2)
    })
  },
})
