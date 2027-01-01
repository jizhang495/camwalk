import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flat, quad } from './ramanujanParts'
import { bayAt, cut } from './ramanujanPlan'
import { triangles } from './stEdmundsChapelStone'

// The photographs show unsignposted glazing. The restaurant in the architects'
// section is a proposal. Keep the commercial unit as a shell until occupation
// can be confirmed, with a floor, shallow service runs and doors to the back.
// https://www.bbcarchitects.co.uk/project/ramanujan-house-round-church-street/
// Rear walls and piers from the Bidwells letting plan, p. 3. The front
// follows the photographed recesses rather than the plan’s flush doors.
// https://www.bidwells.co.uk/properties/5-round-church-street-cambridge/340702/
const plaster = '#dfd8c7',
  slab = '#a69c8c',
  metal = 'matte:#595a54',
  liner = '#918974'
const floor = 0.154,
  deck = 3.11

/** Along Round Church Street from Park Street, with depth measured inwards. */
export function commercialUnit(k: Kit) {
  const [l, r] = bayAt(1)
  const rear: Vec2[] = [
    [25.568, 0.337],
    [25.568, 1.224],
    [27.56, 1.224],
    [27.56, 2.85],
    [26.88, 2.85],
    [26.88, 7.82],
    [25.72, 7.82],
    [25.72, 13.42],
    [11.55, 13.42],
    [11.55, 7.82],
    [10.22, 7.82],
    [10.22, 8.79],
    [4.96, 8.79],
    [4.96, 6.12],
    [0.122, 6.12],
  ]
  const ring: Vec2[] = [
    [0.122, 2.85],
    [cut.into + 0.09, 0.337],
    [l - 0.125, 0.337],
    [l - 0.125, 2.333],
    [r + 0.119, 2.333],
    [r + 0.119, 0.337],
    ...rear,
  ]
  for (const [a, b, c] of triangles(ring)) {
    const point = ([x, d]: Vec2, y: number): [number, number, number] => [x, y, -d]
    k.tri(point(a, floor), point(b, floor), point(c, floor), slab)
    k.tri(point(a, deck), point(c, deck), point(b, deck), plaster)
  }
  const high = deck - floor
  const wall = (x: number, d: number, w: number, depth: number) =>
    k.box(x, floor + high / 2, -d, w, high, depth, liner)
  wall(l - 0.127, 1.392, 0.169, 2.18)
  wall(r + 0.118, 1.392, 0.169, 2.18)
  wall((l + r) / 2, 2.372, r - l + 0.37, 0.153)
  for (let i = 1; i < rear.length; i++) {
    const [x, d] = rear[i - 1],
      [u, v] = rear[i]
    wall((x + u) / 2, (d + v) / 2, Math.abs(x - u) + 0.098, Math.abs(d - v) + 0.102)
  }
  wall(0.136, 5.544, 0.085, 1.188)
  // The chamfer is glazed for its first 1.88 m, with solid brick beyond.
  k.box(1.45, 1.598, -0.839, 1.193, high, 0.115, liner, 0, -1.012)
  k.box(0.178, 2.829, -3.814, 0.091, 0.522, 2.038, plaster)
  k.box(0.627, 2.829, -2.112, 1.693, 0.522, 0.117, plaster, 0, -1.012)
  // Shared lobby partition and the three duct risers at the back.
  wall(5.57, 6.122, 1.23, 0.132)
  for (const x of [13.02, 16.5, 19.98]) {
    wall(x, 13.069, 2.587, 0.725)
    for (const side of [-1, 1]) {
      const cx = x + 0.606 * side
      flat(k, cx - 0.583, cx + 0.583, 0.247, 2.619, -12.67, metal)
      flat(k, cx - 0.557, cx + 0.557, 0.28, 2.587, -12.659, '#797b73')
    }
  }
  for (const [x, d] of [
    [5.69, -6.036],
    [11.017, -7.738],
  ]) {
    flat(k, x - 0.54, x + 0.54, 0.16, 2.387, d, metal)
    flat(k, x - 0.474, x + 0.474, 0.18, 2.292, d + 0.011, '#797b73')
    k.box(x + 0.349, 1.173, d + 0.04, 0.184, 0.032, 0.055, '#c5c1b5')
  }
  for (const x of [7.94, 14.84, 19.02, 23.18]) k.box(x, 1.63, -7.86, 0.48, 2.952, 0.341, slab)
  for (const d of [3.19, 6.87]) {
    k.box(16.467, 2.946, -d, 16.86, 0.227, 0.473, '#afad9e')
    for (let i = 0; i < 4; i++) k.box(10.047 + i * 4.129, 2.819, -d, 1.519, 0.04, 0.109, '#e6e4d6')
  }
}

/** Through the central stair window only. The blue walls, lit timber rails
 * and steel uprights follow Richard Fraser's photograph for bb+c. The
 * number of steps and position of the return flights are estimates. */
export function glazedStair(k: Kit, l: number, r: number, z: number) {
  const brass = 'metal:#bba88c',
    blue = 'matte:#2f4356',
    oak = '#c18b58',
    m = (l + r) / 2
  k.box(m, 7.55, z - 3.51, 3.01, 8.33, 0.122, blue)
  for (const s of [-1, 1]) {
    k.box(m + 1.462 * s, 7.55, z - 1.781, 0.107, 8.33, 3.391, plaster)
    k.box(m + 1.128 * s, 7.55, z - 0.121, 0.71, 8.33, 0.12, plaster)
  }
  for (const [bottom, top] of [
    [3.4, 5.94],
    [6.61, 8.76],
    [9.38, 11.7],
  ]) {
    k.box(m, bottom - 0.069, z - 0.694, 2.84, 0.14, 1.208, slab)
    k.box(m, top + 0.055, z - 0.694, 2.84, 0.11, 1.208, plaster)
    const step = 0.258,
      rise = 0.168,
      start = m - 0.774,
      front = z - 1.4
    for (let j = 0; j < 7; j++) {
      const x = start + j * step,
        y = bottom + (j + 1) * rise
      k.box(x, y - 0.114, front - 0.523, step, 0.194, 1.067, slab)
      k.box(x - 0.015, y - 0.022, front - 0.514, step + 0.03, 0.043, 1.074, oak)
      k.rod(x, y, front, x, y + 0.909, front, 0.014, brass, 5)
    }
    k.box(m + 1.15, bottom + 7 * rise - 0.075, front - 0.521, 0.52, 0.144, 1.065, oak)
    k.rod(
      start,
      bottom + rise + 0.939,
      front,
      start + 6 * step,
      bottom + 7 * rise + 0.939,
      front,
      0.036,
      oak,
      7
    )
    k.rod(
      start,
      bottom + rise + 0.91,
      front,
      start + 6 * step,
      bottom + 7 * rise + 0.91,
      front,
      0.012,
      '!#fff0cf',
      5
    )
    for (let j = 0; j < 5; j++) {
      const x = m + (j - 2) * 0.414,
        y = bottom + 1.542 + (j % 2) * 0.239
      const tint = j % 2 ? 'matte:#455d6d' : 'matte:#40566b'
      quad(
        k,
        [x - 0.207, y, z - 3.438],
        [x, y - 0.298, z - 3.438],
        [x + 0.207, y, z - 3.438],
        [x, y + 0.298, z - 3.438],
        tint
      )
    }
  }
}
