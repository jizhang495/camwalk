import { counter, lining, shelves } from './displayJoinery'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// https://www.whittard.com/pages/stores/whittard-cambridge
// https://fmx.co.uk/wp-content/uploads/Cambridge-Petty-Cury.pdf#page=1
const cream = '#faf6ea'
const teal = '#245369'
const slate = 'slate:#857c79'
const gold = 'metal:#bb9652'
const serif = { font: 'Georgia, serif', weight: 700, height: 1, border: false }

function sash(k: Kit, x: number, y: number, w: number, h: number, lights: number) {
  k.box(x, y, 0.056, w, h, 0.097, 'glass:#52585b')
  for (let i = 0; i <= lights; i++) {
    const full = !i || i === lights || (lights === 2 && i === 1)
    k.box(x + w * (i / lights - 0.5), y, 0.133, full ? 0.083 : 0.028, h, 0.085, cream)
  }
  for (let i = -3; i <= 3; i++) {
    const full = i === 0 || Math.abs(i) === 3
    if (lights > 2 || full) k.box(x, y + (i * h) / 6, 0.143, w, full ? 0.081 : 0.027, 0.083, cream)
  }
  k.box(x, y - h / 2 - 0.084, 0.101, w + 0.228, 0.105, 0.294, '#c2b9a9')
}

function bay(k: Kit, x: number) {
  // Leaded lights on the three faces of each projecting oriel.
  k.box(x, 4.974, 0.246, 1.539, 2.267, 0.491, cream)
  k.at(x, 0, 0.439, 0, () => sash(k, 0, 4.991, 1.393, 1.992, 4))
  for (const s of [-1, 1]) {
    k.at(x + s * 0.862, 0, 0.256, s * 1.13, () => sash(k, 0, 4.991, 0.421, 1.992, 1))
    const edge = x + s * 1.074
    const ridge = x + s * 0.742
    k.tri([edge, 6.129, 0.792], [ridge, 6.73, 0], [edge, 6.129, 0], slate)
    k.tri([edge, 6.129, 0.792], [ridge, 6.73, 0], [x, 6.129, 0.792], slate)
    k.tri([x, 6.129, 0.792], [ridge, 6.73, 0], [x, 6.73, 0], slate)
    k.rod(edge, 6.129, 0.792, ridge, 6.73, 0, 0.026, '#484346')
  }
  k.box(x, 6.087, 0.359, 2.181, 0.092, 0.876, cream)
  k.box(x, 3.799, 0.348, 2.047, 0.136, 0.782, cream)
}

function tea(k: Kit, x: number) {
  const tins = ['#bd7775', '#253e5b', '#80aca3', '#e0b47d', '#36778b']
  k.box(x, 0.334, 0.173, 1.779, 0.666, 0.347, teal)
  k.box(x, 0.332, 0.353, 1.523, 0.424, 0.04, '#173f56')
  for (const s of [-1, 1]) k.box(x + s * 0.788, 1.635, 0.097, 0.028, 1.953, 0.037, gold)
  for (let r = 0; r < 3; r++) {
    const y = 0.686 + r * 0.341
    k.box(x, y, 0.191, 1.684, 0.042, 0.291, '#b28553')
    for (let i = r; i < 7 - r; i++) {
      const u = x + (i - 3) * 0.214
      const color = tins[(i + r + (x < 0 ? 0 : 2)) % tins.length]
      k.cyl(u, y + 0.151, 0.204, 0.09, 0.09, 0.267, color)
      k.cyl(u, y + 0.284, 0.204, 0.094, 0.094, 0.032, gold)
      k.box(u, y + 0.147, 0.294, 0.117, 0.106, 0.012, cream)
      k.box(u, y + 0.159, 0.304, 0.085, 0.016, 0.011, teal)
    }
  }
  k.box(x, 2.601, 0.212, 1.716, 0.037, 0.102, '!#fce1b5')
}

function teaShop(k: Kit) {
  const oak = 'weatheredOak:#995d39'
  const caddies = ['#b05c5a', '#b5a060', '#509890', '#283f58', '#c6998b']
  lining(k, 5.708, 2.579, 6.763, '#d9b680', oak)
  k.box(0, 1.287, -6.668, 5.36, 2.574, 0.087, teal)
  k.sign(0, 1.863, -6.61, 2.273, 0.529, 'Whittard', 'transparent', cream, 0, serif)
  k.at(0, 0, -5.247, 0, () => counter(k, 2.784, teal, oak))
  for (const s of [-1, 1]) {
    k.at(s * 2.44, 0, -3.3, (-s * Math.PI) / 2, () => shelves(k, 4.275, teal, caddies, 5))
    k.rod(s * 1.368, 2.579, -2.41, s * 1.368, 2.182, -2.41, 0.012, gold)
    k.cyl(s * 1.368, 2.071, -2.41, 0.082, 0.239, 0.243, gold, 12)
    k.ball(s * 1.368, 1.955, -2.41, 0.092, 0.067, 0.092, '!#ffe6a8')
  }
  // Tea tasting table with stacked tins, a cream teapot and four cups.
  k.cyl(0, 0.383, -2.716, 0.491, 0.566, 0.766, teal, 12)
  k.cyl(0, 0.804, -2.716, 0.756, 0.756, 0.076, oak, 20)
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.214
    const y = 0.842 + 0.071 * (2 - Math.abs(i))
    k.box(x, (0.838 + y) / 2, -2.976, 0.212, y - 0.834, 0.243, oak)
    k.cyl(x, y + 0.157, -2.976, 0.096, 0.096, 0.314, caddies[i + 2], 10)
    k.cyl(x, y + 0.322, -2.976, 0.101, 0.101, 0.025, gold, 10)
    k.box(x, y + 0.172, -2.878, 0.116, 0.11, 0.008, cream)
  }
  k.ball(0, 0.972, -2.55, 0.177, 0.142, 0.152, cream)
  k.cyl(0, 1.095, -2.55, 0.077, 0.108, 0.037, teal, 12)
  k.ball(0, 1.134, -2.55, 0.024, 0.021, 0.024, gold)
  k.rod(-0.1, 0.941, -2.55, -0.276, 1.101, -2.55, 0.04, cream)
  for (const y of [0.918, 1.05]) k.rod(0.098, y, -2.55, 0.222, y, -2.55, 0.018, teal)
  k.rod(0.222, 0.918, -2.55, 0.222, 1.051, -2.55, 0.018, teal)
  for (const x of [-0.36, -0.119, 0.119, 0.36]) {
    k.cyl(x, 0.853, -2.274, 0.099, 0.092, 0.022, cream, 10)
    k.cyl(x, 0.913, -2.274, 0.064, 0.041, 0.098, cream, 10)
    k.cyl(x, 0.964, -2.274, 0.056, 0.056, 0.006, '#7e4525', 10)
  }
}

export default {
  id: 'w1211951041',
  shopOpenings: [{ from: [237.61, -147.77], to: [243.18, -150], span: [0.026, 0.974], head: 2.698 }],
  name: '24 Petty Cury · Whittard of Chelsea',
  view: [242.08, -144.12, 240.395, -148.885, 3.18],
  wall: 'brick:#d49977',
  roof: slate,
  facade(k, { w, h, z }) {
    if (z < -150) return false
    k.box(0, h - 0.126, 0.133, w, 0.161, 0.284, '#473632')
    k.at(0, 0.109, 0.042, 0, () => teaShop(k))
    k.box(0, 1.36, 0.067, 1.921, 2.609, 0.009, 'plateGlass:#b6b6a5')
    k.box(0, 3.217, 0.151, w, 1.012, 0.318, teal)
    for (const y of [2.701, 3.729]) k.box(0, y, 0.186, w, 0.086, 0.406, '#183e53')
    k.sign(0, 3.226, 0.327, 3.392, 0.727, 'Whittard', teal, cream, 0, serif)
    for (const s of [-1, 1]) {
      bay(k, s * 1.336)
      sash(k, s * 1.329, 7.921, 1.237, 1.583, 2)
      k.at(0, 0, -0.096, 0, () => tea(k, s * 1.883))
      k.box(s * 1.921, 0.321, 0.079, 1.766, 0.643, 0.379, teal)
      k.box(s * 1.921, 1.62, 0.322, 1.766, 2.142, 0.009, 'plateGlass:#b6b6a5')
      for (const dx of [0.984, w / 2 - 0.111]) k.box(s * dx, 1.38, 0.178, 0.162, 2.76, 0.373, teal)
      k.rod(s * 0.137, 0.908, 0.218, s * 0.137, 1.566, 0.218, 0.022, gold)
      for (const y of [0.918, 1.556]) k.box(s * 0.137, y, 0.164, 0.039, 0.038, 0.126, gold)
    }
    k.box(0, 1.238, 0.12, 0.058, 2.487, 0.106, teal)
    for (const y of [0.081, 2.479]) k.box(0, y, 0.108, 1.86, 0.144, 0.121, teal)
    k.at(0, 3.808, 1.01, Math.PI / 2, () => {
      k.box(0.231, 0.508, 0, 1.658, 0.047, 0.076, '#292926')
      k.ball(0, 0, 0, 0.746, 0.331, 0.082, '#152951')
      for (const s of [-1, 1]) {
        k.box(s * 0.336, 0.378, 0, 0.033, 0.279, 0.049, '#292926')
        k.at(0, 0, s * 0.069, s < 0 ? Math.PI : 0, () => {
          k.sign(0, 0.062, 0.023, 1.192, 0.242, 'Whittard', '#152951', cream, 0, serif)
          k.sign(0, -0.124, 0.023, 0.921, 0.127, 'Tea & Coffee', '#152951', cream, 0, serif)
        })
      }
    })
    return true
  },
} satisfies BuildingDetail
