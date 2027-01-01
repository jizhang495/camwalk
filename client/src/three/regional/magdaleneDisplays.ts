import type { Kit } from '../kit'
import { counter, lining, shelves } from '../blocks/displayJoinery'
import { clothesRail, foldedTable } from '../blocks/marketStreetDisplays'
import { panel } from '../wallPanel'
import { disc } from './shopProps'

const ivory = '#f1ede3'
const black = '#201e20'
const steel = 'metal:#736b65'
const oak = 'weatheredOak:#ad794e'
const type = { border: false, weight: 500, height: 0.88, pixelsPerMetre: 430 }

// Display-only speakers and screens behind the glazing at No. 29.
// https://avc.digital/pages/cambridge-store
function speaker(k: Kit, x: number, base: number, z: number, h: number, colour: string) {
  const w = Math.min(0.28, h * 0.46)
  k.box(x, base + h / 2, z, w, h, w * 0.92, colour)
  for (const drop of [0.52, 1.5]) {
    const y = base + h - drop * w
    disc(k, x, y, z + w * 0.47, w * 0.385, '#424447', 13)
    disc(k, x, y, z + w * 0.48, w * 0.26, black, 13)
  }
  k.box(x, base + 0.019, z, w + 0.05, 0.038, w + 0.02, steel)
}

export function audioVisual(k: Kit) {
  k.sign(5.95, 2.72, 0.351, 5.49, 0.293, 'AUDIO VISUAL CONSULTANCY', 'transparent', black, 0, type)
  k.sign(11.54, 2.72, 0.35, 0.35, 0.204, '29', 'transparent', black, 0, type)
  k.box(5.91, 2.591, -0.047, 11.55, 0.244, 0.08, '#853229')
  // Black blade at the upper left and the narrow dark end strips of the display.
  k.box(0.86, 4.17, 0.348, 0.316, 0.539, 0.086, '#553a30')
  k.box(0.86, 4.269, 0.753, 0.04, 0.055, 0.779, black)
  k.box(0.86, 3.931, 0.904, 0.063, 0.527, 0.454, '#161627')
  for (const side of [-1, 1]) {
    k.sign(
      0.86 + side * 0.036,
      3.93,
      0.904,
      0.341,
      0.122,
      'AVC',
      'transparent',
      ivory,
      (side * Math.PI) / 2,
      type
    )
    for (let i = 0; i < 4; i++) {
      const x = 2.675 + side * 2.036,
        y = 0.875 + i * 0.428
      panel(k, x, y, -0.052, 0.423, 0.415, '#191827')
      disc(k, x, y, -0.048, 0.058, '#716b68', 11)
      disc(k, x, y, -0.045, 0.034, '#201e27', 10)
    }
  }
  for (let i = 0; i < 5; i++) panel(k, 6.872 + i * 0.603, 2.257, -0.043, 0.586, 0.152, '#392e29')
  k.at(5, 0.052, -0.114, 0, () => lining(k, 9.39, 2.401, 5.183, '#c7bcaa', 'weatheredOak:#735745'))
  k.box(5.06, 2.38, -2.245, 9.037, 0.156, 0.175, '#574135')
  for (const x of [2.55, 8.1]) {
    k.box(x, 0.451, -0.67, x < 5 ? 3.69 : 2.651, 0.705, 0.796, '#ede9df')
    k.box(x, 0.802, -0.67, x < 5 ? 3.73 : 2.692, 0.032, 0.826, ivory)
  }
  // The broad framed screen on the left sits low enough to see above it.
  const screen = (x: number, y: number, z: number, w: number) => {
    k.box(x, y, z, w, w * 0.579, 0.083, '#242120')
    panel(k, x, y, z + 0.044, w - 0.051, w * 0.579 - 0.051, 'glass:#2c333f')
  }
  screen(2.085, 1.298, -0.674, 1.526)
  for (const x of [1.61, 2.56]) k.box(x, 0.858, -0.673, 0.097, 0.134, 0.203, ivory)
  speaker(k, 3.432, 0.819, -0.709, 0.93, ivory)
  speaker(k, 4.053, 0.819, -0.693, 0.7, 'metal:#cdc5b5')
  speaker(k, 7.016, 0.819, -0.612, 0.85, ivory)
  speaker(k, 9.113, 0.819, -0.643, 0.854, ivory)
  screen(8.09, 1.236, -0.681, 1.391)
  k.at(6.67, 0.052, -3.45, 0, () => counter(k, 2.767, oak, ivory))
  screen(2.85, 1.504, -5.106, 2.436)
  for (const x of [1.345, 4.34, 8.406]) speaker(k, x, 0.052, -4.773, 1.224, black)
}

// The hanging shirt and the tiny stickers round the window are colour
// studies. The dated stock and designs change with the team and season.
// https://www.footballfinery.co.uk/pages/visit-us-in-store
const shirts = ['#244278', '#c5392b', '#eaa831', '#245444', '#e9e4d1', '#542b45', '#2881a0', '#b32d37']

function shirt(k: Kit, x: number, y: number, z: number, h: number, i: number) {
  const shade = shirts[i % shirts.length],
    trim = shirts[(i + 4) % shirts.length]
  const w = h * 0.696
  panel(k, x, y, z, w, h, shade)
  for (const s of [-1, 1]) {
    const a = x + (s * w) / 2,
      b = a + s * h * 0.187
    panel(k, (a + b) / 2, y + h * 0.353, z, 0.19 * h, 0.294 * h, shade)
    panel(k, (a + b) / 2, y + h * 0.234, z + 0.003, 0.19 * h, 0.056 * h, trim)
  }
  panel(k, x, y + h * 0.431, z + 0.003, 0.243 * h, h * 0.133, trim)
  if (h < 0.2) {
    if (i % 2) panel(k, x, y - 0.037 * h, z + 0.003, h * 0.18, h * 0.873, trim)
    else panel(k, x, y + 0.146 * h, z + 0.003, w, h * 0.177, trim)
  }
}

function footballTransfer(k: Kit) {
  // Two white rings and a football on the glass, with the view through.
  const white = '#f5f4e9'
  const x = 1.266,
    y = 1.706
  for (const r of [0.355, 0.193]) {
    for (let i = 0; i < 28; i++) {
      const a = ((i + 0.5) * Math.PI) / 14
      k.box(x + Math.cos(a) * r, y + Math.sin(a) * r, 0.007, 0.013, 0.226 * r, 0.006, white, 0, 0, a)
    }
  }
  disc(k, x, y, 0.009, 0.069, white, 5)
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4
    k.box(x + 0.113 * Math.cos(a), y + 0.113 * Math.sin(a), 0.009, 0.11, 0.012, 0.006, white, 0, 0, a)
    disc(k, x + 0.159 * Math.cos(a), y + 0.159 * Math.sin(a), 0.01, 0.038, white, 5)
  }
}

export function footballFinery(k: Kit, f: number) {
  k.sign(2.995, 2.66, 0.101, 3.569, 0.306, 'FOOTBALL FINERY', 'transparent', black, 0, type)
  k.at(2.452, f, -0.126, 0, () => lining(k, 4.249, 2.452 - f, 6.73, '#e8dfc7', oak))
  for (const y of [0.871, 2.273])
    for (let i = 0; i < 10; i++) shirt(k, 0.778 + i * 0.241, y, -0.036, 0.145, i + (y > 2 ? 3 : 0))
  for (const x of [0.765, 2.951])
    for (let i = 0; i < 6; i++) shirt(k, x, 1.09 + i * 0.198, -0.036, 0.15, i + (x > 1 ? 1 : 0))
  footballTransfer(k)
  k.rod(2.461, 1.991, -0.328, 2.461, 2.446, -0.328, 0.006, steel, 5)
  shirt(k, 2.461, 1.656, -0.328, 0.707, 0)
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 5; j++) {
      const x = 2.221 + i * 0.12,
        y = 1.309 + j * 0.116
      k.tri(
        [x, y, -0.324],
        [x + 0.116, y + 0.019, -0.324],
        [x + (j % 2) * 0.105, y + 0.121, -0.324],
        (i + j) % 3 ? '#c83b33' : ivory
      )
    }
  k.box(2.46, 1.635, -0.32, 0.389, 0.065, 0.009, ivory)
  k.at(1.93, f, -1.28, 0.08, () => clothesRail(k, 2.23, shirts))
  k.at(0.834, f, -4.61, Math.PI / 2, () => clothesRail(k, 3.63, shirts))
  k.at(3.87, f, -4.268, -Math.PI / 2, () => foldedTable(k, 2.686, 0.893, oak, shirts))
  k.at(2.491, f, -6.244, 0, () => clothesRail(k, 2.956, shirts))
  k.box(3.957, 1.49, -0.069, 0.204, 0.289, 0.031, '#292c2b')
  for (const y of [1.419, 1.46, 1.501, 1.542]) panel(k, 3.957, y, -0.05, 0.178, 0.016, ivory)
}

// Preserve No. 27's stepped display case. A stack of coloured display cartons
// stands in the right-hand window in Smb1001's August 2022 photograph.
export function universityGrocers(k: Kit, f: number) {
  k.sign(9.28, 2.66, 0.101, 5.352, 0.251, 'UNIVERSITY GROCERS & NEWSAGENTS', 'transparent', black, 0, type)
  k.at(8.841, f, -0.154, 0, () => lining(k, 7.75, 2.437 - f, 6.141, '#d4c9ad', '#93847b'))
  k.at(6.991, f, -1.947, 0, () => counter(k, 2.261, '#5c665e', '#bbb9a5'))
  const stock = ['#cb614b', '#e4bb6b', '#717f4b', '#535687', '#bd995b', '#d9d7b3']
  for (const x of [6.927, 9.436, 11.612]) k.at(x, f, -5.966, 0, () => shelves(k, 2.043, '#bbb6a4', stock, 5))
  k.at(10.402, f, -3.164, -Math.PI / 2, () => shelves(k, 2.156, '#8b8f84', stock, 4))
  // White blanking on the lower panes at left, ice-cream flag at the recess.
  panel(k, 6.005, 1.349, -0.052, 0.911, 0.629, '#dfded4')
  for (let i = 0; i < 3; i++)
    panel(k, 5.791 + i * 0.587, 1.938 - i * 0.302, -0.045, 0.273, 0.369, stock[(i + 1) % stock.length])
  k.box(7.752, 2.287, 0.247, 0.03, 0.03, 0.516, steel)
  k.box(7.752, 2.098, 0.331, 0.022, 0.429, 0.354, '#bb3730', -0.184)
  for (const side of [-1, 1])
    k.at(7.752 + side * 0.015, 2.09, 0.337, (side * Math.PI) / 2, () => disc(k, 0, 0, 0, 0.088, ivory, 10))
  // Carved white divisions and the pale ice-cream cabinet at right.
  for (const x of [10.53, 11.515]) {
    k.box(x, 1.52, 0.026, 0.068, 1.76, 0.07, ivory)
    for (const y of [0.79, 2.267]) k.cyl(x, y, 0.036, 0.061, 0.058, 0.067, ivory, 8)
  }
  k.box(12.06, 1.473, -0.511, 0.789, 1.845, 0.517, '#a2bcc0')
  for (let i = 0; i < 3; i++)
    k.box(12.057, 0.872 + i * 0.527, -0.24, 0.501, 0.105, 0.031, stock[i + 1], 0, 0, 0.176)
  k.box(10.678, 1.451, -0.51, 1.588, 1.608, 0.087, '#5e564e')
  for (let j = 0; j < 5; j++) {
    const y = 0.798 + j * 0.292
    k.box(10.678, y - 0.128, -0.407, 1.588, 0.042, 0.168, '#dbc594')
    for (let i = 0; i < 6; i++) {
      const x = 10.019 + 0.262 * i
      k.box(x, y, -0.406, 0.254, 0.244, 0.096, stock[(i * 5 + 2 * j) % stock.length])
      panel(k, x, y + 0.074, -0.353, 0.204, 0.053, ivory)
      panel(k, x - 0.042, y - 0.029, -0.353, 0.119, 0.117, stock[(i * 5 + j + 3) % stock.length])
    }
  }
}
