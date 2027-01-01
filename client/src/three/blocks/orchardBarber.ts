import type { Kit } from '../kit'
import { boards } from '../regional/unwinJoinery'
import { panel, type Point } from './botolphMasonry'
import { shelves } from './displayJoinery'

const black = '#282622'
const steel = 'metal:#babbb6'
const oak = 'weatheredOak:#a5764f'
const light = 'light:#fff5d9'

// The Fresha photograph looks from the window towards the two rear
// openings. The chairs face the boarded wall, beside hanging ring lamps.
// https://www.fresha.com/a/lewis-barbershop-cambridge-unit-6-unwin-square-hnzczjrk
function station(k: Kit, index: number) {
  const seat = '#91887a'
  panel(k, 0, 1.27, 0.024, 1.125, 2.079, black)
  panel(k, 0, 1.27, 0.031, 1.081, 2.046, 'glass:#aab1aa', 0.52, 1.12)
  k.box(0, 0.016, 0.976, 1.285, 0.032, 1.452, '#393735')
  k.cyl(0, 0.058, 0.976, 0.366, 0.388, 0.059, steel, 12)
  k.cyl(0, 0.126, 0.976, 0.114, 0.369, 0.109, black, 12)
  k.cyl(0, 0.319, 0.976, 0.078, 0.092, 0.314, steel, 8)
  k.box(0, 0.475, 0.975, 0.658, 0.096, 0.551, black)
  k.box(0, 0.548, 0.975, 0.611, 0.127, 0.541, seat)
  k.box(0, 0.807, 1.241, 0.561, 0.547, 0.191, seat, 0.127)
  k.box(0, 0.786, 1.336, 0.551, 0.492, 0.046, black, 0.127)
  k.box(0, 1.122, 1.286, 0.082, 0.21, 0.048, steel)
  k.box(0, 1.199, 1.256, 0.318, 0.171, 0.168, seat)
  for (const x of [-0.325, 0.325]) {
    k.box(x, 0.683, 0.986, 0.042, 0.273, 0.147, steel)
    k.box(x, 0.826, 0.949, 0.112, 0.076, 0.562, seat)
    k.rod(x, 0.482, 0.707, x, 0.233, 0.473, 0.018, black)
  }
  k.box(0, 0.223, 0.447, 0.67, 0.029, 0.171, steel)
  k.box(-0.763, 1.14, 0.114, 0.345, 0.039, 0.221, black)
  for (const [i, colour] of ['#508364', '#b95a41', '#eae2cb'].entries()) {
    const x = -0.859 + i * 0.096
    k.cyl(x, 1.226, 0.131, 0.033, 0.038, 0.14, colour, 6)
    k.cyl(x, 1.312, 0.131, 0.019, 0.022, 0.041, steel, 6)
  }
  k.rod(-0.641, 1.833, 0.054, -0.639, 2.342, 0.353, 0.019, black)
  // Open centre of the ring lamp, tipped towards the seat.
  const ring = (i: number): [number, number, number] => {
    const angle = (i * Math.PI) / 6
    return [-0.639 + 0.148 * Math.cos(angle), 2.133 + 0.126 * Math.sin(angle), 0.675 + 0.072 * Math.sin(angle)]
  }
  k.rod(-0.639, 2.342, 0.353, ...ring(9), 0.021, black)
  for (let j = 0; j < 12; j++) k.rod(...ring(j), ...ring(j + 1), 0.014, light, 5)
  const plant = 0.424 - index * 0.114
  k.cyl(plant, 2.628, 0.074, 0.089, 0.068, 0.144, '#e9e1ca', 7)
  for (const side of [-1, 0, 1])
    k.ball(plant + side * 0.062, 2.753, 0.074, 0.043, 0.109 - side * 0.018, 0.034, side ? '#627840' : '#3d5927')
}

function floor(k: Kit, w: number, d: number) {
  const n = Math.ceil(w / 0.227)
  const colours = ['#946d4e', '#a27b5b', '#936743', '#946e52', '#976f4a']
  k.box(0, -0.032, -d / 2, w, 0.058, d, '#523928')
  for (let i = 0; i < n; i++) {
    const x = (i * w) / n - w / 2
    const u = x + w / n - 0.003
    const a: Point = [x, 0, 0],
      b: Point = [u, 0, 0],
      c: Point = [u, 0, -d],
      f: Point = [x, 0, -d]
    const mat = 'weatheredOak:' + colours[i % colours.length]
    k.tri(a, b, c, mat, [
      [x, 0],
      [u, 0],
      [u, d],
    ])
    k.tri(a, c, f, mat, [
      [x, 0],
      [u, d],
      [x, d],
    ])
  }
}

export function barber(k: Kit, w: number) {
  const d = 10.53
  const paint = 'render:#ede5dc'
  floor(k, w, d)
  k.box(0, 3.178, -d / 2, w, 0.093, d, black)
  for (const side of [-1, 1]) k.box(side * (w / 2 - 0.03), 1.575, -d / 2, 0.06, 3.15, d, paint)
  k.box(0, 1.575, -d, w, 3.15, 0.075, paint)
  k.at(w / 2 - 0.074, 0, 0, -Math.PI / 2, () => {
    boards(k, -d / 2, d, 0, 2.547)
    k.box(-d / 2, 2.534, 0.069, d, 0.059, 0.169, oak)
    for (let i = 0; i < 4; i++) k.at(-3.317 - i * 1.942, 0, 0, 0, () => station(k, i))
    // Short waiting bench just inside the front glass.
    k.box(-1.028, 0.37, 0.295, 1.56, 0.076, 0.55, oak)
    for (const x of [-1.73, -0.336]) k.box(x, 0.176, 0.291, 0.082, 0.352, 0.456, black)
    for (const x of [-1.415, -0.644]) k.box(x, 0.477, 0.299, 0.754, 0.156, 0.523, '#b4592f')
  })
  for (const z of [-2.313, -5.59, -8.653]) {
    for (const x of [-1.466, 1.466]) k.box(x, 2.954, z, 0.037, 0.035, 1.574, light)
    for (const s of [-1, 1]) k.box(0, 2.954, z + s * 0.78, 2.905, 0.035, 0.037, light)
  }
  for (const x of [-1.105, 0.411]) {
    panel(k, x, 1.111, -d + 0.051, 1.161, 2.222, oak)
    panel(k, x, 1.041, -d + 0.065, 0.931, 2.082, '#493023')
  }
  k.at(0.411, 0, -d + 0.265, 0, () =>
    shelves(k, 0.877, '#70553b', ['#724333', '#be8d56', '#463024', '#836f54'], 5)
  )
  k.box(-1.105, 2.58, -d + 0.164, 1.254, 0.304, 0.26, '#f5eee6')
  panel(k, -1.105, 2.501, -d + 0.301, 1.124, 0.052, '#968e85')
}
