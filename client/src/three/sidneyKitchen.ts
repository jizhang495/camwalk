import type { Kit } from './kit'
import { panel, sheet } from './blocks/botolphMasonry'
import { counter, shelves } from './blocks/displayJoinery'

const glass = 'plateGlass:#b4c8c9'
const iron = 'metal:#303034',
  nickel = 'metal:#b8b5a6',
  ivory = '#fff4dd',
  oak = '#c4905e'
const both = [-1, 1]

function saucepan(k: Kit, x: number, y: number, z: number, finish: string) {
  k.cyl(x, y + 0.08, z, 0.162, 0.143, 0.16, finish, 12)
  k.cyl(x, y + 0.176, z, 0.127, 0.169, 0.035, nickel, 12)
  k.cyl(x, y + 0.212, z, 0.04, 0.024, 0.04, iron, 8)
  for (const s of both) k.box(x + s * 0.18, y + 0.122, z, 0.092, 0.03, 0.064, iron)
}

function mixer(k: Kit, x: number, y: number, z: number, body: string) {
  k.box(x, y + 0.027, z, 0.416, 0.054, 0.269, body)
  k.box(x - 0.147, y + 0.22, z, 0.111, 0.376, 0.184, body)
  k.ball(x, y + 0.391, z, 0.236, 0.089, 0.121, body)
  k.box(x, y + 0.386, z, 0.439, 0.036, 0.232, nickel)
  k.cyl(x + 0.078, y + 0.288, z, 0.036, 0.022, 0.113, nickel)
  k.cyl(x + 0.078, y + 0.159, z, 0.129, 0.085, 0.207, nickel, 12)
  k.cyl(x + 0.078, y + 0.261, z, 0.119, 0.12, 0.008, '#706e65', 12)
}

// Fruit pitchers on the right, beside the nested pans and mixers.
function pitcher(k: Kit, x: number, y: number, z: number, tint: string) {
  k.cyl(x, y + 0.129, z, 0.103, 0.069, 0.258, tint, 10)
  k.cyl(x, y + 0.145, z, 0.113, 0.076, 0.29, glass, 10)
  k.cyl(x, y + 0.284, z, 0.118, 0.116, 0.013, ivory, 10)
  for (const dy of [0.076, 0.251]) k.box(x + 0.116, y + dy, z, 0.082, 0.019, 0.021, ivory)
  k.box(x + 0.151, y + 0.161, z, 0.017, 0.186, 0.022, ivory)
}

// Geograph 6499365. The bright yellow reveals bracket two displays.
// The frosted recess beyond the right brick pier is a separate entrance.
export function lakelandStore(k: Kit, w: number) {
  const left = w * 0.046,
    right = w * 0.669,
    x = w * 0.35
  const frame = 'metal:#554d45',
    yellow = '#f2bf29',
    red = 'enamel:#a33831',
    sage = 'enamel:#8abbab'
  for (const [a, b] of [
    [0, left],
    [right, 0.7 * w],
  ])
    k.box((a + b) / 2, 1.391, 0.041, b - a, 2.94, 0.08, '#98827a')
  // The party wall with Ryman runs obliquely. Carry that line through
  // to the rear checkout, keeping the run of cupboards clear of it.
  const depth = 7.6,
    end = left + depth * 0.365
  sheet(k, [left, 0.114, 0.1], [right, 0.114, 0.1], [right, 0.114, -depth], [end, 0.114, -depth], '#c1aa87')
  sheet(k, [left, 2.82, 0.1], [end, 2.82, -depth], [right, 2.82, -depth], [right, 2.82, 0.1], '#fff8e5')
  k.box((end + right) / 2, 1.45, -depth, right - end, 2.76, 0.073, ivory)
  k.box(right, 1.45, -3.75, 0.058, 2.76, 7.7, ivory)
  k.at(left, 0, 0.1, Math.atan2(depth + 0.1, end - left), () => {
    k.box(4.09, 1.45, 0, 8.19, 2.76, 0.061, ivory)
    for (const u of [2.8, 5.7])
      k.at(u, 0.114, 0.21, 0, () => shelves(k, 2.79, ivory, [sage, ivory, '#798994', '#a84732']))
  })
  for (const u of [x, right - 1]) {
    k.box(u, 2.794, -3.65, 0.169, 0.054, 6.61, 'light:#fff3db')
    k.at(u, 0.114, -7.37, 0, () => shelves(k, 1.56, ivory, ['#65707c', '#e4d4b9', '#bb8967']))
  }
  for (const z of [-2.4, -5.2])
    k.at(right - 0.22, 0.114, z, -Math.PI / 2, () => shelves(k, 2.709, ivory, [sage, ivory, '#676471'], 5))
  k.at(5.684, 0.114, -5.96, 0, () => counter(k, 3.6, oak, ivory))
  k.at(5.82, 0.114, -3, 0, () => {
    k.box(0, 0.432, 0, 1.24, 0.864, 2.24, '#d7cfba')
    for (let i = 0; i < 4; i++) {
      saucepan(k, 0.271, 0.864, 0.852 - i * 0.568, i % 2 ? sage : red)
      mixer(k, -0.29, 0.864, 0.852 - i * 0.568, i % 2 ? ivory : '#393e44')
    }
  })
  // Set the central doors back a little from the two brass-edged panes.
  for (const side of both) {
    const jamb = x + side * 0.96
    const edge = side < 0 ? left : right
    const width = Math.abs(edge - jamb),
      mid = (edge + jamb) / 2
    k.box(mid, 0.11, 0.117, width, 0.302, 0.22, frame)
    panel(k, mid, 1.55, 0.107, width, 2.59, glass)
    k.box(jamb, 1.43, -0.201, 0.036, 2.78, 0.615, glass)
    k.box(jamb, 1.427, 0.065, 0.126, 2.76, 0.097, yellow)
    k.box(edge - side * 0.071, 1.54, -0.031, 0.129, 2.563, 0.241, yellow)
    k.box(mid, 2.753, -0.061, width, 0.119, 0.223, yellow)
    k.box(mid, 2.691, -0.131, width - 0.24, 0.016, 0.072, 'light:#fff3db')
    k.box(mid, 0.37, -0.414, width - 0.24, 0.5, 0.844, ivory)
    for (let i = 0; i < 3; i++) {
      const u = mid + ((i - 1) * (width - 0.44)) / 3
      const h = 0.231 + (i % 2) * 0.293
      k.box(u, 0.62 + h / 2, -0.501, 0.548, h, 0.462, i % 2 ? '#d5ac43' : '#ebd586')
      if (side < 0) {
        mixer(k, u, 0.62 + h, -0.498, [sage, ivory, red][i])
        saucepan(k, u, 0.62, -0.182, '#536779')
      } else {
        const tint = ['#e3a24c', '#a9b66f', '#d95445'][i]
        pitcher(k, u, 0.62 + h, -0.498, tint)
        for (const j of both) {
          k.cyl(u + j * 0.084, 0.718, -0.127, 0.063, 0.043, 0.196, glass, 8)
          k.cyl(u + j * 0.084, 0.702, -0.127, 0.052, 0.038, 0.164, tint, 8)
        }
      }
      panel(k, u + 0.149, 0.584, 0.017, 0.128, 0.066, '#e8dac6')
    }
    for (const s of both) {
      const u = mid + s * width * 0.213
      k.cyl(u, 1.947, 0.117, 0.324, 0.324, 0.008, ivory, 20, Math.PI / 2)
      for (let i = -1; i <= 1; i++)
        k.box(u, 1.951 + i * 0.077, 0.124, i ? 0.264 : 0.389, 0.022, 0.004, '#778788', 0, 0, 0.24)
    }
    const u = x + side * 0.48
    panel(k, u, 1.47, -0.502, 0.96, 2.711, glass)
    for (const post of [jamb, x + side * 0.022]) k.box(post, 1.47, -0.504, 0.045, 2.711, 0.067, frame)
    k.box(u, 2.36, -0.498, 0.96, 0.084, 0.088, frame)
    k.box(u, 0.179, -0.49, 0.96, 0.13, 0.09, frame)
    k.box(x + side * 0.114, 1.182, -0.438, 0.026, 0.662, 0.066, nickel)
  }
}

// Bubble tea bar, Geograph 8212137. The narrow glass doors and fanlight
// lie to the right of the blank neighbouring unit in the street model.
export function teaStore(k: Kit, w: number) {
  const jade = '#078986',
    milk = '#ffe1ae'
  k.at(w * 0.75, 0, 0, 0, () => {
    // Follow the party line towards the former bank. The green wall
    // converges by roughly 13 cm per metre behind the right sidelight.
    sheet(
      k,
      [-2.28, 0.118, 0.072],
      [2.28, 0.118, 0.072],
      [1.38, 0.118, -6.25],
      [-2.28, 0.118, -6.25],
      '#d3b590'
    )
    sheet(k, [-2.28, 3, 0.072], [-2.28, 3, -6.25], [1.38, 3, -6.25], [2.28, 3, 0.072], ivory)
    k.box(-2.264, 1.54, -3.09, 0.04, 2.93, 6.32, ivory)
    k.box(-0.442, 1.54, -6.23, 3.68, 2.93, 0.04, ivory)
    k.box(1.83, 1.54, -3.09, 0.057, 2.93, 6.4, '#55763c', 0, Math.atan2(0.9, 6.322))
    for (const x of [-1.259, 0.701]) k.box(x, 2.956, -3.047, 0.088, 0.054, 4.69, 'light:#fff1c7')
    for (const side of both) {
      k.box(side * 2.377, 1.48, 0.03, 0.298, 3.09, 0.173, iron)
      k.box(side * 0.924, 1.509, 0.126, 0.072, 2.949, 0.103, iron)
      k.box(side * 0.443, 2.32, 0.105, 0.61, 0.194, 0.112, '#1e2024')
      k.box(side * 0.459, 1.11, 0.12, 0.914, 2.07, 0.028, glass)
      k.box(side * 0.035, 1.11, 0.13, 0.067, 2.103, 0.088, iron)
      k.box(side * 0.123, 0.991, 0.209, 0.033, 0.671, 0.085, nickel)
      panel(k, 1.586 * side, 1.538, 0.093, 1.318, 2.928, glass)
      for (let i = 0; i < 4; i++)
        k.cyl(side * (0.42 + i * 0.471), 1.196, 0.141, 0.041, 0.041, 0.012, jade, 9, Math.PI / 2)
    }
    for (const y of [0.062, 2.991]) k.box(0, y, 0.118, 4.56, 0.135, 0.142, iron)
    k.box(0, 2.119, 0.121, 1.84, 0.109, 0.128, iron)
    panel(k, 0, 2.566, 0.107, 1.82, 0.838, glass)
    k.at(0.093, 0.118, -2.53, 0, () => counter(k, 3.32, '#d79448', '#ffebcb'))
    k.box(0.093, 1.022, -2.192, 3.31, 0.023, 0.019, 'light:#ffe997')
    k.box(-0.427, 0.577, -5.68, 3.542, 0.918, 0.65, nickel)
    // Turquoise bulkhead, small illuminated exit panel and leaf wall
    // behind the entry. Leave a clear gap beside the service counter.
    k.box(-0.132, 2.584, -1.684, 4.2, 0.206, 0.17, jade)
    k.box(-0.132, 2.463, -1.682, 4.16, 0.033, 0.139, 'light:#fff1c7')
    for (const side of both) k.box(side * 0.122, 2.714, -0.35, 0.017, 0.554, 0.019, iron)
    k.box(0, 2.367, -0.35, 0.381, 0.155, 0.072, 'light:#41b792')
    panel(k, 0, 2.363, -0.307, 0.029, 0.094, ivory)
    k.tri([-0.061, 2.367, -0.307], [0.061, 2.367, -0.307], [0, 2.432, -0.307], ivory)
    k.at(1.787, 0, -3.09, Math.atan2(0.9, 6.322) - Math.PI / 2, () => {
      for (let i = -9; i <= 9; i++) {
        const u = i * 0.316
        panel(k, u, 1.569, 0.006, 0.309, 2.753, i % 2 ? '#49653e' : '#627d44', 0.74, 1.15)
      }
      for (const u of [0.843, 1.761]) {
        k.box(u, 1.739, 0.061, 0.689, 0.827, 0.067, ivory)
        panel(k, u, 1.739, 0.097, 0.612, 0.755, u > 1 ? '#c0e0d1' : '#f3c6a3')
        k.cyl(u, 1.778, 0.104, 0.207, 0.207, 0.01, jade, 14, Math.PI / 2)
        panel(k, u, 1.459, 0.104, 0.316, 0.034, iron)
      }
    })
    // Topping jars on the preparation shelves along the left wall.
    k.at(-2.026, 0.118, -2.634, Math.PI / 2, () => {
      k.box(0, 0.43, 0, 2.571, 0.86, 0.404, oak)
      for (let row = 0; row < 3; row++) {
        const y = 0.884 + row * 0.428
        k.box(0, y, 0, 2.589, 0.046, 0.419, ivory)
        for (let i = 0; i < 8; i++) {
          const u = (i - 3.5) * 0.309
          k.box(u, y + 0.166, 0, 0.232, 0.286, 0.232, [milk, '#d18e81', '#9cbe76', '#704135'][(row + i) % 4])
          k.box(u, y + 0.314, 0, 0.242, 0.029, 0.242, iron)
          panel(k, u, y + 0.181, 0.119, 0.138, 0.085, ivory)
        }
      }
    })
    // Illustrated notices are clipped to the inside of both glass leaves.
    for (const s of both) {
      const x = s * 0.316
      panel(k, x, 1.453, 0.091, 0.232, 0.354, ivory)
      panel(k, x, 1.527, 0.095, 0.206, 0.174, s < 0 ? '#a9d6d9' : '#efb184')
      panel(k, x, 1.377, 0.095, 0.183, 0.031, jade)
      panel(k, x, 1.328, 0.095, 0.139, 0.015, iron)
    }
    k.box(0.031, 1.396, -2.279, 2.911, 0.672, 0.014, glass)
    for (const x of [-1.414, 1.477]) k.box(x, 1.396, -2.279, 0.019, 0.675, 0.019, nickel)
    k.box(0.031, 1.733, -2.279, 2.911, 0.017, 0.029, nickel)
    // House tea dispensers and a line of sealed drinks with boba and straws.
    for (let i = 0; i < 5; i++) {
      const x = -1.082 + i * 0.414
      k.cyl(x, 1.336, -5.63, 0.164, 0.164, 0.593, '#505047', 10)
      k.cyl(x, 1.361, -5.63, 0.166, 0.166, 0.199, milk, 10)
      k.box(x, 1.142, -5.41, 0.049, 0.062, 0.16, iron)
      const u = -1.052 + i * 0.201
      k.cyl(u, 1.148, -2.387, 0.068, 0.054, 0.18, [milk, '#d18e81', '#9cbe76'][i % 3], 10)
      k.cyl(u, 1.082, -2.387, 0.058, 0.056, 0.045, '#423235', 10)
      k.cyl(u, 1.241, -2.387, 0.076, 0.076, 0.016, ivory, 10)
      k.cyl(u, 1.285, -2.387, 0.009, 0.009, 0.107, jade, 6, 0, 0, -0.14)
    }
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.148 - 0.44
      k.box(x, 2.201, -5.91, 1.114, 0.871, 0.066, jade)
      panel(k, x, 2.201, -5.872, 1.074, 0.81, 'light:#ffefcc')
      for (let j = 0; j < 5; j++)
        panel(k, x - 0.22, 2.497 - j * 0.137, -5.862, j % 2 ? 0.421 : 0.596, 0.037, jade)
      const u = x + 0.345
      panel(k, u, 2.201, -5.861, 0.369, 0.801, ['#ffd39f', '#cee6ae', '#f2bed1'][i])
      k.box(u + 0.039, 2.428, -5.851, 0.024, 0.201, 0.016, jade, 0, 0, -0.21)
      panel(k, u, 2.174, -5.841, 0.212, 0.362, ['#bf7537', '#436933', '#db8766'][i])
      panel(k, u, 2.361, -5.837, 0.244, 0.039, ivory)
      for (let j = -1; j <= 1; j++)
        k.cyl(u + j * 0.062, 2.035, -5.832, 0.027, 0.027, 0.008, iron, 6, Math.PI / 2)
    }
  })
}
