import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import { cup } from '../shopProps'
import type { Place } from '../placePainters'
import { screen, tables, yaw } from './plans/coteTerrace'

// The June 2025 photograph has low blue canvas panels on the rail.
// https://commons.wikimedia.org/wiki/File:1121967_II_21,_22,_23,_24,_BRIDGE_STREET_Cambridge_20250614_0001.jpg
const cane = '#b17a42',
  blue = '#174a76',
  ink = '#2e2a24',
  steel = 'metal:#aaa091'

function chair(k: Kit) {
  k.box(0, 0.44, 0, 0.364, 0.047, 0.375, ink)
  k.box(0, 0.476, 0, 0.342, 0.026, 0.329, '#dcc9a2')
  k.box(0.172, 0.665, 0, 0.023, 0.32, 0.31, ink, 0, 0, -0.078)
  for (const s of [-1, 1]) {
    k.box(-0.142, 0.221, s * 0.158, 0.026, 0.437, 0.024, cane)
    k.box(0.153, 0.428, s * 0.167, 0.025, 0.842, 0.029, cane, 0, 0, -0.068)
    k.box(0.019, 0.232, s * 0.157, 0.301, 0.024, 0.024, cane)
    for (const y of [0.559, 0.772]) k.box(0.18, y, s * 0.071, 0.028, 0.022, 0.147, '#cbbb98')
  }
  k.box(0.192, 0.832, 0, 0.035, 0.036, 0.373, cane)
}

function table(k: Kit) {
  k.box(0, 0.022, 0, 0.321, 0.044, 0.319, ink)
  k.box(0, 0.376, 0, 0.056, 0.714, 0.056, ink)
  k.box(0, 0.739, 0, 0.513, 0.044, 0.435, cane)
  for (const a of [-1, 1]) k.at(a * 0.457, 0, 0, a > 0 ? 0 : Math.PI, () => chair(k))
  k.box(-0.113, 0.773, 0.019, 0.153, 0.021, 0.223, blue)
  k.box(0.031, 0.898, -0.13, 0.166, 0.279, 0.034, '#345479', -0.064)
  k.box(0.031, 0.941, -0.109, 0.121, 0.017, 0.006, '#ccbb97')
  cup(k, 0.153, 0.811, 0.051, 0.05, 0.032, 0.096, 'plateGlass:#adbac0', 7)
}

export default {
  paint(k) {
    for (const p of tables) stand(k, p, yaw, () => table(k))
    stand(k, screen, yaw, () => {
      for (const s of [-1, 0, 1]) {
        const x = s * 1.021
        k.cyl(x, 0.026, 0, 0.061, 0.068, 0.052, steel, 8)
        k.cyl(x, 0.446, 0, 0.018, 0.02, 0.821, steel, 8)
      }
      for (const s of [-1, 1]) {
        k.box(s * 0.511, 0.47, 0, 0.971, 0.762, 0.024, blue)
        k.box(s * 0.511, 0.852, 0, 1.02, 0.025, 0.029, steel)
      }
    })
  },
} satisfies Place
