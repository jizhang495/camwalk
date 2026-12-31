import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { pendant } from './marketHillRooms'
import { clothesRail, foldedTable } from './marketStreetDisplays'
import { shoeWindow } from './roseCrescentShoes'
import { mannequin } from './shopDisplays'

// Petty Cury, street side of w1539808847–54. One room per lease, including
// the two-bay frontages. Only the public displays are modelled. The rear
// partitions leave storage behind them and clear the MINISO return.
type ShopRoom = (k: Kit, w: number, h: number) => void
const oak = 'weatheredOak:#bf9665'
const chalk = '#f7f1df'
const iron = '#29272a'
const jade = '#1a513e'
const sides = [-1, 1]
const quarter = Math.PI / 2
const plain = { border: false }

function room(k: Kit, w: number, h: number, d: number, wall: string, floor: string) {
  lining(k, w - 0.34, h, d, wall, floor)
  for (const s of sides) k.box(s * (w / 2 - 0.112), h / 2, -0.04, 0.144, h, 0.08, wall)
}

function bench(k: Kit, width: number, cloth: string) {
  k.box(0, 0.19, 0, width - 0.08, 0.38, 0.48, iron)
  k.box(0, 0.425, 0, width, 0.09, 0.547, cloth)
  k.box(0, 0.701, -0.263, width, 0.562, 0.084, cloth, -0.07)
}

const moss: ShopRoom = (k, w, h) => {
  room(k, w, h, 8.4, '#cfc4b5', 'weatheredOak:#92765b')
  const suits = ['#2e384b', '#52504e', '#a88f79', '#505c5a', '#29262a']
  for (const s of sides) {
    const x = s * 1.723
    k.box(x, 0.127, -0.708, 1.24, 0.254, 0.853, '#49362c')
    k.at(0, 0, -0.923, 0, () => mannequin(k, x, suits[1 + s], false, 0.254))
    for (const z of [-2.65, -5.4]) k.at(s * 2.07, 0, z, -s * quarter, () => clothesRail(k, 2.26, suits))
    k.at(s * 1.141, 0, -8.14, 0, () => shelves(k, 2.18, '#594538', suits))
  }
  k.at(-0.38, 0, -3.335, quarter, () => foldedTable(k, 1.77, 0.86, oak, [chalk, '#a7bdcc', '#697588']))
  k.at(0.46, 0, -6.772, 0, () => counter(k, 2.61, '#453931', oak))
}

// Three tester drums, white wave and blue island in the October 2025 view.
// https://www.geograph.org.uk/photo/8212149
const pureseoul: ShopRoom = (k, w, h) => {
  const blue = '#8296c4'
  const makeup = ['#cc8392', '#b4cadd', '#cba9d0', '#88b9af', '#fcdd9c', '#eeaf95']
  room(k, w, h, 8, '#e3edf5', '#d9d8d3')
  for (const s of sides) {
    k.at(s * 2.236, 0, -3.624, -s * quarter, () => shelves(k, 4.76, chalk, makeup, 5))
    k.box(s * 2.332, h / 2, -0.648, 0.126, h, 1.294, blue)
    k.box(s * 1.746, 0.094, -0.684, 1.436, 0.188, 1.189, '#a8bcdf')
  }
  for (const [i, y] of [1.192, 0.972, 0.746].entries()) {
    const x = -2.068 + 0.369 * i
    k.cyl(x, (y + 0.188) / 2, -0.691, 0.162, 0.162, y - 0.188, blue)
    k.cyl(x, y, -0.691, 0.167, 0.167, 0.036, chalk)
    for (let j = 0; j < 3; j++) {
      const u = x + (j - 1) * 0.081
      k.cyl(u, y + 0.106, -0.694, 0.034, 0.034, 0.176, makeup[i + j], 8)
      k.cyl(u, y + 0.214, -0.694, 0.024, 0.024, 0.04, chalk, 8)
    }
  }
  const wave = (t: number) => 1.232 + 0.744 * Math.cos(t * 7.22 - 0.69) + (0.5 - t) * 0.782
  for (let i = 0; i < 20; i++) {
    const x = -2.381 + i * 0.066
    k.rod(x, wave(i / 20), -0.163, x + 0.066, wave((i + 1) / 20), -0.163, 0.016, '!#fffafa', 5)
  }
  k.box(1.748, 0.377, -0.605, 1.291, 0.378, 0.761, blue)
  k.sign(1.748, 0.377, -0.219, 1.177, 0.188, 'K-뷰티 스토어', 'transparent', chalk, 0, plain)
  for (let i = 0; i < 6; i++) k.box(1.29 + i * 0.179, 0.71, -0.578, 0.131, 0.288, 0.147, makeup[i])
  k.box(0, 0.007, -0.966, 1.92, 0.014, 1.9, '#565054')
  k.cyl(0, 0.458, -3.7, 0.664, 0.664, 0.916, '#647eaf', 16)
  k.cyl(0, 0.937, -3.7, 0.69, 0.69, 0.042, chalk, 16)
  for (let i = 0; i < 6; i++) k.box((i - 2.5) * 0.167, 1.084, -3.7, 0.139, 0.252, 0.178, makeup[i])
  k.at(0, 0, -6.417, 0, () => counter(k, 3.04, blue, chalk))
  k.sign(0, 1.75, -7.93, 3.72, 0.611, 'pureseoul', blue, chalk, 0, plain)
}

// The left bay has the door. The right has two low tiers facing the street
// and a fitting area with a shoe wall running behind the upholstered seats.
const clarks: ShopRoom = (k, w, h) => {
  room(k, w, h, 8.296, '#e5dccd', 'weatheredOak:#bba788')
  const bay = w / 4
  for (const s of sides) {
    k.at(-bay + s * 1.72, 0, -0.23, 0, () => shoeWindow(k, 1.126))
    const x = bay + s * 1.15
    k.box(x, 0.266, -0.776, 2.28, 0.532, 0.85, iron)
    k.box(x, 0.541, -0.776, 2.286, 0.018, 0.866, '!#fff8e6')
    for (let i = 0; i < 4; i++) {
      const u = x + (i - 1.5) * 0.533
      const y = 0.987 + 0.147 * ((i + s + 1) % 3)
      k.box(u, (y + 0.55) / 2, -0.756, 0.518, y - 0.55, 0.447, '#ab2430')
      k.box(u, y + 0.014, -0.756, 0.521, 0.028, 0.455, chalk)
      k.box(u, y + 0.049, -0.756, 0.309, 0.042, 0.121, iron)
      k.box(u, y + 0.104, -0.756, 0.267, 0.088, 0.107, '#864b31', 0, 0, 0.167)
      k.cyl(u + 0.076, y + 0.185, -0.756, 0.059, 0.066, 0.199, '#864b31', 8)
    }
    k.at(2.37, 0, -3.7 + s * 1.146, s < 0 ? 0 : Math.PI, () => bench(k, 2.871, '#567578'))
  }
  k.sign(bay, 1.94, -1.151, 1.73, 0.493, 'SALE', '#a92e3f', chalk, 0, plain)
  for (let row = 0; row < 4; row++) {
    const y = 0.53 + row * 0.432
    k.box(0, y, -8.044, w - 0.6, 0.05, 0.283, oak)
    for (let i = -7; i <= 7; i++) {
      const x = i * 0.646
      k.box(x, y + 0.048, -8.04, 0.324, 0.046, 0.123, iron)
      k.box(x, y + 0.105, -8.04, 0.28, 0.09, 0.116, (i + row) % 2 ? '#925533' : chalk, 0, 0, 0.152)
    }
  }
  k.at(-2.225, 0, -6.387, 0, () => counter(k, 2.996, jade, oak))
  for (const s of sides)
    for (let i = 0; i < 5; i++)
      k.box(4.455 + s * 0.233, 0.086 + 0.172 * i, -1.17, 0.44, 0.165, 0.299, i % 2 ? jade : '#46766b')
}

const wingstop: ShopRoom = (k, w, h) => {
  room(k, w, h, 9.6, '#797572', '#786f63')
  for (const s of sides) {
    k.at(2.081 * s, 0, -3.26, -s * quarter, () => bench(k, 4.92, jade))
    for (const z of [-1.57, -3.24, -4.91]) {
      const x = s * 1.388
      k.box(x, 0.361, z, 0.086, 0.722, 0.086, iron)
      k.box(x, 0.748, z, 0.731, 0.052, 0.943, oak)
      k.box(x, 0.796, z, 0.411, 0.044, 0.307, jade)
      k.cyl(x, 0.875, z - 0.29, 0.061, 0.041, 0.202, chalk, 8)
      pendant(k, x, z, h, iron)
    }
  }
  k.at(0, 0, -7.553, 0, () => counter(k, 3.634, jade, 'metal:#b8bab6'))
  for (const [i, text] of ['WINGS', 'FLAVOURS', 'SIDES'].entries()) {
    const x = (i - 1) * 1.278
    k.box(x, 1.939, -9.469, 1.229, 0.872, 0.103, iron)
    k.sign(x, 2.2, -9.41, 1.014, 0.19, text, 'transparent', '#e9bc58', 0, plain)
    for (let j = 0; j < 5; j++) panel(k, x, 2.009 - j * 0.092, -9.41, 0.967, 0.022, chalk)
  }
}

// December 2022. Recessed lights over the counter on the left, baskets on
// the right, with chilled cases beyond. https://www.geograph.org.uk/photo/7373047
const oseyo: ShopRoom = (k, w, h) => {
  const stock = ['#b92624', '#e37a34', '#e6bc58', '#e7dbaf', '#637d48', '#53656e']
  room(k, w, h, 12.4, '#f2ede5', '#bcb5ad')
  for (const s of sides) {
    for (const z of [-4.807, -9.543])
      k.at(s * 2.216, 0, z, -s * quarter, () => shelves(k, 4.68, iron, stock, 5))
    k.at(s * 1.054, 0, -12.119, 0, () => shelves(k, 2.064, '#6f797e', stock))
    k.box(s * 1.052, 2.14, -11.971, 2.05, 0.039, 0.038, '!#e3f3ff')
    k.box(s * 0.442, 0.721, -5.197, 0.063, 1.442, 4.456, iron)
  }
  for (let i = 0; i < 3; i++) {
    k.box(0, 0.31 + i * 0.427, -5.204, 0.886, 0.048, 4.437, iron)
    for (let n = 0; n < 3; n++)
      k.box((n - 1) * 0.277, 0.49 + i * 0.427, -3.171, 0.259, 0.312, 0.28, stock[n + i])
  }
  for (let i = 0; i < 8; i++)
    k.box(1.695, 0.129 + i * 0.102, -0.966, 0.536, 0.129, 0.409, i % 2 ? '#2c4399' : '#374fa6')
  k.at(-1.612, 0, -0.971, 0, () => counter(k, 1.584, oak, chalk))
  k.box(-1.612, 0.753, -0.657, 1.559, 0.313, 0.068, chalk)
  k.box(-1.612, 0.598, -0.653, 1.543, 0.024, 0.089, '!#ffe3a7')
  k.sign(-1.612, 0.766, -0.616, 1.366, 0.144, 'KOREAN FOOD & CULTURE HUB', 'transparent', iron, 0, plain)
  for (const z of [-1.104, -1.988, -2.872]) {
    k.rod(-1.542, h, z, -1.542, 2.125, z, 0.01, iron, 5)
    k.ball(-1.542, 2.047, z, 0.096, 0.117, 0.096, '!#ffc87a')
  }
}

// Pale fluted counter and glazed circle beside the doors on 26 June 2021.
// https://www.geograph.org.uk/photo/6882035
const kineya: ShopRoom = (k, w, h) => {
  room(k, w, h, 9.62, '#d4bc9b', '#77635a')
  const bay = w / 4
  const x = -bay - 1.69
  k.box(x, 0.47, -0.665, 1.343, 0.94, 0.737, oak)
  for (let i = -7; i <= 7; i++) k.box(x + i * 0.088, 0.49, -0.288, 0.041, 0.9, 0.021, '#e4bd90')
  k.box(x, 0.982, -0.665, 1.409, 0.084, 0.761, chalk)
  // Lightly frosted band on the inside of the front light.
  for (let i = 0; i < 20; i++) {
    const a = (Math.PI * i) / 10
    k.box(
      x + 0.646 * Math.sin(a),
      1.501 + 0.646 * Math.cos(a),
      -0.012,
      0.219,
      0.107,
      0.011,
      'plateGlass:#e6e6d6',
      0,
      0,
      -a
    )
  }
  for (const z of [-1.335, -3.304, -5.273]) {
    for (const u of [1.34, 3.85]) {
      k.at(u, 0, z, 0, () => bistro(k, oak, iron))
      pendant(k, u, z, h, '#9a3c31')
    }
  }
  // Hot kitchen and noren above the serving pass.
  k.box(-2.24, 1.051, -8.798, 4.935, 0.331, 0.941, 'metal:#c3afa0')
  k.box(-2.24, 2.387, -8.798, 4.935, 0.497, 1.12, 'metal:#83766d')
  k.at(-1.84, 0, -6.757, 0, () => counter(k, 5.639, oak, chalk))
  for (let i = -2; i <= 2; i++) {
    const u = -2.35 + i * 0.902
    k.box(u, 2.116, -6.873, 0.878, 0.69, 0.026, iron)
    k.box(u, (2.461 + h) / 2, -6.874, 0.024, h - 2.461, 0.025, oak)
    k.cyl(u, 1.033, -6.63, 0.139, 0.083, 0.186, chalk, 8)
    k.cyl(u, 1.119, -6.63, 0.122, 0.125, 0.019, '#b76e38', 8)
  }
  k.sign(-2.35, 2.141, -6.851, 2.46, 0.272, 'KINEYA MUGIMARU', 'transparent', chalk, 0, plain)
}

// Stagger the trays on two levels under the sloping glass. Pale rice,
// salmon, tuna and nori read separately from the pavement.
function sushiCase(k: Kit, w: number) {
  k.box(0, 0.38, 0, w, 0.76, 0.729, oak)
  k.box(0, 0.958, -0.189, w, 0.39, 0.334, iron)
  k.box(0, 0.809, 0.158, w, 0.107, 0.358, iron)
  k.box(0, 1.276, -0.072, w, 0.028, 0.598, 'plateGlass:#dde6eb')
  k.box(0, 1.065, 0.313, w, 0.445, 0.012, 'plateGlass:#c4dce0', -0.384)
  for (const s of sides) k.box(s * (w / 2 - 0.012), 1.018, -0.254, 0.024, 0.523, 0.025, iron)
  const n = Math.floor((w - 0.06) / 0.302)
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * 0.302
    for (const s of sides) {
      const z = s * 0.162
      const y = s > 0 ? 0.876 : 1.166
      k.box(x, y, z, 0.268, 0.028, 0.186, '#654138')
      k.box(x, y + 0.036, z, 0.242, 0.044, 0.154, chalk)
      k.box(x, y + 0.071, z, 0.208, 0.025, 0.128, (i + s) % 3 ? '#ed8356' : '#9b3031')
      k.box(x, y + 0.085, z, 0.034, 0.011, 0.129, '#293b2b')
    }
  }
}

// The takeaway at 19 Petty Cury has a narrow lease. Its lunch boxes and
// hot bento are listed at https://www.thelionyard.co.uk/food-and-drink/sushinoya/
const sushinoya: ShopRoom = (k, w, h) => {
  const red = '#972e28'
  room(k, w, h, 10.1, '#f4dfc8', '#b29679')
  // A menu rail above the chiller, clear of the serving aisle. The three
  // illustrated specials and the timber lining behind the seats are estimates.
  const wall = w / 2 - 0.21
  k.at(-wall, 0, -2.413, quarter, () => {
    k.box(0, 1.493, 0.05, 3.97, 0.046, 0.101, oak)
    for (const [i, text] of ['SUSHI', 'BENTO', 'MATCHA'].entries()) {
      const x = (i - 1) * 1.235
      k.box(x, 1.965, 0.027, 1.124, 0.898, 0.054, iron)
      panel(k, x, 1.965, 0.057, 1.068, 0.842, chalk)
      k.sign(x, 2.229, 0.064, 0.871, 0.169, text, 'transparent', red, 0, plain)
      if (i === 2) {
        panel(k, x, 1.876, 0.063, 0.233, 0.329, '#88a069')
        panel(k, x, 2.052, 0.065, 0.276, 0.044, '#47613a')
        panel(k, x, 1.879, 0.067, 0.233, 0.089, '#ddd8ae')
      } else {
        panel(k, x, 1.821, 0.063, 0.794, 0.191, i ? red : iron)
        for (let j = -1; j <= 1; j++) panel(k, x + 0.233 * j, 1.963, 0.066, 0.206, 0.094, j ? '#e59765' : red)
      }
    }
  })
  k.at(wall, 0, -3.087, -quarter, () => {
    k.box(0, 0.657, 0.027, 5.842, 1.291, 0.054, oak)
    k.box(0, 1.301, 0.053, 5.864, 0.048, 0.106, '#77402e')
    for (let i = -11; i <= 11; i++) panel(k, i * 0.248, 0.656, 0.056, 0.013, 1.239, '#845738')
  })
  // Left-hand display swings back parallel to the queue.
  k.at(-1.738, 0, -0.738, 0, () => sushiCase(k, 1.34))
  k.at(-1.956, 0, -2.699, quarter, () => sushiCase(k, 3.046))
  k.at(2.061, 0, -2.241, -quarter, () => bench(k, 3.754, '#803629'))
  for (const z of [-0.916, -2.241, -3.566]) {
    k.box(1.414, 0.365, z, 0.097, 0.73, 0.097, iron)
    k.box(1.414, 0.76, z, 0.692, 0.06, 0.776, oak)
    k.box(1.423, 0.804, z, 0.264, 0.028, 0.2, iron)
    k.box(1.423, 0.846, z, 0.228, 0.056, 0.159, '#f69864')
    for (const u of [1.237, 1.261]) k.box(u, 0.796, z, 0.01, 0.012, 0.229, '#ad753f')
    pendant(k, 1.414, z, h, red)
  }
  // A long serving counter facing the aisle, with payment at the far end.
  k.at(-0.33, 0, -6.561, quarter, () => sushiCase(k, 3.388))
  k.at(-0.33, 0, -8.908, quarter, () => counter(k, 1.284, oak, iron))
  k.box(-1.981, 0.475, -7.297, 0.666, 0.95, 4.99, 'metal:#afaba8')
  k.box(-0.299, 1.216, -9.984, 4.21, 2.432, 0.076, '#744c34')
  k.sign(-0.299, 1.874, -9.936, 2.73, 0.474, 'SUSHINOYA', 'transparent', chalk, 0, plain)
  k.box(-0.86, 2.164, -4.86, 2.437, 0.398, 0.068, red)
  k.sign(-0.86, 2.164, -4.822, 2.158, 0.298, 'SUSHI   ·   BENTO', 'transparent', chalk, 0, plain)
  for (const x of [-1.944, 0.224]) k.box(x, (h + 2.363) / 2, -4.86, 0.014, h - 2.363, 0.014, iron)
}

// Keep the room behind the two existing cash machines opaque on each
// side. Only the central doors look straight through to the service desk.
const natwest: ShopRoom = (k, w, h) => {
  const purple = '#471769'
  room(k, w, h, 7.563, '#e8e2de', '#777078')
  for (const s of sides) {
    const width = w / 2 - 1.015
    k.box(s * (1 + width / 2), h / 2, -0.187, width, h, 0.062, purple)
    k.box(s * 1.014, h / 2, -0.504, 0.065, h, 0.658, '#e4dcd4')
    for (const z of [-1.104, -2.829, -4.554]) {
      k.cyl(0.829 * s, h - 0.047, z, 0.107, 0.107, 0.066, '!#fff4d9', 8)
    }
  }
  k.box(0, 0.008, -1.106, 1.924, 0.016, 2.146, '#41354a')
  k.at(-2.021, 0, -3.232, quarter, () => bench(k, 2.682, purple))
  k.at(1.576, 0, -2.365, -quarter, () => counter(k, 1.67, '#f7f1ed', oak))
  k.box(0, 1.293, -7.453, 4.753, 2.586, 0.075, purple)
  k.sign(0, 1.856, -7.398, 2.013, 0.427, 'NatWest', 'transparent', chalk, 0, plain)
  k.at(0, 0, -6.05, 0, () => counter(k, 3.176, '#d9b88b', chalk))
  for (const s of sides) {
    const x = s * 1.384
    k.box(x, 1.326, -6.047, 0.047, 0.772, 0.443, 'plateGlass:#b2c4c9')
    k.box(x, 1.326, -5.819, 0.052, 0.776, 0.016, 'metal:#887b82')
  }
}

export const pettyEastRooms: Partial<Record<string, ShopRoom>> = {
  'MOSS BROS.': moss,
  PURESEOUL: pureseoul,
  Clarks: clarks,
  WINGSTOP: wingstop,
  OSEYO: oseyo,
  KINEYA: kineya,
  SUSHINOYA: sushinoya,
  NatWest: natwest,
}
