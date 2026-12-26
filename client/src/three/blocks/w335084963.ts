import { scanOf } from '../regional/johnStreetParts'
import { dark, entry, infill, mixed, slates, verge } from '../regional/johnStreetInfill'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// 18 John Street, the other half of the pair with 20. No photograph shows it, so its front
// is an estimate in the same brick, band, slits and dark timber. The height survey of 2019
// has the ridge along the street, and its taller west side against 20.
const eaves = 6.9,
  ridge = 9.05,
  high = 8.35,
  low = 6.5
const model: BuildingDetail = {
  id: 'w335084963',
  name: '18 John Street',
  view: [996.6, -88.2, 990.6, -80.4, 4.4],
  wall: scanOf(mixed),
  roof: scanOf(slates),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 9) return false
    const f = axes(p[3], p[4]),
      at = 5.5,
      rise = (ridge - eaves) / at,
      fall = (high - low) / 3.5,
      shed = (s: number) => low + fall * (s - 7.3)
    const pair = (x: number) => [dark(x, 3.45, 1.25, 1.4, 2), dark(x, 0.95, 1.25, 1.45, 2)]
    infill(
      k,
      site,
      f,
      [
        { top: [shed(6.48), shed(6.44)] },
        {
          top: [eaves, eaves],
          gutter: true,
          open: () => [dark(1.6, 3.5, 1.25, 1.4, 2), dark(4.9, 3.5, 1.25, 1.4, 2), dark(1.6, 0.95, 1.25, 1.45, 2), dark(4.9, 0.3, 2.1, 2.1, 3)],
        },
        { top: [eaves, eaves], peak: [[11.22 - at, ridge]] },
        {
          top: [eaves, eaves],
          gutter: true,
          pipe: 0.14,
          open: () => [...pair(1.45), dark(3, 5.35, 0.34, 0.95), dark(3, 2.7, 0.34, 0.95), ...pair(4.5), dark(1.45, 5.45, 1.25, 0.95, 2), dark(4.5, 5.45, 1.25, 0.95, 2)],
        },
        { top: [eaves, eaves], gutter: true, open: (ground) => [entry(0.8, ground(0.8) + 0.06), dark(0.8, 3.45, 0.86, 1.4)] },
        { top: [eaves, shed(7.46)] },
        { top: [shed(7.46), shed(10.84)], open: () => [dark(2.95, 5.2, 0.34, 1), dark(2.95, 2.05, 0.34, 0.92), dark(1.25, 3.6, 1.2, 1.45, 2), dark(1.25, 0.95, 1.2, 1.45, 2)] },
        { top: [high, high] },
        { top: [shed(10.25), shed(6.48)], open: () => [dark(1.9, 3.75, 1.3, 1.5, 2), dark(1.9, 0.3, 2.2, 2.1, 3)] },
      ],
      [
        [
          [-0.08, -0.2, eaves - 0.2 * rise],
          [7.2, -0.12, eaves - 0.2 * rise],
          [7.2, at, ridge],
          [-0.28, at, ridge],
        ],
        [
          [6.5, 11.1, eaves - 0.1],
          [-0.5, 11.42, eaves - 0.1],
          [-0.28, at, ridge],
          [7.2, at, ridge],
        ],
        [
          [7.2, -1.42, shed(7.2)],
          [10.86, -1, shed(10.86)],
          [10.56, 6, shed(10.56)],
          [6.9, 6, shed(6.9)],
        ],
        [
          [6.9, 6, shed(6.9)],
          [10.56, 6, shed(10.56)],
          [10.28, 12.62, shed(10.28)],
          [6.4, 12.9, shed(6.4)],
        ],
      ],
      [[[-0.28, at, ridge], [7.2, at, ridge]]],
      [
        {
          a: [7.2, 0],
          b: [7.2, 11],
          ring: [
            [0, 5.8],
            [11, 5.8],
            [11, eaves],
            [at, ridge],
            [0, eaves],
          ],
        },
      ]
    )
    verge(k, f, [7.24, -1.38, shed(7.24)], [10.86, -0.98, shed(10.86)])
    verge(k, f, [-0.1, -0.2, eaves - 0.1], [-0.28, at, ridge])
    verge(k, f, [-0.28, at, ridge], [-0.5, 11.4, eaves - 0.1])
    return true
  },
}
export default model
