import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { front, upper, soot, fascia, blade, cream, iron, sans } from '../GreenSouth'
import { panel, sheet, type Point } from './botolphMasonry'

const ink = '#24242d'
const coral = '#e96224'
const oak = '#c68e51'
const paper = '#f5e8d4'
const glass = 'plateGlass:#a4b5b8'
const both = [-1, 1]

// Round, upswept and softly squared silhouettes. Reuse the same profile
// for the two fascia emblems, the large orange mirror and the stock.
function glasses(k: Kit, x: number, y: number, z: number, size: number, rim: string, lens: string, style = 0) {
  for (const s of both) {
    const at = (i: number, scale: number): Point => {
      const a = (i * Math.PI) / 5
      const u = Math.cos(a),
        v = Math.sin(a)
      const box = (n: number) => (style === 1 ? Math.sign(n) * Math.sqrt(Math.abs(n)) : n)
      return [
        x + s * size * (0.251 + scale * box(u) * 0.211),
        y + size * scale * (box(v) * (style === 1 ? 0.145 : 0.18) + (style === 2 ? 0.062 * u : 0)),
        z,
      ]
    }
    for (let i = 0; i < 10; i++) {
      const a = s > 0 ? i : i + 1,
        b = s > 0 ? i + 1 : i
      sheet(k, at(a, 1), at(b, 1), at(b, 0.82), at(a, 0.82), rim)
      if (lens) k.tri([x + size * s * 0.251, y, z], at(a, 0.82), at(b, 0.82), lens)
    }
    if (size < 0.2) k.box(x + s * 0.435 * size, y + 0.004, z - 0.059, 0.006, 0.006, 0.119, rim, -0.37)
  }
  k.box(x, y + 0.047 * size, z, size * 0.161, size * 0.047, size * 0.033, rim)
}

// Pale shelves on dark steel angles. The rows nearest the street are
// freestanding in the right window, with the shop beyond visible between them.
function rack(k: Kit, width: number, seed: number, window = false) {
  const count = Math.floor(width / 0.255)
  for (const s of both) k.box(s * (width / 2 - 0.022), 1.295, -0.073, 0.036, 1.726, 0.036, window ? oak : ink)
  const frames = ['#764b2b', ink, '#9f633b', '#753936', '#304c52', '#46372e']
  for (let row = 0; row < 6; row++) {
    const y = 0.864 + 0.217 * row
    k.box(0, y, 0, width, 0.024, 0.224, paper)
    k.box(0, y - 0.019, 0.086, width, 0.014, 0.051, ink)
    for (let i = 0; i < count; i++) {
      const n = seed + row * 5 + i
      const x = width * ((i + 0.5) / count - 0.5)
      glasses(k, x, y + 0.042, 0.093, 0.158, frames[n % 6], n % 4 === 2 ? '#443b3a' : '#b7c0b9', n % 3)
      if (i % 3 === 1) k.box(x, y - 0.012, 0.115, 0.081, 0.036, 0.011, paper)
    }
  }
}

function plant(k: Kit, x: number, z: number) {
  k.cyl(x, 0.183, z, 0.161, 0.117, 0.366, '#9b8771', 9)
  for (let i = 0; i < 7; i++) {
    const angle = i * 2.4
    const a = x + 0.182 * Math.sin(angle),
      b = z + 0.182 * Math.cos(angle)
    const h = 0.61 + (i % 3) * 0.122
    k.rod(x, 0.34, z, a, h, b, 0.012, '#364733', 5)
    k.ball(a, h, b, 0.128, 0.096, 0.091, i % 2 ? '#435e31' : '#27482d')
  }
}

function chair(k: Kit, cover: string) {
  for (const x of both) for (const z of both) k.box(x * 0.201, 0.195, z * 0.196, 0.035, 0.39, 0.035, oak)
  k.box(0, 0.442, 0, 0.522, 0.113, 0.463, '#d4c4a8')
  k.box(0, 0.678, -0.209, 0.492, 0.477, 0.056, oak, -0.12)
  k.box(0, 0.691, -0.121, 0.452, 0.387, 0.146, cover, -0.12)
}

// IOLLA's July 2025 photographs and the reverse view in the 360 View
// tour show the lounge, orange opening, timber tint bar and mirrored bays.
function showroom(k: Kit, w: number) {
  const depth = 8.25
  const half = w / 2 - 0.222
  k.box(0, 0.092, -depth / 2, 2 * half, 0.166, depth, 'weatheredOak:#bc8b57')
  k.box(0, 2.925, -depth / 2, 2 * half, 0.139, depth, paper)
  for (const s of both) k.box(s * half, 1.49, -depth / 2, 0.108, 2.86, depth, paper)
  k.box(0, 1.49, -depth, 2 * half, 2.86, 0.109, paper)
  k.at(0, 0.175, 0, 0, () => {
    // Low waiting area on a carpet immediately inside the left window.
    k.box(-2.29, 0.008, -1.263, 2.461, 0.016, 2.158, '#72513a')
    k.box(-3.53, 1.32, -1.424, 0.064, 2.64, 2.523, '#1f303e')
    k.at(-3.481, 1.425, -1.451, Math.PI / 2, () => glasses(k, 0, 0, 0, 1.473, paper, '#b74716'))
    k.at(-2.957, 0, -1.596, 0.87, () => chair(k, '#293846'))
    k.at(-1.714, 0, -1.097, -1.45, () => chair(k, '#c15d23'))
    k.cyl(-2.379, 0.247, -1.505, 0.296, 0.302, 0.457, oak, 14)
    plant(k, -3.188, -0.53)
    // Beyond the waiting area the wide red-orange reveal separates
    // the frame displays from the entrance and the lens bar.
    for (const s of both) {
      k.box(s * 2.556, 1.34, -3.103, 2.144, 2.68, 0.154, paper)
      k.box(s * 1.446, 1.294, -3.103, 0.121, 2.588, 0.949, '#dc4d18')
      k.at(s * 2.48, 0, -2.845, 0, () => rack(k, 1.568, s + 4))
      k.at(s * 3.448, 0, -5.428, (-s * Math.PI) / 2, () => rack(k, 2.107, s + 6))
      k.box(s * 3.53, 1.391, -3.892, 0.05, 1.763, 0.661, 'glass:#899997')
      k.box(s * 2.163, 1.198, -7.583, 0.93, 2.396, 0.209, ink)
      k.box(s * 2.163, 1.501, -7.47, 0.729, 1.363, 0.024, 'glass:#77858c')
      k.box(s * 2.163, 0.774, -6.812, 1.315, 0.067, 0.782, oak)
      for (const end of both) k.box(s * 2.163 + end * 0.555, 0.374, -6.812, 0.061, 0.75, 0.649, ink)
      k.box(s * 2.163 + 0.343, 0.941, -6.892, 0.289, 0.269, 0.021, ink, -0.204)
      k.at(s * 2.163, 0, -6.097, Math.PI, () => chair(k, '#293846'))
    }
    k.box(0, 2.56, -3.103, 3.015, 0.252, 0.949, '#dc4d18')
    k.box(-1.067, 0.487, -3.043, 0.572, 0.974, 1.387, oak)
    k.box(-1.067, 1.014, -3.043, 0.619, 0.089, 1.419, paper)
    for (const [i, colour] of ['#936e54', '#cfa040', '#789e81', '#617f92', '#925975'].entries())
      k.cyl(-0.931, 1.077, -2.545 - i * 0.24, 0.076, 0.076, 0.036, colour, 10)
    k.at(0, 0, -8.029, 0, () => rack(k, 2.157, 3))
    plant(k, 3.159, -2.185)
    plant(k, 1.238, -4.156)
    for (const x of [-2.153, 0, 2.153]) {
      k.box(x, 2.646, -4.183, 0.043, 0.042, 7.861, cream)
      for (const d of [0.68, 2.068, 4.813, 6.766]) {
        k.cyl(x, 2.568, -d, 0.063, 0.063, 0.137, cream, 8)
        k.cyl(x, 2.497, -d, 0.052, 0.052, 0.007, '!#fff0cb', 8)
      }
    }
  })
}

// A single glazed leaf behind the brick arch and the radial fanlight.
function entrance(k: Kit) {
  const red = '#b43c1a'
  const point = (i: number, r: number, z: number): Point => [
    Math.cos((i * Math.PI) / 16) * r,
    2.206 + Math.sin((i * Math.PI) / 16) * r,
    z,
  ]
  for (let i = 0; i < 16; i++) {
    const a = point(i, 0.64, 0),
      b = point(i + 1, 0.64, 0)
    k.tri(b, a, [a[0], 2.9, 0], soot)
    k.tri(b, [a[0], 2.9, 0], [b[0], 2.9, 0], soot)
    sheet(k, a, b, point(i + 1, 0.64, -0.39), point(i, 0.64, -0.39), soot)
    sheet(
      k,
      point(i, 0.562, -0.363),
      point(i, 0.645, -0.363),
      point(i + 1, 0.645, -0.363),
      point(i + 1, 0.562, -0.363),
      red
    )
    k.tri([0, 2.206, -0.387], point(i, 0.579, -0.387), point(i + 1, 0.579, -0.387), glass)
  }
  for (const s of both) {
    k.box(s * 0.797, 1.411, -0.193, 0.314, 2.978, 0.386, soot)
    k.box(s * 0.565, 1.19, -0.394, 0.155, 2.031, 0.108, red)
    k.rod(0, 2.21, -0.351, s * 0.395, 2.605, -0.351, 0.019, red, 6)
  }
  k.box(0, 0.074, -0.133, 1.29, 0.21, 0.589, 'portland:#bba997')
  k.box(0, 0.451, -0.393, 1.013, 0.55, 0.107, red)
  k.box(0, 0.451, -0.331, 0.874, 0.373, 0.024, '#92361a')
  k.box(0, 2.183, -0.394, 1.273, 0.116, 0.118, red)
  panel(k, 0, 1.425, -0.393, 1.014, 1.41, glass)
  k.rod(0.508, 0.881, -0.264, 0.508, 1.238, -0.264, 0.021, iron)
  for (const y of [0.9, 1.22]) k.rod(0.508, y, -0.264, 0.508, y, -0.354, 0.016, iron)
}

function poster(k: Kit, x: number) {
  for (const side of both) k.rod(x + side * 0.332, 2.034, -0.301, x + side * 0.332, 2.834, -0.301, 0.006, iron)
  k.box(x, 1.447, -0.301, 0.836, 1.183, 0.034, ink)
  // Original graphic of an amber frame on a terracotta ground.
  panel(k, x, 1.749, -0.282, 0.811, 0.548, '#a25138')
  glasses(k, x, 1.717, -0.275, 0.633, cream, '#733c2c', 2)
  for (const [j, text] of ['A BETTER', 'WAY TO BUY', 'EYEWEAR'].entries())
    k.sign(x, 1.366 - j * 0.15, -0.281, 0.704, 0.145, text, 'transparent', cream, 0, {
      border: false,
      font: 'Arial',
      height: 0.958,
    })
}

// https://iolla.com/cambridge
// https://capturingcambridge.org/centre/green-street/36-green-street/
export default {
  id: 'w1288648578',
  shopOpenings: [{ from: [136.99, -307.42], to: [130.36, -303.39], head: 2.9 }],
  name: 'iOLLA',
  aliases: ['36 Green Street', 'IOLLA Cambridge', 'IOLLA Eyewear'],
  view: [130.68, -310.33, 133.68, -305.4, 3.08],
  wall: soot,

  facade(k, face) {
    const { w } = face
    if (!front(face)) return false
    upper(k, face, [-0.247, 0.247])
    showroom(k, w)
    entrance(k)
    const span = w / 2 - 1.012
    for (const s of both) {
      const x = s * (0.953 + span / 2)
      k.box(s * (w / 2 - 0.03), 1.41, -0.1, 0.068, 2.98, 0.213, soot)
      k.box(x, 0.289, -0.1, span, 0.718, 0.22, soot)
      k.box(x, 2.759, -0.1, span, 0.284, 0.219, soot)
      fascia(k, x, span + 0.086, ink)
      k.sign(x, 3.013, 0.273, 1.256, 0.381, s < 0 ? 'iOLLA' : 'EYEWEAR', 'transparent', cream, 0, {
        ...sans,
        tracking: s < 0 ? 0.14 : 0.04,
      })
      if (s > 0) for (const d of both) glasses(k, x + d * 0.965, 3.009, 0.279, 0.541, cream, '', 2)
      panel(k, x, 1.64, 0.068, span - 0.159, 2.013, glass)
      for (const y of [0.641, 2.635]) k.box(x, y, 0.079, span, 0.081, 0.249, ink)
      for (const d of both) {
        k.box(x + d * (span / 2 - 0.061), 1.641, 0.063, 0.124, 2.043, 0.204, ink)
        const u = x + d * (span / 2 - 0.349)
        k.box(u, 1.641, 0.096, 0.044, 1.985, 0.051, coral)
        k.box(x, 1.646 + d * 0.761, 0.094, span - 0.187, 0.044, 0.041, coral)
        for (const e of both) k.cyl(u, 1.646 + e * 0.761, 0.131, 0.061, 0.061, 0.043, coral, 12, Math.PI / 2)
      }
      if (s < 0) poster(k, x + 0.311)
      else {
        k.at(x - 0.49, 0, -0.366, 0, () => rack(k, 1.363, 2, true))
        k.box(x + 0.637, 1.433, -0.258, 0.794, 1.389, 0.053, ink)
        k.sign(x + 0.637, 1.941, -0.228, 0.534, 0.132, 'iOLLA', 'transparent', cream, 0, sans)
        for (let j = 0; j < 10; j++)
          k.box(x + 0.594, 1.762 - j * 0.089, -0.227, j % 3 === 2 ? 0.319 : 0.519, 0.016, 0.008, '#dfd0b9')
      }
    }
    k.cyl(0.805, 1.92, 0.104, 0.048, 0.048, 3.69, iron, 8)
    blade(k, 0.798, 3.586, coral, 'iOLLA', cream)
    return true
  },
} satisfies BuildingDetail
