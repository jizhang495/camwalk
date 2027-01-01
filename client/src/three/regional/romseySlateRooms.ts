import { bistro, counter, lining, shelves } from '../blocks/displayJoinery'
import { framedPrint } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { oval, panel } from './millPanels'
import { letters, plate } from './romseyShopParts'

// No. 224 to No. 236, from each left jamb. The fronts sit on the same
// line but have independent floor levels and a different public room depth.
const ink = '#252324',
  paper = '#f8f0dc',
  oak = '#aa7853',
  steel = 'metal:#adada8',
  brass = 'metal:#b49457'

function violin(k: Kit, x: number, y: number, z: number, wood: string) {
  k.ball(x, y + 0.107, z, 0.117, 0.119, 0.044, wood)
  k.ball(x, y + 0.261, z, 0.094, 0.109, 0.041, wood)
  k.box(x, y + 0.445, z, 0.032, 0.249, 0.034, wood)
  k.box(x, y + 0.395, z + 0.036, 0.028, 0.302, 0.019, ink)
  k.box(x, y + 0.071, z + 0.036, 0.044, 0.117, 0.021, ink)
  k.box(x, y + 0.188, z + 0.035, 0.063, 0.019, 0.04, '#ebca95')
  k.box(x, y + 0.305, z + 0.05, 0.009, 0.454, 0.005, '#d7bb89')
  k.ball(x, y + 0.593, z, 0.024, 0.034, 0.029, wood)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.024, y + 0.535 + s * 0.017, z, 0.036, 0.017, 0.021, ink)
    k.box(x + s * 0.053, y + 0.183, z + 0.034, 0.011, 0.071, 0.011, ink, 0, 0, -s * 0.18)
  }
}

export function uprightPiano(k: Kit) {
  k.box(0, 0.622, 0, 1.588, 1.244, 0.348, ink)
  k.box(0, 1.265, 0, 1.632, 0.043, 0.397, '#473328')
  k.box(0, 0.68, 0.31, 1.58, 0.116, 0.324, ink)
  k.box(0, 0.752, 0.303, 1.408, 0.028, 0.283, paper)
  for (let i = 0; i < 35; i++)
    if (i % 7 !== 2 && i % 7 !== 6) k.box((i - 17) * 0.038, 0.777, 0.287, 0.02, 0.022, 0.156, ink)
  for (const s of [-1, 1]) {
    k.box(s * 0.741, 0.347, 0.376, 0.071, 0.694, 0.061, ink)
    k.box(s * 0.169, 0.934, 0.216, 0.324, 0.277, 0.021, paper, -0.1)
  }
  k.box(0, 0.448, 0.766, 0.685, 0.063, 0.309, '#643c2f')
  for (const x of [-0.283, 0.283]) k.box(x, 0.211, 0.766, 0.055, 0.422, 0.247, ink)
}

// Stringed instruments, a piano and a room for café tables, following
// https://www.liutaiomusiccafe.co.uk/restaurant. Spacing is estimated.
export function liutaio(k: Kit, w: number, h: number) {
  // The party line angles inward on the right, losing 0.35 m in 10 m.
  k.at(w / 2 - 0.136, 0, 0, 0, () => lining(k, w - 0.51, h, 9.55, '#d4af7d', '#865d40'))
  const varnish = ['#99431c', '#c47225', '#793117']
  for (const s of [-1, 1]) {
    k.at(s < 0 ? 0.176 : w - 0.46, 0, -4.204, (-s * Math.PI) / 2, () => {
      k.box(0, 1.627, 0, 5.3, 0.96, 0.04, '#603d2c')
      k.box(0, 1.993, 0.03, 5.32, 0.067, 0.061, '#cf9d65')
      for (let i = 0; i < 10; i++) {
        const x = (i - 4.5) * 0.518
        k.box(x, 1.991, 0.088, 0.066, 0.04, 0.099, brass)
        violin(k, x, 1.411, 0.121, varnish[i % 3])
      }
    })
  }
  k.box(2.845, 0.398, -0.399, 1.87, 0.796, 0.513, '#553427')
  for (const [i, x] of [2.33, 2.76, 3.367].entries()) {
    k.box(x, 0.836, -0.413, 0.25, 0.08, 0.21, ink)
    k.box(x, 1.091, -0.486, 0.033, 0.43, 0.036, ink)
    violin(k, x, 0.886, -0.401, varnish[i])
  }
  for (const [x, d] of [
    [5.323, 1.031],
    [2.081, 3.379],
    [4.945, 3.564],
    [2.087, 5.803],
    [5.024, 6.01],
  ]) {
    k.at(x, 0, -d, x - 5.62, () => bistro(k, oak, '#784031'))
    k.box(x, h - 0.267, -d, 0.017, 0.534, 0.017, ink)
    k.cyl(x, h - 0.571, -d, 0.084, 0.209, 0.162, '#99482b', 8)
    k.cyl(x, h - 0.657, -d, 0.169, 0.169, 0.012, 'light:#ffcf84', 8)
  }
  k.at(1.859, 0, -8.826, 0.213, () => uprightPiano(k))
  k.at(4.859, 0, -8.075, 0, () => counter(k, 2.508, '#754632', oak))
  framedPrint(k, 1.804, 1.854, -9.496, 1.104, 0.681, 2)
}

const packs = ['#366d91', '#d1c06b', '#b74257', '#789256', '#9091b3', '#cf783c']

// Low glass cases leave a view through to the blue shelf lights.
function podCase(k: Kit, w: number) {
  k.box(0, 0.376, 0, w, 0.752, 0.527, '#30353d')
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.018), 0.988, 0, 0.036, 0.472, 0.526, steel)
  panel(k, 0, 0.989, 0.25, w - 0.07, 0.47, plate)
  k.box(0, 1.239, 0, w + 0.037, 0.035, 0.553, ink)
  k.box(0, 1.211, 0.168, w - 0.097, 0.023, 0.049, 'light:#aee1fc')
  for (let row = 0; row < 2; row++) {
    const y = 0.766 + row * 0.218
    k.box(0, y, 0, w - 0.072, 0.023, 0.481, '#7e8488')
    for (let j = 0; j < 10; j++) {
      const x = ((j - 4.5) * (w - 0.13)) / 10
      if (row) {
        k.cyl(x, y + 0.081, 0.084, 0.026, 0.026, 0.136, packs[j % 6], 6)
        k.cyl(x, y + 0.16, 0.084, 0.014, 0.018, 0.022, ink, 6)
      } else k.box(x, y + 0.092, 0.067, (w - 0.21) / 10, 0.158, 0.118, packs[Math.floor(j / 2)])
    }
  }
}

export function ecigwizard(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.183, h, 6.84, '#585d63', '#5e5951'))
  for (const s of [-1, 1]) {
    k.at(w / 2 + s * 1.55, 0, -0.784, -s * 0.12, () => podCase(k, 1.381))
    k.at(w / 2 + s * (w / 2 - 0.346), 0, -3.531, (-s * Math.PI) / 2, () => {
      shelves(k, 3.56, ink, packs, 6)
      for (const y of [0.482, 1.134, 1.786, 2.067]) k.box(0, y, 0.175, 3.48, 0.025, 0.024, 'light:#89dafe')
    })
  }
  k.at(1.53, 0, -5.564, 0, () => podCase(k, 1.93))
  k.at(3.511, 0, -5.564, 0, () => counter(k, 1.976, '#1f3746', steel))
  panel(k, w / 2, 1.738, -6.78, 3.407, 0.762, ink)
  letters(k, 'ecigwizard', [w / 2, 1.735, -6.763], [2.893, 0.542], ['transparent', '#5cc6e8'])
}

function bench(k: Kit, length: number, fabric: string) {
  k.box(0, 0.205, 0, length - 0.1, 0.41, 0.489, '#684632')
  k.box(0, 0.469, 0, length, 0.118, 0.576, fabric)
  k.box(0, 0.761, -0.247, length, 0.522, 0.119, fabric, -0.075)
}

export function wellness(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.206, h, 6.04, '#e2d5ad', '#b48a5a'))
  k.at(w - 0.537, 0, -2.546, -Math.PI / 2, () => bench(k, 2.13, '#7b8d54'))
  k.at(2.671, 0, -4.443, 0, () => counter(k, 2.876, '#815538', oak))
  for (const u of [1.421, 2.119, 2.817, 3.515]) k.box(u, 1.297, -5.946, 0.055, 2.306, 0.089, '#745235')
  for (const y of [1.275, 1.793]) {
    k.box(2.471, y, -5.775, 2.194, 0.05, 0.333, oak)
    for (let i = 0; i < 3; i++) {
      const x = 1.77 + i * 0.698
      for (const offset of [-0.132, 0.132, 0]) {
        const v = y + (offset === 0 ? 0.301 : 0.132)
        k.cyl(x + offset, v, -5.758, 0.104, 0.104, 0.307, i === 1 ? '#a59a78' : paper, 9, Math.PI / 2)
        oval(k, x + offset, v, -5.6, 0.072, 0.072, '#c3bda1')
      }
    }
  }
  // Bamboo screen shields the private treatment area.
  for (let i = 0; i < 9; i++)
    k.box(0.264 + i * 0.118, 1.106, -5.149, 0.114, 2.212, 0.076, i % 2 ? '#8c6c39' : '#c29856')
  k.box(2.897, 0.476, -0.483, 1.777, 0.952, 0.444, '#a17d53')
  for (let i = 0; i < 3; i++) {
    const x = 2.345 + i * 0.529
    k.cyl(x, 1.067, -0.452, 0.147, 0.111, 0.23, '#e4dac6', 8)
    for (let j = 0; j < 5; j++) {
      const reach = (j - 2) * 0.09,
        y = 1.711 - Math.abs(reach) * 1.7 + 0.055 * i
      k.rod(x, 1.179, -0.45, x + reach, y, -0.432, 0.018, '#567044', 5)
      k.ball(x + reach, y, -0.443, 0.055, 0.085, 0.035, j % 2 ? '#4b6f37' : '#799947')
    }
  }
}

function kitchen(k: Kit, x: number, z: number, h: number, colour: string) {
  k.box(x, 0.453, z, 3.317, 0.906, 0.775, steel)
  k.box(x, 0.942, z, 3.409, 0.073, 0.856, ink)
  k.box(x, h - 0.35, z, 3.569, 0.414, 0.935, steel)
  for (let i = 0; i < 3; i++) {
    const u = x + (i - 1) * 1.118
    k.box(u, 0.889, z + 0.402, 1.038, 0.18, 0.041, colour)
    for (const dx of [-0.313, -0.17, 0.24])
      k.cyl(u + dx, 0.883, z + 0.434, 0.036, 0.036, 0.03, ink, 6, Math.PI / 2)
    k.box(u, h - 0.408, z + 0.48, 0.986, 0.218, 0.02, ink)
    for (let j = 0; j < 6; j++) panel(k, u + (j - 2.5) * 0.15, h - 0.408, z + 0.494, 0.023, 0.171, '#8a8d89')
    k.box(u, h - 0.567, z + 0.253, 0.847, 0.02, 0.116, 'light:#fff0d7')
  }
}

export function chippy(k: Kit, w: number, h: number) {
  const blue = '#244654'
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.171, h, 6.362, '#e9e6d9', '#767678'))
  kitchen(k, 2.31, -5.85, h, blue)
  k.at(0.529, 0, -2.093, Math.PI / 2, () => bench(k, 2.245, blue))
  k.at(2.158, 0, -3.956, 0, () => counter(k, 3.545, blue, steel))
  // Warm cabinet over a row of individual pans.
  k.box(1.59, 1.591, -3.951, 2.149, 0.147, 0.583, steel)
  k.box(1.59, 1.504, -3.847, 2.036, 0.029, 0.191, 'light:#ffdb8b')
  panel(k, 1.59, 1.234, -3.661, 2.088, 0.579, plate)
  for (const x of [0.556, 1.587, 2.625]) k.box(x, 1.23, -3.661, 0.036, 0.58, 0.04, steel)
  for (let i = 0; i < 4; i++) {
    const x = 0.827 + i * 0.504
    k.box(x, 0.973, -3.971, 0.463, 0.067, 0.512, '#eee1bc')
    for (let j = 0; j < 3; j++)
      k.ball(x + 0.024 * j, 1.059, -3.808 - j * 0.149, 0.191, 0.063, 0.074, i % 2 ? '#dbad52' : '#bb772e')
  }
  k.box(1.812, 0.931, -0.388, 2.374, 0.051, 0.438, oak)
  for (const x of [0.853, 2.581]) {
    k.box(x, 0.455, -0.359, 0.086, 0.91, 0.259, ink)
    k.cyl(x, 1.057, -0.385, 0.048, 0.051, 0.2, '#a24732', 7)
    k.cyl(x, 1.19, -0.385, 0.015, 0.04, 0.066, paper, 7)
  }
  letters(k, 'FISH & CHIPS', [1.538, 1.59, -3.653], [1.305, 0.142], ['transparent', ink])
}

// The 28 August 2025 view retains the Broadway Drycleaners board.
// The rails and equipment behind that frontage are illustrative.
export function broadway(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.16, h, 6.937, '#dfdace', '#797271'))
  k.at(3.029, 0, -4.467, 0, () => counter(k, 3.54, '#425749', '#d0c1a3'))
  for (let i = 0; i < 4; i++) {
    const x = 1.112 + i * 0.981
    k.box(x, 0.736, -6.216, 0.952, 1.472, 1.043, steel)
    k.box(x, 1.311, -5.687, 0.904, 0.253, 0.036, ink)
    panel(k, x - 0.143, 1.31, -5.664, 0.24, 0.088, '#6aaba4')
    k.cyl(x + 0.254, 1.306, -5.638, 0.071, 0.071, 0.051, steel, 8, Math.PI / 2)
    k.cyl(x, 0.668, -5.651, 0.383, 0.383, 0.108, '#ced3cd', 16, Math.PI / 2)
    k.cyl(x, 0.668, -5.588, 0.32, 0.32, 0.035, '#30444c', 16, Math.PI / 2)
  }
  // Tagged coats with translucent sleeves. Two short rails flank the doors.
  for (const s of [-1, 1]) {
    k.at(w / 2 + s * (w / 2 - 0.515), 0, -2.2, (-s * Math.PI) / 2, () => {
      k.box(0, 1.933, 0, 2.826, 0.037, 0.037, steel)
      for (const u of [-1.354, 1.354]) k.box(u, (h + 1.93) / 2, 0, 0.024, h - 1.93, 0.024, steel)
      for (let j = 0; j < 14; j++) {
        const x = 1.203 - j * 0.184
        const textile = ['#edd7b8', '#4a5863', '#f4f3ea', '#403937'][(j + 1 + s) % 4]
        k.box(x, 1.865, 0, 0.012, 0.154, 0.012, ink)
        k.box(x, 1.307, 0, 0.114, 0.976, 0.47, textile)
        k.box(x, 1.304, 0, 0.153, 1.069, 0.524, plate)
        panel(k, x, 1.609, 0.268, 0.082, 0.139, j % 3 ? paper : '#e6bb70')
      }
    })
  }
  for (let i = 0; i < 5; i++)
    k.box(1.872, 0.974 + i * 0.071, -4.419, 0.554, 0.066, 0.403, i % 2 ? '#d8ded5' : paper)
}

const blue = '#233985'

function screens(k: Kit) {
  for (let j = 0; j < 4; j++) {
    const x = (j - 1.5) * 1.213
    k.box(x, 1.691, 0, 1.187, 0.818, 0.08, ink)
    panel(k, x, 1.691, 0.044, 1.117, 0.745, j === 2 ? '#659352' : '#233c64')
    if (j === 2) {
      // A pitch with touchlines and halfway circle.
      for (const s of [-1, 1]) {
        panel(k, x + s * 0.484, 1.691, 0.046, 0.012, 0.56, paper)
        panel(k, x, 1.691 + s * 0.28, 0.046, 0.981, 0.012, paper)
      }
      oval(k, x, 1.691, 0.046, 0.186, 0.186, paper)
      oval(k, x, 1.691, 0.049, 0.162, 0.162, '#659352')
      panel(k, x, 1.691, 0.052, 0.012, 0.56, paper)
      continue
    }
    panel(k, x, 1.964, 0.048, 1.063, 0.089, '#e3c647')
    for (let row = 0; row < 5; row++) {
      const y = 1.848 - row * 0.105
      panel(k, x - 0.221, y, 0.049, 0.361 + 0.056 * ((row + j) % 4), 0.035, paper)
      for (const u of [0.188, 0.392]) panel(k, x + u, y, 0.049, 0.102, 0.038, row % 2 ? '#c2dbeb' : '#d08859')
    }
  }
}

function writingDesk(k: Kit) {
  k.box(0, 0.476, 0, 1.625, 0.952, 0.538, blue)
  k.box(0, 0.983, 0, 1.776, 0.062, 0.672, '#d9c398')
  k.box(0, 1.076, -0.227, 1.683, 0.132, 0.14, '#1a2345')
  for (let j = 0; j < 5; j++) {
    const x = (j - 2) * 0.302
    k.box(x, 1.124, -0.216, 0.228, 0.184, 0.035, paper, -0.16)
    k.box(x, 1.026, 0.109, 0.175, 0.024, 0.239, paper, 0, j % 2 ? 0.138 : -0.234)
  }
}

export function bettingShop(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.099, h, 8.22, '#b7b8bc', '#434761'))
  k.box(5.485, 0.007, -1.574, 1.39, 0.014, 1.121, '#282a31')
  for (const s of [-1, 1]) {
    k.at(s < 0 ? 0.164 : w - 0.164, 0, -3.862, (-s * Math.PI) / 2, () => screens(k))
    for (const d of [2.181, 4.564]) k.at(4.827 + s * 2.315, 0, -d, s * 0.392, () => writingDesk(k))
  }
  k.at(w / 2, 0, -6.793, 0, () => counter(k, 5.453, blue, '#cbd5d5'))
  k.at(w / 2, 0, -8.102, 0, () => screens(k))
  // One blue poster and a small coupon board leave the main panes clear.
  for (const x of [1.354, 8.737]) {
    for (const dx of [-0.337, 0.337]) k.box(x + dx, h / 2, -0.184, 0.013, h, 0.013, steel)
    k.box(x, 1.146, -0.172, 0.785, 1.159, 0.035, '#142756')
    panel(k, x, 1.61, -0.15, 0.724, 0.146, blue)
    letters(k, 'CORAL', [x, 1.609, -0.142], [0.517, 0.119], ['transparent', paper])
    for (let j = 0; j < 4; j++)
      panel(k, x, 1.38 - j * 0.18, -0.149, 0.553 - (j % 2) * 0.14, 0.077, j === 1 ? '#f8d74f' : paper)
  }
}
