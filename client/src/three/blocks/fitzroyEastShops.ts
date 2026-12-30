import type { Kit } from '../kit'
import { sides } from '../regional/fitzroyParts'
import { counter, lining, shelves } from './displayJoinery'
import { hanging, rail } from './fitzroyNorthShops'
import { mannequin } from './shopDisplays'

const white = '#fcf7e9'
const ink = '#222535'
const chrome = 'metal:#aeb8b9'
const oak = '#bd9062'
const red = '#ce3c30'
const yellow = '#f4cf38'
const green = '#2b6544'
const blue = '#275995'
const plum = '#834263'
const aqua = '#238286'
const colours = [blue, red, yellow, plum, aqua, '#dd7d2e', '#96b649']
const pastel = ['#e6a6b6', '#83bfc7', '#aaa3cf', '#fdd595', '#aed3aa', '#eda790']

// Low island with open shelves. Group cartons of the same colour on
// each run and keep the faces of both sides visible through the glazing.
function island(k: Kit, w: number, edge: string, stock: string[], seed: number) {
  k.box(0, 0.078, 0, w, 0.156, 0.785, ink)
  for (const s of sides) k.box(s * (w / 2 - 0.032), 0.716, 0, 0.044, 1.432, 0.68, white)
  for (let row = 0; row < 3; row++) {
    const y = 0.193 + row * 0.424
    const n = Math.min(6, Math.ceil(w / 0.521))
    const span = (w - 0.116) / n
    k.box(0, y - 0.02, 0, w, 0.04, 0.788, edge)
    for (let i = 0; i < n; i++) {
      const x = span * (i + 0.5 - n / 2)
      const tint = stock[(i + seed + row * 2) % stock.length]
      const height = 0.256 + ((i + row + seed) % 3) * 0.042
      k.box(x, y + height / 2, 0, span - 0.016, height, 0.602, tint)
      k.box(x, y + height * 0.592, 0, span * 0.651, height * 0.297, 0.611, white)
    }
  }
  k.box(0, 1.438, 0, w, 0.046, 0.763, edge)
}

// The far wall appears only at the end of long aisles. Use broad
// groups of stock and continuous shelf edges seen above the islands.
function backstock(k: Kit, w: number, wood: string, stock: string[]) {
  k.box(0, 1.064, -0.073, w, 2.128, 0.173, wood)
  for (let row = 0; row < 4; row++) {
    const y = 0.241 + row * 0.456
    k.box(0, y, 0, w, 0.05, 0.369, wood)
    for (let j = 0; j < 7; j++)
      k.box(((j - 3) * w) / 7, y + 0.193, 0.076, w / 7 - 0.044, 0.336, 0.174, stock[(j + row) % stock.length])
  }
}

// Nos. 19–25. One wide sales floor under the first four hoods, with
// checkout lanes beside the last window. Shelving and depths estimated.
// https://www.geograph.org.uk/photo/5941837
export function poundland(k: Kit, w: number, h: number) {
  lining(k, w, h, 19.64, '#d7d6cd', '#bcb9ae')
  const door = w / 2 - 2.267
  for (let i = 0; i < 3; i++) {
    k.at(door - 2.724 - i * 1.751, 0, -1.587, Math.PI, () => {
      counter(k, 1.691, aqua, ink)
      k.box(-0.319, 0.958, 0, 0.895, 0.036, 0.534, '#3d3c3a')
      for (const s of sides) k.box(-0.319, 0.978, s * 0.283, 0.932, 0.076, 0.032, chrome)
    })
  }
  k.at(door + 1.662, 0, -0.991, 0, () => {
    k.box(0, 0.344, 0, 0.47, 0.688, 0.551, blue)
    for (let j = 0; j < 9; j++) k.box(0, 0.676 - j * 0.068, 0, 0.513, 0.025, 0.586, aqua)
    k.box(0, 0.691, 0, 0.459, 0.013, 0.534, ink)
    for (const s of sides) k.box(0, 0.709, s * 0.224, 0.487, 0.026, 0.032, yellow)
  })
  // Stacked lidded storage boxes in the western bay, next to offers.
  k.at(-7.21, 0, -0.781, 0, () => {
    k.box(0, 0.264, 0, 3.664, 0.528, 0.878, aqua)
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 0.576
      for (let i = 0; i < 2 + (j % 3); i++) {
        const y = 0.528 + i * 0.281
        k.box(x, y + 0.122, 0, 0.497, 0.244, 0.571, '#acc2c3')
        k.box(x, y + 0.261, 0, 0.534, 0.04, 0.604, colours[(j + i) % colours.length])
        k.box(x, y + 0.14, 0.29, 0.201, 0.097, 0.015, white)
      }
    }
  })
  k.at(-2.355, 0, -0.771, 0, () => island(k, 3.786, red, colours, 1))
  k.at(door - 4.462, 0, -1.654, 0, () => hanging(k, h, 2.858, 'Checkouts', aqua))
  k.at(door - 0.231, 0, -4.352, 0, () => hanging(k, h, 2.642, 'Food & drink', aqua))
  // The yellow and blue promotion cards in the May 2018 windows sit
  // on the inner face of the glass. Product illustrations are estimates.
  for (const x of [-3.98, 1.096, 4.084]) {
    k.box(x, 1.628, 0.236, 0.809, 1.053, 0.014, '#295880')
    for (const y of [1.179, 2.081]) k.box(x, y, 0.247, 0.81, 0.149, 0.011, yellow)
    for (const s of sides) {
      const u = x + s * 0.16
      k.box(u, 1.561, 0.25, 0.184, 0.413, 0.009, s < 0 ? '#88bc71' : '#ed7433')
      k.box(u, 1.816, 0.25, 0.081, 0.12, 0.007, yellow)
      k.box(u, 1.563, 0.263, 0.186, 0.113, 0.009, white)
    }
  }
  // Split the long runs at a cross aisle. The end labels face the street.
  for (let i = 0; i < 6; i++) {
    const x = door - 1.302 - i * 2.48
    const stock = i === 0 ? colours : i < 3 ? [red, yellow, blue, '#e08d47'] : pastel
    for (const d of [7.33, 14.823]) k.at(x, 0, -d, Math.PI / 2, () => island(k, 5.56, i ? blue : red, stock, i))
    k.box(x, 1.257, -4.466, 0.682, 0.348, 0.151, aqua)
    k.box(x, 1.257, -4.379, 0.522, 0.113, 0.038, yellow)
  }
  for (const s of sides)
    k.at(s * (w / 2 - 0.26), 0, -5.687, (-s * Math.PI) / 2, () =>
      shelves(k, 6.202, white, s > 0 ? colours : pastel)
    )
  for (const x of [-6.336, 0, 6.336]) k.at(x, 0, -19.362, 0, () => backstock(k, 6.25, white, colours))
}

// No. 27. Green-capped supplements and the larger sports nutrition tubs.
// https://www.hollandandbarrett.com/stores/cambridge-3154/
export function holland(k: Kit, w: number, h: number) {
  lining(k, w, h, 13.51, '#ded6b8', 'weatheredOak:#b99971')
  const stock = ['#dab184', '#896348', '#dbcfa5', '#82935f', '#ab7749']
  for (const s of sides) {
    k.at(s * (w / 2 - 0.25), 0, -7.15, (-s * Math.PI) / 2, () => shelves(k, 6.962, oak, stock, 5))
    k.at(s * 2.13, 0, -13.238, 0, () => backstock(k, 4.14, oak, pastel))
  }
  for (let i = -1; i <= 1; i++)
    k.at(i * 2.349, 0, -6.756, Math.PI / 2, () => island(k, 5.12, green, stock, i + 1))
  k.at(3.855, 0, -2.004, -Math.PI / 2, () => counter(k, 2.399, oak, green))
  k.at(-0.526, 0, -2.484, 0, () => hanging(k, h, 3.091, 'Sports nutrition', green))
  // Foil packets in two timber trays in the right-hand window.
  k.at(3.763, 0, -0.342, 0, () => {
    k.box(0, 0.282, 0, 1.494, 0.564, 0.57, oak)
    for (let row = 0; row < 2; row++) {
      const y = 0.59 + row * 0.341
      const z = 0.109 - row * 0.234
      k.box(0, y - 0.021, z, 1.506, 0.042, 0.33, green)
      for (let i = -3; i <= 3; i++) {
        const x = i * 0.198
        k.box(x, y + 0.141, z, 0.17, 0.292, 0.088, i % 2 ? '#ab443b' : '#688b55', -0.143)
        k.box(x, y + 0.175, z + 0.046, 0.142, 0.107, 0.015, white, -0.143)
      }
    }
    for (const s of sides) k.box(s * 0.725, 0.759, -0.127, 0.047, 0.372, 0.289, oak)
  })
  k.at(-2.453, 0, -0.926, 0, () => {
    k.box(0, 0.321, 0, 3.546, 0.642, 0.87, oak)
    for (let row = 0; row < 3; row++) {
      const y = 0.673 + row * 0.39
      const z = 0.218 - row * 0.246
      k.box(0, y - 0.021, z, 3.571, 0.042, 0.394, green)
      const n = row ? 15 : 10
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * 3.364
        const tint = colours[(Math.floor(i / 3) + row) % colours.length]
        const r = row ? 0.082 : 0.138
        const height = row ? 0.202 : 0.277
        k.cyl(x, y + height / 2, z, r, r, height, row ? '#76482a' : ink, 8)
        k.cyl(x, y + height + 0.02, z, r * 0.92, r * 0.92, 0.04, row ? green : white, 8)
        k.cyl(x, y + height * 0.49, z, r + 0.004, r + 0.004, height * 0.614, row ? white : tint, 8)
        k.box(x, y + height * 0.49, z + r + 0.004, 1.185 * r, 0.043, 0.009, row ? tint : white)
      }
    }
    for (const s of sides) k.box(s * 1.733, 1.037, -0.048, 0.053, 0.789, 0.798, oak)
  })
}

function cards(k: Kit, w: number, rows: number) {
  const n = Math.floor(w / 0.244)
  k.box(0, 0.227, 0, w, 0.454, 0.57, blue)
  for (let i = 0; i < rows; i++) {
    const y = 0.464 + i * 0.232
    const z = 0.224 - i * 0.074
    k.box(0, y, z, w, 0.042, 0.144, blue)
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) / n - 0.5) * (w - 0.053)
      const tint = pastel[(i + j * 5) % pastel.length]
      k.box(x, y + 0.118, z, 0.208, 0.201, 0.087, tint)
      if (rows > 4 && j % 3) continue
      if (rows === 4 && (i + j) % 3 === 0) {
        // Ribbon on the front of a gift box.
        k.box(x, y + 0.102, z + 0.052, 0.128, 0.096, 0.017, plum)
        k.box(x, y + 0.118, z + 0.065, 0.023, 0.131, 0.011, yellow)
        k.box(x, y + 0.139, z + 0.065, 0.144, 0.017, 0.009, yellow)
        continue
      }
      k.box(x, y + 0.145, z + 0.048, 0.144, j % 2 ? 0.069 : 0.036, 0.016, j % 3 ? white : plum)
      if (j % 2 === 0) k.box(x, y + 0.098, z + 0.049, 0.07, 0.029, 0.018, yellow)
    }
  }
  for (const s of sides)
    k.box(s * (w / 2 - 0.021), 0.442 + rows * 0.111, -0.019, 0.041, rows * 0.23, 0.55, blue)
}

// No. 29. A narrow bay beside the east pier. Keep the door and both
// sides of the middle rack clear behind the balloon collection point.
// https://www.rightmove.co.uk/properties/154292078
export function cardFactory(k: Kit, w: number, h: number) {
  lining(k, w, h, 11.991, '#ece3c7', '#b5afa4')
  k.at(-1.562, 0, -2.469, Math.PI / 2, () => counter(k, 2.098, blue, white))
  k.at(-0.32, 0, -2.493, 0, () => hanging(k, h, 2.327, 'Birthday cards', '#263873'))
  k.at(-1.087, 0, -0.576, 0, () => cards(k, 1.762, 4))
  k.at(-1.173, 0, -0.951, 0, () => {
    k.box(0, 0.417, 0, 0.305, 0.834, 0.169, blue)
    for (let j = -1; j <= 1; j++) {
      const x = j * 0.272
      const y = j ? 1.952 + 0.089 * j : 2.264
      const tint = j < 0 ? 'metal:#dc9ab2' : j > 0 ? 'metal:#82b0d9' : 'metal:#e7b758'
      k.rod(0, 0.806, 0, x, y - 0.147, 0, 0.005, white, 5)
      k.cyl(x, y - 0.158, 0, 0.013, 0.032, 0.046, tint, 6)
      k.ball(x, y, 0, 0.161, 0.179, 0.127, tint)
      k.ball(x - 0.065, y + 0.078, 0.099, 0.036, 0.039, 0.014, white)
    }
  })
  for (const s of sides) k.at(s * (w / 2 - 0.376), 0, -6.138, (-s * Math.PI) / 2, () => cards(k, 4.356, 6))
  k.at(0, 0, -6.129, Math.PI / 2, () => island(k, 3.194, blue, pastel, 2))
  k.at(0, 0, -11.71, 0, () => backstock(k, 3.841, white, pastel))
}

// Nos. 31–33. Face-out art supplies, book tables and a stock aisle leading
// back from the right-hand doors. Estimated from the retail range.
// https://www.theworks.co.uk/Store?storeId=0521
export function works(k: Kit, w: number, h: number) {
  lining(k, w, h, 9.686, '#d6cec0', '#9a9493')
  k.at(-2.318, 0, -1.562, Math.PI, () => counter(k, 2.698, blue, oak))
  k.at(-2.109, 0, -1.71, 0, () => hanging(k, h, 2.577, 'Books & craft', blue))
  for (const s of sides) {
    k.at(s * (w / 2 - 0.268), 0, -5.195, (-s * Math.PI) / 2, () => shelves(k, 5.928, white, colours, 5))
    k.at(s * 2.103, 0, -9.421, 0, () => shelves(k, 4.057, oak, pastel))
    k.at(s * 1.781, 0, -5.337, Math.PI / 2, () => island(k, 3.442, blue, colours, s + 2))
  }
  // Books stand behind stacks with a lighter page block under each cover.
  k.at(0.988, 0, -0.993, 0, () => {
    k.box(0, 0.368, 0, 2.851, 0.736, 1.104, blue)
    k.box(0, 0.743, 0, 2.925, 0.061, 1.184, oak)
    for (let j = -4; j <= 4; j++) {
      const x = j * 0.309
      const tint = colours[(j + 4) % colours.length]
      for (let i = 0; i < 2; i++) {
        const height = 0.142 + (i + ((j + 4) % 3)) * 0.052
        const z = 0.389 - i * 0.379
        k.box(x, 0.774 + height / 2, z, 0.245, height, 0.321, white)
        k.box(x, 0.774 + height / 2, z + 0.154, 0.251, height, 0.028, tint)
        k.box(x, 0.774 + height, z, 0.254, 0.016, 0.331, tint)
        k.box(x, 0.785 + height, z + 0.095, 0.181, 0.008, 0.033, white)
      }
      k.box(x, 1.261, -0.342, 0.264, 0.371, 0.068, tint, -0.126)
      k.box(x, 1.339, -0.311, 0.214, 0.037, 0.023, white, -0.126)
      // Coloured shape, spine and pale author line on the standing copies.
      k.box(x - 0.111, 1.261, -0.301, 0.019, 0.369, 0.009, ink, -0.126)
      k.box(x + 0.009, 1.135, -0.287, 0.123, 0.015, 0.012, white, -0.126)
      if (j % 2) k.cyl(x, 1.232, -0.296, 0.062, 0.062, 0.019, yellow, 8, Math.PI / 2 - 0.126)
      else k.box(x, 1.232, -0.296, 0.091, 0.091, 0.014, pastel[(j + 4) % pastel.length], -0.126, 0, Math.PI / 4)
    }
    k.box(0, 0.926, -0.368, 2.783, 0.302, 0.359, oak)
  })
  // Pots of paint brushes beside the till.
  k.box(-2.327, 0.42, -0.527, 2.681, 0.84, 0.466, oak)
  for (let i = 0; i < 6; i++) {
    const x = -3.382 + i * 0.42
    k.cyl(x, 0.947, -0.527, 0.111, 0.089, 0.214, colours[i], 8)
    for (let j = -1; j <= 1; j++) {
      k.box(x + j * 0.059, 1.127, -0.527, 0.024, 0.272, 0.025, yellow, 0, 0, -j * 0.191)
      k.box(x + j * 0.09, 1.282, -0.527, 0.039, 0.062, 0.038, j ? red : ink, 0, 0, -j * 0.191)
    }
  }
}

// Nos. 35–37. The depth follows the Bidwells particulars. Keep within
// this frontage, with a pair of curtain cubicles at the rear.
// https://www.collectionslondon.co.uk/
export function collections(k: Kit, w: number, h: number) {
  lining(k, w, h, 14.85, '#e4d9c7', 'weatheredOak:#b28d68')
  const outfits = [plum, '#70869d', '#c98d87', aqua, '#454456', '#dfb5a1']
  for (const s of sides) {
    for (const d of [4.84, 9.054]) {
      k.at(s * 0.988, 0, -d, (s * Math.PI) / 2, () => rail(k, 2.728, outfits, d > 6))
    }
    k.at(s * (w / 2 - 0.456), 0, -5.749, (-s * Math.PI) / 2, () => rail(k, 5.764, outfits, true))
    // A slightly turned pair, one on a higher riser in the broad right window.
    const y = s < 0 ? 0.391 : 0.536
    k.at(0.573, 0, -0.711, 0.042, () => {
      k.box(s * 0.697, y / 2, 0, 1.206, y, 0.899, s < 0 ? '#ccb193' : '#9b795d')
      mannequin(k, s * 0.697, s < 0 ? plum : '#70869d', true, y)
    })
    const x = -1.06 + s * 0.856
    k.box(x, 1.18, -13.572, 1.597, 2.36, 0.097, '#775242')
    for (let j = 0; j < 8; j++) k.box(x + (j - 3.5) * 0.192, 1.18, -13.492, 0.135, 2.358, 0.087, '#95776a')
  }
  // The two dresses occupy separate panes. The third holds knitwear
  // beneath a tan leather handbag on a shorter plinth.
  k.at(2.498, 0, -0.611, -0.192, () => {
    k.box(0, 0.346, 0, 0.968, 0.692, 0.76, oak)
    for (let i = 0; i < 4; i++)
      k.box(0, 0.732 + i * 0.078, 0, 0.602, 0.075, 0.407, outfits[i], 0, i % 2 ? 0.04 : -0.04)
    k.box(0, 1.132, 0, 0.442, 0.261, 0.153, '#804c32')
    k.box(0, 1.192, 0.081, 0.423, 0.129, 0.016, '#b67a56')
    k.box(0, 1.139, 0.095, 0.072, 0.031, 0.018, 'metal:#d2b180')
    for (const s of sides) k.box(s * 0.126, 1.319, 0, 0.017, 0.149, 0.024, '#663f31', 0, 0, 0.297 * s)
    k.box(0, 1.388, 0, 0.222, 0.023, 0.024, '#663f31')
  })
  k.at(2.31, 0, -10.681, -Math.PI / 2, () => counter(k, 2.199, oak, white))
  k.at(-0.279, 0, -2.41, 0, () => hanging(k, h, 2.477, 'Collections London', '#28394b'))
  k.at(-1.059, 0, -12.604, 0, () => hanging(k, h, 2.181, 'Fitting rooms', '#775242'))
}
