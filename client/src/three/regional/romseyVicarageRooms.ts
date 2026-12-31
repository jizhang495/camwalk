import { counter, lining } from '../blocks/displayJoinery'
import { framedPrint } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { oval, panel } from './millPanels'
import { letters, plate } from './romseyShopParts'

const cream = '#f3ead8',
  ink = '#282a30',
  red = '#be2731',
  steel = 'metal:#afb3b5',
  walnut = '#76432c'

// Two lines of white lettering within an oval, on a white projecting box.
// John Sutton, 23 April 2020. https://www.geograph.org.uk/photo/6451616
function postalMark(k: Kit) {
  oval(k, 0, 0, 0, 0.564, 0.404, red, 20)
  for (const [i, line] of ['POST', 'OFFICE'].entries())
    letters(k, line, [0, 0.055 - 0.106 * i, 0.005], [i ? 0.394 : 0.319, 0.1], ['transparent', '#fffaf7'], {
      height: 0.96,
      tracking: 0,
    })
}

// Hugh Venables, 28 August 2025. The shutter is raised here, exposing
// the goods in the shop. https://www.geograph.org.uk/photo/8157514
export function postOfficeFascia(k: Kit, span: number) {
  // Red and white postal sign above the narrower row of services.
  k.box(span / 2, 3.078, 0.126, span - 0.059, 0.686, 0.113, red)
  k.box(3.833, 3.078, 0.189, 1.318, 0.683, 0.019, '#f0eee4')
  k.box(4.916, 3.078, 0.189, 0.848, 0.683, 0.019, '#edc426')
  letters(k, 'POST OFFICE', [1.699, 3.089, 0.19], [2.585, 0.425], ['transparent', cream], { weight: 500 })
  letters(k, 'Romsey Town', [3.833, 3.182, 0.206], [1.16, 0.188], ['transparent', ink])
  letters(k, 'Post Office', [3.833, 2.984, 0.206], [1.046, 0.189], ['transparent', ink])
  letters(k, 'Western', [4.94, 3.163, 0.208], [0.611, 0.165], ['transparent', ink])
  letters(k, 'Union', [4.94, 2.999, 0.208], [0.519, 0.165], ['transparent', ink])
  k.box(span / 2, 2.608, 0.16, span - 0.473, 0.207, 0.06, red)
  letters(k, 'CAR TAX ISSUED HERE', [2.71, 2.61, 0.196], [1.705, 0.133], ['transparent', cream])
  for (const x of [0.703, 4.684]) panel(k, x, 2.61, 0.196, 0.636, 0.169, cream)

  k.box(0.12, 3.232, 0.203, 0.062, 0.171, 0.235, steel)
  k.box(0.12, 3.2, 0.68, 0.094, 0.734, 0.823, '#f7f3eb')
  k.box(0.12, 2.902, 0.68, 0.102, 0.156, 0.829, red)
  for (const s of [-1, 1]) k.at(0.12 + s * 0.052, 3.261, 0.68, (s * Math.PI) / 2, () => postalMark(k))
}

const covers = ['#b75b61', '#87abb5', '#f2ce72', '#fff3db', '#b8be8b', '#9275a4']

// Individual cards sit in stepped pockets so that their top edges, small
// illustrations and paper inserts show above the retaining wire.
function cards(k: Kit, cols: number, rows: number) {
  const width = cols * 0.174
  k.box(0, 0.32, -0.074, width, 0.64, 0.424, '#b18961')
  for (let row = 0; row < rows; row++) {
    const y = 0.644 + row * 0.178,
      z = 0.083 - row * 0.064
    k.box(0, y + 0.069, z - 0.065, width, 0.178, 0.067, '#907155')
    for (let i = 0; i < cols; i++) {
      const x = (i + 0.5 - cols / 2) * 0.174,
        kind = (3 * row + i + Math.floor(i / 3)) % covers.length
      k.box(x, y + 0.115, z, 0.154, 0.23, 0.051, covers[kind])
      if (kind % 2) {
        panel(k, x, y + 0.139, z + 0.028, 0.107, 0.083, cream)
        panel(k, x, y + 0.126, z + 0.031, 0.079, 0.034, covers[(kind + 1) % 6])
      } else oval(k, x, y + 0.125, z + 0.029, 0.083, 0.085, covers[(kind + 3) % 6], 6)
      panel(k, x, y + 0.201, z + 0.029, 0.094, 0.013, kind % 3 ? cream : ink)
    }
    k.box(0, y + 0.04, z + 0.04, width, 0.015, 0.014, steel)
    k.box(0, y, z - 0.009, width, 0.027, 0.102, '#dbd1b6')
  }
}

function parcel(k: Kit, x: number, y: number, z: number, w: number, h: number, d: number) {
  k.box(x, y + h / 2, z, w, h, d, '#b98855')
  k.box(x, y + h / 2, z, 0.047, h + 0.004, d + 0.004, '#d9b980')
  panel(k, x - w / 4, y + h / 2, z + d / 2 + 0.004, w * 0.29, h * 0.43, cream)
}

function postalWindow(k: Kit, index: number) {
  counter(k, 1.784, '#d1bd99', '#5b5b56')
  k.box(0, 0.803, 0.321, 1.722, 0.132, 0.03, red)
  // Short pass-through beneath the security screen, with a recessed tray.
  panel(k, 0, 1.61, 0.247, 1.735, 0.99, plate)
  for (const s of [-1, 1]) k.box(0.865 * s, 1.526, 0.25, 0.039, 1.18, 0.048, steel)
  k.box(0, 1.107, 0.248, 1.71, 0.036, 0.04, steel)
  k.box(0, 0.953, 0.21, 0.421, 0.024, 0.28, steel)
  k.box(0, 2.07, 0.227, 1.777, 0.26, 0.091, red)
  letters(k, String(index), [0, 2.07, 0.279], [0.23, 0.221], ['transparent', cream])
  // Postal scale with a steel pan and small green weight display.
  k.box(-0.527, 1.023, 0.005, 0.394, 0.162, 0.305, '#eee9dc')
  k.box(-0.527, 1.119, 0.005, 0.418, 0.031, 0.345, steel)
  panel(k, -0.527, 1.028, 0.16, 0.174, 0.062, '#395850')
  if (index === 1) parcel(k, -0.522, 1.135, 0, 0.32, 0.22, 0.229)
}

// The glazed bays and pier follow Mill Road. The counter line is estimated,
// stopping before the floor narrows at the cross wing of the former vicarage.
export function romseyPostOffice(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.19, h, 6.66, '#e4decd', '#807e72'))
  k.box(3.802, 0.012, -0.664, 1.161, 0.024, 0.946, '#34373d')
  k.at(1.957, 0, -0.495, 0, () => cards(k, 12, 4))
  k.at(0.525, 0, -2.336, Math.PI / 2, () => cards(k, 9, 6))
  k.at(w - 0.525, 0, -3.11, -Math.PI / 2, () => cards(k, 9, 5))
  for (const i of [0, 1]) {
    k.at(2.017 + i * 1.813, 0, -5.244, 0, () => postalWindow(k, i + 1))
    // Sorting shelves behind the clerks.
    const x = 1.95 + i * 1.91
    k.box(x, 1.022, -6.554, 1.833, 2.044, 0.062, '#765540')
    for (const y of [1.06, 1.49, 1.92]) {
      k.box(x, y, -6.344, 1.829, 0.037, 0.36, '#d8bb93')
      if (y < 1.9)
        for (let j = 0; j < 4; j++)
          parcel(k, x + (j - 1.5) * 0.434, y + 0.019, -6.34, 0.38, 0.24 + ((i + j) % 2) * 0.077, 0.31)
    }
  }
  // Taped cartons and padded mailing packs on the low island. The right
  // side stays open all the way back to window number two.
  k.box(2.044, 0.392, -3.082, 1.246, 0.784, 0.762, '#94745b')
  k.box(2.044, 0.814, -3.082, 1.308, 0.06, 0.79, '#d1b083')
  parcel(k, 1.775, 0.844, -3.083, 0.61, 0.352, 0.52)
  parcel(k, 1.724, 1.196, -3.143, 0.433, 0.225, 0.35)
  for (let i = 0; i < 5; i++)
    k.box(2.36, 0.869 + i * 0.051, -2.962, 0.402, 0.049, 0.489, i % 2 ? cream : '#d7ad5e')
  k.box(4.779, 0.798, -0.334, 0.061, 1.596, 0.066, steel)
  k.box(4.779, 1.373, -0.249, 0.605, 0.632, 0.057, cream)
  k.at(4.779, 1.416, -0.215, 0, () => postalMark(k))
  panel(k, 4.779, 1.133, -0.215, 0.47, 0.097, red)
}

function jar(k: Kit, x: number, y: number, z: number, i: number) {
  const tint = ['#8a5028', '#64673c', '#ba733c', '#67453a'][i % 4]
  k.cyl(x, y + 0.124, z, 0.077, 0.077, 0.248, tint, 8)
  k.cyl(x, y + 0.263, z, 0.08, 0.08, 0.031, '#ad8545', 8)
  panel(k, x, y + 0.124, z + 0.078, 0.088, 0.119, cream)
  panel(k, x, y + 0.124, z + 0.081, 0.019, 0.083, '#962c27')
}

export function acupuncture(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.16, h, 6.53, '#e6d5b0', '#b88d68'))
  const x = 2.173
  k.box(x, 1.111, -6.231, 3.52, 2.222, 0.386, '#54352b')
  for (let row = 0; row < 4; row++) {
    for (let j = 0; j < 8; j++) {
      const u = x + (j - 3.5) * 0.422,
        y = 0.437 + row * 0.267
      k.box(u, y, -6.005, 0.402, 0.249, 0.066, walnut)
      panel(k, u, y + 0.053, -5.969, 0.158, 0.055, cream)
      k.box(u, y - 0.045, -5.95, 0.074, 0.027, 0.044, 'metal:#c5a166')
    }
  }
  for (const y of [1.403, 1.762, 2.123]) {
    k.box(x, y, -5.91, 3.52, 0.052, 0.281, walnut)
    if (y < 2) for (let i = 0; i < 13; i++) jar(k, x + (i - 6) * 0.248, y + 0.026, -5.902, i)
  }
  k.at(1.835, 0, -4.372, 0, () => counter(k, 2.69, walnut, '#c79960'))
  k.box(0.512, 0.183, -2.238, 0.639, 0.366, 1.922, walnut)
  k.box(0.512, 0.42, -2.238, 0.676, 0.108, 1.954, '#8c3c39')
  k.box(0.259, 0.707, -2.238, 0.16, 0.466, 1.95, '#833531')
  k.at(0.155, 1.727, -2.233, Math.PI / 2, () => framedPrint(k, 0, 0, 0, 1.28, 0.732, 0))
  k.box(1.701, 1.079, -0.226, 2.66, 0.051, 0.276, walnut)
  for (let i = 0; i < 8; i++) jar(k, 0.497 + 0.315 * i, 1.105, -0.211, i)
}
