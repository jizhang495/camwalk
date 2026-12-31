import { counter, lining } from './displayJoinery'
import { adviceDesk, brochures } from './andrewDisplays'
import { bench } from './pettyCuryFittings'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { bankReturn } from './pettyCuryBoundary'

// https://www.nationwide.co.uk/branches/cambridge/26-27-petty-cury
// https://fmx.co.uk/wp-content/uploads/Cambridge-Petty-Cury.pdf#page=9
const stock = 'stock:#e9d2ad'
const blue = '#003494'
const white = '#fffefa'
const steel = 'metal:#bbc0bc'
const letter = { font: 'Arial, sans-serif', height: 1, weight: 900, border: false }

function mark(k: Kit, x: number, y: number, z: number, r: number) {
  const red = '#f53225'
  // The sun is cut away by the roof pitch.
  for (let i = 0; i < 15; i++) {
    const a = (i * Math.PI) / 12
    const b = ((i + 1) * Math.PI) / 12
    k.tri(
      [x, y, z],
      [x + r * Math.cos(a), y + r * Math.sin(a), z],
      [x + r * Math.cos(b), y + r * Math.sin(b), z],
      red
    )
  }
  k.tri([x, y - r * 0.63, z], [x + r * 1.29, y - r * 0.63, z], [x + r * 0.65, y, z], red)
  k.box(x + r * 0.65, y - r * 1.024, z - 0.009, r * 1.29, r * 0.8, 0.019, red)
}

function cashpoint(k: Kit, x: number) {
  const navy = '#092659'
  k.box(x, 1.348, 0.17, 0.932, 1.534, 0.17, navy)
  mark(k, x - 0.29, 1.915, 0.269, 0.043)
  k.sign(x + 0.059, 1.912, 0.269, 0.545, 0.125, 'nationwide', navy, white, 0, letter)
  k.box(x, 1.32, 0.26, 0.805, 1.023, 0.141, steel)
  k.box(x, 1.563, 0.33, 0.674, 0.326, 0.067, '#1c252b')
  k.box(x, 1.566, 0.37, 0.583, 0.214, 0.031, 'glass:#394559')
  k.box(x - 0.065, 1.235, 0.368, 0.445, 0.261, 0.039, '!#91afc1', -0.26)
  k.box(x + 0.294, 1.297, 0.362, 0.112, 0.076, 0.069, '!#50cc85')
  k.box(x, 1.004, 0.358, 0.398, 0.077, 0.06, '#222632')
  k.box(x, 0.915, 0.388, 0.757, 0.084, 0.236, steel)
}

function upper(k: Kit, w: number, h: number) {
  k.box(0, (h + 3.78) / 2, -0.286, w, h - 3.78, 0.68, stock)
  k.box(0, h, 0.024, w, 0.12, 0.269, steel)
  for (const x of [0.126 * w, 0.337 * w]) {
    for (const y of [6.016, 9.776]) {
      k.box(x, y, 0.206, 1.004, 2.338, 0.401, y > 8 ? 'glass:#859aa4' : 'glass:#756b65')
      for (const s of [-1, 1]) {
        k.box(x, y + s * 0.97, 0.224, 1.024, 0.498, 0.458, steel)
        k.box(x + s * 0.489, y, 0.422, 0.044, 1.554, 0.044, '#dbd9d5')
      }
      if (y < 8) {
        for (let i = 0; i < (x < 2 ? 9 : 3); i++)
          k.box(x + 0.414 - i * 0.1, y, 0.421, 0.083, 1.41, 0.02, '#ede4dc', 0, 0.28)
        k.box(x + 0.339, y, 0.446, 0.062, 1.441, 0.035, '#9c3040')
      }
    }
  }
  // Zinc canopy above the raised brick relief on the Boots side.
  const cx = -w * 0.268
  k.box(cx, 9.536, 0.367, 3.937, 0.137, 0.793, steel)
  for (let i = -3; i <= 3; i++) {
    k.box(cx + i * 0.553, 9.472, 0.405, 0.041, 0.144, 0.774, '#766d60')
    for (let j = 0; j < 5; j++) {
      const t = i * 2.4 + j * 1.7
      k.box(
        cx + i * 0.51,
        5.027 + j * 0.574 + 0.21 * Math.sin(t),
        0.09,
        0.615,
        0.121,
        0.086,
        stock,
        0,
        0,
        Math.sin(t) * 0.9
      )
    }
  }
}

function serviceHall(k: Kit) {
  // The stone return beside the entrance covers the mapped party wall.
  // A separate window seat sits in the part of the bank beyond it.
  k.at(-0.001, 0.067, 0.035, 0, () => {
    lining(k, 4.802, 2.582, 6.563, '#e4e1db', '#929aa0')
    k.box(0, 1.31, -6.468, 4.704, 2.599, 0.085, blue)
    mark(k, -1.142, 1.858, -6.379, 0.163)
    k.sign(0.226, 1.813, -6.384, 2.204, 0.429, 'nationwide', blue, white, 0, letter)
    k.at(-0.414, 0, -4.909, 0, () => counter(k, 3.258, '#c69667', white))
    k.at(-1.594, 0, -2.069, Math.PI / 2, () => adviceDesk(k, '#dab98d', '#285499'))
    k.at(1.79, 0, -1.122, -0.32, () => brochures(k, blue, '#e8593e'))
    k.box(2.303, 1.498, -3.349, 0.067, 1.194, 1.94, '#9f6847')
    for (let j = 0; j < 5; j++) {
      const u = -4.062 + j * 0.353
      k.box(
        2.259,
        1.622 - (j % 2) * 0.205,
        u,
        0.016,
        0.437,
        0.301,
        [white, '#ceca8c', '#a7cfe2'][j % 3],
        (j - 2) * 0.098
      )
    }
  })
  k.box(2.658, 1.321, 0.03, 0.541, 2.642, 0.126, '#dcdad3')
  k.at(3.728, 0.067, 0.042, 0, () => {
    lining(k, 1.701, 2.582, 3.426, '#dce7e9', '#929aa0')
    k.at(0.412, 0, -1.597, -Math.PI / 2, () => bench(k, '#2f5c9c'))
    k.box(0, 1.451, -3.321, 1.239, 1.472, 0.065, blue)
    mark(k, -0.034, 1.637, -3.25, 0.321)
    k.cyl(-0.328, 0.223, -1.199, 0.172, 0.203, 0.446, '#f5f0de', 12)
    k.cyl(-0.328, 0.438, -1.199, 0.363, 0.346, 0.056, '#c89861', 16)
    k.box(-0.346, 0.493, -1.185, 0.248, 0.054, 0.337, white, 0, 0.31)
  })
}

function branch(k: Kit, w: number) {
  serviceHall(k)
  k.box(1.129, 1.336, 0.072, 6.833, 2.649, 0.009, 'plateGlass:#a9bbc2')
  k.box(1.129, 0.041, 0.073, 6.833, 0.082, 0.195, steel)
  k.box(-w * 0.352, 1.33, 0.082, w * 0.236, 2.66, 0.082, 'glass:#89acab')
  cashpoint(k, -w * 0.348)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.164), 1.33, 0.106, 0.326, 2.66, 0.223, '#dcdad3')
    k.box(0.893 + s * 0.761, 1.33, 0.127, 0.093, 2.66, 0.157, '#434749')
    k.box(0.893 + s * 0.083, 1.11, 0.208, 0.044, 0.589, 0.061, steel)
    for (const y of [0.84, 1.39]) k.box(0.893 + s * 0.083, y, 0.149, 0.039, 0.035, 0.149, steel)
  }
  for (const y of [0.062, 2.551]) k.box(0.893, y, 0.16, 1.577, 0.104, 0.105, steel)
  k.box(0.893, 1.297, 0.141, 0.036, 2.537, 0.085, steel)
  for (const x of [-1.231, -0.497]) k.rod(x, 1.841, -0.141, x, 2.649, -0.141, 0.009, steel)
  k.box(-0.864, 1.276, -0.141, 0.917, 1.17, 0.073, '#163f58')
  k.sign(-0.864, 1.452, -0.088, 0.841, 0.146, 'Going, going,', '#163f58', white, 0, letter)
  k.sign(-0.864, 1.304, -0.088, 0.841, 0.151, 'nowhere.', '#163f58', '#ff6549', 0, letter)
  for (const y of [0.896, 1.516])
    for (let x = -2.144; x < 4.435; x += 0.103)
      k.cyl(x, y, 0.214, 0.027, 0.027, 0.013, '#bec9c8', 8, Math.PI / 2)
  k.box(0, 3.208, 0.14, w, 1.144, 0.287, blue)
  mark(k, -1.594, 3.266, 0.301, 0.223)
  k.sign(0.317, 3.212, 0.302, 3.227, 0.604, 'nationwide', blue, white, 0, letter)
  k.at(-w / 2 + 0.373, 3.196, 0.68, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.801, 0.781, 0.103, blue)
    for (const s of [-1, 1]) k.at(0, 0, 0.063 * s, s < 0 ? Math.PI : 0, () => mark(k, -0.02, 0.046, 0, 0.209))
  })
}

export default {
  id: 'w1211951043',
  shopOpenings: [{ from: [220.57, -141.44], to: [227.7, -144.01], span: [0.332, 0.993], head: 2.64 }],
  name: '26–27 Petty Cury · Nationwide',
  view: [224.21, -138.63, 225.15, -143.09, 3.28],
  wall: stock,
  roof: 'slate:#a9a6a3',
  facade(k, { w, h, z }) {
    if (z < -145) return false
    k.at(bankReturn / 2, 0, 0, 0, () => {
      upper(k, w + bankReturn, h)
      branch(k, w + bankReturn)
    })
    return true
  },
} satisfies BuildingDetail
