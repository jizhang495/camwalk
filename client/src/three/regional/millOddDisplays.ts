import type { Kit } from '../kit'
import { counter, lining, shelves } from '../blocks/displayJoinery'
import { panel } from '../wallPanel'
import { cup, disc, shelves as backShelves } from './shopProps'
import { lightBicycle } from './stEdmundsCycles'
import { letters } from './romseyShopParts'

const steel = 'metal:#b7b9b7',
  black = '#242a2c',
  ivory = '#f8f2df',
  green = '#194f41',
  blue = '#273f70'

// John Sutton, 5 January 2021, Geograph 6723742. One central leaf
// between the two display windows, with pale lettering on charcoal.
export function lifeOnABike(k: Kit, w: number, h: number, door: number, opening: number) {
  lining(k, w - 0.42, h, 7.35, '#d3cbc1', '#716d66')
  for (const side of [-1, 1]) {
    const jamb = door + (side * opening) / 2
    const pier = side * (w / 2 - 0.24)
    const span = side * (pier - jamb)
    const x = (jamb + pier) / 2
    k.box(x, 0.25, -0.46, span - 0.09, 0.5, 0.79, '#4a4847')
    k.box(x, 0.523, -0.46, span - 0.04, 0.046, 0.84, '#ba9975')
    k.at(x, 0.546, -0.45, side * 0.13, () => lightBicycle(k, side < 0 ? 7 : 8))
    k.box(x, 0.556, -0.071, 0.26, 0.206, 0.022, black)
    panel(k, x, 0.56, -0.059, 0.231, 0.176, ivory)
    panel(k, x, 0.613, -0.057, 0.18, 0.026, '#a32e2c')
    for (const u of [-0.52, 0.53]) k.box(x + u, 0.576, -0.45, 0.23, 0.06, 0.33, steel)
  }
  k.at(0.68 - w / 2, 0, -3.06, Math.PI / 2, () => lightBicycle(k, 2))
  k.at(-0.81, 0, -6.42, 0, () => {
    k.box(0, 1.55, -0.81, 2.95, 1.64, 0.06, '#813529')
    for (let i = 0; i < 10; i++) {
      const x = -1.19 + 0.26 * i
      k.box(x, 1.56, -0.74, 0.032, 0.36 + (i % 3) * 0.074, 0.036, steel)
      k.box(x, 1.77, -0.74, 0.126, 0.06, 0.061, i % 2 ? black : steel)
    }
    letters(k, 'WORKSHOP', [0, 2.16, -0.767], [2.1, 0.32], ['#813529', ivory])
    k.box(0, 0.44, -0.37, 2.9, 0.88, 0.69, '#524e48')
    k.box(0, 0.92, -0.37, 3, 0.08, 0.79, steel)
    k.cyl(0, 0.825, 0.63, 0.041, 0.041, 1.65, black, 7)
    k.box(0, 0.04, 0.63, 0.92, 0.08, 0.43, black)
    k.box(0, 1.54, 0.74, 0.13, 0.13, 0.27, steel)
    k.at(0, 0.771, 0.91, 0, () => lightBicycle(k, 3))
  })
  k.at(w / 2 - 0.45, 0, -3.05, -Math.PI / 2, () =>
    shelves(k, 2.53, black, ['#92443f', '#455355', '#c4a242', '#526d85'])
  )
  k.at(1.74, 0, -5.65, 0, () => counter(k, 1.66, '#92332e', '#9c7858'))
  letters(k, 'life on a bike', [0, h + 0.318, 0.302], [4.836, 0.478], ['#383839', ivory], {
    font: 'Georgia,serif',
    weight: 500,
    height: 0.87,
  })
}

// Hanging samples and rolls visible in the 2015 survey, figure 38.
// https://capturingcambridge.org/wp-content/uploads/2016/01/175_Mill_Road_1st-ed-2016-01-12.pdf#page=35
export function cutPriceCarpets(k: Kit, w: number, h: number, door: number) {
  k.at(w / 2, 0, -0.12, 0, () => lining(k, w - 0.18, h, 4.79, '#ebe4d7', '#aca399'))
  letters(
    k,
    'CARPETS    •    VINYLS    •    RUGS',
    [w / 2 + 0.42, h - 0.274, -0.066],
    [w - 1.54, 0.269],
    ['#221d24', '#f8d25a']
  )
  const cloth = ['#70544a', '#b18f72', '#bcb4a0', '#665d65', '#d1c2a7', '#7d8b91', '#913f39', '#77836b']
  // Two lengths of staggered samples. Header cards clamp the swatches to the rail.
  const books = (x: number, width: number, z: number, top: number, count: number) => {
    k.box(x, top, z, width, 0.057, 0.067, steel)
    for (const side of [-1, 1]) k.box(x + (side * width) / 2, top / 2, z, 0.057, top, 0.067, blue)
    for (let i = 0; i < count; i++) {
      const u = x + ((i + 0.5 - count / 2) * width) / count
      const span = (width - 0.26) / count
      for (let j = 0; j < 5; j++) {
        const tint = cloth[(i * 3 + j) % cloth.length]
        panel(k, u, top - 0.29 - j * 0.18, z + 0.08 - j * 0.021, span, 0.48, tint)
        panel(k, u, top - 0.493 - j * 0.18, z + 0.081 - j * 0.021, 0.093, 0.03, ivory)
      }
      k.box(u, top - 0.072, z + 0.062, span, 0.096, 0.052, ivory)
      panel(k, u, top - 0.067, z + 0.09, span * 0.67, 0.033, blue)
    }
  }
  books(w - 1.54, 2.55, -0.53, 1.96, 4)
  books(w - 2.45, 4.37, -4.53, 2.14, 7)
  k.at(1.33, 0, -3.54, 0, () => counter(k, 1.69, blue, '#dbbb92'))
  letters(k, 'CARPETS', [1.37, 1.82, -4.855], [1.98, 0.4], [blue, ivory])
  for (const [x, z, n] of [
    [door + 1.44, -0.55, 6],
    [w - 2.82, -2.42, 7],
  ]) {
    k.box(x, 0.169, z, n * 0.285, 0.338, 0.38, '#614d3a')
    k.box(x, 0.66, z + 0.174, n * 0.285, 0.08, 0.036, steel)
    for (const s of [-1, 1]) k.box(x + s * n * 0.14, 0.5, z + 0.174, 0.032, 0.32, 0.036, steel)
    for (let i = 0; i < n; i++) {
      const u = x + (i - (n - 1) / 2) * 0.279
      const height = 0.69 + ((i * 3) % 5) * 0.093
      cup(k, u, 0.338 + height / 2, z, 0.133, 0.133, height, cloth[(i + n) % 8], 8)
      cup(k, u, 0.34 + height, z, 0.048, 0.048, 0.008, '#493e34', 5)
      cup(k, u, 0.2 + height, z, 0.135, 0.135, 0.08, ivory, 8)
    }
  }
}

// Crates step up away from the viewer. Use small clusters of fruit on
// a shaded bed, with a ticket just above the front of each box.
export function produceStand(k: Kit, columns: number, rows: number, drape: string) {
  const fruit = ['#d36c22', '#a7b84c', '#a94529', '#f4bf47', '#67853c', '#803447']
  for (let j = 0; j < rows; j++) {
    const z = -0.39 * j,
      top = 0.72 + 0.215 * j
    k.box(0, top / 2, z, columns * 0.625, top, 0.38, drape)
    for (let i = 0; i < columns; i++) {
      const x = (i + 0.5 - columns / 2) * 0.625
      const tint = fruit[(j * 2 + i) % fruit.length]
      const rim = (i + j) % 3 === 0 ? black : '#dcc39c'
      k.box(x, top + 0.067, z, 0.582, 0.134, 0.353, rim)
      // The fruit is packed together. Fold the visible surface over
      // four rounded heaps instead of filling each crate with spheres.
      for (let n = 0; n < 4; n++) {
        const u = x + (n - 1.5) * 0.134
        const y = top + (n % 2 ? 0.25 : 0.23)
        const left: [number, number, number] = [u - 0.067, top + 0.134, z + 0.151]
        const right: [number, number, number] = [u + 0.067, top + 0.134, z + 0.151]
        const a: [number, number, number] = [u - 0.042, y, z - 0.03]
        const b: [number, number, number] = [u + 0.042, y, z - 0.03]
        k.tri(left, right, b, tint, undefined, k.scope === 'building' ? undefined : [0.69, 0.69, 1.18])
        k.tri(left, b, a, tint, undefined, k.scope === 'building' ? undefined : [0.69, 1.18, 1.18])
        k.tri(a, b, [u + 0.067, top + 0.134, z - 0.151], tint)
        k.tri(a, [u + 0.067, top + 0.134, z - 0.151], [u - 0.067, top + 0.134, z - 0.151], tint)
      }
      panel(k, x, top + 0.057, z + 0.178, 0.215, 0.066, i % 2 ? '#457296' : '#c04b28')
      panel(k, x + 0.139, top + 0.206, z + 0.157, 0.012, 0.169, black)
      panel(k, x + 0.139, top + 0.281, z + 0.159, 0.153, 0.104, ivory)
      panel(k, x + 0.139, top + 0.281, z + 0.162, 0.1, 0.024, black)
    }
  }
}

// Hilary's, John Sutton, 24 March 2020 and 19 January 2026, Geograph
// 6422666 and 8236578. Set the decorated arch over the return window.
function fruiterer(k: Kit) {
  const gold = '#f2d475',
    russet = '#743226'
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 20,
      b = ((i + 1) * Math.PI) / 20
    k.tri(
      [0, 0, 0],
      [1.808 * Math.cos(a), 0.96 * Math.sin(a), 0],
      [1.808 * Math.cos(b), 0.96 * Math.sin(b), 0],
      ivory
    )
    // The painted border follows the arch, on the same plane as the sign.
    const edge = (t: number, r: number): [number, number, number] => [
      (1.808 + r) * Math.cos(t),
      (0.96 + r) * Math.sin(t),
      0.002,
    ]
    k.tri(edge(a, -0.017), edge(a, 0.017), edge(b, 0.017), russet)
    k.tri(edge(a, -0.017), edge(b, 0.017), edge(b, -0.017), russet)
  }
  k.box(0, -0.084, 0, 3.615, 0.168, 0.032, ivory)
  letters(k, "HILARY'S", [0, 0.438, 0.016], [2.375, 0.436], [ivory, russet], {
    font: 'Georgia,serif',
    weight: 600,
    height: 0.837,
  })
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      disc(k, s * (1.156 + i * 0.148), 0.067, 0.031, 0.094, i === 1 ? gold : '#b04126')
    }
    k.box(s * 1.308, 0.194, 0.051, 0.151, 0.062, 0.017, green, 0, 0, s * 0.31)
  }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 4 - j; i++)
      disc(k, (i - 1.5 + j / 2) * 0.128, 0.137 - j * 0.101, 0.028, 0.069, '#3a507d', 7)
}

export function hilarys(k: Kit, w: number, h: number) {
  // The Catharine Street window looks onto the same stock. Leave this
  // side unlined as far as the private door, at the end of the return.
  k.box(w / 2, -0.019, -2.517, w - 0.175, 0.038, 4.881, '#927559')
  k.box(w / 2, h + 0.021, -2.517, w - 0.175, 0.042, 4.881, '#ddd4b8')
  k.box(0.056, h / 2, -2.517, 0.047, h, 4.881, '#d9c997')
  k.box(w / 2, h / 2, -4.935, w - 0.181, h, 0.05, '#e4dbb7')
  k.box(w - 0.121, h / 2, -3.78, 0.046, h, 2.343, '#e4dbb7')
  k.at(w + 0.05, 0, 0, Math.PI / 2 + 0.024, () => {
    k.box(1.872, h + 0.082, 0.138, 3.615, 0.193, 0.165, green)
    k.at(1.872, h + 0.24, 0.227, 0, () => fruiterer(k))
    for (const [i, word] of ['FRESH', 'PRODUCE'].entries()) {
      letters(k, word, [0.781 + i * 1.105, 0.294, 0.019], [0.93, 0.244], ['#ebcf52', green])
    }
  })
  for (const [i, word] of ['FRUITERERS', 'GREENGROCERS'].entries())
    letters(k, word, [2.94 + i * 1.482, h - 0.218, -0.074], [1.306, 0.313], ['#dfc280', '#632e24'], {
      font: 'Georgia,serif',
    })
  // Canvas comes down from the roller. A pale sprung bar below the hem
  // carries the short valance, with two articulated arms at the ends.
  const start = h + 0.402,
    reach = 1.425,
    fall = 0.629
  const span = w - 0.798
  k.box(w / 2 - 0.22, start, 0.178, span, 0.093, 0.176, steel)
  for (let i = 0; i < 5; i++)
    k.box(
      w / 2 - 0.22 + ((i - 2) * span) / 5,
      start - fall / 2,
      0.178 + reach / 2,
      span / 5,
      0.031,
      Math.hypot(reach, fall),
      i % 2 ? '#245b4e' : '#225849',
      Math.atan2(fall, reach)
    )
  k.box(w / 2 - 0.22, start - fall, 0.178 + reach, span + 0.033, 0.091, 0.075, ivory)
  k.box(w / 2 - 0.22, start - fall - 0.127, 0.178 + reach, span, 0.16, 0.034, green)
  for (const s of [-1, 1]) {
    const x = w / 2 - 0.22 + s * (span / 2 - 0.1)
    k.rod(x, h - 0.26, 0.063, x, h - 0.265, 0.178 + reach, 0.021, steel, 6)
  }
  k.box(w - 0.41, 0.361, -0.056, 0.41, 0.32, 0.092, green)
  panel(k, w - 0.41, 0.361, -0.009, 0.345, 0.242, '#d9b74c')
  // Bring the grass-green trestles just inside the closed panes.
  k.at(1.438, 0, -0.43, 0, () => produceStand(k, 3, 3, '#486f2e'))
  k.at(w - 0.777, 0, -2.88, -Math.PI / 2, () => produceStand(k, 3, 2, green))
  k.at(2.77, 0, -4.655, 0, () => backShelves(k, 2.14, green, ['#843825', '#6f5936', '#a7843b', '#633638'], 5))
  // Counter scale with steel pan, tare display and a hopper of paper bags.
  k.at(1.51, 0, -3.26, 0, () => counter(k, 2.14, green, '#b48353'))
  k.box(0.98, 1.035, -3.22, 0.37, 0.19, 0.33, ivory)
  k.box(0.98, 1.036, -3.044, 0.286, 0.076, 0.025, black)
  k.cyl(0.98, 1.185, -3.22, 0.259, 0.141, 0.114, steel, 10)
  for (let i = 0; i < 5; i++)
    k.box(1.43 + i * 0.029, 1.104 + i * 0.01, -3.29, 0.025, 0.33, 0.204, '#caaf82', 0, 0, -0.064 * i)
  for (const x of [0.81, 3.81]) {
    k.box(x, h - 0.17, -2.19, 0.016, 0.34, 0.016, black)
    k.cyl(x, h - 0.428, -2.19, 0.061, 0.186, 0.176, green, 10)
    k.cyl(x, h - 0.523, -2.19, 0.168, 0.168, 0.016, 'light:#ffdf94', 10)
  }
}
