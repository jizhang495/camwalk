import type { BuildingDetail } from './types'
import { length, yawOf } from '../streetPlan'

// The little square between the tracks is a separate map object.
// A view from beyond the railway fence keeps the live lines out of the route.
// https://www.openstreetmap.org/way/1337816009/history/1
// https://www.geograph.org.uk/photo/6246732
const casing = 'metal:#a6afa9'
const edge = 'enamel:#525f5e'
const top = 'metal:#858f90'
const height = 2.27
export default {
  id: 'w1337816009',
  name: 'Square hut in the Cambridge carriage sidings',
  partOf: 'w1309159930',
  view: [1591.2, 720, 1576.615, 715.642, 1.55],
  wall: casing,
  roof: top,
  eaves: height,
  roofRise: 0.13,
  mass(k, { points }) {
    const [a, b, c] = points
    const width = length(a, b)
    k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, yawOf(a, b), () => {
      k.box(0, 0.055, 0, width + 0.048, 0.326, width + 0.048, 'stone:#999b96')
      k.box(0, 1.216, 0, width, 2.108, width, casing)
      k.box(0, 0.263, 0, width + 0.032, 0.096, width + 0.032, edge)
      k.box(0, height + 0.045, 0, width + 0.124, 0.17, width + 0.124, top)
      for (const side of [-1, 1]) {
        // The long joints turn the corners without adding ribs across the doors.
        for (const end of [-1, 1])
          k.box(side * (width / 2 - 0.026), 1.258, end * (width / 2 - 0.026), 0.09, 1.92, 0.09, edge)
        k.at((side * width) / 2, 0, 0, (side * Math.PI) / 2, () => {
          k.box(0, 1.74, 0.027, 0.82, 0.54, 0.07, edge)
          for (const y of [1.59, 1.69, 1.79, 1.89]) k.box(0, y, 0.084, 0.73, 0.047, 0.073, casing, 0.39)
        })
      }
      k.at(0, 0, width / 2, 0, () => {
        k.box(0, 1.256, 0.023, 1.26, 1.829, 0.06, edge)
        for (const side of [-1, 1]) {
          k.box(side * 0.292, 1.255, 0.066, 0.551, 1.704, 0.042, 'metal:#bcc4bc')
          k.box(side * 0.108, 1.18, 0.115, 0.046, 0.203, 0.065, edge)
          for (const y of [0.64, 1.86]) k.box(side * 0.558, y, 0.093, 0.095, 0.122, 0.049, top)
        }
      })
      k.box(0, 1.258, -width / 2, 0.045, 1.91, 0.051, edge)
    })
    return true
  },
} satisfies BuildingDetail
