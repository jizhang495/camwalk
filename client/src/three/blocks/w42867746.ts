import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { retailPair } from './beehiveRetailPair'
import type { BuildingDetail } from './types'

// 10B, looking towards the railway. The upper promotional film visible in
// June 2019 has gone in the 2024 photograph. Model the clear panes instead.
// https://www.geograph.org.uk/photo/6221470
// https://www.geograph.org.uk/photo/7841794
// https://www.geograph.org.uk/photo/8199052
// Share an absolute eaves line at 11.50 m with 10A.
const h = 7.177

function board(k: Kit) {
  k.box(0, 0, 0, 5.73, 3.57, 0.214, 'enamel:#4ba849')
  k.sign(0, 0.43, 0.126, 4.85, 1.7, 'wren', 'transparent', '#f5f6f0', 0, {
    font: '"Arial Black",Arial,sans-serif',
    weight: 900,
    tracking: -0.065,
    height: 1.24,
    raised: true,
    border: false,
    pixelsPerMetre: 155,
  })
  k.sign(0, -0.84, 0.126, 3.72, 0.77, 'KITCHENS', 'transparent', '#f3f6e8', 0, {
    font: 'Arial',
    weight: 500,
    tracking: 0.105,
    height: 0.95,
    border: false,
    pixelsPerMetre: 155,
  })
}

// Four small kitchens, seen through the two windows either side of the doors.
// Shared casework proportions, different door finishes, splashbacks and islands.
function kitchen(k: Kit, j: number, w: number) {
  const steel = 'metal:#bdc3c5',
    black = 'enamel:#292d31'
  const door = ['#d8dbcf', '#658384', '', '#e3d8c3', '#666969'][j]
  const worktop = j === 0 || j === 3 ? 'stone:#696667' : 'stone:#eee6d4'
  const side = j < 2 ? -1 : 1
  const span = (w - 0.63) / 6
  panel(k, 0, 1.43, 0.017, w, 2.53, j === 1 ? '#d7c6ab' : '#a9aca7')
  k.box(0, 0.48, 0.38, w - 0.47, 0.87, 0.7, '#494b48')
  k.box(0, 0.954, 0.42, w - 0.35, 0.08, 0.84, worktop)
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * span
    if (i === (side === 1 ? 1 : 4)) {
      k.box(x, 0.52, 0.744, span - 0.026, 0.72, 0.065, black)
      panel(k, x, 0.84, 0.784, span - 0.04, 0.105, steel)
      k.box(x, 0.737, 0.821, span - 0.17, 0.036, 0.078, steel)
      k.box(x, 1.76, 0.36, span + 0.05, 0.11, 0.74, steel)
      k.box(x, 2.21, 0.19, 0.46, 0.84, 0.34, steel)
    } else {
      k.box(x, 0.526, 0.76, span - 0.025, 0.76, 0.054, door)
      k.box(x, 0.783, 0.808, 0.215, 0.026, 0.041, steel)
      if (i > 0 && i < 5) k.box(x, 2.09, 0.226, span - 0.018, 0.96, 0.43, door)
    }
  }
  const c = side * (j === 1 || j === 3 ? 0.75 : 1.12)
  k.box(c, 0.49, 1.795, 2.33, 0.835, 0.81, j === 1 || j === 3 ? '#b08b69' : door)
  k.box(c, 0.931, 1.79, 2.55, 0.074, 1.02, worktop)
  k.box(c, 0.971, 1.76, 0.73, 0.013, 0.43, steel)
  k.rod(c, 0.963, 1.48, c, 1.29, 1.48, 0.022, steel)
  k.rod(c, 1.29, 1.48, c, 1.29, 1.675, 0.022, steel)
  for (const s of [-1, 1]) {
    const x = c + s * 0.64
    k.rod(x, 3.1, 1.66, x, 2.18, 1.66, 0.012, black, 6)
    k.cyl(x, 2.11, 1.66, 0.065, 0.19, 0.205, j === 0 || j === 4 ? 'metal:#b58a5f' : black, 8)
  }
}

export default {
  id: 'w42867746',
  name: 'Wren Kitchens',
  aliases: ['Unit 10B Beehive Centre'],
  view: [1909.833, -347.616, 1939.15, -338.12, 3.95],
  eaves: h,
  roofRise: 2,
  mass: (k, site) => retailPair(k, site, h, '10B', board, kitchen),
} satisfies BuildingDetail
