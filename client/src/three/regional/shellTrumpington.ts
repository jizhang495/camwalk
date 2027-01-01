import { counter, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { pitched, type P3 } from './placeParts'
import { bank, column, pump, roof, rows, shop, soffit, wing } from './places/plans/shellTrumpington'

// The canopy serves the High Street drive, then narrows back to the kiosk.
// Mr Ignavy, 8 August 2023. https://www.geograph.org.uk/photo/7563429
export const wall = 'paintedStock:#eae9e4'
export const slates = 'slate:#747473'
export const gold = 'enamel:#f5b71a',
  red = 'enamel:#bb1d25',
  white = 'enamel:#f1f0e8'
const dark = 'metal:#303339'
const steel = 'metal:#929491'
export const font = { font: 'Arial,sans-serif', weight: 700, border: false, height: 0.78 }

// A simple raised fan on the canopy and a smaller one on the pylon.
export function fan(k: Kit, x: number, y: number, z: number, size: number) {
  k.at(x, y, z, 0, () => {
    const r = size * 0.5
    const outer = (i: number, d: number, depth: number): P3 => {
      const a = (i * Math.PI) / 16
      return [r * d * Math.cos(a), r * d * Math.sin(a), depth]
    }
    for (let i = 0; i < 16; i++) k.tri([0, -0.556 * r, 0], outer(i, 1, 0), outer(i + 1, 1, 0), red)
    k.box(0, -0.363 * r, -0.012, r * 1.27, r, 0.027, red)
    for (let i = 0; i < 8; i++) {
      const a = 2 * i + 0.111,
        b = 2 * i + 1.889
      const start: P3 = [(3.5 - i) * 0.103 * r, -0.479 * r, 0.008]
      const mid = outer(2 * i + 1, 0.837, 0.008)
      k.tri(start, outer(a, 0.837, 0.008), mid, gold)
      k.tri(start, mid, outer(b, 0.837, 0.008), gold)
    }
    panel(k, 0, -0.465 * r, 0.011, 0.966 * r, 0.426 * r, gold)
  })
}

// A narrow red lip tilts out beneath the yellow enamel. The measured
// roof is just over five metres high. Keep the 4.2 m notices below.
function fascia(k: Kit, w: number, panels: number) {
  const pitch = (w - 0.534) / panels
  k.box(0, 0.327, -0.037, w, 0.654, 0.091, white)
  for (let i = 0; i < panels; i++) {
    const x = pitch * (i + 0.5 - panels / 2)
    k.box(x, 0.281, 0.048, pitch - 0.01, 0.341, 0.093, gold, 0.086)
    k.box(x, 0.075, 0.103, pitch - 0.01, 0.105, 0.118, red, -0.193)
  }
}

function canopy(k: Kit) {
  const [l, r, b, f] = roof
  const low = 'enamel:#bdbbb5'
  for (const bounds of [roof, wing]) {
    masonry(k, bounds, soffit + 0.64, 'metal:#a2a29e', soffit + 0.062)
    masonry(k, bounds, soffit + 0.062, low, soffit)
  }
  k.at(l, soffit, (b + f) / 2, -Math.PI / 2, () => {
    fascia(k, f - b, 7)
    k.box(5.87, 0.442, 0.182, 1.138, 0.898, 0.151, white)
    fan(k, 5.87, 0.472, 0.264, 0.799)
    for (const x of [-5.701, 2.092]) {
      k.box(x, -0.071, -0.043, 2.176, 0.152, 0.122, white)
      k.sign(x, -0.071, 0.024, 2.033, 0.144, 'Maximum Height  4.2 M', 'transparent', '#842925', 0, font)
    }
  })
  k.at((l + r) / 2, soffit, f, 0, () => fascia(k, r - l, 4))
  k.at((l + wing[1]) / 2, soffit, b, Math.PI, () => fascia(k, wing[1] - l, 7))
  k.at(r, soffit, (wing[3] + f) / 2, Math.PI / 2, () => fascia(k, f - wing[3], 4))
  k.at((r + wing[1]) / 2, soffit, wing[3], 0, () => fascia(k, wing[1] - r, 3))
  // Two white uprights flank each double-sided dispenser.
  for (const z of rows)
    for (const x of [column, 2 * pump - column]) {
      k.box(x, (soffit - 0.21) / 2, z, 0.246, soffit + 0.21, 0.255, white)
      k.box(x, soffit - 0.147, z, 0.44, 0.292, 0.456, white)
      k.box(x, soffit - 0.054, z, 0.516, 0.108, 0.525, steel)
    }
  // Break up the soffit into strips between recessed lights.
  for (let i = 1; i <= 18; i++) {
    const z = f - i * 0.903
    const length = z < wing[3] ? wing[1] : r
    k.box(length / 2, soffit - 0.006, z, length, 0.014, 0.025, 'metal:#95908b')
  }
  for (const x of [1.793, 5.809, 8.817, 13.389]) {
    for (const z of [-17.39, -14.623, -11.445, -8.258, -5.075, -2.381]) {
      if (x > r && z > wing[3] - 0.42) continue
      k.box(x, soffit - 0.017, z, 0.614, 0.041, 0.392, dark)
      k.box(x, soffit - 0.039, z, 0.551, 0.018, 0.343, 'light:#f2eada')
    }
  }
}

// The 2012 application shows the fittings from inside the shop. Keep
// an open strip down the middle so the doors of the chiller are visible.
function room(k: Kit) {
  const stock = ['#973629', '#3e5178', '#b77430', '#eca440', '#43705e', '#984448']
  k.at(-16.211, 0, -4.927, 0, () => {
    shelves(k, 3.035, steel, ['#2c3c52', '#762a2c', '#524847', '#418b9e', '#392d28', '#ba7129'], 5)
    panel(k, 0, 1.029, 0.199, 3.034, 1.984, 'plateGlass:#9babb2')
    for (let i = -2; i <= 2; i++) k.box(i * 0.757, 1.058, 0.232, 0.047, 2.092, 0.067, steel)
    k.box(0, 2.221, 0.063, 3.175, 0.261, 0.396, 'matte:#b4ae5f')
    k.box(0, 2.066, 0.271, 2.993, 0.046, 0.041, 'light:#f7f3db')
  })
  k.at(-14.051, 0, -2.037, 0, () => shelves(k, 1.229, '#b7ab90', stock, 5))
  k.at(-18.927, 0, -3.837, 0, () =>
    shelves(k, 1.117, steel, ['#313337', '#415074', '#3f424d', '#927f68', '#f7b516'], 5)
  )
  k.at(-12.679, 0, -1.626, Math.PI / 2, () => counter(k, 2.636, '#745444', '#d6c1a9'))
  k.at(-17.799, 0, -1.984, 0, () => {
    k.box(0, 1.014, 0, 0.884, 2.028, 0.652, 'matte:#642d31')
    k.sign(0, 1.825, 0.331, 0.746, 0.204, 'COSTA', 'transparent', '#f4e6e1', 0, font)
    panel(k, 0, 1.473, 0.331, 0.277, 0.232, 'glass:#698e95')
    panel(k, 0, 1.067, 0.332, 0.382, 0.328, steel)
    k.box(0, 1.094, 0.368, 0.244, 0.196, 0.117, '#292826')
    k.box(0, 0.944, 0.404, 0.399, 0.044, 0.176, steel)
    for (const s of [-1, 1])
      for (const y of [1.242, 1.445, 1.648])
        k.cyl(s * 0.295, y, 0.341, 0.033, 0.033, 0.058, white, 7, Math.PI / 2)
  })
  for (let i = 0; i < 7; i++) {
    const x = -19.101 + i * 1.071
    k.box(x, 2.556, -2.967, 0.216, 0.041, 0.213, steel)
    k.box(x, 2.533, -2.967, 0.119, 0.018, 0.118, 'light:#ffedc7')
  }
}

function face(k: Kit) {
  const l = -20.101,
    r = -12.061
  // Shop entrance on the left of a long, shallowly recessed screen.
  panel(k, (l + r) / 2, 1.244, -0.068, r - l, 2.477, 'plateGlass:#809399')
  for (const x of [l, -19.221, -18.346, -17.113, -15.878, -14.652, -13.355, r])
    k.box(x, 1.298, -0.049, 0.061, 2.612, 0.092, dark)
  for (const y of [0.059, 2.234, 2.455]) k.box((l + r) / 2, y, -0.037, r - l, 0.079, 0.087, dark)
  k.box(-19.223, 2.425, 0.039, 1.836, 0.24, 0.161, dark)
  for (const x of [-19.335, -19.121]) k.box(x, 1.132, 0.046, 0.031, 0.448, 0.079, steel)
  k.box(-15.187, 0.254, -0.067, 6.255, 0.513, 0.122, '#212224')
  k.cyl(-17.444, 1.672, -0.011, 0.308, 0.308, 0.049, '#372a24', 18, Math.PI / 2)
  k.sign(-17.444, 1.691, 0.022, 0.408, 0.181, 'deli', 'transparent', '#efeeea', 0, font)
  k.sign(-17.444, 1.549, 0.022, 0.379, 0.089, 'by Shell', 'transparent', '#efeeea', 0, font)
  k.box(-21.415, 1.858, 0.053, 2.041, 1.031, 0.121, dark)
  panel(k, -21.415, 1.858, 0.119, 1.968, 0.965, 'matte:#eee8e1')
  k.box(-16.911, 2.923, 0.275, 11.183, 0.779, 0.721, gold)
  k.box(-16.911, 2.517, 0.278, 11.187, 0.039, 0.719, white)
  k.sign(-18.756, 2.929, 0.641, 2.393, 0.512, 'SELECT', 'transparent', '#fffdf1', 0, { ...font, weight: 800 })
  for (const x of [-21.864, -19.279, -16.727, -14.186, -11.889])
    k.box(x, 2.478, 0.368, 0.306, 0.03, 0.108, 'light:#ffefc1')
}

function shopfront(k: Kit) {
  const [a, b, l, r] = shop
  const floor = 0.09,
    eaves = 3.306
  masonry(k, shop, floor, 'matte:#c3b59e')
  masonry(k, shop, eaves, wall, 2.663)
  masonry(k, [a + 5.253, b, l, r], 2.676, wall, floor)
  masonry(k, [a, a + 5.253, l, -20.101], 2.673, wall, floor)
  masonry(k, [a, a + 5.253, -12.061, r], 2.673, wall, floor)
  k.at(a, floor, 0, -Math.PI / 2, () => {
    face(k)
    room(k)
  })
  k.at((a + b) / 2, 0, (l + r) / 2, -Math.PI / 2, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: (b - a) / 2,
      eaves,
      ridge: 4.672,
      wall,
      finish: slates,
      trim: steel,
      hips: [3.941, 3.941],
      over: 0.204,
    })
  )
  // White brick projection just east of the shopfront, under a flat roof.
  masonry(k, bank, 2.526, wall)
  k.box(
    (bank[0] + bank[1]) / 2,
    2.584,
    (bank[2] + bank[3]) / 2,
    bank[1] - bank[0] + 0.211,
    0.124,
    bank[3] - bank[2] + 0.241,
    white
  )
  k.at(bank[0], 0, -9.991, -Math.PI / 2, () => {
    k.box(0, 1.124, 0.063, 0.795, 2.138, 0.15, white)
    k.box(0, 1.218, 0.161, 0.679, 1.162, 0.116, steel)
    panel(k, 0, 1.843, 0.148, 0.728, 0.256, gold)
    k.sign(0, 1.84, 0.157, 0.59, 0.127, 'ATM', 'transparent', '#473431', 0, font)
    panel(k, 0, 1.351, 0.222, 0.454, 0.296, 'glass:#545575')
    k.box(0, 1.066, 0.254, 0.533, 0.087, 0.242, dark)
  })
}

export function station(k: Kit) {
  shopfront(k)
  canopy(k)
}
