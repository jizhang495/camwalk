import type { Vec2 } from '../../geo'
import { deck } from '../regional/accordiaParts'
import type { Kit } from '../kit'
import { ceiling, eaves, frame, stone } from './sciencePark300Parts'
import { doors } from './scienceParkNorthParts'
import { clear, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'

const plaster = 'render:#d6d1c5',
  floor = 'matte:#676669'

export function lobby(k: Kit, w: number) {
  const x = w / 2,
    edge = 1.481
  k.box(x, -0.048, -2.539, w, 0.277, 5.294, 'flags:#afa89d')
  k.box(x, 3.156, -5.144, w, 6.861, 0.174, plaster)
  k.box(x, 6.387, -2.552, w, 0.177, 5.162, plaster)
  k.box(x, 0.109, -1.433, 3.032, 0.037, 1.734, floor)
  k.box(x, 3.316, -2.558, w, 0.214, 5.11, frame)
  k.box(x, 0.592, -4.027, 2.714, 0.975, 0.716, 'wood:#b3835b')
  k.at(edge, 0.096, -0.128, 0, () => glazing(k, w - 2 * edge, 6.297, 6, clear, frame))
  k.at(0, 0.097, -0.021, 0, () => doors(k, x, frame, 2.267))
  for (const y of [2.395, 3.247, 3.473, 4.802]) k.box(x, y, -0.075, w - 2 * edge, 0.082, 0.138, frame)
  for (const l of [x - 2.386, x + 2.386]) {
    k.box(l, 3.081, -3.367, 0.286, 6.598, 0.346, plaster)
    k.box(l, 6.245, -1.577, 0.642, 0.058, 1.135, 'light:#fff6e7')
  }
}

// Two short flights and a half landing behind the end glass.
export function stair(k: Kit, w: number) {
  k.box(w / 2, 3.225, -3.526, w, 6.597, 0.191, plaster)
  k.box(w / 2, 0.016, -1.803, w, 0.16, 3.593, floor)
  k.box(w / 2, 6.333, -1.843, w, 0.159, 3.449, plaster)
  for (const x of [0.012, w - 0.012]) k.box(x, 3.233, -2.391, 0.153, 6.415, 2.376, plaster)
  // Closed glazed escape doors in the two short returns.
  for (const [x, z, yaw] of [
    [0, -1.218, -Math.PI / 2],
    [w, 0, Math.PI / 2],
  ]) {
    k.at(x, 0, z, yaw, () => {
      k.at(0, 0.079, -0.036, 0, () => glazing(k, 1.218, 6.377, 1, clear, frame))
      for (const y of [0.079, 1.769, 2.318, 3.447, 5.013]) k.box(0.609, y, 0.009, 1.218, 0.079, 0.081, frame)
      k.box(1.051, 1.157, 0.078, 0.041, 0.418, 0.063, silver)
      k.box(0.611, 0, -0.04, 1.21, 0.172, 0.18, stone)
    })
  }
  k.box((w + 4.584) / 2, 3.198, -2.616, w - 4.584, 0.176, 1.467, stone)
  k.box(1.042, 1.708, -1.832, 1.872, 0.177, 3.292, stone)
  for (let i = 0; i < 10; i++) {
    const x = 1.918 + i * 0.283,
      y = 1.772 - i * 0.168
    k.box(x, y - 0.081, -0.994, 0.301, 0.169, 1.436, stone)
    k.box(x, 3.494 - y, -2.617, 0.301, 0.169, 1.435, stone)
  }
  for (const z of [-0.278, -1.682, -1.918, -3.313]) {
    const up = z < -1.8
    for (const x of [1.87, 3.165, 4.449])
      k.box(x, 2.234 + (up ? 1 : -1) * (x - 1.87) * 0.56, z, 0.04, 0.947, 0.041, silver)
    k.rod(1.87, 2.686, z, 4.449, up ? 4.141 : 1.229, z, 0.044, frame, 6)
  }
  k.at(0, 0.085, -0.083, 0, () => glazing(k, w, eaves - 0.181, 5, clear, frame))
  for (const y of [1.769, 3.447, 5.013]) k.box(w / 2, y, -0.027, w, 0.069, 0.132, frame)
}

// In the April 2025 photograph the two rows of windows turn through
// 45 degrees. The view continues along the back of the circulation core.
export function openPlan(k: Kit, ring: Vec2[], upper: Vec2[]) {
  const carpet = 'matte:#908f92',
    white = 'render:#ece9e2'
  deck(k, upper, 3.419, carpet)
  deck(k, upper, 6.189, white, true)
  along(k, ring[15], ring[0], () => {
    k.at(3.824, 3.419, -0.258, 0, () => ceiling(k, 15.677, 12.516, 7, 6))
    for (const z of [-2.328, -6.461, -10.561])
      for (let i = 0; i < 7; i++) {
        const x = 6.519 + i * 1.66
        k.box(x, 3.424, z, 0.253, 0.014, 0.246, 'metal:#737779')
        k.box(x, 3.434, z, 0.21, 0.012, 0.198, carpet)
      }
  })
  k.at(-5.613, 3.419, -16.287, 0, () => ceiling(k, 20.425, 2.366, 8, 1))
  k.at(-5.328, 3.418, -5.543, 0, () => ceiling(k, 4.516, 3.27, 2, 1))

  k.box(4.634, 4.763, -13.482, 14.731, 2.797, 5.275, white)
  k.box(-3.129, 4.763, -15.506, 0.982, 2.789, 1.311, white)
  k.box(5.763, 4.764, -7.121, 11.682, 2.764, 4.525, white)
  k.box(0.243, 4.742, -10.113, 2.552, 2.692, 1.53, white)
  k.box(-1.138, 4.482, -9.989, 0.111, 2.141, 1.133, frame)
  k.box(-1.205, 4.792, -9.991, 0.065, 0.974, 0.256, 'glass:#697989')
  k.box(-1.205, 4.396, -9.603, 0.079, 0.044, 0.15, silver)
  for (const z of [-6.957, -9.453, -12.409]) k.box(-2.22, 6.128, z, 0.46, 0.027, 0.469, 'light:#f6f4ed')
}
