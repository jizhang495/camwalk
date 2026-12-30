import type { Kit } from '../kit'
import { dressForm } from './displayForms'
import { counter } from './displayJoinery'
import { glazedEntrance } from './shopDisplays'
import { splayedRoom } from './sussexRooms'
import { boardsY, coatStand, knitTable, pendant } from './trinityOutfitters'

// Sidney House. The old Britannia photo supplies the grid, paired door,
// stone jambs and lower panels. Estimate the shop fittings for the present
// tenant. https://finisterre.com/pages/store-cambridge
const frame = '#412e29',
  navy = '#26393f',
  limestone = 'stone:#dcc29e'
const palette = ['#265364', '#c18238', '#335a4c', '#ebdcbc', '#38444e']
const title = { border: false, font: 'Arial, sans-serif', weight: 600, height: 0.76, tracking: 0.128 }

export function finisterreWindows(k: Kit, w: number, sidney: boolean) {
  k.box(w / 2, 4.02, 0.1, w, 1.03, 0.155, navy)
  k.sign(w / 2, 4.02, 0.183, w * 0.471, 0.586, 'FINISTERRE', 'transparent', '#faf5df', 0, title)
  k.box(w / 2, 0.223, 0.044, w, 0.582, 0.2, frame)
  for (const y of [0.492, 2.907, 3.483]) k.box(w / 2, y, 0.13, w, 0.097, 0.168, frame)
  for (let i = 0; i < 3; i++) {
    const x = ((i + 0.5) * w) / 3
    k.box(x, 1.99, 0.119, w / 3 - 0.086, 2.95, 0.006, 'plateGlass:#bed3d2')
    for (const s of [-1, 1]) {
      k.box(x + (s * w) / 18, 1.962, 0.136, 0.064, 2.973, 0.089, frame)
      k.box(x + (s * w) / 9, 0.286, 0.161, w / 9 - 0.096, 0.233, 0.056, '#625147')
    }
    k.box(x, 0.286, 0.161, w / 9 - 0.096, 0.233, 0.056, '#625147')
    k.box(x, 0.203, -0.305, w / 3 - 0.111, 0.302, 0.647, '#ae8154')
    k.box(x, 0.386, -0.285, w / 3 - 0.073, 0.062, 0.676, '#b79573')
    k.box(x, 3.458, -0.243, w / 3 - 0.495, 0.082, 0.106, 'light:#fce1bb')
    if (i === 1) {
      for (let j = 0; j < 3; j++)
        for (let t = 0; t < 3 + j; t++) {
          k.box(
            x + (j - 1) * 0.69,
            0.456 + t * 0.078,
            -0.229,
            0.503,
            0.076,
            0.37,
            palette[(t + j) % 5],
            0,
            t * 0.069
          )
        }
    } else {
      k.at(x, 0.417, -0.521, 0, () =>
        dressForm(k, 0, 0, palette[i + (sidney ? 1 : 0)], i ? 'breton' : 'jacket')
      )
    }
  }
}

export function finisterreDoor(k: Kit, w: number) {
  k.at(w / 2, 0, 0, 0, () => {
    for (const s of [-1, 1]) {
      const x = s * w * 0.389
      k.box(x, 1.817, 0.086, w * 0.223, 3.663, 0.234, limestone)
      k.box(x, 1.694, 0.207, w * 0.114, 2.799, 0.061, 'stone:#c4aa84')
      k.box(x, 1.694, 0.243, w * 0.091, 2.694, 0.018, limestone)
      k.box(x, 3.455, 0.093, w * 0.248, 0.193, 0.338, limestone)
      k.box(x, 0.163, 0.125, w * 0.243, 0.341, 0.308, limestone)
    }
    k.box(0, 3.119, 0.074, w * 0.558, 1.073, 0.184, navy)
    k.sign(0, 3.134, 0.172, w * 0.504, 0.257, 'FINISTERRE', 'transparent', '#f3e8da', 0, title)
    k.box(0, 2.508, 0.104, w * 0.562, 0.206, 0.137, frame)
    glazedEntrance(k, w * 0.56, 2.38, frame, true, true)
    for (const s of [-1, 1]) k.box(s * w * 0.14, 1.297, 0.132, 0.035, 2.054, 0.061, frame)
    for (const y of [0.612, 1.417, 1.851]) k.box(0, y, 0.136, w * 0.539, 0.036, 0.071, frame)
    k.box(0, 0.043, -0.133, w * 0.564, 0.071, 0.441, 'stone:#98897b')
    k.at(0, 0.14, 0, 0, () => finisterreRoom(k))
  })
}

// One floor for both streets. In chamfer space the frontage endpoints
// are the party corners at 1 Sussex Street and Waterstones respectively.
function finisterreRoom(k: Kit) {
  const h = 3.354
  splayedRoom(
    k,
    [
      [-9.7014, -6.1416],
      [-1.3844, 0],
      [1.3844, 0],
      [7.8912, -6.8517],
      [4.614, -9.463],
      [-8.32, -9.463],
    ],
    3,
    h,
    '#e4d5bf',
    '#ba9775'
  )
  k.box(0, 0.007, -0.772, 1.818, 0.014, 1.544, '#584e41')
  k.at(-1.034, 0, -7.788, 0, () => counter(k, 3.445, '#a87c56', navy))
  k.box(-1, 1.517, -9.33, 4.215, 3.034, 0.133, navy)
  k.sign(-1, 1.994, -9.257, 2.347, 0.36, 'FINISTERRE', 'transparent', '#f7eece', 0, title)
  for (const x of [-1.999, -1, 0]) pendant(k, x, -7.706, h, '#476f73')
  k.at(0, -boardsY, 0, 0, () => {
    for (const s of [-1, 1]) {
      knitTable(k, s * 2.317, -3.306, s * 0.292, palette)
      coatStand(k, s * 3.297, -6.069, s * 0.723, palette)
      coatStand(k, s * 5.098, -6.756, -s * 0.753, palette.slice().reverse())
    }
    for (const x of [-7.05, -5.102, 2.983]) coatStand(k, x, -9.067, 0, palette)
  })
  // A pair of bench seats by the centre tables.
  for (const x of [-2.064, 2.064]) {
    k.box(x, 0.402, -4.881, 1.594, 0.099, 0.544, '#9f754c')
    for (const s of [-1, 1]) k.box(x + s * 0.642, 0.176, -4.881, 0.059, 0.352, 0.469, navy)
  }
  for (const [z, span] of [
    [-2.761, 5.787],
    [-5.135, 10.642],
    [-8.127, 11.763],
  ]) {
    k.box(-0.514, h - 0.041, z, span, 0.08, 0.088, navy)
    for (let i = 0; i < 5; i++) {
      const x = -0.514 + span * (i - 2) * 0.219
      k.cyl(x, h - 0.161, z, 0.064, 0.087, 0.159, navy, 8)
      k.cyl(x, h - 0.246, z, 0.082, 0.082, 0.011, 'light:#ffefc8', 8)
    }
  }
}
