import type { Kit } from '../kit'
import { counter } from './displayJoinery'
import { espresso, paradeRoom, plate } from './paradeDisplays'
import type { BuildingDetail } from './types'

// 15 King's Parade. Black arched shopfront under a pair of iron window guards.
// https://www.fitzbillies.com/pages/kings-parade
// https://historicengland.org.uk/listing/the-list/list-entry/1126177
const black = '#202020'
const gold = '#f3cd80'
const cream = '#f6efde'
const stone = '#d6cbb8'
const iron = 'metal:#343235'
const sides = [-1, 1]

function upper(k: Kit, w: number, h: number) {
  for (const [base, height] of [
    [4.025, 2.247],
    [7.291, 1.926],
    [10.532, 1.781],
    [13.316, 1.343],
  ]) {
    for (const s of sides) {
      const x = s * 1.186
      const y = base + height / 2
      k.box(x, y, 0.039, 1.822, height + 0.328, 0.121, stone)
      k.box(x, y, 0.108, 1.478, height, 0.063, 'glass:#49515b')
      for (const d of sides) {
        k.box(x + d * 0.843, y, 0.135, 0.086, height + 0.261, 0.097, cream)
        k.box(x + d * 0.717, y, 0.165, 0.076, height, 0.089, cream)
        k.box(x, y + d * (height / 2 + 0.091), 0.152, 1.832, 0.132, 0.182, cream)
      }
      k.box(x, y, 0.15, 0.037, height, 0.055, cream)
      k.box(x, y, 0.17, 1.462, 0.079, 0.07, cream)
      if (base >= 10) continue
      k.box(x, base - 0.148, 0.163, 1.996, 0.096, 0.398, stone)
      for (const dy of [0, 0.421]) k.box(x, base + dy, 0.32, 1.639, 0.039, 0.052, iron)
      for (let i = -6; i <= 6; i++) {
        k.box(x + i * 0.131, base + 0.213, 0.32, 0.026, 0.456, 0.026, iron)
        k.ball(x + i * 0.131, base + 0.227, 0.32, 0.043, 0.068, 0.043, iron)
      }
    }
  }
  for (const [y, depth] of [
    [9.672, 0.285],
    [9.831, 0.431],
    [9.983, 0.585],
    [h - 0.086, 0.343],
  ]) {
    k.box(0, y, depth / 2 - 0.045, w, 0.162, depth, stone)
  }
}

function bakehouse(k: Kit, w: number) {
  // The south party wall tapers into the bakery. Allow for both shells.
  paradeRoom(k, w - 0.238, 2.812, 5.88, 0.061, '#dcc098', '#9e7253')
  const teal = '#629c9b'
  for (const s of sides) {
    k.at(s * 2.17 - 0.146, 0, -2.587, 0.061 - (s * Math.PI) / 2, () => {
      k.box(0, 0.562, 0, 4.958, 1.124, 0.071, teal)
      k.box(0, 1.135, 0, 4.98, 0.066, 0.121, cream)
      for (const u of [-1.352, 0, 1.352]) {
        k.box(u, 1.942, 0, 0.832, 0.976, 0.092, black)
        k.box(u, 1.942, 0.051, 0.754, 0.898, 0.022, cream)
        k.cyl(u, 1.963, 0.074, 0.281, 0.281, 0.027, teal, 14, Math.PI / 2)
        k.cyl(u, 1.963, 0.093, 0.211, 0.211, 0.016, '#b36a3d', 14, Math.PI / 2)
        k.cyl(u, 1.963, 0.104, 0.116, 0.116, 0.019, gold, 10, Math.PI / 2)
      }
    })
  }
  k.at(-0.072, 0, -3.625, 0, () => counter(k, 3.517, teal, cream))
  k.at(-0.956, 0.94, -3.635, 0, () => espresso(k, black))
  // Layer cakes on glass-footed stands behind the Chelsea bun shelves.
  for (let i = 0; i < 3; i++) {
    const x = -1.773 + i * 0.462
    const z = -1.588
    const h = i === 1 ? 1.013 : 0.783
    k.cyl(x, h / 2, z, 0.202, 0.202, h, teal, 12)
    k.cyl(x, h + 0.095, z, 0.051, 0.103, 0.19, plate, 10)
    k.cyl(x, h + 0.203, z, 0.21, 0.21, 0.028, cream, 12)
    for (let j = 0; j < 4; j++)
      k.cyl(x, h + 0.252 + 0.068 * j, z, 0.168, 0.168, 0.068, j % 2 ? cream : i ? '#974d24' : '#522e27', 12)
    for (const s of sides) k.ball(x + 0.09 * s, h + 0.52, z, 0.04, 0.041, 0.04, '#be3536')
  }
  const wood = '#90603b'
  for (let j = 0; j < 4; j++) {
    const y = 0.681 + 0.453 * j
    k.box(-0.46, y, -5.646, 3.849, 0.055, 0.432, wood)
    for (let i = -4; i <= 4; i++) {
      const x = -0.46 + 0.401 * i
      if (j < 2) {
        k.ball(x, y + 0.161, -5.616, 0.188, 0.138, 0.143, '#cf9048')
        k.box(x, y + 0.212, -5.481, 0.181, 0.027, 0.024, gold, 0, 0, 0.342)
      } else {
        k.box(x, y + 0.172, -5.621, 0.362, 0.294, 0.326, i % 2 ? '#f3beaa' : teal)
        k.box(x, y + 0.298, -5.621, 0.38, 0.052, 0.343, cream)
      }
    }
  }
  k.sign(0, 2.543, -5.843, 1.947, 0.331, 'CHELSEA BUNS', black, gold)
}

function bakery(k: Kit, x: number, span: number) {
  const radius = span / 2
  k.box(x, 0.259, 0.161, span, 0.517, 0.322, black)
  k.box(x, 0.26, 0.324, span - 0.159, 0.341, 0.046, '#33302d')
  k.box(x, 1.655, 0.326, span, 2.298, 0.009, plate)
  // Rounded shoulders above the glass, with one drop pendant in each bay.
  const step = Math.PI / 20
  for (let i = 0; i < 20; i++) {
    const a = x - radius * Math.cos(i * step)
    const b = x - radius * Math.cos((i + 1) * step)
    const low = 2.238 + 0.545 * Math.sin(i * step)
    const high = 2.238 + 0.545 * Math.sin((i + 1) * step)
    k.tri([a, low, 0.341], [b, high, 0.341], [a, 2.941, 0.341], black)
    k.tri([b, high, 0.341], [b, 2.941, 0.341], [a, 2.941, 0.341], black)
    const width = Math.hypot(b - a, high - low) + 0.012
    const tilt = Math.atan2(high - low, b - a)
    k.box((a + b) / 2, (low + high) / 2, 0.189, width, 0.066, 0.354, black, 0, 0, tilt)
  }
  k.rod(x, 2.831, 0.173, x, 2.233, 0.173, 0.013, iron)
  k.cyl(x, 2.231, 0.173, 0.063, 0.139, 0.124, 'metal:#bb8757')
  k.ball(x, 2.147, 0.17, 0.093, 0.08, 0.093, '!#ffcd79')
  for (const y of [0.547, 0.926, 1.308]) {
    k.box(x, y, 0.166, span, 0.052, 0.293, '#a1774a')
    if (y === 1.308 && x < 0) {
      // Iced celebration cakes share the upper shelf with the boxed buns.
      for (let i = -1; i <= 1; i++) {
        const u = x + 0.526 * i
        k.cyl(u, y + 0.044, 0.144, 0.177, 0.17, 0.036, cream, 12)
        for (let j = 0; j < 3; j++)
          k.cyl(
            u,
            y + 0.106 + j * 0.087,
            0.144,
            0.153,
            0.153,
            0.087,
            j % 2 ? cream : i ? '#8a4424' : '#cd9273',
            12
          )
        k.cyl(u, y + 0.341, 0.144, 0.156, 0.156, 0.041, cream, 12)
        for (const s of sides) k.ball(u + 0.074 * s, y + 0.396, 0.189, 0.039, 0.04, 0.04, '#c3343a')
      }
    } else if (y === 1.308) {
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j <= i; j++) {
          const u = x + 0.404 * (j - i / 2)
          const v = y + 0.431 - i * 0.162
          k.box(u, v, 0.198, 0.387, 0.157, 0.218, i % 2 ? '#f4c4ac' : '#9dcac7')
          k.box(u, v - 0.02, 0.311, 0.142, 0.058, 0.009, '#416b69')
          k.box(u, v + 0.043, 0.193, 0.398, 0.033, 0.24, cream)
        }
      }
    } else {
      const buns = y < 0.9
      const n = buns ? 8 : 5
      for (let i = 0; i < n; i++) {
        const u = x + span * ((i + 0.5) / n - 0.5)
        k.ball(
          u,
          y + (buns ? 0.114 : 0.154),
          0.176,
          buns ? 0.098 : 0.156,
          buns ? 0.086 : 0.124,
          0.101,
          buns ? '#bd6426' : '#cb8a47'
        )
        if (buns) {
          k.ball(u, y + 0.111, 0.27, 0.062, 0.053, 0.011, '#834220')
          k.ball(u, y + 0.116, 0.281, 0.037, 0.034, 0.009, '#e69848')
        } else {
          for (const d of sides)
            k.box(u + d * 0.052, y + 0.19, 0.261, 0.029, 0.122, 0.018, '#f2c176', 0, 0, -0.42)
        }
      }
    }
  }
}

export default {
  id: 'w1222243457',
  shopOpenings: [{ from: [20.25, -80.12], to: [19.9, -74.74], head: 2.93 }],
  name: 'Fitzbillies · 15 King’s Parade',
  view: [14.55, -77.79, 20.075, -77.43, 3.14],
  wall: 'stock:#dcc4a1',
  facade(k, { w, h, x }) {
    if (x > 21) return false
    upper(k, w, h)
    k.at(0, 0.118, 0, 0, () => bakehouse(k, w))
    k.box(0, 3.279, 0.185, w, 0.716, 0.385, black)
    for (const y of [2.923, 3.668]) k.box(0, y, 0.227, w, 0.093, 0.456, black)
    k.sign(0, 3.288, 0.388, 3.549, 0.627, 'Fitzbillies', black, gold, 0, {
      font: '"Segoe Script", "Brush Script MT", cursive',
      height: 0.934,
      border: false,
    })
    k.box(0, 1.463, 0.131, 1.209, 2.864, 0.009, plate)
    k.box(0, 0.059, 0.167, 1.299, 0.118, 0.365, '#76aba7')
    for (const y of [0.187, 2.335]) k.box(0, y, 0.139, 1.23, 0.141, 0.083, black)
    k.rod(0.447, 0.895, 0.245, 0.447, 1.469, 0.245, 0.023, 'metal:#dfac5b')
    for (const y of [0.934, 1.441]) k.box(0.447, y, 0.182, 0.049, 0.04, 0.13, 'metal:#dfac5b')
    for (const s of sides) {
      k.sign(s * (w / 2 - 0.422), 3.274, 0.389, 0.477, 0.347, '15', black, gold, 0, {
        height: 0.882,
        weight: 400,
        border: false,
      })
      const span = w / 2 - 0.916
      bakery(k, s * (0.721 + span / 2), span)
      for (const u of [0.639, w / 2 - 0.101]) {
        k.box(s * u, 1.459, 0.175, 0.195, 2.918, 0.361, black)
        k.box(s * u, 0.221, 0.199, 0.212, 0.441, 0.412, black)
      }
    }
    return true
  },
} satisfies BuildingDetail
