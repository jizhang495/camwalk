import { bulkhead, casing, elevations, hopper, lights, shutter, staffDoor } from './swannsMetalwork'
import type { BuildingDetail } from './types'

// The low building on the north side of the passage behind No 13. Different
// from the taller depot counter (w145247502) and the pitched hall (w145247504).
// The June 2024 Mercers Row aerial gives the group but not individual doors.
// https://democracy.cambridge.gov.uk/documents/s68263/24-03964-FUL%20Mercers%20Row%20Appendix%202%20Design%20Review%20Panel.pdf#page=16
// Estimate the red plinth, pale panels and dark green steelwork from the
// neighbouring yard treatment on w120447120. Keep the end by the counter blind.
const eaves = 3.4
const brick = 'brick:#ac795e'
const sheet = '#b4bfbe'
const green = 'enamel:#425d54'
const trim = 'metal:#536163'
type Point = [number, number, number]

export default {
  id: 'w145247497',
  name: 'Equipment yard off Swann’s Road',
  view: [2287.601, -1198.761, 2294.287, -1190.153, 1.63],
  eaves,
  roofRise: 0,
  wall: sheet,
  roof: 'metal:#919896',
  mass(k, site) {
    const [a, b, c, d] = site.points.map(([x, z]): Point => [x, eaves, z])
    k.tri(a, b, c, 'metal:#919896')
    k.tri(c, d, a, 'metal:#919896')

    elevations(k, site, ({ edge, width: w, foot, grade }) => {
      const base = edge === 0 || edge === 3 ? 1.936 : 0.908
      casing(k, 0, foot, base, w + 0.025, brick)
      casing(k, 0, base, eaves, w + 0.025, sheet)
      k.box(0, base, 0.015, w + 0.031, 0.059, 0.063, trim)
      k.box(0, eaves - 0.094, -0.023, w + 0.094, 0.218, 0.263, trim)
      k.box(0, 3.097, 0.027, w + 0.038, 0.264, 0.117, green)
      const bays = edge % 2 ? 6 : 9
      for (let i = 1; i < bays; i++)
        k.box((i / bays - 0.5) * w, (2.954 + base) / 2, 0.011, 0.053, 2.954 - base, 0.042, 'metal:#889795')
      if (edge === 2) {
        // A compact loading door and a separate pedestrian entry open onto
        // the service lane, clear of the narrow rear gap by the showroom.
        shutter(k, -3.513, 3.821, grade(-3.513), 2.645, 'metal:#7d8e8b')
        staffDoor(k, 0.182, grade(0.182) + 0.044, green, true)
        lights(k, 3.506, 1.04, 2.333, 3.637, 3, trim)
        bulkhead(k, 0.182, 2.673)
        k.box(0.094, 2.466, 0.37, 1.791, 0.114, 0.837, green)
        hopper(k, w / 2 - 0.31, foot, eaves - 0.124)
      } else if (edge === 1) {
        lights(k, -1.68, 1.103, 2.282, 2.42, 2, trim)
        lights(k, 1.323, 1.103, 2.282, 2.42, 2, trim)
        hopper(k, -w / 2 + 0.32, foot, eaves - 0.126)
      } else if (edge === 0) {
        for (const x of [-2.937, 2.178]) lights(k, x, 2.122, 2.697, 2.848, 3, trim, false)
        bulkhead(k, 5.191, 2.617)
      } else {
        k.box(1.324, 2.404, 0.041, 1.044, 0.584, 0.096, trim)
        for (let j = 0; j < 4; j++)
          k.box(1.324, 2.206 + 0.135 * j, 0.103, 0.993, 0.06, 0.089, 'metal:#808985', 0.35)
      }
    })
    return true
  },
} satisfies BuildingDetail
