import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { front, porchYaw } from '../regional/places/plans/grantchesterHall'
import { masonry, opening, panel, stroke } from './botolphMasonry'
import { clearPane } from './norfolkJoinery'
import { bookcase } from './pressDisplay'
import type { BuildingDetail } from './types'

// John Sutton, 24 April 2021 https://www.geograph.org.uk/photo/6816798.
// N Chadwick, 29 August 2018 https://www.geograph.org.uk/photo/5967698
// shows the scalloped ridge, elongated quarrels and two notice cases.
// The parish plan puts the fire opposite the front door and the books
// along the east wall, with the pantry in a low link to the hall.
const black = '#242329'
const lime = 'render:#fffdf1'
const cream = '#e8d9bf'
const oak = '#865038'

function thatch(k: Kit) {
  // A slightly convex hip. The last half metre of the eaves projects
  // past the white wall. The matching corners also close the ridge cap.
  function point(face: number, u: number, t: number, lip = 0): P3 {
    const bow = 0.095 * Math.sin(Math.PI * t)
    const x = 3.76 - 2.54 * t + bow + lip
    const z = 2.66 * (1 - t) + bow + lip
    const y = 2.54 + 2.86 * t + lip
    const s = face < 2 ? 1 : -1
    return face % 2 ? [s * x, y, -2.17 - s * u * z] : [s * u * x, y, -2.17 + s * z]
  }
  for (let side = 0; side < 4; side++) {
    const p = (u: number, t: number, lip = 0) => point(side, u, t, lip)
    const edge = (u: number): P3 => {
      const [x, , z] = p(u, 0)
      return [x, 2.37, z]
    }
    sheet(k, [edge(-1), edge(1), p(1, 0), p(-1, 0)], 'thatch:#453f32')
    let a = 0
    for (const t of [0.07, 0.44, 0.79, 1]) {
      sheet(k, [p(-1, a), p(1, a), p(1, t), p(-1, t)], 'thatch:#675b4a')
      a = t
    }
    // Two lobes and a downward centre point cut through the raised
    // straw. The cap returns across each of the two short hips.
    const scallop = (u: number) =>
      side % 2
        ? 0.856
        : 0.856 - 0.069 * Math.max(0, Math.sin(Math.abs(u) * 4.64)) - 0.071 * Math.max(0, 1 - 9 * Math.abs(u))
    const n = side % 2 ? 1 : 30
    for (let i = 0; i < n; i++) {
      const u = (2 * i) / n - 1,
        v = (2 * (i + 1)) / n - 1
      const l = scallop(u),
        r = scallop(v)
      sheet(k, [p(u, l), p(v, r), p(v, r, 0.064), p(u, l, 0.064)], 'thatch:#4e4238')
      sheet(k, [p(u, l, 0.064), p(v, r, 0.064), p(v, 1, 0.064), p(u, 1, 0.064)], 'thatch:#705b48')
    }
  }
  k.cyl(0, 5.456, -2.17, 0.086, 0.086, 2.59, '#655743', 9, 0, 0, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.box(0, 2.391, -2.17 + s * 2.405, 7.51, 0.045, 0.51, '#433b2f')
    k.box(s * 3.535, 2.391, -2.17, 0.45, 0.045, 4.34, '#433b2f')
  }
}

// The horizontal lights read as linked white diamonds. Break the long
// vertical leads at each join instead of placing an opaque grid behind.
function casement(k: Kit, x: number) {
  const lead = '#f3efe3'
  panel(k, x, 1.38, -0.065, 1.12, 1.11, clearPane)
  k.box(x, 0.802, 0.044, 1.36, 0.057, 0.178, black)
  k.box(x, 1.377, -0.001, 0.056, 1.12, 0.1, black)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.556, 1.38, -0.011, 0.074, 1.18, 0.109, black)
    k.box(x, 1.38 + s * 0.551, -0.009, 1.07, 0.073, 0.11, black)
    for (let i = 0; i < 4; i++) {
      const u = x + s * (0.039 + i * 0.119)
      const v = u + s * 0.119
      for (let row = 0; row < 3; row++) {
        const y = 0.862 + row * 0.345
        for (const edge of [u, v]) {
          stroke(k, (u + v) / 2, y, edge, y + 0.059, -0.041, 0.014, lead)
          stroke(k, edge, y + 0.286, (u + v) / 2, y + 0.345, -0.041, 0.014, lead)
        }
        panel(k, u, y + 0.1725, -0.041, 0.014, 0.233, lead)
        if (i === 3) panel(k, v, y + 0.1725, -0.041, 0.014, 0.233, lead)
      }
    }
    for (let i = 0; i < 5; i++)
      k.box(
        x + s * (0.417 + i * 0.038),
        1.4,
        -0.145 - (i % 2) * 0.023,
        0.048,
        1.24,
        0.035,
        i % 2 ? '#bda586' : '#cabb9f'
      )
  }
  k.box(x, 0.42, -0.168, 0.934, 0.595, 0.1, '#b6b09a')
  for (let i = -6; i <= 6; i++) panel(k, x + 0.068 * i, 0.42, -0.221, 0.015, 0.545, '#867b67')
}

function porch(k: Kit) {
  k.box(0, 0.025, 0.246, 1.18, 0.11, 0.58, 'aggregate:#b3a484')
  k.box(0, 1.02, 0.019, 1.12, 1.95, 0.122, black)
  for (const s of [-1, 1]) {
    for (const y of [0.565, 1.495]) {
      panel(k, s * 0.233, y, 0.085, 0.387, 0.806, '#13131a')
      panel(k, s * 0.233, y, 0.089, 0.338, 0.757, '#211f24')
    }
    const x = s * 0.695
    k.box(x, 1.008, 0.245, 0.278, 2.067, 0.49, black)
    k.box(x, 0.346, 0.271, 0.283, 0.622, 0.48, lime)
    k.box(x, 1.314, 0.503, 0.222, 0.664, 0.054, '#12151b')
    // No legible notices in the reference. Keep the different paper colours.
    panel(k, x, 1.318, 0.534, 0.17, 0.534, s < 0 ? '#ddd7ca' : '#c9b671')
    panel(k, x, 1.428, 0.538, 0.17, 0.237, s < 0 ? '#e8e4db' : '#96b6a4')
    for (let i = 0; i < 5; i++) panel(k, x, 1.102 + i * 0.035, 0.54, 0.131, 0.008, '#666768')
    for (let i = 0; i < 10; i++) k.box(x, 0.702 + i * 0.134, 0.492, 0.289, 0.013, 0.018, '#14151a')
  }
  k.box(0, 1.131, 0.092, 0.046, 0.269, 0.031, 'metal:#9b834e')
  k.box(0, 1.973, 0.257, 1.72, 0.237, 0.52, black)
  k.box(0, 2.113, 0.292, 1.795, 0.052, 0.592, '#191e23')
  k.sign(0, 2.039, 0.521, 0.606, 0.099, 'Grantchester Village Hall', '#f0ebdb', '#252324', 0, { border: false })
}

// https://grantchester.org.uk/activities/village-hall/reading-room/
// The plan and photographs on pp. 2–3 of the guide show a long table,
// spindle backs, two bookcases flanking a false door and a small stove.
function readingRoom(k: Kit) {
  k.box(0, -0.022, -2.17, 6.61, 0.074, 4.33, '#a08e80')
  // The coved ceiling follows the four hips. No lining projects
  // through the thatch at the ends of the short ridge.
  const edge = (x: number, z: number): P3 => [3.315 * x, 2.42, -2.17 + z * 2.17]
  const top = (x: number, z: number): P3 => [2.06 * x, 3.58, -2.17 + z * 0.915]
  sheet(k, [top(-1, -1), top(-1, 1), top(1, 1), top(1, -1)], cream)
  for (const s of [-1, 1]) {
    sheet(k, [edge(-1, s), edge(1, s), top(1, s), top(-1, s)], cream)
    sheet(k, [edge(s, -1), edge(s, 1), top(s, 1), top(s, -1)], cream)
    k.box(3.279, 0.99, -2.17 + s * 1.405, 0.064, 0.059, 1.466, '#bba98d')
  }
  k.box(0, 0.99, -4.3, 6.48, 0.059, 0.074, '#bba98d')
  // Hearth on the rear wall, below a mirror.
  k.box(0, 0.565, -4.199, 1.24, 1.13, 0.144, 'brick:#75543b')
  k.box(0, 1.154, -4.154, 1.5, 0.091, 0.317, cream)
  for (const s of [-1, 1]) k.box(s * 0.603, 0.554, -4.14, 0.131, 1.11, 0.209, cream)
  k.box(0, 0.384, -3.98, 0.724, 0.653, 0.257, '#252328')
  panel(k, 0, 0.386, -3.845, 0.552, 0.431, '#151419')
  panel(k, 0, 1.732, -4.302, 0.911, 0.795, 'glass:#817662')
  panel(k, 1.55, 1.043, -4.294, 0.821, 2.086, '#d3c6ae')
  k.at(-3.05, 0, -2.17, Math.PI / 2, () => {
    panel(k, 0, 1.03, -0.176, 0.83, 2.06, '#d0c1a5')
    for (const s of [-1, 1]) {
      const x = s * 1.306
      k.box(x, 1.144, -0.01, 1.36, 2.285, 0.317, cream)
      bookcase(k, opening(x, 1.233, 0.295, 2.21, -0.156), s + 2, 4)
      k.box(x, 0.323, 0.167, 1.31, 0.646, 0.057, '#d4c8ac')
      k.box(x, 1.46, 0.177, 0.045, 1.617, 0.061, cream)
    }
  })
  k.box(3.082, 1.046, -0.776, 0.38, 2.09, 1.24, '#937856')
  k.box(2.884, 1.415, -0.776, 0.03, 1.16, 1.1, 'glass:#675e51')
  k.box(0, 0.765, -2.23, 3.06, 0.092, 1.4, oak)
  for (const s of [-1, 1]) {
    for (const d of [-1, 1]) k.cyl(s * 1.286, 0.368, -2.23 + d * 0.49, 0.065, 0.042, 0.723, oak, 6)
    for (let i = 0; i < 4; i++)
      k.at((i - 1.5) * 0.713, 0, -2.23 + s * 0.856, s > 0 ? 0 : Math.PI, () => chair(k))
    k.at(s * 1.704, 0, -2.23, (s * Math.PI) / 2, () => chair(k))
    k.cyl(s * 1.03, 2.971, -2.17, 0.012, 0.012, 1.226, 'metal:#aa8c45', 5)
    k.cyl(s * 1.03, 2.348, -2.17, 0.198, 0.087, 0.101, 'metal:#ae9049', 7)
    for (const d of [-1, 1]) k.cyl(s * 1.03 + d * 0.159, 2.468, -2.17, 0.025, 0.025, 0.179, '#ffecb8', 5)
  }
}

function chair(k: Kit) {
  k.box(0, 0.463, 0, 0.428, 0.073, 0.422, '#bd9f80')
  for (const s of [-1, 1]) {
    k.box(s * 0.184, 0.23, -0.173, 0.034, 0.462, 0.036, oak)
    k.box(s * 0.184, 0.478, 0.175, 0.034, 0.956, 0.038, oak)
  }
  k.box(0, 0.911, 0.18, 0.425, 0.085, 0.046, oak)
  k.box(0, 0.667, 0.18, 0.35, 0.043, 0.035, oak)
  for (let i = -2; i <= 2; i++) panel(k, i * 0.064, 0.78, 0.183, 0.023, 0.201, oak)
}

export default {
  id: 'w1234036918',
  name: 'Grantchester Reading Room',
  view: [-1625.55, 2626.58, -1627.95, 2635.51, 1.95],
  eaves: 2.41,
  roofRise: 3.13,
  mass(k) {
    k.at(front[0], 0, front[1], porchYaw, () => {
      const pair = [-1.8, 1.8].map((x) => opening(x, 1.14, 0.819, 1.943, 0.072))
      masonry(k, 6.63, -0.35, 2.47, lime, pair)
      k.box(0, -0.032, 0.006, 6.63, 0.189, 0.04, black)
      for (const { x } of pair) casement(k, x)
      porch(k)
      for (const s of [-1, 1]) {
        k.at(s * 3.315, 0, -2.17, (s * Math.PI) / 2, () => {
          const lights = s > 0 ? [opening(0, 1.14, 0.819, 1.943, 0.072)] : []
          masonry(k, 4.34, -0.35, 2.47, lime, lights)
          k.box(0, 0.014, 0.007, 4.35, 0.206, 0.046, black)
          if (s > 0) {
            casement(k, 0)
            panel(k, 0, 2.17, 0.01, 0.218, 0.179, '#4f443b')
          }
        })
        k.box(s * 3.295, 1.14, -0.013, 0.075, 2.54, 0.077, black)
      }
      // A lower link to the hall occupies the back of the mapped plot.
      k.box(0, 1.128, -5.574, 6.39, 2.902, 2.488, lime)
      k.box(0, 2.61, -5.62, 6.52, 0.195, 2.64, 'metal:#645d55')
      k.at(3.195, 0, -5.763, Math.PI / 2, () => {
        panel(k, 0, 1.47, 0.014, 0.71, 0.829, 'glass:#4e5754')
        for (const x of [-0.37, 0, 0.37]) k.box(x, 1.47, 0.022, 0.053, 0.9, 0.076, black)
        for (const y of [1.051, 1.917]) k.box(0, y, 0.022, 0.794, 0.05, 0.076, black)
      })
      thatch(k)
      readingRoom(k)
    })
    return true
  },
} satisfies BuildingDetail
