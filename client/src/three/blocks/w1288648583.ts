import type { BuildingDetail } from './types'
import { marketSash } from './marketJoinery'
import { panel, sheet, stroke } from './botolphMasonry'
import type { Kit } from '../kit'

// O'Neil Langan Architects, Cambridge photographs 1–6
// https://www.olarch.com/space-nk/
const cream = '#e9e3da',
  iron = 'metal:#242625',
  sill = 'portland:#b6a791',
  chrome = 'metal:#b7aea0',
  white = '#f7efe0',
  glass = 'plateGlass:#b4c0bd'
const both = [-1, 1]
const floor = 0.26
const stock = [white, '#b89185', '#654333', '#e4c09b', '#9cb4b8', '#50414b', '#b87946', '#d6d7c6']

// Group similar products together. The cases in the windows have no backs.
function products(k: Kit, width: number, y: number, seed: number) {
  const n = Math.floor(width / 0.157)
  for (let i = 0; i < n; i++) {
    const group = Math.floor(i / 3) + seed
    const x = ((i + 0.5) / n - 0.5) * width
    const h = 0.115 + ((group * 7 + (i % 2)) % 5) * 0.032
    const tint = stock[group % stock.length]
    if (group % 3 === 1) {
      k.cyl(x, y + h / 2, 0, 0.049, 0.049, h, tint, 8)
      k.cyl(x, y + h + 0.022, 0, 0.031, 0.031, 0.044, group % 2 ? iron : chrome, 8)
    } else {
      k.box(x, y + h / 2, 0, 0.117, h, 0.101, tint)
      if (i % 3) k.box(x, y + h * 0.59, 0, 0.119, 0.041, 0.104, group % 2 ? white : '#a09181')
    }
  }
}

function casework(k: Kit, w: number, seed: number, label?: string) {
  k.box(0, 0.36, 0, w, 0.59, 0.424, cream)
  k.box(0, 0.04, 0, w - 0.06, 0.08, 0.356, chrome)
  k.box(0, 0.658, 0, w + 0.025, 0.046, 0.451, white)
  for (const s of both) {
    k.box(s * (w / 2 - 0.028), 1.602, 0, 0.047, 1.87, 0.283, chrome)
    k.box(s * w * 0.25, 0.59, label ? 0.22 : -0.22, 0.054, 0.03, 0.04, chrome)
  }
  if (label) {
    k.box(0, 1.65, -0.179, w, 2.06, 0.057, '#e5d9c3')
    k.sign(0, 2.43, -0.139, 1.37, 0.203, label, 'transparent', '#382e28', 0, { font: 'Arial', weight: 400 })
  }
  for (let row = 0; row < 5; row++) {
    const y = 0.682 + row * 0.342
    if (row) {
      sheet(k, [-w / 2, y, -0.14], [-w / 2, y, 0.14], [w / 2, y, 0.14], [w / 2, y, -0.14], glass)
      for (const s of both) k.box(0, y, s * 0.14, w, 0.015, 0.012, '#869486')
    }
    products(k, w - 0.125, y, seed + row * 3)
  }
  k.box(0, 2.55, 0, w, 0.055, 0.3, label ? cream : chrome)
  k.box(0, 2.518, 0, w - 0.103, 0.014, 0.116, '!#ffedc4')
}

function island(k: Kit, makeup: boolean) {
  for (const s of both) {
    for (const d of both) k.box(s * 0.807, 0.447, d * 0.313, 0.035, 0.894, 0.035, chrome)
    k.box(s * 0.807, 0.022, 0, 0.039, 0.044, 0.663, chrome)
  }
  k.box(0, 0.939, 0, 1.91, 0.103, 0.853, white)
  if (makeup) {
    for (let j = 0; j < 3; j++) {
      const z = 0.231 - j * 0.219
      const y = 1.048 + j * 0.075
      k.box(0, y - 0.029, z, 1.658, 0.058, 0.222, iron)
      for (let i = 0; i < 14; i++) {
        const x = (i - 6.5) * 0.112
        k.cyl(x, y + 0.047, z, 0.03, 0.03, 0.094, iron, 8)
        k.cyl(x, y + 0.109, z, 0.024, 0.024, 0.03, ['#9d4241', '#dc8468', '#cf3858', '#b67563'][(j + i) % 4], 8)
      }
    }
  } else {
    for (const s of both) k.at(0, 0, s * 0.218, 0, () => products(k, 1.64, 0.991, s + 3))
    k.cyl(0, 1.224, 0, 0.044, 0.102, 0.468, cream, 10)
    for (const s of [-1, 0, 1]) {
      k.rod(0, 1.435, 0, s * 0.258, 1.978, s * 0.088, 0.011, '#635739', 5)
      for (let i = 0; i < 3; i++)
        k.ball(
          s * (0.175 + i * 0.04),
          1.806 + i * 0.088,
          s * 0.07,
          0.059,
          0.048,
          0.043,
          i === 1 ? '#f1cbbf' : white
        )
    }
  }
}

// The sales floor follows the staggered party wall and both street lines.
// Two long aisles open onto the mirrored make-up benches at the far end.
const room: BuildingDetail['extra'] = (k, { points }) => {
  for (let i = 0; i < points.length; i++) {
    const [x, z] = points[i],
      [u, v] = points[(i + 1) % points.length]
    k.tri([61, floor, -281.5], [u, floor, v], [x, floor, z], 'weatheredOak:#543c30')
    k.tri([61, 3.55, -281.5], [x, 3.55, z], [u, 3.55, v], '#eee6d7')
    if (i < 5 || i === 6) {
      const w = Math.hypot(u - x, v - z)
      k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
        k.box(0, 1.89, 0.23, w, 3.31, 0.094, 'plaster:#d1bc9f')
        k.box(0, 3.384, 0.52, w, 0.326, 0.606, '#b5a188')
      })
    }
  }
  k.at(59.255, floor, -285.92, 0.098, () => {
    for (const [i, label] of ['Skincare', 'Men', 'Bath & Body', 'Fragrance'].entries())
      k.at((i - 1.5) * 2.21, 0, 0, 0, () => casework(k, 2.175, i, label))
  })
  k.at(55.662, floor, -276.923, Math.PI - 0.011, () => {
    for (const s of both)
      k.at(s * 1.076, 0, 0, 0, () => casework(k, 2.129, s + 3, s > 0 ? 'Fragrance' : 'Bath & Body'))
  })
  k.at(66.725, floor, -281.15, -Math.PI / 2, () => {
    for (const s of [-1, 0, 1]) {
      const x = s * 2.272
      k.box(x, 1.529, 0, 2.254, 2.976, 0.189, cream)
      k.box(x, 1.93, 0.102, 2.035, 1.779, 0.027, 'glass:#a9a797')
      for (const end of both) k.box(x + end * 0.957, 1.93, 0.154, 0.11, 1.768, 0.113, '!#fff4ce')
      k.box(x, 0.936, 0.385, 2.247, 0.117, 0.716, white)
      k.box(x - 1.076, 0.449, 0.398, 0.076, 0.898, 0.664, cream)
      k.at(x, 0, 0.449, 0, () => products(k, 1.572, 0.995, s + 6))
      k.cyl(x, 0.71, 1.138, 0.269, 0.269, 0.086, cream, 12)
      k.cyl(x, 0.345, 1.138, 0.037, 0.037, 0.667, chrome, 8)
      k.cyl(x, 0.028, 1.138, 0.234, 0.234, 0.056, chrome, 12)
    }
  })
  k.at(56.5, floor, -279.49, -Math.PI / 2, () => island(k, false))
  k.at(58.82, floor, -283.664, 0, () => island(k, false))
  k.at(62.95, floor, -281.18, -Math.PI / 2, () => island(k, true))
  for (const x of [54.92, 58.01, 61.1, 64.19])
    for (const z of [-283.98, -281.24, -278.5]) {
      k.box(x, 3.532, z, 0.718, 0.036, 0.238, iron)
      for (const s of [-1, 0, 1]) k.cyl(x + s * 0.224, 3.503, z, 0.085, 0.085, 0.023, '!#fff0ce', 8)
    }
}

// Both narrow lights have the same radiating fan. Only the northern one
// reaches the pavement, with a letter plate and a stepped stone threshold.
function fan(k: Kit, x: number, w: number, z: number) {
  const y = 3.172
  k.box(x, 2.822, z, w, 0.113, 0.157, cream)
  k.box(x, y, z, 0.03, 0.604, 0.044, cream)
  k.box(x, y, z, w, 0.032, 0.044, cream)
  for (const a of both)
    for (const b of both) {
      const edge = x + (a * w) / 2
      stroke(k, x, y, edge, y + b * 0.291, z + 0.019, 0.038, cream)
      let u = edge,
        v = y
      for (let i = 1; i <= 6; i++) {
        const t = (Math.PI * i) / 12
        const p = edge - a * w * 0.5 * Math.sin(t),
          q = y + b * 0.29 * (1 - Math.cos(t))
        stroke(k, u, v, p, q, z + 0.024, 0.025, cream)
        u = p
        v = q
      }
    }
}

function shop(k: Kit, width: number, trinity: boolean) {
  const cuts = trinity ? [0, 0.245, 0.394, 0.625, 0.771, 1] : [0, 0.5, 1]
  const pane = trinity ? 0.312 : 0.116
  const post = trinity ? 0.353 : 0.291
  const z = pane + 0.012
  for (let i = 0; i < cuts.length; i++) {
    const left = (cuts[i] - 0.5) * width
    const end = i === 0 || i === cuts.length - 1
    const centre = left + ((end ? (i ? -1 : 1) : 0) * post) / 4
    const w = end ? post / 2 : post
    k.box(centre, 1.987, pane / 2 - 0.072, w, 4.13, pane + 0.406, cream)
    for (const y of [0.631, 0.707, 3.483, 3.555]) k.box(centre, y, pane + 0.11, w + 0.049, 0.057, 0.169, cream)
    if (trinity)
      for (const s of both) {
        const u = centre + s * w * 0.383
        k.cyl(u, 3.482, pane + 0.174, 0.068, 0.068, 0.105, cream, 10, Math.PI / 2)
        k.cyl(u, 3.482, pane + 0.238, 0.035, 0.035, 0.029, '#cbbeb0', 8, Math.PI / 2)
      }
    if (i === cuts.length - 1) break
    const span = (cuts[i + 1] - cuts[i]) * width
    const x = left + span / 2
    const wide = !trinity || i % 2 === 0
    const door = trinity && i === 1
    const open = span - post
    const bottom = door ? 0.741 : trinity ? 0.768 : 0.93
    const top = wide ? 3.477 : 2.781
    panel(k, x, (bottom + 3.51) / 2, pane, open + 0.02, 3.51 - bottom, glass)
    k.box(
      x,
      bottom / 2 - 0.074,
      pane / 2 - 0.026,
      open,
      bottom + 0.148,
      pane + 0.238,
      door || !trinity ? cream : sill
    )
    for (const y of [bottom - 0.096, bottom - 0.026, 3.501])
      k.box(x, y, pane + 0.033, open, 0.063, 0.197, cream)
    const cols = wide ? (trinity ? 3 : 4) : 2
    for (let j = 1; j < cols; j++)
      k.box(x + open * (j / cols - 0.5), (bottom + top) / 2, z, 0.027, top - bottom, 0.055, cream)
    const rows = wide ? (trinity ? 4 : 5) : 3
    for (let j = 1; j < rows; j++) k.box(x, bottom + ((top - bottom) * j) / rows, z, open, 0.028, 0.055, cream)
    if (!wide) fan(k, x, open, z)
    if (door) {
      k.box(x, 0.187, pane + 0.189, open + 0.039, 0.149, 0.343, '#483528')
      k.box(x, 0.057, pane + 0.352, open + 0.657, 0.144, 0.466, sill)
      k.box(x, 0.588, pane + 0.109, 0.42, 0.103, 0.055, iron)
      k.sign(x, 2.829, pane + 0.109, 0.205, 0.097, '13', cream, '#39302b', 0, { height: 0.93 })
      for (const s of both) {
        const u = x + s * (open / 2 + 0.082)
        k.rod(u, 1.024, pane + 0.212, u, 1.49, pane + 0.212, 0.019, chrome)
        for (const y of [1.034, 1.48]) k.rod(u, y, pane + 0.114, u, y, pane + 0.212, 0.018, chrome)
      }
      k.box(x, 0.491, -0.163, open, 0.464, 0.047, cream)
      continue
    }
    if (trinity && (i === 0 || i === 2)) {
      k.box(x, 0.238, pane + 0.105, 1.024, 0.382, 0.047, iron)
      for (let j = -3; j <= 3; j++)
        k.box(x + j * 0.137, 0.238, pane + 0.141, 0.018, 0.382, 0.031, 'metal:#584e42')
    }
    if (!trinity || i === 0 || i === 4) {
      k.at(x, floor, -0.416, 0, () => casework(k, open - 0.12, i + 2))
    } else if (i === 2) {
      // The pale ring suspended above the bed of pebbles in Cambridge view 4.
      k.box(x, 0.535, -0.154, open, 0.55, 0.638, white)
      for (let j = 0; j < 16; j++) {
        const a = (j * Math.PI) / 8
        k.box(x + 0.492 * Math.cos(a), 1.932 + 0.492 * Math.sin(a), -0.149, 0.375, 0.231, 0.148, white, 0, 0, a)
        k.ball(
          x + (j - 7.5) * 0.108,
          0.846,
          -0.193 + 0.104 * Math.sin(j * 3.855),
          0.073,
          0.049,
          0.063,
          j % 2 ? cream : '#cebcaa'
        )
      }
      k.box(x, 3.078, -0.149, 0.012, 0.967, 0.012, chrome)
    }
  }
  k.box(0, 3.765, 0, width, 0.536, 2 * pane + 0.26, cream)
  for (const y of [3.611, 4.003]) k.box(0, y, pane + 0.093, width + 0.066, 0.066, 0.337, cream)
  k.sign(0, 3.802, pane + 0.142, 2.654, 0.313, 'SPACE.NK.apothecary', cream, '#63594d', 0, {
    font: 'Arial',
    weight: 500,
    height: 0.793,
  })
}

export default {
  id: 'w1288648583',
  shopOpenings: [
    { from: [53.99, -286], to: [52.31, -276.33], head: 3.54 },
    { from: [58.66, -276.26], to: [67.12, -277.02], head: 3.54, span: [0.075, 0.875] },
  ],
  extra: room,
  name: 'Space NK',
  aliases: ['SpaceNK', '13 Trinity Street'],
  view: [48.92, -283.66, 52.99, -280.9, 3.28],
  wall: 'stock:#b89a80',
  facade(k, { x, z, w, h, yaw }) {
    if (Math.sin(yaw) < -0.84 && x < 55) {
      shop(k, w, true)
      k.box(-w / 2 + 0.753, 4.984, 0.694, 0.08, 0.823, 1.075, cream)
      k.box(-w / 2 + 0.753, 5.512, 0.608, 0.061, 0.049, 1.23, iron)
      for (const side of [-1, 1])
        k.sign(
          -w / 2 + 0.753 + side * 0.046,
          4.984,
          0.694,
          0.884,
          0.32,
          'SPACE NK',
          cream,
          '#302d2c',
          (side * Math.PI) / 2,
          { font: 'Arial', weight: 500, tracking: 0.064 }
        )
      return true
    }
    if (z < -278 || Math.cos(yaw) < 0.85) return false

    if (x < 59) {
      k.box(0, 0.267, 0.02, w, 0.531, 0.138, 'stock:#968372')
      // The western return is blind at its corner, with three sashes
      // above the white arched service entrance.
      const u = 1.758
      k.box(u, 1.26, 0.083, 1.38, 2.5, 0.139, '#635c4e')
      k.cyl(u, 2.42, 0.101, 0.688, 0.688, 0.128, 'glass:#524f4d', 30, Math.PI / 2)
      for (let i = 0; i < 14; i++) {
        const a = (Math.PI * (i + 0.5)) / 14
        k.box(u + 0.748 * Math.cos(a), 2.452 + 0.748 * Math.sin(a), 0.161, 0.122, 0.184, 0.208, cream, 0, 0, a)
      }
      for (const s of [-1, 1]) {
        k.box(u + s * 0.748, 1.229, 0.154, 0.133, 2.463, 0.206, cream)
        for (const y of [0.808, 1.982]) k.box(u + s * 0.328, y, 0.162, 0.487, 0.772, 0.065, '#4c4e48')
        k.rod(u, 2.437, 0.173, u + s * 0.467, 2.908, 0.173, 0.022, cream)
      }
      k.box(u, 2.423, 0.164, 1.418, 0.097, 0.125, cream)
      k.box(u, 0.044, 0.199, 1.724, 0.094, 0.414, sill)
      k.sign(-1.855, 3.613, 0.078, 1.651, 0.236, 'GREEN STREET', '#282622', '#f1e9d3', 0, {
        border: true,
        font: 'Georgia',
        height: 0.72,
      })
      k.cyl(-2.76, h / 2, 0.111, 0.052, 0.062, h, iron)
    } else k.at(-0.025 * w, 0, 0, 0, () => shop(k, 0.8 * w, false))
    for (const base of [4.833, 7.668, 10.672]) {
      const count = x < 59 ? 1 : 3
      for (let i = 0; i < count; i++) {
        const u = count === 1 ? 1.758 : (i - 1) * 2.478
        marketSash(k, u, base, base > 9 ? 1.53 : 1.854)
        k.box(u, base + (base > 9 ? 1.66 : 1.99), 0.078, 1.414, 0.183, 0.138, 'brick:#b87c5b')
      }
    }
    k.box(0, h - 0.126, 0.067, w, 0.148, 0.227, sill)
    return true
  },
} satisfies BuildingDetail
