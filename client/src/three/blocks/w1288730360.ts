import type { Kit } from '../kit'
import { nameplate } from '../Wayfinding'
import { yawOf } from '../streetPlan'
import { bistro, counter } from './displayJoinery'
import { marketRoom, pendant } from './marketHillRooms'
import type { BuildingDetail } from './types'

// MarketPhoto supplies the upper Market Hill elevation. The glass turns
// into Rose Crescent through a chamfered entrance, per the street views:
// https://unsplash.com/photos/R5P1haqb7YU
// https://www.thefork.co.uk/restaurant/franco-manca-cambridge-r802667
const ink = '#27302d',
  brass = 'metal:#b6965a',
  white = '#f4ece1',
  red = '#b12522'

// Keep the pale cornice, fascia and original post centres on Market Hill.
function marketWindows(k: Kit, w: number) {
  const iron = 'metal:#282934',
    limestone = 'stone:#ebe0c8'
  k.box(0, 12.79, 0.118, w + 0.084, 0.129, 0.347, limestone)
  k.box(0, 2.39, 0.109, w + 0.077, 0.105, 0.379, limestone)
  for (const x of [-w / 2, 0, w / 2 - 0.059]) k.box(x, 1.22, 0.121, 0.119, 2.435, 0.08, iron)
  for (const x of [-w / 4, w / 4]) k.box(x, 1.281, 0.096, w / 2, 2.1, 0.011, 'plateGlass:#bfccca')
  k.box(0, 0.124, 0.1, w, 0.244, 0.2, 'stone:#776354')
  k.box(0, 2.331, 0.092, w, 0.078, 0.125, iron)
  k.box(0, 2.813, 0.23, w, 0.778, 0.047, '#302c28')
  k.sign(0, 2.815, 0.262, 4.24, 0.57, 'FRANCO MANCA', '#302c28', '#f4efde')
}

// One dining room behind the Market Hill windows, chamfer and all four
// awnings on Rose Crescent. The oven, pass and covers are estimates.
function pizzeria(k: Kit) {
  const wood = 'weatheredOak:#ab6a43',
    slate = '#353535'
  marketRoom(
    k,
    [
      [-0.596, -10.166],
      [-1.374, -1.559],
      [0, 0],
      [5.246, 0],
      [5.681, -9.793],
    ],
    3,
    2.583,
    'brick:#c48361',
    'stone:#b4a490'
  )
  // The party wall angles away from the two square-facing windows.
  // Keep a shallow bottle shelf over timber panelling behind the diners.
  k.at(5.042, 0, -3.117, -Math.PI / 2 + 0.044, () => {
    k.box(0, 0.469, 0, 5.872, 0.938, 0.071, wood)
    k.box(0, 0.943, 0.026, 5.892, 0.054, 0.083, ink)
    for (const x of [-1.587, 0, 1.587]) {
      k.box(x, 1.371, 0.113, 1.392, 0.058, 0.273, wood)
      for (const s of [-1, 1]) k.box(x + s * 0.526, 1.247, 0.071, 0.047, 0.223, 0.141, ink)
      for (let i = 0; i < 5; i++) {
        const u = x + (i - 2) * 0.237
        const bottle = i % 2 ? '#475332' : '#46262a'
        k.cyl(u, 1.529, 0.128, 0.064, 0.067, 0.261, bottle, 7)
        k.cyl(u, 1.716, 0.128, 0.028, 0.037, 0.118, bottle, 7)
        k.box(u, 1.541, 0.19, 0.086, 0.082, 0.009, i % 3 ? white : '#bb945d')
      }
    }
  })
  // Wood-fired oven with a dark arched mouth and a tiled hood.
  k.box(1.119, 0.513, -8.031, 2.238, 1.026, 1.477, slate)
  k.cyl(1.119, 1.355, -8.009, 0.762, 1.046, 0.683, '#c63928', 12)
  k.cyl(1.119, 1.858, -8.009, 0.303, 0.777, 0.348, red, 12)
  k.cyl(1.119, 2.3, -8.009, 0.281, 0.281, 0.56, 'metal:#635e57', 10)
  k.cyl(1.119, 1.184, -7.193, 0.439, 0.439, 0.215, '#e7ca96', 12, Math.PI / 2)
  k.cyl(1.119, 1.184, -7.061, 0.342, 0.342, 0.064, '#251f1e', 12, Math.PI / 2)
  k.box(1.119, 0.974, -7.13, 2.466, 0.201, 0.48, slate)
  for (let i = -2; i <= 2; i++) {
    const x = 1.119 + i * 0.094
    k.tri(
      [x - 0.078, 1.075, -7.022],
      [x + 0.063, 1.075, -7.022],
      [x + 0.044, 1.307 - Math.abs(i) * 0.064, -7.021],
      i % 2 ? '!#ffab42' : '!#fa6321'
    )
  }
  k.at(2.264, 0, -5.951, 0, () => counter(k, 4.66, wood, white))
  for (const x of [0.497, 1.011, 1.525]) {
    for (let j = 0; j < 4; j++) k.cyl(x, 0.956 + 0.034 * j, -5.904, 0.161, 0.136, 0.032, white, 9)
  }
  k.at(3.839, 0, -9.802, -0.059, () => {
    k.box(0, 1.765, 0, 2.66, 1.185, 0.069, slate)
    k.sign(0, 2.094, 0.041, 2.209, 0.246, 'SOURDOUGH', 'transparent', white)
    for (const s of [-1, 1])
      for (let i = 0; i < 4; i++)
        k.box(s * 0.577, 1.82 - i * 0.144, 0.04, i % 2 ? 0.734 : 0.953, 0.024, 0.008, '#e7c698')
  })
  k.at(-0.274, 0.009, -1.144, -0.849, () => k.box(0, 0, 0, 1.338, 0.018, 0.786, '#514335'))
  // Leave a diagonal aisle behind the corner door.
  for (const [x, z, yaw] of [
    [1.39, -0.965, 0],
    [3.894, -0.965, 0],
    [-0.234, -3.342, 1.49],
    [2.059, -3.493, 0],
    [4.234, -3.461, 1.57],
  ]) {
    pendant(k, x, z, 2.583, red)
    k.at(x, 0, z, yaw, () => {
      bistro(k, wood, ink)
      k.cyl(-0.088, 0.762, -0.083, 0.179, 0.166, 0.022, white, 12)
      k.cyl(-0.088, 0.783, -0.083, 0.163, 0.162, 0.021, '#dc9145', 12)
      k.cyl(-0.088, 0.798, -0.083, 0.136, 0.134, 0.012, '#b74523', 12)
      for (const s of [-1, 1])
        k.cyl(-0.088 + s * 0.061, 0.808, -0.083 + s * 0.038, 0.041, 0.044, 0.009, white, 7)
      k.cyl(0.241, 0.861, -0.145, 0.039, 0.047, 0.219, '#425037', 7)
      k.cyl(0.241, 1.01, -0.145, 0.021, 0.023, 0.081, brass, 6)
    })
  }
}

export default {
  id: 'w1288730360',
  shopOpenings: [
    { from: [104.18, -205.96], to: [107.49, -197.65], head: 2.54 },
    { from: [107.49, -197.65], to: [109.42, -196.88], head: 2.54 },
    { from: [109.42, -196.88], to: [114.1, -199.25], head: 2.35 },
  ],
  name: 'Franco Manca · 15 Market Hill',
  view: [102.52, -199.47, 105.89, -201.68, 3.15],
  facade(k, { w, h, x, z, yaw }) {
    if (x > 110 && z > -200 && Math.cos(yaw) > 0.75) {
      marketWindows(k, w)
      return true
    }
    if (x > 110 || Math.sin(yaw) > -0.25 || z < -204.5) return false
    const corner = w < 3,
      n = corner ? 1 : 4
    k.box(0, (h + 2.54) / 2, 0.019, w + 0.025, h - 2.54, 0.042, 'stock:#edcc9f')
    k.box(0, 2.99, 0.161, w + 0.084, 0.809, 0.338, ink)
    for (const y of [2.544, 2.647, 3.327, 3.462]) k.box(0, y, 0.161, w + 0.071, 0.062, 0.439, ink)
    k.sign(
      0,
      2.995,
      0.334,
      corner ? 1.78 : 3.181,
      corner ? 0.256 : 0.402,
      corner ? 'SOURDOUGH PIZZA' : 'FRANCO MANCA',
      ink,
      white,
      0,
      { tracking: 0.133, height: 0.592 }
    )
    for (let i = 0; i < n; i++) {
      const pitch = w / n,
        u = pitch * (i + 0.5 - n / 2)
      for (let y = 4.944; y < h - 0.959; y += 2.974) {
        k.box(u, y, 0.046, 1.076, 1.862, 0.072, white)
        k.box(u, y, 0.091, 0.956, 1.727, 0.032, 'glass:#625d5b')
        for (const a of [-1, 1]) k.box(u + a * 0.169, y, 0.127, 0.031, 1.73, 0.043, white)
        for (const a of [-1, 0, 1]) k.box(u, y + a * 0.436, 0.132, 0.985, 0.038, 0.043, white)
        k.box(u, y - 0.954, 0.091, 1.233, 0.095, 0.238, 'stone:#cfb995')
      }
      k.box(u, 1.285, 0.145, pitch - 0.092, 2.57, 0.011, 'plateGlass:#c4c7bd')
      k.box(u, corner ? 0.063 : 0.18, 0.047, pitch, corner ? 0.126 : 0.36, 0.241, ink)
      if (corner) {
        for (const s of [-1, 1]) k.box(u + s * 0.66, 1.113, 0.191, 0.061, 2.057, 0.074, white)
        k.box(u + 0.518, 1.082, 0.281, 0.033, 0.587, 0.047, brass)
        for (const y of [0.821, 1.343]) k.box(u + 0.518, y, 0.211, 0.039, 0.031, 0.121, brass)
      }
      for (const s of [-1, 1]) {
        k.box(u + s * (pitch / 2 - 0.073), 1.284, 0.128, 0.144, 2.568, 0.244, 'stone:#e7cca6')
        k.box(u + s * 0.336, 1.365, 0.191, 0.044, 2.034, 0.074, white)
      }
      for (const y of [0.377, 1.113, 1.725, 2.128]) k.box(u, y, 0.192, pitch - 0.232, 0.051, 0.062, white)
      if (!corner) {
        // Rose Crescent rises towards the north bay. Keep the hinge under
        // the fascia and flatten the canvas enough to walk below the rail.
        k.box(u, 2.464, 0.781, pitch - 0.121, 0.062, 1.223, red, 0.155)
        for (const s of [-1, 1]) {
          const arm = u + s * (pitch / 2 - 0.116)
          k.rod(arm, 2.342, 0.227, arm, 2.359, 1.388, 0.022, ink)
        }
        k.box(u, 2.358, 1.385, pitch - 0.121, 0.089, 0.053, red)
      }
    }
    if (!corner) {
      k.box(-1.64, 3.98, 0.663, 0.068, 0.728, 1.039, ink)
      k.box(-1.64, 4.393, 0.633, 0.067, 0.047, 1.145, brass)
      for (const s of [-1, 1])
        for (const [i, line] of ['FRANCO', 'MANCA'].entries())
          k.sign(-1.64 + s * 0.037, 4.11 - i * 0.272, 0.671, 0.957, 0.242, line, ink, white, (s * Math.PI) / 2)
    }
    return true
  },
  extra(k, building) {
    const [, , front, right] = building.points
    k.at(front[0], 0.123, front[1], yawOf(front, right), () => pizzeria(k))
    nameplate(k, [104.18, -205.96], [107.49, -197.65], 8.061, 3.871, 0.189, 1.415, 0.211, 'ROSE CRESCENT', true)
  },
} satisfies BuildingDetail
