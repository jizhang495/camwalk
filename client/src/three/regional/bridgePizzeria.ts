import type { Kit } from '../kit'
import { bistro, lining } from '../blocks/displayJoinery'
import { bead, cup, disc } from './shopProps'
import { plate, type Point } from './magdaleneRiver'

// 14–16 Bridge Street spans the cream front and the right half below the jetty.
// https://locations.pizzaexpress.com/cambridge-bridge-street
// Marble, brass, botanical wall covering, rattan lamps and the illuminated
// motto are from the September 2025 opening announcement. Layout estimated.
export const pizzaPaint = 'enamel:#263e4a'
const gold = '#f6cb70',
  black = '#1b1b19',
  brass = 'metal:#b18d49',
  marble = '#e2d7c6',
  burgundy = '#883f33'
const letters = { height: 0.9, weight: 700, font: 'Georgia, serif', pixelsPerMetre: 500, border: false }

function goldLine(k: Kit, x: number, y: number, r: number, z: number) {
  const point = (t: number, d: number): Point => [x + d * Math.cos(t), y + d * Math.sin(t), z]
  const n = 24
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n,
      b = ((i + 1) * 2 * Math.PI) / n
    k.tri(point(a, r), point(b, r), point(a, r - 0.013), gold)
    k.tri(point(a, r - 0.013), point(b, r), point(b, r - 0.013), gold)
  }
}

function name(k: Kit, x: number, y: number, z: number, w: number) {
  for (const [i, t] of ['PIZZA', 'EXPRESS'].entries()) {
    k.sign(
      x,
      y + w * (0.089 - i * 0.178),
      z,
      w * (i ? 0.95 : 0.69),
      0.167 * w,
      t,
      'transparent',
      gold,
      0,
      letters
    )
  }
}

function blade(k: Kit) {
  k.box(0.043, 3.667, 0.289, 0.031, 0.037, 1.147, black)
  k.box(0.043, 3.561, 0.021, 0.062, 0.372, 0.058, black)
  k.rod(0.043, 3.451, 0.035, 0.043, 3.662, 0.457, 0.012, black, 6)
  k.box(0.043, 3.58, 0.555, 0.029, 0.158, 0.03, black)
  for (const s of [-1, 1]) {
    k.box(s * 0.193 + 0.043, 3.728, 0.508, 0.024, 0.118, 0.571, black)
    k.box(s * 0.095 + 0.043, 3.683, 0.503, 0.209, 0.023, 0.023, black)
    k.box(s * 0.193 + 0.043, 3.668, 0.509, 0.015, 0.009, 0.507, 'light:#fff1bd')
  }
  k.at(0.043, 3.124, 0.561, Math.PI / 2, () => {
    k.cyl(0, 0, 0, 0.396, 0.396, 0.057, black, 28, Math.PI / 2)
    for (const yaw of [0, Math.PI])
      k.at(0, 0, 0, yaw, () => {
        disc(k, 0, 0, 0.031, 0.368, gold, 28)
        disc(k, 0, 0, 0.034, 0.356, black, 28)
        name(k, 0, 0, 0.04, 0.556)
        for (const s of [-1, 1]) {
          for (const a of [-1, 1])
            k.box(a * 0.096, s * 0.211, 0.038, 0.142, 0.02, 0.008, gold, 0, 0, s * a * 0.446)
          disc(k, 0, s * 0.265, 0.04, 0.018, gold, 8)
        }
      })
  })
}

// Narrow gilded lines follow the existing shopRow arches. Keep the small
// bulbs behind the pane and vary their drop along a loop of cable.
function lights(k: Kit, l: number, r: number, n: number, top: number, foot: number) {
  const span = (r - l) / n
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * span
    const half = span / 2 - 0.089
    const curve = (t: number) => top - 0.324 + 0.184 * (1 - t * t)
    let last = curve(-1)
    for (let j = 1; j <= 6; j++) {
      const t = j / 3 - 1,
        y = curve(t)
      const w = half / 3
      k.box(
        x + (t - 1 / 6) * half,
        (last + y) / 2,
        -0.144,
        Math.hypot(w, y - last) + 0.003,
        0.012,
        0.007,
        gold,
        0,
        0,
        Math.atan2(y - last, w)
      )
      last = y
    }
    for (const s of [-1, 1])
      k.box(x + s * half, (last + foot + 0.478) / 2, -0.144, 0.013, last - foot - 0.478, 0.007, gold)
  }
  const a = l + 0.06,
    b = r - 0.06
  const y = (t: number) => top - 0.263 - 0.142 * Math.sin(t * Math.PI)
  for (let i = 0; i < 6; i++) {
    const left = a + (i * (b - a)) / 6,
      right = a + ((i + 1) * (b - a)) / 6
    k.rod(left, y(i / 6), -0.412, right, y((i + 1) / 6), -0.412, 0.008, black, 4)
    const x = (left + right) / 2,
      h = y((i + 0.5) / 6)
    k.box(x, h - 0.035, -0.412, 0.027, 0.073, 0.026, black)
    bead(k, x, h - 0.098, -0.412, 0.027, 0.042, 0.028, 'light:#ffd696')
  }
}

// Botanical motifs on the back walls. Reuse the stems under the lit lettering.
function leaves(k: Kit, x: number, z: number, w: number) {
  const n = Math.round(w / 0.51)
  for (let i = 0; i < n; i++) {
    const sx = x + ((i + 0.5) / n - 0.5) * w
    const y = (i % 3) * 0.099
    k.box(sx, 1.437 + y, z, 0.019, 1.22, 0.008, '#796e47', 0, 0, 0.091)
    for (let j = 0; j < 4; j++) {
      const a = sx + (1.47 - 1.046 - 0.236 * j) * 0.091,
        b = y + 1.046 + 0.236 * j,
        dx = j % 2 ? 0.183 : -0.183
      const c = ['#697855', '#4b6c51', '#789064'][(i + j) % 3]
      plate(
        k,
        [
          [a, b],
          [a + dx * 0.66, b + 0.027],
          [a + dx, b + 0.196],
          [a + dx * 0.28, b + 0.123],
        ],
        [],
        c,
        z + 0.007
      )
    }
  }
}

function rattan(k: Kit, x: number, h: number, z: number) {
  const y = h - 0.49
  k.cyl(x, h - 0.176, z, 0.009, 0.009, 0.352, black, 5)
  k.cyl(x, y, z, 0.137, 0.213, 0.299, '#c09255', 10)
  k.cyl(x, y - 0.152, z, 0.187, 0.173, 0.025, 'light:#f9d693', 10)
  for (let i = 0; i < 8; i++) {
    const t = (Math.PI * i) / 4
    k.rod(
      x + 0.213 * Math.cos(t),
      y - 0.149,
      z + 0.213 * Math.sin(t),
      x + 0.141 * Math.cos(t),
      y + 0.15,
      z + 0.141 * Math.sin(t),
      0.009,
      brass,
      4
    )
  }
}

function table(k: Kit, x: number, z: number, h: number) {
  k.at(x, 0, z, 0, () => {
    bistro(k, marble, burgundy)
    cup(k, -0.041, 0.819, -0.137, 0.064, 0.054, 0.138, brass, 7)
    for (const s of [-1, 1])
      k.box(-0.043 + s * 0.031, 0.932, -0.126, 0.011, 0.158, 0.017, 'metal:#c6c5b9', 0, 0, -s * 0.138)
    k.box(-0.049, 0.908, -0.175, 0.103, 0.197, 0.013, '#f6f4e6', 0, 0, 0.132)
    rattan(k, 0, h, 0)
  })
}

export function pizzaWindow(k: Kit, foot: number) {
  k.sign(7.738, 2.399, 0.107, 1.566, 0.172, 'PIZZAEXPRESS', 'transparent', gold, 0, letters)
  lights(k, 6.38, 9.1, 2, 2.25, foot)
  k.at(0, foot, 0, 0, () => {
    goldLine(k, 7.112, 1.282, 0.404, -0.14)
    name(k, 7.112, 1.282, -0.131, 0.686)
    goldLine(k, 8.077, 1.537, 0.232, -0.14)
    for (const [i, t] of ['LOVE', 'PIZZA'].entries())
      k.sign(8.077, 1.602 - i * 0.129, -0.131, 0.404, 0.119, t, 'transparent', gold, 0, letters)
    k.at(7.735, 0, -0.253, 0, () => lining(k, 3.128, 2.246, 5.177, '#c3a576', '#8e6b50'))
    leaves(k, 7.745, -5.371, 2.874)
    for (const z of [-0.963, -2.725, -4.16]) table(k, 7.617, z, 2.246)
  })
}

export function pizzaEntrance(k: Kit, foot: number) {
  k.sign(2.914, 2.642, 0.107, 1.981, 0.205, 'PIZZAEXPRESS', 'transparent', gold, 0, letters)
  blade(k)
  lights(k, 1.6, 5.05, 3, 2.45, foot)
  k.box(0.99, 2.006, -0.166, 1.088, 0.081, 0.157, pizzaPaint)
  k.sign(0.99, 2.206, -0.283, 0.551, 0.11, '14–16', 'transparent', gold, 0, letters)
  k.box(5.363, 2.267, 0.116, 0.218, 0.267, 0.143, '#372d32', 0, 0, 0.133)
  k.box(5.368, 2.206, 0.19, 0.164, 0.038, 0.011, '#a83532')
  k.at(0, foot, 0, 0, () => {
    k.at(2.849, 0, -0.242, 0, () => lining(k, 5.291, 2.357, 5.837, '#c8ad85', '#886c56'))
    leaves(k, 2.846, -6.017, 5.096)
    k.box(2.992, 1.65, -5.958, 2.272, 0.503, 0.041, '#244739')
    k.sign(2.992, 1.65, -5.932, 1.958, 0.285, 'Pizza Lovers', 'transparent', '#ffce94', 0, {
      ...letters,
      weight: 500,
    })
    // Leave a clear aisle in line with the closed leaf.
    for (const [x, z] of [
      [2.566, -1.158],
      [4.445, -1.158],
      [2.552, -2.89],
      [4.432, -2.89],
      [2.552, -4.714],
      [4.432, -4.714],
    ])
      table(k, x, z, 2.357)
  })
}
