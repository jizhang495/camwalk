import type { Kit } from '../kit'
import { rooflight } from '../regional/defrevilleParts'
import { garageDoor, glazed, houseDoor, pitched } from '../regional/placeParts'
import { length, yawOf } from '../roadPlan'
import { millBoarding } from './millBoarding'
import type { BuildingDetail } from './types'

// Eastern range of the Old Mill, across the pond and from the road.
// https://www.geograph.org.uk/photo/3423726  David P Howard, 21 April 2013
// https://www.geograph.org.uk/photo/6829495  David Howard, 2 May 2021
const eaves = 4.94
const ridge = 7.04
const wall = '#343537'
const roof = 'slate:#b8b7b9'
const iron = 'metal:#333239'
const blue = '#353951'

// The little stag at the south end stands clear of the ridge in both views.
function vane(k: Kit) {
  k.box(0, 0.29, 0, 0.022, 0.67, 0.022, iron)
  k.box(0, 0.33, 0, 0.46, 0.017, 0.018, iron)
  k.box(0, 0.33, 0, 0.018, 0.017, 0.46, iron)
  k.ball(0, 0.66, 0, 0.16, 0.061, 0.015, iron)
  k.box(-0.14, 0.73, 0, 0.055, 0.17, 0.025, iron, 0, 0, 0.38)
  k.box(-0.201, 0.8, 0, 0.115, 0.05, 0.025, iron)
  for (const s of [-1, 1]) {
    k.box(0.12 * s, 0.56, 0, 0.023, 0.148, 0.022, iron, 0, 0, s * 0.18)
    k.box(-0.176, 0.861, 0.034 * s, 0.019, 0.109, 0.017, iron, s * 0.61, 0, -0.31)
  }
}

export default {
  id: 'w108883412',
  name: 'The Old Mill, boarded range',
  partOf: 'w108883420',
  view: [-1320.14, 3167.29, -1320.95, 3183.15, 3.7],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points: p }) {
    const w = length(p[2], p[3]) / 2,
      d = length(p[1], p[2]) / 2
    const base = k.scope === 'building' ? -0.12 : -0.59
    k.at((p[0][0] + p[2][0]) / 2, 0, (p[0][1] + p[2][1]) / 2, yawOf(p[2], p[3]), () => {
      k.box(0, (base + 0.46) / 2, 0, 2 * w, 0.46 - base, 2 * d, 'stock:#baa98b')
      k.box(0, (eaves + 0.46) / 2, 0, 2 * w, eaves - 0.46, 2 * d, wall)
      pitched(k, { w, d, eaves, ridge, finish: roof, wall, trim: iron, over: 0.123, verge: 0.084 })
      for (const s of [-1, 1]) {
        k.at(s * w, 0, 0, (s * Math.PI) / 2, () => millBoarding(k, d, 0.46, eaves, ridge))
        k.at(0, 0, s * d, s > 0 ? 0 : Math.PI, () => millBoarding(k, w, 0.46, eaves))
        for (const t of [-1, 1]) {
          k.box(s * (w - 0.012), (eaves + 0.46) / 2, t * (d - 0.012), 0.113, eaves - 0.46, 0.113, wall)
          k.cyl(s * (w - 0.23), (base + eaves) / 2, t * (d + 0.115), 0.042, 0.042, eaves - base, iron, 7)
        }
      }
      // A closed blue door in the otherwise blank gable facing Mill Way.
      k.at(-w - 0.046, 0, 0, -Math.PI / 2, () => garageDoor(k, 0.88, 0.025, 2.95, blue, wall))
      k.at(0, 0, d + 0.052, 0, () => {
        for (const x of [1.7, 4.09, 6.91, 9.92, 12.81])
          glazed(k, x - w, 3.4, 0.97, 1.16, { lights: 3, glass: 'glass:#4b4a46' })
        k.box(6.91 - w, 2.84, 0.021, 1.018, 0.91, 0.044, blue)
        houseDoor(k, 2.01 - w, 0.055, blue, wall, false)
        garageDoor(k, 5.35 - w, 0.055, 3.11, blue, wall)
        for (const x of [9.92, 12.81]) glazed(k, x - w, 0.96, 1.12, 1.12, { lights: 3 })
      })
      const pitch = Math.atan((ridge - eaves) / d)
      for (const x of [1.78, 5.62, 8.59, 10.57, 12.92])
        rooflight(k, x - w, ridge - (ridge - eaves) * 0.73, -0.73 * d, 0, pitch, 1, 1.02)
      k.cyl(-w + 1.68, ridge - 0.72, -1.81, 0.067, 0.067, 1.52, iron, 8)
      k.cyl(-w + 1.68, ridge + 0.06, -1.81, 0.091, 0.091, 0.06, iron, 8)
      k.at(w - 0.45, ridge, 0, 0, () => vane(k))
    })
    return true
  },
} satisfies BuildingDetail
