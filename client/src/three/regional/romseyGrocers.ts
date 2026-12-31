import { counter, lining, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar } from './kingstonTerraces'
import { letters, plate } from './romseyShopParts'

const tin = 'metal:#b6b7b1',
  charcoal = '#333839',
  rice = '#f2e4c1',
  provisions = ['#9c4829', '#d6aa4b', '#526539', '#efdbb0', '#be7252', '#416370']

// Angled ranks of greengrocery tubs. The fruit stands proud of the dark
// ventilated front lip, with one handwritten price card for each variety.
export function produce(k: Kit, x: number, z: number, colours: string[]) {
  const w = colours.length * 0.47
  k.box(x, 0.305, z, w - 0.07, 0.61, 0.78, '#795734')
  for (const y of [0.12, 0.32, 0.52]) k.box(x, y, z + 0.4, w, 0.173, 0.04, '#af8150')
  for (let row = 0; row < 2; row++) {
    const y = 0.61 + row * 0.235,
      at = z + 0.21 - row * 0.42
    if (row) k.box(x, y - 0.118, at, w, 0.235, 0.41, '#926f48')
    for (let i = 0; i < colours.length; i++) {
      const u = x + (i + 0.5) * 0.47 - w / 2
      k.box(u, y + 0.08, at, 0.458, 0.16, 0.402, '#294633')
      panel(k, u, y + 0.08, at + 0.204, 0.14, 0.044, '#161d16')
      for (let j = 0; j < 6; j++) {
        const tint = colours[(i + row * 2) % colours.length]
        // Only the rounded tops show above the lip of a packed tub.
        const cx = u + ((j % 3) - 1) * 0.143,
          cz = at + (j < 3 ? 0.086 : -0.076)
        for (let n = 0; n < 6; n++) {
          const a = (n * Math.PI) / 3,
            b = ((n + 1) * Math.PI) / 3
          k.tri(
            [cx, y + 0.239, cz],
            [cx + Math.cos(b) * 0.079, y + 0.159, cz + Math.sin(b) * 0.079],
            [cx + Math.cos(a) * 0.079, y + 0.159, cz + Math.sin(a) * 0.079],
            tint
          )
        }
      }
      panel(k, u + 0.135, y + 0.16, at + 0.21, 0.115, 0.078, rice)
      panel(k, u + 0.135, y + 0.16, at + 0.218, 0.075, 0.017, charcoal)
    }
  }
}

// Double-sided shelf with a lower end cap facing Mill Road. Keep the
// centre aisle visible above and alongside the short runs of cartons.
export function groceryAisle(k: Kit, x: number, z: number, start: number) {
  k.box(x, 0.69, z - 0.19, 0.076, 1.38, 3.54, '#8a8373')
  for (let row = 0; row < 4; row++) {
    const y = 0.12 + row * 0.32
    k.box(x, y, z, 0.87, 0.056, 4, '#d6c7ab')
    for (const s of [-1, 1]) {
      k.at(x, y, z, (s * Math.PI) / 2, () => {
        panel(k, 0, 0, 0.439, 4, 0.049, charcoal)
        for (let n = 0; n < 4; n++) {
          const h = 0.16 + ((n + row) % 3) * 0.048
          const tint = provisions[(start + n + row + s + 1) % provisions.length]
          const u = s * (n * 0.89 - 1.16)
          bar(k, [u - 0.434, u + 0.434], [0.028, h + 0.028], [0.038, 0.397], tint, s > 0 ? 'lt' : 'rt')
        }
      })
    }
    for (let n = 0; n < 4; n++) {
      const u = x + (n - 1.5) * 0.204,
        h = row % 2 ? 0.207 : 0.248
      const colour = provisions[(row + start + (n >> 1)) % 6]
      bar(
        k,
        [u - 0.1, u + 0.1],
        [y + 0.028, y + h + 0.028],
        [z + 1.67, z + 1.959],
        colour,
        n === 0 ? 'lt' : n === 3 ? 'rt' : 't'
      )
      panel(k, u, y + h * 0.7, z + 1.964, 0.136, 0.064, rice)
    }
  }
}

// Cases against the far walls are viewed down an aisle. Draw the lips,
// carton fronts and exposed tops together, without enclosed box backs.
function pantry(k: Kit, w: number, tint: string) {
  k.box(0, 1.057, -0.123, w, 2.114, 0.078, tint)
  for (let row = 0; row < 4; row++) {
    const y = 0.121 + row * 0.476
    bar(k, [-w / 2, w / 2], [y - 0.044, y], [-0.1, 0.175], tint, 'tb')
    for (let i = 0; i < 7; i++) {
      const x = ((i - 3) * w) / 7,
        top = y + 0.291 + 0.051 * ((i + row) % 3)
      bar(k, [x - w / 14, x + w / 14], [y, top], [-0.093, 0.131], provisions[(i + row) % 6], 't')
      panel(k, x, y + 0.178, 0.135, w * 0.09, 0.058, rice)
    }
  }
}

function chilled(k: Kit, w: number, tint: string) {
  pantry(k, w, charcoal)
  panel(k, 0, 1.09, 0.192, w, 1.94, plate)
  for (let i = -2; i <= 2; i++) k.box((i * w) / 4, 1.09, 0.2, 0.048, 1.99, 0.044, tin)
  k.box(0, 2.16, 0, w, 0.12, 0.42, tint)
  k.box(0, 2.09, 0.204, w - 0.08, 0.02, 0.028, 'light:#fff6e2')
}

// The green sign wraps the end of the gable over a small return window.
// John Sutton, 20 December 2023. https://www.geograph.org.uk/photo/7673927
function londisBoard(k: Kit, w: number, side: boolean) {
  const out = side ? 0.103 : 0.345
  k.box(0, 0, out - 0.036, w, 0.624, 0.072, '#23834e')
  k.box(0, -0.277, out + 0.004, w, 0.043, 0.014, '#df793f')
  for (const y of [-0.308, 0.308]) k.box(0, y, out, w, 0.023, 0.037, '#eeeadf')
  letters(k, 'Londis', [0, 0, out + 0.012], [1.872, 0.482], ['transparent', '#fffced'], { height: 0.94 })
}

export function londisReturn(k: Kit, w: number, h: number, base: number, tint: string) {
  const end = w / 2,
    a = end - 2.19,
    b = end - 0.293,
    mid = (a + b) / 2
  k.box(0, (2.489 + h) / 2, -0.1, w + 0.03, h - 2.489, 0.2, tint)
  for (const [l, r, top] of [
    [-end, a, 2.489],
    [a, b, 0.53],
    [b, end, 2.489],
  ])
    k.box((l + r) / 2, (base + top) / 2, -0.1, r - l, top - base, 0.2, tint)
  panel(k, mid, 1.51, -0.096, b - a, 1.97, plate)
  for (const x of [a, b]) k.box(x, 1.51, -0.055, 0.066, 2.008, 0.137, '#425348')
  for (const y of [0.532, 2.49]) k.box(mid, y, -0.033, b - a + 0.106, 0.068, 0.198, '#dbd7c8')
  panel(k, mid, 0.918, -0.082, b - a - 0.078, 0.701, '#318745')
  panel(k, mid + 0.52, 1.789, -0.085, 0.602, 0.658, '#f2d146')
  k.at(end - 1.246, 3.075, 0, 0, () => londisBoard(k, 3.182, true))
}

// One double-width convenience shop at Hope Street, with a checkout on
// the right. The interior is estimated from the earlier Mill Road study.
// https://www.londis.co.uk/our-stores/londis-mill-road
export function londis(k: Kit, w: number, h: number) {
  const pine = '#305049'
  // Omit the first part of the east lining so the return looks across
  // the same produce stand, not into a second, shallow case.
  k.box(0, -0.022, -4.256, w - 0.162, 0.044, 8.568, '#b1aaa0')
  k.box(0, h + 0.033, -4.256, w - 0.162, 0.066, 8.568, '#e8e3da')
  k.box(0, h / 2, -8.52, w - 0.416, h, 0.052, '#d4d1c2')
  for (const s of [-1, 1]) {
    const start = s < 0 ? 2.171 : 0
    k.box(s * (w / 2 - 0.225), h / 2, -(8.5 + start) / 2, 0.046, h, 8.5 - start, '#d4d1c2')
    for (const d of [1.552, 4.127, 6.702]) k.box(s * 1.922, h - 0.026, -d, 0.144, 0.052, 1.871, 'light:#fff2db')
  }
  k.at(0, h + 0.32, 0, 0, () => londisBoard(k, w - 0.023, false))
  for (const s of [-1, 1]) panel(k, s * 2.36, 0.648, 0.307, 2.805, 0.396, '#b0bdb6')
  for (const s of [-1, 1]) {
    k.at(0.993 + s * 0.061, h - 0.25, 0.473, (s * Math.PI) / 2, () => {
      panel(k, 0, 0, 0, 0.467, 0.579, '#293244')
      letters(k, 'Pay', [0, 0.116, 0.005], [0.392, 0.16], ['#edc63d', '#2a3744'])
      letters(k, 'Point', [0, -0.014, 0.005], [0.392, 0.135], ['#edc63d', '#2a3744'])
    })
  }
  k.box(0.993, h - 0.25, 0.473, 0.112, 0.579, 0.467, charcoal)
  produce(k, -2.32, -0.59, ['#c13829', '#7a963d', '#e48c28', '#e5cc58', '#536937'])
  k.at(2.53, 0, -1.52, -0.37, () => {
    counter(k, 1.96, pine, tin)
    for (let i = 0; i < 3; i++) {
      const y = 0.4 + i * 0.172
      k.box(0, y, 0.419, 1.65, 0.041, 0.19, charcoal)
      for (let j = 0; j < 6; j++)
        k.box((j - 2.5) * 0.262, y + 0.086, 0.408, 0.244, 0.13, 0.15, provisions[(i + j) % 6])
    }
  })
  for (const x of [-1.27, 1.27]) groceryAisle(k, x, -4.95, x > 0 ? 3 : 0)
  k.at(0, 0, -8.24, 0, () => chilled(k, 4.87, pine))
  k.at(0.5 - w / 2, 0, -4.069, Math.PI / 2, () => shelves(k, 3.56, '#daceb4', provisions))
  k.at(w / 2 - 0.5, 0, -4.92, -Math.PI / 2, () => shelves(k, 3.6, tin, provisions))
}

function butchers(k: Kit) {
  k.box(0, 0.407, 0, 6.9, 0.814, 0.87, '#903f39')
  k.box(0, 0.839, 0, 6.98, 0.05, 0.92, tin)
  k.box(0, 1.34, 0, 6.93, 0.068, 0.81, charcoal)
  for (const x of [-3.4, -1.7, 0, 1.7, 3.4]) k.box(x, 1.085, 0.375, 0.047, 0.442, 0.046, tin)
  panel(k, 0, 1.085, 0.378, 6.84, 0.44, plate)
  k.box(0, 1.295, 0.214, 6.76, 0.018, 0.128, 'light:#ffead4')
  for (let i = 0; i < 12; i++) {
    const x = (i - 5.5) * 0.552
    bar(k, [x - 0.266, x + 0.266], [0.864, 0.918], [-0.325, 0.325], '#faf4e9', 't')
    bar(
      k,
      [x - 0.244, x + 0.244],
      [0.918, 1.036],
      [-0.295, 0.215],
      ['#cc8172', '#e5b98d', '#a96050'][i % 3],
      'lrt'
    )
    panel(k, x, 0.965, 0.332, 0.135, 0.084, rice)
  }
}

// Preserve the photographed splay, window lettering, jars, bottles and
// ceiling diffusers. Behind those, infer a cross aisle, tills and butcher
// from the trades advertised on the glass. Stop before the rear yard notch.
// https://www.geograph.org.uk/photo/8391534
export function romseyMarket(k: Kit, span: number, h: number) {
  const mid = span / 2
  k.at(mid, 0, 0, 0, () => lining(k, span - 0.12, h, 9.66, '#c8c1af', '#a59a85'))
  k.box(mid, 0.009, -1.47, 1.84, 0.018, 1.41, '#453e36')
  for (let n = 0; n < 4; n++) groceryAisle(k, mid + (n - 1.5) * 2.92, -5.24, n)
  for (const x of [2.45, 4.57]) {
    produce(
      k,
      x,
      -1.82,
      x < 4 ? ['#995235', '#ce8844', '#dbc875', '#669147'] : ['#557536', '#bb3623', '#dca52d', '#91482e']
    )
  }
  // Two registers, handing out carrier bags beside the leftward belt.
  for (const x of [10.43, 12.71]) {
    k.at(x, 0, -2.17, Math.PI, () => counter(k, 1.73, '#655047', tin))
    k.box(x - 0.44, 1.091, -2, 0.276, 0.202, 0.06, charcoal)
    panel(k, x - 0.44, 1.098, -1.966, 0.207, 0.09, '#618f87')
    k.box(x + 0.341, 0.965, -2.15, 0.68, 0.05, 0.49, charcoal)
    k.box(x + 0.748, 1.115, -1.9, 0.123, 0.29, 0.096, '#e5dcc9')
  }
  for (const s of [-1, 1]) {
    k.at(mid + s * (mid - 0.37), 0, -4.31, (-s * Math.PI) / 2, () => pantry(k, 5.89, '#725a43'))
    k.at(mid + s * 5.43, 0, -9.34, 0, () => chilled(k, 3.4, '#484636'))
  }
  k.at(mid, 0, -8.34, 0, () => butchers(k))
  k.box(mid, 2.012, -9.53, 7.1, 0.67, 0.096, '#663731')
  letters(k, 'HALAL BUTCHER', [mid, 2.013, -9.473], [3.2, 0.41], ['transparent', rice])
}
