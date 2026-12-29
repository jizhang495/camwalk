import type { Kit } from '../kit'
import { panel } from '../wallPanel'

const cocoa = '#49362f'
const plum = '#552f52'
const cream = '#f4e7d2'
const brass = 'metal:#bf9056'
const copper = 'enamel:#bb6838'
const iron = '#343134'
const flavours = ['#754439', '#d09d5e', '#d8bd98', '#964c45', '#684337', '#e2aa71']
const cartons = [plum, '#927457', '#ae8079', '#426369', '#684359']

// An open copper pan with a long paddle and two loop handles, on a
// separate stove beside the marble table (Leighton Travels, May 2019).
function pan(k: Kit) {
  k.box(0, 0.334, 0, 0.676, 0.668, 0.737, iron)
  k.cyl(0, 0.684, 0, 0.331, 0.325, 0.042, '#242225', 16)
  k.cyl(0, 0.859, 0, 0.319, 0.212, 0.319, copper, 20)
  k.cyl(0, 1.021, 0, 0.334, 0.33, 0.029, 'metal:#e3a56e', 20)
  k.cyl(0, 1.038, 0, 0.304, 0.304, 0.011, '#d5934c', 20)
  k.rod(-0.033, 1.029, 0, 0.346, 1.588, -0.071, 0.018, '#b88c58', 8)
  for (const s of [-1, 1]) {
    const edge = s * 0.381
    for (const x of [-0.081, 0.081]) k.rod(x, 0.934, 0.267 * s, x, 0.971, edge, 0.014, brass)
    k.rod(-0.081, 0.971, edge, 0.081, 0.971, edge, 0.014, brass)
    k.cyl(0.34, 0.529, s * 0.125, 0.037, 0.037, 0.04, brass, 8, 0, 0, Math.PI / 2)
  }
}

// The work area faces the length of the narrow customer aisle.
// The width of the slab and the position of the stove are estimated.
function worktop(k: Kit) {
  k.box(0, 0.444, 0, 0.953, 0.888, 2.719, cocoa)
  k.box(0, 0.831, 0, 0.983, 0.068, 2.761, brass)
  k.box(0, 0.91, 0, 1.04, 0.094, 2.8, 'honedStone:#f1ebdf')
  for (let i = -1; i <= 1; i++) {
    const z = i * 0.89
    k.box(0.48, 0.453, z, 0.023, 0.537, 0.78, '#715143')
    k.box(0.495, 0.453, z, 0.009, 0.473, 0.713, cocoa)
    k.cyl(0.512, 0.658, z, 0.023, 0.023, 0.04, brass, 8, 0, 0, Math.PI / 2)
  }
  // A folded log, a loose fan of slices and a steel scraper.
  k.box(-0.063, 1.005, 0.494, 0.505, 0.096, 0.193, '#b97f44')
  k.cyl(-0.063, 1.053, 0.494, 0.096, 0.096, 0.505, '#d59759', 12, 0, 0, Math.PI / 2)
  for (let i = 0; i < 3; i++) {
    const u = 0.245 + 0.084 * i,
      z = 0.488 + i * 0.048
    k.box(u, 1.005, z, 0.072, 0.096, 0.193, '#b97f44')
    k.cyl(u, 1.053, z, 0.096, 0.096, 0.072, '#d59759', 12, 0, 0, Math.PI / 2)
  }
  k.box(-0.059, 0.964, -0.13, 0.194, 0.014, 0.157, 'metal:#cfcccc', 0, -0.21)
  k.rod(-0.041, 0.972, -0.203, 0.006, 0.993, -0.438, 0.022, iron, 8)
  for (const x of [-0.327, 0.327]) {
    k.box(x, 1.003, 1.235, 0.16, 0.092, 0.018, plum)
    panel(k, x, 1.016, 1.246, 0.104, 0.018, cream)
  }
}

// Grouped gift cartons with paper sleeves on the right and behind the till.
function shelving(k: Kit, w: number, rows: number) {
  k.box(0, 1.149, -0.145, w, 2.298, 0.054, cocoa)
  k.box(0, 0.256, 0, w, 0.512, 0.378, '#714d37')
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.024), 1.112, 0, 0.048, 2.224, 0.362, cocoa)
  const count = Math.floor(w / 0.317)
  for (let i = 0; i < rows; i++) {
    const y = 0.522 + 0.339 * i
    k.box(0, y, 0, w, 0.042, 0.398, '#a98760')
    for (let j = 0; j < count; j++) {
      const u = (j + 0.5 - count / 2) * 0.311
      const h = 0.177 + ((i + j) % 3) * 0.038
      k.box(u, y + 0.021 + h / 2, 0.018, 0.283, h, 0.214, cartons[(i * 2 + Math.floor(j / 2)) % 5])
      panel(k, u, y + h * 0.66, 0.127, 0.183, 0.054, cream)
      panel(k, u, y + h * 0.66, 0.13, 0.121, 0.01, plum)
    }
  }
}

function counter(k: Kit) {
  k.box(0, 0.438, 0, 2.23, 0.876, 0.649, cocoa)
  k.box(0, 0.905, 0, 2.299, 0.066, 0.714, '#906246')
  for (const x of [-0.734, 0, 0.734]) {
    k.box(x, 0.462, 0.334, 0.646, 0.611, 0.027, '#8d6747')
    k.box(x, 0.462, 0.35, 0.598, 0.561, 0.013, cocoa)
  }
  for (let i = 0; i < 6; i++) {
    const x = (i - 3.13) * 0.28
    k.box(x, 0.959, 0.085, 0.269, 0.042, 0.418, cream)
    for (let j = 0; j < 3; j++) k.box(x, 1.025, 0.207 - 0.124 * j, 0.234, 0.09, 0.114, flavours[(i + j) % 6])
    k.box(x, 0.985, 0.314, 0.154, 0.094, 0.012, plum)
    panel(k, x, 0.995, 0.322, 0.109, 0.015, cream)
  }
  k.box(0.892, 1.003, 0.063, 0.347, 0.13, 0.356, iron)
  k.box(0.892, 1.165, 0.016, 0.292, 0.21, 0.053, iron, 0.26)
}

// Floor and partitions continue behind both window stands. The line
// towards the yard follows the neighbouring shop's receding side wall.
export function fudgeRoom(k: Kit, width: number) {
  const depth = 9.52,
    h = 2.918
  k.box(width / 2, 0.052, -depth / 2, width, 0.109, depth, '#66513f')
  for (let i = 0; i < 20; i++) {
    const a = (width * i) / 20,
      b = (width * (i + 1)) / 20 - 0.004
    const paint = 'weatheredOak:#986f4f'
    k.tri([a, 0.11, 0], [b, 0.11, 0], [a, 0.11, -depth], paint)
    k.tri([b, 0.11, 0], [b, 0.11, -depth], [a, 0.11, -depth], paint)
  }
  k.box(width / 2, h + 0.072, -depth / 2, width, 0.144, depth, '#dcc9ab')
  k.box(width / 2, h / 2, -depth, width, h, 0.122, '#bca180')
  for (const side of [-1, 1]) {
    const x = side < 0 ? 0.169 : width - 0.064
    const yaw = side < 0 ? 0 : 0.095
    k.at(x, 0, 0, yaw, () => {
      k.box(0, h / 2, -4.79, 0.129, h, 9.58, '#d7c3a0')
      k.box(0, 0.938, -4.79, 0.158, 1.876, 9.58, cocoa)
      for (const y of [0.196, 1.829]) k.box(0, y, -4.79, 0.211, 0.086, 9.58, '#785339')
      if (side < 0) {
        // The framed card and the darker lining show behind the sample stand.
        k.box(0.101, 1.425, -1.63, 0.046, 0.609, 0.477, brass)
        k.box(0.135, 1.425, -1.63, 0.028, 0.558, 0.426, '#32262b')
        for (let i = 0; i < 5; i++) k.box(0.152, 1.59 - i * 0.072, -1.63, 0.011, 0.017, 0.26, cream)
      } else {
        for (const d of [2.047, 4.49]) k.at(-0.302, 0.11, -d, -Math.PI / 2, () => shelving(k, 2.242, 5))
      }
    })
  }
  k.at(0.759, 0.11, -1.824, 0, () => pan(k))
  k.at(0.855, 0.11, -3.96, 0, () => worktop(k))
  k.at(1.499, 0.11, -7.27, 0, () => counter(k))
  k.at(1.609, 0.11, -9.217, 0, () => shelving(k, 2.617, 4))
  k.box(1.609, 2.359, -9.06, 2.227, 0.664, 0.081, '#875e3b')
  k.sign(1.609, 2.359, -9.014, 2.147, 0.585, 'FUDGE KITCHEN', plum, cream, 0, { border: false, height: 0.44 })
}
