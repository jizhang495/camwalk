import type { Kit } from './kit'
import { panel } from './blocks/botolphMasonry'

// 53 Sidney Street, w1288648590. Hugh Venables, 25 January 2023,
// https://www.geograph.org.uk/photo/7393569 and N Chadwick, 6939610.
// The pale glazing returns and red uprights flank a shallow entrance.
// Keep the stock and its reflections inside the existing pavement line.
const red = 'enamel:#d42b2c',
  alloy = 'metal:#bfbcb5',
  rack = 'enamel:#393537',
  glass = 'plateGlass:#afc6cb'
const covers = ['#496a97', '#e7c188', '#bc4039', '#f2b53b', '#36878a', '#e2d9c9', '#a1658b', '#74a185']

// Horizontal paper packs with narrow coloured wrappers between the files.
function reams(k: Kit, x: number, y: number, width: number, seed: number) {
  const count = Math.max(1, Math.round(width / 0.326))
  const step = (width - 0.04) / count
  for (let i = 0; i < count; i++) {
    const centre = x + (i - (count - 1) / 2) * step
    for (let j = 0; j < 2 + ((i + seed) % 3); j++) {
      const u = centre + 0.009 * Math.sin(j + seed)
      const base = y + 0.049 + j * 0.064
      k.box(u, base, 0.074, step - 0.024, 0.061, 0.048, '#efe5ce')
      panel(k, u - 0.073 * step, base, 0.101, step * 0.66, 0.056, covers[(seed + i + j) % covers.length])
    }
  }
}

// A high bank of box files behind the low, freestanding racks. Stagger
// colour groups and leave some space at the ends of the shelves.
function files(k: Kit, x: number, y: number, width: number, count: number, seed: number) {
  for (const s of [-1, 1]) k.box(x + s * (width / 2 - 0.017), y + 0.411, 0.06, 0.028, 0.909, 0.035, alloy)
  for (let row = 0; row < 3; row++) {
    const base = y + row * 0.293
    k.box(x, base, 0.068, width, 0.031, 0.062, alloy)
    if ((row + seed) % 3 === 0) {
      reams(k, x, base, width, row + seed)
      continue
    }
    const step = (width - 0.097) / count
    for (let i = 0; i < count; i++) {
      const index = seed + row * 5 + Math.floor(i / 2) * 3
      const centre = x + (i - (count - 1) / 2) * step
      const h = 0.194 + (index % 4) * 0.021
      k.box(centre, base + h / 2 + 0.015, 0.068, step - 0.009, h, 0.046, covers[index % covers.length])
      panel(k, centre, base + h - 0.045, 0.094, step * 0.58, 0.076, '#f0e6d7')
      panel(k, centre, base + h - 0.038, 0.097, step * 0.38, 0.007, '#8d8574')
    }
  }
  k.box(x, y + 0.869, 0.068, width, 0.028, 0.066, alloy)
  panel(k, x, y + 0.847, 0.103, width - 0.066, 0.014, 'light:#ffedc9')
}

function display(k: Kit, left: number, right: number, north: boolean) {
  const x = (left + right) / 2,
    width = right - left
  const side = north ? 1 : -1
  const stand = x + side * 0.084
  panel(k, x, 1.404, 0.037, width, 2.38, 'light:#9a7e63', 0.3, 0.86)
  files(k, stand, north ? 1.481 : 1.396, north ? 1.39 : 1.88, north ? 10 : 14, north ? 4 : 6)
  for (const end of [-1, 1]) k.box(stand + end * 0.813, 0.792, 0.147, 0.043, 1.168, 0.132, rack)
  for (let row = 0; row < 3; row++) {
    const y = 0.389 + row * 0.341
    k.box(stand, y, 0.159, 1.68, 0.042, 0.134, rack)
    const count = north ? 10 + row : 17 - row * 2,
      step = 1.575 / count
    for (let j = 0; j < count; j++) {
      const u = stand + (j - (count - 1) / 2) * step
      const h = 0.219 + Math.sin(j * 5 + row) * 0.032
      const colour = covers[(j + Math.floor(j / 4) * 3 + row * 5 + (north ? 2 : 0)) % covers.length]
      k.box(u, y + h / 2 + 0.02, 0.158, step - 0.005, h, 0.112, colour)
      panel(k, u, y + h - 0.027, 0.217, step * 0.74, 0.032, '#eee3cc')
    }
  }
  // The larger window has a narrow poster strip outside the stock.
  if (!north) {
    const board = left + 0.559
    for (const s of [-1, 1]) k.box(board + s * 0.301, 1.602, 0.163, 0.016, 1.987, 0.017, alloy)
    for (let i = 0; i < 3; i++) {
      const y = 0.844 + i * 0.562
      k.box(board, y, 0.162, 0.604, 0.519, 0.015, '#f6efdd')
      panel(k, board, y + 0.033, 0.172, 0.553, 0.407, ['#e8b744', '#ad292a', '#dca73d'][i])
      for (const dy of [0.088, 0.024, -0.039])
        panel(k, board, y + dy, 0.175, dy > 0.08 ? 0.427 : 0.299, 0.024, '#fff5dc')
    }
    k.box(right - 0.273, 1.387, 0.092, 0.106, 2.417, 0.076, red)
  }
  k.box(x, 0.113, 0.133, width, 0.236, 0.251, '#514a43')
  k.box(x, 0.244, 0.239, width, 0.041, 0.052, red)
  k.box(x, 1.419, 0.246, width, 2.31, 0.008, glass)
}

function entrance(k: Kit, half: number) {
  // Compress the reveals around the solid wall. Keep the sill low across
  // the doorway, with the higher plinth confined to the display windows.
  const inset = 0.121,
    splay = 0.254,
    leaf = half - splay
  const length = Math.hypot(inset, splay)
  panel(k, 0, 1.317, 0.037, half * 2, 2.61, 'light:#a38159', 0.28, 0.88)
  // A narrower run of shelves is visible between the two taller cases.
  // Leave the lower part of the aisle open behind the handles.
  panel(k, 0, 1.158, 0.04, 0.712, 2.188, 'light:#856445', 0.22, 0.73)
  files(k, 0, 1.057, 0.706, 6, 7)
  k.box(0, 0.063, 0.107, 2 * leaf, 0.06, 0.181, alloy)
  k.box(0, 1.32, 0.135, 0.056, 2.504, 0.054, alloy)
  for (const s of [-1, 1]) {
    k.box(s * 0.517, 2.398, 0.064, 0.839, 0.078, 0.054, rack)
    panel(k, s * 0.517, 2.379, 0.094, 0.754, 0.032, 'light:#ffe4b6')
    k.box(s * 0.336, 0.536, 0.06, 0.028, 1.016, 0.035, alloy)
    const xCase = s * 0.699
    const bottom = s < 0 ? 0.853 : 0.574
    k.box(xCase, bottom / 2, 0.068, 0.681, bottom, 0.046, '#705744')
    k.box(xCase, bottom - 0.232, 0.093, 0.593, 0.251, 0.017, '#b89971')
    files(k, xCase, bottom, 0.692, 5, s < 0 ? 2 : 6)
    if (s > 0) reams(k, xCase, bottom + 0.869, 0.692, 4)
    k.at(s * (leaf + splay / 2), 0, 0.125 + inset / 2, -s * Math.atan2(inset, splay), () => {
      k.box(0, 1.411, 0, length, 2.317, 0.008, glass)
      k.box(0, 0.124, 0, length, 0.251, 0.04, '#514a43')
      k.box(0, 0.246, 0, length, 0.039, 0.052, red)
    })
    k.box(s * leaf, 1.317, 0.126, 0.051, 2.524, 0.052, alloy)
    k.box((s * leaf) / 2, 1.32, 0.125, leaf - 0.049, 2.447, 0.008, glass)
    k.box((s * leaf) / 2, 0.151, 0.129, leaf, 0.134, 0.035, alloy)
    const x = s * (leaf - 0.122)
    k.rod(x, 0.82, 0.216, x, 1.555, 0.216, 0.021, alloy)
    for (const y of [0.858, 1.517]) k.rod(x, y, 0.126, x, y, 0.218, 0.019, alloy)
  }
}

export function rymanFront(k: Kit, w: number) {
  const left = w * 0.43,
    right = w * 0.721
  display(k, 0.043, left, false)
  display(k, right, w - 0.051, true)
  k.at((left + right) / 2, 0, 0, 0, () => entrance(k, (right - left) / 2))
  for (const x of [0.043, left, right, w - 0.051]) {
    k.box(x, 1.316, 0.172, 0.093, 2.65, 0.202, red)
    k.box(x, 1.401, 0.276, 0.024, 2.331, 0.011, alloy)
  }
  k.box(w / 2, 2.633, 0.139, w, 0.116, 0.292, red)
  for (const u of [0.08, 0.21, 0.326, 0.564, 0.776, 0.924]) {
    k.rod(w * u, 2.506, 0.172, w * u, 2.642, 0.13, 0.016, rack)
    k.cyl(w * u, 2.492, 0.162, 0.045, 0.078, 0.072, 'light:#fff1d2', 10)
  }
  k.box(w / 2, 3.193, 0.123, w, 1.106, 0.224, red)
  const lettering = { border: false, font: 'Georgia,serif', height: 0.78, raised: true }
  k.sign(w / 2, 3.167, 0.242, 2.727, 0.72, 'Ryman', 'transparent', '#fff9ee', 0, lettering)
  // The blade sits low against the red fascia on a short cantilever.
  const x = w * 0.89
  k.box(x, 3.04, 0.78, 0.099, 0.59, 1.146, red)
  k.box(x, 3.364, 0.664, 0.063, 0.061, 0.912, rack)
  for (const s of [-1, 1])
    k.sign(
      x + s * 0.054,
      3.04,
      0.78,
      1.099,
      0.418,
      'Ryman',
      'transparent',
      '#fff9ee',
      (s * Math.PI) / 2,
      lettering
    )
}
