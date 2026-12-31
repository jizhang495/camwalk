import { panel } from '../blocks/botolphMasonry'
import { counter, lining, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'

const steel = 'metal:#b9bec1'
const brass = 'metal:#b99a65'
const dark = '#2b282b'
const cream = '#f5efdc'
const shampoo = ['#cc9371', '#b9cec8', '#ebe4ca', '#744638']

// Estimates of the fittings visible from the pavement. One metre behind
// the styling ledge, with a circular foot, hydraulic column and footrest.
function chair(k: Kit, seat: string, wash = false) {
  k.cyl(0, 0.034, 0, 0.22, 0.28, 0.068, steel, 10)
  k.cyl(0, 0.25, 0, 0.066, 0.066, 0.38, steel, 6)
  k.box(0, 0.49, 0, 0.58, 0.13, 0.5, seat)
  k.box(0, 0.737, wash ? -0.33 : 0.24, 0.58, 0.53, 0.12, seat, wash ? -0.51 : 0.12)
  for (const s of [-1, 1]) {
    k.box(0.285 * s, 0.57, 0, 0.04, 0.23, 0.32, steel)
    k.box(0.285 * s, 0.7, 0, 0.086, 0.06, 0.43, seat)
  }
  const end = wash ? 1 : -1
  k.box(0, 0.332, end * 0.26, 0.04, 0.27, 0.035, steel, -end * 0.4)
  k.box(0, 0.21, end * 0.33, 0.39, 0.04, 0.13, steel)
}

// Labelled pump bottles in small families. The larger series stand by
// the window, the threes sit to one side of a styling station.
function bottles(k: Kit, x: number, y: number, z: number, count: number) {
  for (let i = 0; i < count; i++) {
    const u = x + i * 0.115
    const h = 0.15 + ((i + 1) % 3) * 0.034
    k.cyl(u, y + h / 2, z, 0.041, 0.046, h, shampoo[(i >> 1) % 4], 6)
    panel(k, u, y + h * 0.52, z + 0.043, 0.05, 0.066, cream)
    k.cyl(u, y + h + 0.016, z, 0.022, 0.022, 0.032, dark, 5)
    if (i % 3) k.box(u, y + h + 0.038, z + 0.02, 0.023, 0.013, 0.067, dark)
  }
}

// Shallow product shelves clear of the doors, with a darker back panel
// and a slim light under the cornice.
function retail(k: Kit, wood: string) {
  panel(k, 0, 1.585, 0.005, 1.16, 1.32, wood)
  k.box(0, 2.236, 0.114, 1.16, 0.058, 0.225, wood)
  k.box(0, 2.199, 0.159, 1, 0.017, 0.042, 'light:#fee5b9')
  for (let row = 0; row < 3; row++) {
    const y = 1 + row * 0.401
    k.box(0, y - 0.019, 0.121, 1.16, 0.038, 0.242, wood)
    const side = row === 1 ? -1 : 1
    bottles(k, -0.115 - side * 0.322, y, 0.127, 3)
    for (let i = 0; i < 3; i++) {
      const x = (0.113 + i * 0.142) * side
      k.box(x, y + 0.123, 0.124, 0.133, 0.246, 0.11, shampoo[row])
      panel(k, x, y + 0.17, 0.181, 0.097, 0.029, dark)
    }
  }
}

export function styling(k: Kit, frame: string, seat: string, round = false) {
  if (round) {
    k.cyl(0, 1.6, 0.042, 0.556, 0.556, 0.066, frame, 24, Math.PI / 2)
    k.cyl(0, 1.6, 0.08, 0.521, 0.521, 0.018, 'glass:#b6c9ce', 24, Math.PI / 2)
  } else {
    k.box(0, 1.56, 0.04, 1.01, 1.21, 0.074, frame)
    k.box(0, 1.56, 0.079, 0.925, 1.12, 0.012, 'glass:#b6c9ce')
    for (const s of [-1, 1]) k.box(0.48 * s, 1.56, 0.083, 0.022, 1.1, 0.014, 'light:#fee5b9')
  }
  k.box(0, 0.85, 0.157, 1.32, 0.14, 0.315, frame)
  k.box(0, 0.92, 0.17, 1.35, 0.042, 0.35, '#e6dbcd')
  for (const s of [-1, 1]) k.box(0.31 * s, 0.849, 0.319, 0.19, 0.024, 0.017, steel)
  bottles(k, -0.562, 0.941, 0.218, 3)
  k.at(0, 0, 1.02, 0, () => chair(k, seat))
}

export function basin(k: Kit) {
  k.box(0, 0.36, 0.32, 0.42, 0.72, 0.43, dark)
  k.cyl(0, 0.8, 0.32, 0.308, 0.201, 0.19, cream, 10)
  k.cyl(0, 0.898, 0.32, 0.255, 0.255, 0.008, '#a3adb0', 10)
  k.box(-0.155, 0.96, 0.106, 0.034, 0.17, 0.034, steel)
  k.box(-0.155, 1.04, 0.154, 0.034, 0.032, 0.143, steel)
  k.at(0, 0, 1.04, 0, () => chair(k, dark, true))
}

function display(k: Kit, width: number, wood: string) {
  k.box(0, 0.412, 0, width - 0.1, 0.824, 0.34, wood)
  k.box(0, 0.849, 0, width, 0.05, 0.39, cream)
  bottles(k, 0.139 - width / 2, 0.874, 0.046, 6)
  for (let i = 0; i < 3; i++)
    k.box(width / 2 - 0.264, 0.916 + i * 0.081, 0, 0.341 - i * 0.02, 0.081, 0.266, i === 1 ? '#c0b5a2' : cream)
}

// No 13 is a one-to-one boutique. Keep a single styling chair
// and a wash chair at the back, with hair products at the window.
// https://www.matchhair.co.uk/about-us
export function match(k: Kit) {
  k.at(2.08, 0, -0.035, 0, () => lining(k, 3.58, 2.83, 5.49, '#c3ad99', '#967a5f'))
  k.at(1.36, 0, -0.34, 0, () => display(k, 1.42, '#784649'))
  k.at(2.54, 0, -5.47, 0, () => styling(k, '#794141', '#513336'))
  k.at(1.05, 0, -5.47, 0, () => basin(k))
  k.at(3.82, 0, -1.23, -Math.PI / 2, () => retail(k, '#784649'))
  k.at(3.39, 0, -3.4, -Math.PI / 2, () => counter(k, 1.42, '#744444', cream))
}

// No 14 has a green reception desk, manicure table and diffuser display
// screening the treatment rooms. https://www.theholisticharmony.co.uk/
export function harmony(k: Kit) {
  const sage = '#5c766b'
  k.at(1.9, 0, -0.035, 0, () => lining(k, 3.56, 2.75, 4.69, '#c5c0a7', '#b2906e'))
  k.at(1.29, 0, -0.75, 0, () => counter(k, 1.84, sage, cream))
  for (let i = 0; i < 3; i++) {
    const x = 0.659 + i * 0.235
    k.cyl(x, 1.013, -0.65, 0.069, 0.074, 0.146, i === 0 ? '#bc7d48' : '#e5d7a8', 8)
    k.cyl(x, 1.104, -0.65, 0.032, 0.033, 0.042, brass, 6)
    for (const d of [-1, 0, 1]) k.rod(x, 1.125, -0.65, x + d * 0.066, 1.34, -0.62, 0.006, '#a37746', 4)
  }
  k.at(3.625, 0, -1.24, -Math.PI / 2, () => retail(k, sage))
  k.at(1.85, 0, -4.45, 0, () => display(k, 2.79, sage))
  k.box(1.65, 1.868, -4.65, 1.29, 1.04, 0.065, '#ac895b')
  k.box(1.65, 1.868, -4.61, 1.21, 0.96, 0.021, sage)
  k.box(1.65, 1.84, -4.593, 0.015, 0.762, 0.009, cream)
  for (const s of [-1, 1]) {
    k.box(1.78 + 0.51 * s, 0.37, -2.79, 0.12, 0.74, 0.59, sage)
    k.at(1.78, 0, -2.79 + s * 0.69, s > 0 ? 0 : Math.PI, () => chair(k, '#b9847f'))
    for (let j = 0; j < 3; j++) {
      const span = 0.369 - j * 0.082
      const y = 1.5 + j * 0.224
      k.rod(1.65, y, -4.588, 1.65 + s * span, y + 0.137, -4.588, 0.008, cream, 4)
      k.ball(1.65 + s * span, y + 0.137, -4.59, 0.116, 0.059, 0.022, cream)
    }
  }
  k.box(1.78, 0.75, -2.79, 1.32, 0.06, 0.64, cream)
  k.box(1.78, 0.835, -2.79, 0.36, 0.11, 0.16, '#c59191')
  for (let i = 0; i < 5; i++) {
    k.cyl(
      1.29 + i * 0.066,
      0.815,
      -2.63,
      0.026,
      0.025,
      0.07,
      ['#94464b', '#d99796', '#b86984', '#672f51', '#aa3a37'][i],
      6
    )
    k.cyl(1.29 + i * 0.066, 0.874, -2.63, 0.012, 0.012, 0.05, dark, 6)
  }
}

// Three lights between green pilasters. The round mirrors have black rims
// and the seats are dark, as in the salon's more recent branding.
// https://jamesstreethair.com/about
export function james(k: Kit) {
  k.at(8.24, 0, -0.12, 0, () => lining(k, 4.94, 2.94, 5.92, '#d9d0c5', '#997f6b'))
  k.at(6.85, 0, -0.488, 0, () => display(k, 1.465, '#334c42'))
  k.at(9.71, 0, -4.27, 0, () => counter(k, 1.72, '#29292b', '#ba976a'))
  for (const d of [1.41, 3.21])
    k.at(5.825, 0, -d, Math.PI / 2, () => {
      panel(k, 0, 1.42, 0, 1.56, 2.84, '#334c42')
      k.box(0, 2.34, 0.079, 0.911, 0.072, 0.156, dark)
      k.box(0, 2.292, 0.089, 0.825, 0.026, 0.073, 'light:#fff1d7')
      styling(k, dark, dark, true)
    })
  k.at(8.2, 0, -5.99, 0, () => basin(k))
  k.at(9.84, 0, -5.81, 0, () => shelves(k, 1.6, dark, shampoo, 5))
  k.at(10.66, 0, -2.73, -Math.PI / 2, () => styling(k, dark, dark, true))
}

// Brass-framed mirrors seen past the three small lights of No 37.
// https://adam4hair.com/contact/
export function adam(k: Kit) {
  const timber = '#86634e'
  k.at(2.64, 0, -0.025, 0, () => lining(k, 5.048, 2.92, 5.68, '#8b7563', '#897461'))
  for (const x of [2.25, 3.2, 4.15]) {
    k.box(x, 2.59, -0.595, 0.012, 0.66, 0.012, dark)
    k.cyl(x, 2.22, -0.595, 0.038, 0.121, 0.156, brass, 8)
    k.cyl(x, 2.126, -0.595, 0.095, 0.064, 0.048, 'light:#ffda95', 8)
  }
  k.at(1.02, 0, -2.13, Math.PI / 2, () => counter(k, 1.67, timber, cream))
  k.at(2.15, 0, -5.65, 0, () => basin(k))
  k.at(0.374, 0, -4.26, Math.PI / 2, () => shelves(k, 2.17, timber, shampoo))
  k.at(3.27, 0, -0.386, 0, () => display(k, 1.86, timber))
  for (const d of [1.82, 3.53]) k.at(5.12, 0, -d, -Math.PI / 2, () => styling(k, brass, '#442928', true))
  k.at(3.85, 0, -5.65, 0, () => styling(k, brass, '#442928', true))
}

// The salon wraps around the recessed Prospect Row door. Keep the sight
// line across to both lights on Eden Street. https://www.companyhair.co.uk/
export function company(k: Kit) {
  const black = '#25262b'
  k.at(1.83, 0, -2.08, 0, () => display(k, 1.71, black))
  k.at(8.48, 0, -2.6, -Math.PI / 2, () => retail(k, black))
  k.at(6.85, 0, -2.493, 0, () => counter(k, 2.02, black, cream))
  k.at(0.22, 0, -4.5, 0, () => styling(k, black, '#693937'))
  k.box(0.22, 1.28, -4.57, 1.41, 2.56, 0.14, '#807971')
  k.at(0.22, 0, -4.64, Math.PI, () => styling(k, black, '#693937'))
  for (const x of [1.57, 3.07]) k.at(x, 0, -8.31, 0, () => basin(k))
  for (const d of [4.46, 6.2]) k.at(8.49, 0, -d, -Math.PI / 2, () => styling(k, black, '#693937'))
  k.at(5.78, 0, -8.13, 0, () => shelves(k, 3.2, '#a97e5f', shampoo, 5))
  for (const x of [1.51, 4.25, 6.95]) k.box(x, 2.913, -5.25, 0.085, 0.034, 4.6, 'light:#fff1d7')
}
