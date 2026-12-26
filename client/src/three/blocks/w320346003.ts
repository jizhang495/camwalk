import type { Kit } from '../kit'
import { bulkhead, casing, elevations, hopper, lights, staffDoor } from './swannsMetalwork'
import type { BuildingDetail } from './types'

// Cambridge East Area Committee, 15 December 2011, 11/0288/FUL §§2.3, 8.9.
// https://democracy.cambridge.gov.uk/documents/s8391/11-0288-FUL%2015%20Swanns%20Rd.pdf#page=4
// Two shallow roof slopes meet at the angle of the branch. The window layout,
// position of the door off the hire yard and signs are estimates.
const white = 'paintedStock:#eeeae1'
const blue = 'brick:#47576b'
const trim = 'enamel:#323f44'
const eaves = 3.6
type Point = [number, number, number]

function branchSign(k: Kit, x: number, y: number) {
  k.box(x, y, 0.119, 4.31, 0.842, 0.185, 'enamel:#222c2e')
  k.box(x - 1.781, y, 0.211, 0.743, 0.802, 0.033, 'enamel:#008661')
  k.sign(x, y, 0.244, 4.23, 0.815, 'enterprise', 'transparent', '#ffffff', 0, {
    weight: 700,
    font: 'Arial,sans-serif',
    height: 0.99,
    border: false,
  })
}

// A low counter behind the street window. Recess the office into the
// footprint so that the two panes on the return meet a solid corner.
function counter(k: Kit, width: number) {
  const left = -3.97,
    right = 0.02
  const x = (left + right) / 2,
    span = right - left
  casing(k, 0, 0.62, 0.88, width + 0.026, white)
  casing(k, 0, 2.58, eaves, width + 0.026, white)
  casing(k, (left - width / 2) / 2, 0.88, 2.58, width / 2 + left + 0.026, white)
  casing(k, (right + width / 2) / 2, 0.88, 2.58, width / 2 - right + 0.026, white)
  k.box(x, 1.73, -1.974, span, 1.86, 0.077, '#bfcac5')
  k.box(x, 2.087, -1.912, span, 0.226, 0.075, 'enamel:#30775f')
  for (const side of [left, right]) k.box(side, 1.73, -0.97, 0.092, 1.832, 1.96, '#c7c7bf')
  for (const y of [0.848, 2.608]) k.box(x, y, -0.97, span, 0.092, 1.96, '#ccccbf')
  k.box(x, 1.016, -0.876, 3.47, 0.338, 0.635, '#70685e')
  k.box(x, 1.21, -0.876, 3.62, 0.079, 0.705, '#d8cbb7')
  for (const offset of [-0.873, 0.832]) {
    k.box(x + offset, 1.372, -0.92, 0.085, 0.287, 0.108, trim)
    k.box(x + offset, 1.56, -0.91, 0.586, 0.352, 0.068, trim, -0.083)
  }
  k.box(x, 1.73, -0.038, span, 1.7, 0.013, 'plateGlass:#a5b7bd')
  for (let i = 0; i <= 3; i++) k.box(left + (i * span) / 3, 1.73, 0.012, 0.078, 1.755, 0.196, trim)
  for (const y of [0.883, 2.105, 2.574]) k.box(x, y, 0.037, span + 0.134, 0.083, 0.164, trim)
  k.box(x, 0.801, 0.059, span + 0.196, 0.091, 0.266, 'metal:#858f92')
}

export default {
  id: 'w320346003',
  name: 'Enterprise',
  aliases: ['Enterprise Rent-A-Car Cambridge City Centre', 'Enterprise Car & Van Hire Cambridge City Centre'],
  view: [2309.153, -1077.758, 2317.15, -1083.033, 1.99],
  wall: white,
  eaves,
  roofRise: 0.8,
  roof: 'metal:#8d9697',
  mass(k, site) {
    const high = eaves + 0.8
    // Low eaves along Newmarket Road and Swann's Road. The wings follow
    // the measured oblique corner rather than being squared to one another.
    const heights = [eaves, eaves, high, high, high, eaves]
    const roof = site.points.map(([x, z], i): Point => [x, heights[i], z])
    for (const [a, b, c] of [
      [0, 1, 3],
      [1, 2, 3],
      [0, 3, 5],
      [3, 4, 5],
    ])
      k.tri(roof[a], roof[b], roof[c], 'metal:#8d9697')
    k.rod(...roof[0], ...roof[3], 0.056, 'metal:#aebbba', 6)
    elevations(k, site, ({ edge, width: w, foot, grade }) => {
      const a = heights[edge],
        b = heights[(edge + 1) % heights.length]
      const slope = Math.atan2(b - a, w)
      casing(k, 0, foot, 0.62, w + 0.026, blue)
      if (edge === 0) counter(k, w)
      else casing(k, 0, 0.62, Math.min(a, b), w + 0.026, white)
      if (a !== b) k.tri([-w / 2, a, 0], [a > b ? -w / 2 : w / 2, eaves, 0], [w / 2, b, 0], white)
      k.box(0, (a + b) / 2 - 0.085, 0, Math.hypot(w, b - a) + 0.13, 0.22, 0.324, trim, 0, 0, slope)
      k.box(0, 0.614, 0.005, w + 0.025, 0.074, 0.061, 'brick:#5f7082')
      if (edge === 5) {
        // The longer flank meets Swann's Road just above the cycle crossing.
        lights(k, -2.29, 0.92, 2.55, 4.29, 3, trim)
        lights(k, 2.23, 0.92, 2.55, 3.69, 3, trim)
        branchSign(k, -2.29, 3.04)
        hopper(k, -w / 2 + 0.31, foot, eaves - 0.17)
      } else if (edge === 0) {
        lights(k, 1.921, 0.88, 2.58, 2.42, 2, trim)
        hopper(k, w / 2 - 0.29, foot, eaves - 0.17)
      } else if (edge === 1) {
        lights(k, 1.38, 1.69, 2.47, 2.246, 2, trim, false)
        bulkhead(k, -2.57, 2.87)
      } else if (edge === 2) {
        // Entrance faces the end of w320346499. Keep the metal hood high
        // so the inside corner stays clear at head height.
        const x = 1.21,
          y = grade(x) + 0.045
        staffDoor(k, x, y, trim, true)
        lights(k, -0.885, y + 0.32, y + 2.174, 2.76, 2, trim, false)
        lights(k, 2.095, y + 0.32, y + 2.174, 0.49, 1, trim, false)
        k.box(0, 2.591, 0.335, w - 0.395, 0.124, 0.806, trim)
        k.box(0, 2.608, 0.744, w - 0.38, 0.114, 0.046, 'enamel:#008261')
        branchSign(k, 0, 3.31)
      } else if (edge === 3) {
        lights(k, 0.26, 0.74, 2.33, 3.68, 3, trim)
        bulkhead(k, 0.26, 2.92)
      } else {
        staffDoor(k, -1.95, grade(-1.95) + 0.054, trim)
        lights(k, 0.64, 1.53, 2.47, 1.78, 2, trim, false)
        hopper(k, w / 2 - 0.23, foot, high - 0.15)
      }
    })
    return true
  },
} satisfies BuildingDetail
