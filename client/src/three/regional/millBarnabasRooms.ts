import { counter, lining } from '../blocks/displayJoinery'
import { framedPrint, mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { cornerRoom, tableForTwo, wineRack } from './millBarnabasFittings'
import { menuPanel, planter } from './millTenisonDisplays'
import { pendant, room, table } from './millTenisonShops'

const brass = 'metal:#c49953'
const cream = '#f4e6ca'
const steel = 'metal:#b2b9bd'
const charcoal = '#30292a'

// Dark tables, green upholstery and upright timber slats.
// https://cambridgefoodies.me.uk/2024/01/05/chaiiology-kings-of-the-tandoori-chaii/
// The spacing, copper tea boilers and counter layout are inferred.
export function chaiiology(k: Kit, h: number) {
  const leaf = '#3f6449'
  lining(k, 5.85, h, 6.5, '#dbc69e', '#ac8764')
  k.box(2.59, 0.235, -2.9, 0.55, 0.47, 4.66, leaf)
  for (let i = 0; i < 10; i++) {
    k.box(2.786, 0.808, -0.8 - i * 0.465, 0.16, 0.68, 0.45, leaf)
  }
  for (let i = 0; i < 22; i++) {
    k.box(2.853, (h + 1.15) / 2, -0.52 - i * 0.232, 0.05, h - 1.15, 0.086, '#a66836')
  }
  for (const x of [-1.59, 1.48]) {
    for (const z of [-1.15, -2.67, -4.19]) {
      if (x < 0 && z < -4) continue
      table(k, x, z, charcoal, leaf)
      pendant(k, x, z, h, 0.75, brass)
      for (const s of [-1, 1]) {
        k.cyl(x + s * 0.185, 0.829, z, 0.062, 0.043, 0.118, '#cd7743', 8)
        k.cyl(x + s * 0.185, 0.89, z, 0.055, 0.055, 0.005, '#c09363', 8)
      }
    }
  }
  // Potted plants on a low ledge at the front window.
  k.box(-1.75, 0.4, -0.29, 1.81, 0.063, 0.27, '#ab7348')
  for (let i = 0; i < 3; i++) planter(k, -2.3 + i * 0.53, 0.432, -0.28, 0.104, i + 1, i === 1 ? 0.33 : 0)
  k.at(-1, 0, -4.87, 0, () => counter(k, 3.15, leaf, '#493735'))
  for (const x of [-2.1, -1.53]) {
    k.cyl(x, 1.008, -4.86, 0.173, 0.173, 0.136, charcoal, 10)
    k.cyl(x, 1.32, -4.86, 0.199, 0.199, 0.49, 'metal:#cb8247', 10)
    k.cyl(x, 1.605, -4.86, 0.066, 0.21, 0.08, brass, 10)
    k.cyl(x, 1.666, -4.86, 0.034, 0.034, 0.042, charcoal, 6)
    k.box(x, 1.165, -4.622, 0.04, 0.035, 0.1, brass)
    k.box(x, 1.154, -4.577, 0.04, 0.092, 0.038, charcoal)
  }
  for (let j = 0; j < 3; j++)
    k.cyl(-1.09 + j * 0.143, 1.087, -4.82, 0.055, 0.04, 0.294, j === 1 ? cream : '#ba5732', 8)
  for (let i = 0; i < 3; i++) menuPanel(k, -2.02 + i * 0.95, 1.96, -6.425, 0.87, '#c57135')
}

// Golden Stitches. Place a sewing station behind the display alongside
// the rail of garments. Thread colours and equipment are estimates.
// https://www.goldenstitchescambridge.co.uk/contact-us/
export function goldenStitches(k: Kit) {
  const cloth = ['#263848', '#a93933', '#c49159', '#5b6762', '#e5b799', '#f1e3d3', '#805365']
  lining(k, 4.9, 2.66, 5.92, '#e9dac7', '#997150')
  k.box(-1.41, 0.199, -0.36, 1.73, 0.398, 0.65, '#bc9b73')
  k.at(0, 0, -0.57, 0, () => {
    mannequin(k, -1.83, cloth[0], false, 0.398)
    mannequin(k, -1.03, cloth[1], true, 0.398)
  })
  for (const z of [-1.18, -4.45]) k.box(-2.112, 1, z, 0.036, 2, 0.036, steel)
  k.box(-2.112, 1.984, -2.82, 0.035, 0.036, 3.34, steel)
  for (let i = 0; i < 13; i++) {
    const z = -1.38 - i * 0.236
    const length = 0.83 + ((i * 7) % 5) * 0.132
    k.box(-2.11, 1.908, z, 0.021, 0.152, 0.021, brass)
    k.box(-2.11, 1.84 - length / 2, z, 0.43, length, 0.159, cloth[(i * 3) % cloth.length], 0, 0.127)
  }
  // Thread samples over the window worktop and a contrasting fabric roll.
  k.box(1.86, 1.459, -1.109, 0.857, 1.004, 0.072, '#634635')
  for (let j = 0; j < 5; j++) {
    const y = 1.026 + 0.183 * j
    k.box(1.86, y, -0.998, 0.84, 0.029, 0.15, '#a67854')
    for (let i = 0; i < 6; i++) {
      k.cyl(1.53 + i * 0.13, y + 0.08, -0.994, 0.04, 0.052, 0.13, cloth[(i + 3 * j) % cloth.length], 7)
    }
  }
  k.box(1.444, 0.421, -0.56, 1.643, 0.842, 0.63, '#9c6b48')
  k.box(1.444, 0.875, -0.56, 1.73, 0.066, 0.75, '#e2cc9d')
  k.box(1.017, 0.92, -0.54, 0.69, 0.024, 0.55, cloth[3])
  k.box(1.212, 1.084, -0.54, 0.154, 0.304, 0.172, cream)
  k.box(1.013, 1.229, -0.54, 0.555, 0.124, 0.172, cream)
  k.box(0.794, 1.126, -0.54, 0.117, 0.147, 0.153, cream)
  k.box(0.794, 0.994, -0.54, 0.015, 0.134, 0.013, steel)
  k.cyl(1.118, 1.34, -0.54, 0.033, 0.033, 0.098, cloth[1], 7)
  k.cyl(1.79, 0.986, -0.443, 0.078, 0.078, 0.52, cloth[6], 10, 0, 0, Math.PI / 2)
  k.at(0.13, 0, -4.26, 0, () => counter(k, 2.69, '#8e4a3e', '#e0c694'))
  // Fabric bolts in the back rack.
  for (let i = 0; i < 11; i++) {
    const h = 1.23 + (i % 3) * 0.146
    k.cyl(-1.14 + 0.229 * i, h / 2, -5.604, 0.109, 0.109, h, cloth[i % cloth.length], 8)
  }
}

// The shared boundary with Golden Stitches angles into the dining room.
// Keep the front tables clear of the recess. The fit-out is estimated.
// https://www.thefork.com/restaurant/curry-queen-r850835
export function curryQueen(k: Kit, head: number) {
  const claret = '#822e31'
  room(k, { l: 0.13, r: 5.17, head, depth: 6.82, skew: 0.19, tint: '#c69162', floor: '#6f392e' })
  k.box(0.164, 0.57, -3.46, 0.065, 1.09, 6.65, '#543623')
  k.box(0.167, 1.15, -3.46, 0.077, 0.055, 6.65, brass)
  for (const [x, z] of [
    [3.46, -1.02],
    [3.14, -2.58],
    [2.85, -4.12],
    [1.14, -2.58],
    [1.14, -4.12],
  ]) {
    k.at(x, 0.025, z, 0, () => tableForTwo(k, claret, '#f8ebd7', '#aa2722'))
    k.cyl(x, 0.842, z + 0.171, 0.086, 0.052, 0.09, brass, 8)
    k.cyl(x, 0.889, z + 0.171, 0.071, 0.071, 0.008, '#c66a2e', 8)
    pendant(k, x, z, head, 0.69, claret)
  }
  for (const z of [-1.5, -3.8, -5.9]) {
    k.at(0.136, 0, z, Math.PI / 2, () => framedPrint(k, 0, 1.76, 0, 0.76, 0.964, 1))
  }
  k.at(2.275, 0.025, -5.504, 0, () => counter(k, 2.49, '#603e2d', '#2e2925'))
  k.at(2.275, 0.025, -6.67, 0, () => wineRack(k, 2.15, '#603e2d'))
  k.box(3.234, 0.826, -0.233, 3.23, 0.046, 0.218, '#9c754a')
  for (const [i, x] of [1.86, 3.222, 4.58].entries()) planter(k, x, 0.849, -0.227, 0.093, 2 + i)
}

// Former No. 112. Only the café use is assumed. Keep the existing cream
// and red returns and the unlabelled fascia. Stations start at the old
// square corner, before the 1.2 m splay was cut into either frontage.
// https://ratings.food.gov.uk/business/1960226
export function seafoodKitchen(k: Kit, h: number) {
  const marine = '#295662'
  cornerRoom(
    k,
    [
      [-1.29, 4.98],
      [-0.3, 1.16],
      [1.2, 0],
      [5.85, 0],
      [4.26, 7.28],
      [-1.29, 7.28],
    ],
    h,
    '#e9dfcb',
    '#b39670'
  )
  for (const [x, z, turn] of [
    [0.46, -3.11, 1.315],
    [2.59, -1.08, 0],
    [2.59, -3.11, 0],
    [0.1, -5.35, 1.315],
  ]) {
    k.at(x, 0, z, turn, () => {
      table(k, 0, 0, '#b48762', marine)
      for (const s of [-1, 1]) {
        k.cyl(s * 0.179, 0.803, 0, 0.117, 0.078, 0.066, cream, 8)
        k.cyl(s * 0.179, 0.839, 0, 0.103, 0.103, 0.006, '#b76939', 8)
      }
      pendant(k, 0, 0, h, 0.84, marine)
    })
  }
  k.at(2.9, 0, -5.28, 0, () => counter(k, 2.81, marine, cream))
  k.box(2.49, 0.991, -5.247, 1.64, 0.102, 0.495, steel)
  // Silver fish on ice with lemon slices alongside the till.
  for (let i = 0; i < 4; i++) {
    const x = 1.929 + i * 0.362
    k.at(x, 1.071, -5.26, -0.53, () => {
      k.ball(0, 0, 0, 0.076, 0.047, 0.149, '#879fa9')
      k.tri([-0.065, 0, -0.217], [0.065, 0, -0.217], [0, 0.01, -0.1], steel)
      k.cyl(0.117, 0, 0.102, 0.038, 0.038, 0.052, '#ebc64f', 7)
    })
  }
  k.box(2.49, 1.222, -4.983, 1.64, 0.432, 0.012, 'plateGlass:#adced6')
  k.box(2.49, 1.44, -4.983, 1.69, 0.026, 0.026, steel)
  for (const x of [1.67, 3.31]) k.box(x, 1.22, -4.983, 0.027, 0.426, 0.027, steel)
  menuPanel(k, 2.92, 1.893, -7.25, 1.45, marine)
  for (const x of [-0.44, 0.79]) framedPrint(k, x, 1.655, -7.275, 0.83, 1.02, 0)
}
