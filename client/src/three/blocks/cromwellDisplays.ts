import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'
import { mannequin } from './shopDisplays'

// 23–29 Cromwell Road. Stations match the photographed shop divisions in w132620052.
// Merchandise, fittings and room depths are estimates. No. 25 keeps its frosted windows.
const steel = 'metal:#a8afb1'
const ink = '#312f33'
const snacks = ['#e4b53d', '#be4636', '#4b7285', '#96993e', '#552b57', '#b57b46']

export function newsagents(k: Kit) {
  k.at(3.04, 0.026, -0.18, 0, () => {
    lining(k, 5.87, 2.82, 5.9, '#d5cabe', '#aba59a')
    k.at(1.12, 0, -4.29, 0, () => counter(k, 2.65, '#37588a', '#eee3cb'))
    k.at(0.96, 0, -5.68, 0, () => shelves(k, 3.5, ink, snacks, 5))
    k.at(-1.06, 0, -2.27, Math.PI / 2, () => shelves(k, 2.65, '#d5cec4', snacks))
    // Sloping news rack, folds of broadsheet and tabloid mastheads.
    k.at(1.93, 0, -0.54, 0, () => {
      for (const x of [-0.68, 0.68]) k.box(x, 0.76, 0, 0.034, 1.52, 0.034, steel, -0.27)
      for (let row = 0; row < 3; row++) {
        const y = 0.44 + row * 0.35
        const z = 0.1 - row * 0.095
        k.box(0, y, z, 1.46, 0.045, 0.25, ink)
        for (let i = 0; i < 4; i++) {
          k.at((i - 1.5) * 0.33, y + 0.2, z + 0.02, 0, () => {
            k.box(0, 0, 0, 0.3, 0.36, 0.053, '#e2dbcb', -0.27)
            k.box(0, 0.13, -0.004, 0.284, 0.069, 0.013, (row + i) % 2 ? '#ad2925' : '#2d4556', -0.27)
            k.box(-0.043, -0.005, 0.032, 0.18, 0.13, 0.01, snacks[i + row], -0.27)
          })
        }
      }
    })
    k.at(-0.25, 0, -0.47, 0, () => shelves(k, 0.67, '#384655', snacks, 5))
  })
}

// Fancy dress in both windows. A top hat, gowns, and the costume rail visible between them.
export function wardrobe(k: Kit) {
  k.at(15.11, 0.026, -0.18, 0, () => {
    lining(k, 5.83, 2.75, 5.3, '#d1bda2', '#8c6855')
    const cloth = ['#632d40', '#cb9c57', '#3a5254', '#314365', '#b85b4b', '#e2d2b7']
    for (const [x, colour, dress] of [
      [-1.96, 0, true],
      [-1.04, 3, false],
      [1.72, 2, true],
    ] as const) {
      k.box(x, 0.224, -0.63, 0.77, 0.448, 0.7, '#bcb2a4')
      k.at(0, 0, -0.86, 0, () => mannequin(k, x, cloth[colour], dress, 0.448))
      if (!dress) {
        k.cyl(x, 2.17, -0.65, 0.185, 0.185, 0.023, ink, 12)
        k.cyl(x, 2.25, -0.65, 0.116, 0.109, 0.153, ink, 12)
        k.cyl(x, 2.207, -0.65, 0.116, 0.116, 0.034, cloth[0], 12)
      }
    }
    // A strand of party pennants above the forms and balloons tied at the right
    // of the window, as seen under the striped valance on 17 January 2025.
    for (const [a, b] of [
      [-2.51, -0.45],
      [0.88, 2.69],
    ]) {
      const at = (i: number) => a + ((b - a) * i) / 9
      const height = (i: number) => 2.396 - 0.123 * Math.sin((Math.PI * i) / 9)
      for (let i = 0; i < 9; i++) {
        const x = at(i),
          next = at(i + 1)
        k.rod(x, height(i), -0.076, next, height(i + 1), -0.076, 0.006, '#d8c9b1', 4)
        k.tri(
          [x, height(i), -0.076],
          [(x + next) / 2, height(i + 0.5) - 0.16, -0.08],
          [next, height(i + 1), -0.076],
          cloth[(i + 3) % cloth.length]
        )
      }
    }
    for (const [x, y, shade] of [
      [2.29, 1.91, '#b24457'],
      [2.52, 2.07, '#415a92'],
      [2.51, 1.71, '#9b698c'],
    ] as const) {
      k.ball(x, y, -0.38, 0.125, 0.161, 0.125, shade)
      k.rod(x, y - 0.15, -0.38, 2.38, 0.41, -0.29, 0.004, '#c7b79a', 4)
    }
    // Gilt trim and a fan of feathers on the plum costume.
    k.at(-1.96, 0.448, -0.86 + 0.215, 0.129, () => {
      k.box(0, 1.035, 0.113, 0.31, 0.04, 0.023, '#d7ae63')
      k.cyl(0.019, 1.699, 0, 0.107, 0.11, 0.051, '#ae8346', 10)
      for (const side of [-1, 0, 1])
        k.rod(
          -0.076,
          1.695,
          0,
          -0.16 + side * 0.074,
          1.91 - Math.abs(side) * 0.047,
          -0.038,
          0.028,
          cloth[side === 0 ? 1 : 4],
          5
        )
    })
    k.at(-1.23, 0, -3.76, 0, () => counter(k, 2.06, '#6b3f39', '#bf9761'))
    k.at(1.33, 0, -3.03, -0.34, () => {
      for (const s of [-1, 1]) {
        k.box(s * 1.23, 0.97, 0, 0.035, 1.94, 0.035, steel)
        k.box(s * 1.23, 0.025, 0, 0.075, 0.05, 0.61, steel)
      }
      k.box(0, 1.94, 0, 2.5, 0.035, 0.035, steel)
      for (let i = 0; i < 15; i++) {
        const x = (i - 7) * 0.153
        const h = 0.81 + (i % 4) * 0.17
        k.box(x, 1.87, 0, 0.02, 0.16, 0.022, '#cba968')
        k.box(x, 1.8 - h / 2, 0, 0.13, h, 0.42, cloth[i % cloth.length], 0, -0.15)
      }
    })
  })
}

// Coloured hanging decorations and the central menu card, after Hugh Venables,
// 17 January 2025. Exact design, text and the kitchen layout are inferred.
// https://www.geograph.org.uk/photo/7960360
function takeawayWindows(k: Kit) {
  const frame = '#e6e6e1'
  const red = '#b03c32'
  const gold = '#d59d48'
  k.box(-0.875, 1.468, 0.06, 0.056, 2.08, 0.075, frame)
  for (const x of [-1.36, 1.58]) {
    k.box(x, 1.907, -0.063, 0.012, 0.32, 0.012, gold)
    k.cyl(x, 1.61, -0.063, 0.163, 0.163, 0.03, red, 12, Math.PI / 2)
    k.box(x, 1.61, -0.04, 0.175, 0.175, 0.012, gold, 0, 0, Math.PI / 4)
    k.box(x, 1.61, -0.03, 0.13, 0.13, 0.01, red, 0, 0, Math.PI / 4)
    for (const t of [-1, 0, 1])
      k.box(x + t * 0.046, 1.347, -0.063, 0.016, 0.24 - Math.abs(t) * 0.04, 0.021, t ? red : gold)
  }
  k.box(-0.39, 1.395, -0.019, 0.62, 0.73, 0.009, '#ebe8dc')
  k.box(-0.39, 1.707, -0.01, 0.62, 0.105, 0.007, '#30604e')
  k.sign(-0.39, 1.707, -0.003, 0.34, 0.09, 'MENU', 'transparent', frame, 0, { border: false, weight: 700 })
  for (const x of [-0.54, -0.25]) {
    k.box(x, 1.582, -0.01, 0.23, 0.037, 0.007, red)
    for (let i = 0; i < 7; i++)
      k.box(x, 1.116 + i * 0.064, -0.01, 0.151 + (i % 3) * 0.04, 0.014, 0.007, '#564c4c')
  }
}

// Angled drinks fridge with a white light over five rows of cans.
function chiller(k: Kit) {
  k.box(0, 1.036, -0.136, 1.19, 2.072, 0.144, '#343a3a')
  for (const side of [-1, 1]) k.box(side * 0.571, 1.036, 0.07, 0.048, 2.072, 0.35, ink)
  k.box(0, 0.12, 0.08, 1.1, 0.24, 0.32, ink)
  k.box(0, 1.986, 0.08, 1.1, 0.172, 0.32, ink)
  k.box(0, 1.917, 0.152, 1.07, 0.042, 0.106, 'light:#e3f1ef')
  const cans = ['#498d78', '#a53732', '#c67a30', '#386684']
  for (let j = 0; j < 5; j++) {
    const y = 0.268 + j * 0.325
    k.box(0, y, 0.072, 1.09, 0.03, 0.26, steel)
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 0.098 + (Math.floor(i / 3) - 1) * 0.125
      const tint = cans[(Math.floor(i / 3) + j) % cans.length]
      k.cyl(x, y + 0.1, 0.092, 0.043, 0.043, 0.17, tint, 6)
      k.cyl(x, y + 0.191, 0.092, 0.037, 0.043, 0.012, steel, 6)
      k.box(x, y + 0.11, 0.13, 0.058, 0.037, 0.009, '#f3e6cb', 0, 0, 0.17)
    }
  }
  k.box(0, 1.069, 0.208, 1.1, 1.656, 0.01, 'plateGlass:#a4c5c8')
  k.box(-0.489, 1.1, 0.242, 0.025, 0.51, 0.048, steel)
}

export function takeaway(k: Kit) {
  // Keep clear of the private entrance at station 23.45 and the oblique party wall beyond.
  k.at(20.45, 0.026, -0.18, 0, () => {
    lining(k, 4.4, 2.72, 5.36, '#e3d6bd', '#b4a899')
    takeawayWindows(k)
    k.at(-0.15, 0, -3.38, 0, () => counter(k, 3.66, '#933331', steel))
    for (let i = 0; i < 6; i++) {
      const x = -1.61 + i * 0.584
      k.box(x, 0.47, -3.073, 0.49, 0.57, 0.017, '#742d2c')
      k.box(x, 0.47, -3.059, 0.444, 0.523, 0.017, '#963937')
    }
    k.box(0, 0.57, -4.99, 3.82, 1.14, 0.64, steel)
    // The case has narrow uprights, a bright underside and two removable pans.
    k.box(-0.86, 1.16, -3.38, 1.67, 0.43, 0.55, 'plateGlass:#c1c9c7')
    k.box(-0.86, 1.409, -3.38, 1.72, 0.07, 0.59, steel)
    k.box(-0.86, 1.362, -3.17, 1.59, 0.024, 0.09, 'light:#ffe098')
    for (const x of [-1.688, -0.861, -0.036]) k.box(x, 1.16, -3.112, 0.027, 0.43, 0.027, steel)
    for (const x of [-1.27, -0.46]) k.box(x, 0.994, -3.38, 0.76, 0.105, 0.45, steel)
    for (let i = 0; i < 4; i++) {
      const x = -1.51 + i * 0.16
      k.ball(x, 1.096, -3.37, 0.084, 0.055, 0.204, i % 2 ? '#d48a3b' : '#c57733')
    }
    for (let i = 0; i < 19; i++) {
      const x = -0.712 + (i % 6) * 0.091
      k.box(
        x,
        1.073 + 0.007 * (i % 3),
        -3.5 + Math.floor(i / 6) * 0.092,
        0.042,
        0.043,
        0.164,
        i % 2 ? '#ebbd64' : '#d99942',
        0.13,
        ((i % 4) - 1.5) * 0.47,
        0.22
      )
    }
    // Condiment bottles and a stack of folded paper bags beside the till.
    for (const [x, colour] of [
      [0.18, '#9c3126'],
      [0.31, '#dcaa44'],
    ] as const) {
      k.cyl(x, 1.052, -3.267, 0.046, 0.052, 0.224, colour, 8)
      k.cyl(x, 1.203, -3.267, 0.009, 0.048, 0.078, '#e7dfc9', 8)
    }
    for (let i = 0; i < 4; i++)
      k.box(1.29, 0.963 + i * 0.046, -3.36, 0.36, 0.046, 0.29, i % 2 ? '#c3915b' : '#d2ad79', 0, 0.045 * i)
    // Backlit price lists set into the rear service wall.
    for (const [x, title] of [
      [-1.27, 'FISH'],
      [0, 'CHIPS'],
      [1.27, 'CHINESE'],
    ] as const) {
      k.box(x, 2, -5.195, 1.25, 0.94, 0.245, '#853435')
      k.box(x, 1.9, -5.056, 1.19, 0.66, 0.028, 'light:#ffedbf')
      k.sign(x, 2.345, -5.06, 0.92, 0.201, title, 'transparent', '#faf1d9', 0, {
        border: false,
        weight: 700,
        height: 0.82,
      })
      for (let j = 0; j < 6; j++) {
        const y = 1.66 + j * 0.097
        k.box(x - 0.13, y, -5.031, 0.5 + ((j + Math.round(x)) % 3) * 0.1, 0.022, 0.012, ink)
        k.box(x + 0.43, y, -5.031, 0.12, 0.027, 0.012, ink)
      }
    }
    for (const z of [-0.89, -1.55, -2.21]) {
      k.box(-1.74, 0.44, z, 0.47, 0.09, 0.48, '#943632')
      k.box(-1.99, 0.72, z, 0.07, 0.56, 0.48, '#943632')
      for (const x of [-1.93, -1.56]) k.box(x, 0.2, z, 0.04, 0.4, 0.37, steel)
    }
    k.at(1.66, 0, -1.85, -1.11, () => chiller(k))
  })
}
