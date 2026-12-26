import { scanOf } from '../regional/johnStreetParts'
import { dark, entry, infill, mixed, slates, verge } from '../regional/johnStreetInfill'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// 20 John Street. The part beside 18 is set back and rises to its east wall. A recessed
// corner has the door under a dark window, and the front goes on under a common gable roof.
// https://www.geograph.org.uk/photo/6455910 (27 April 2020, seen along the street)
// The windows on the front and the rear are estimates. Heights are from the survey of 2019.
const eaves = 5.9,
  ridge = 8.5,
  high = 8.35,
  low = 6.5
const model: BuildingDetail = {
  id: 'w172022953',
  name: '20 John Street',
  view: [990.5, -90.4, 981.6, -86.4, 4.2],
  wall: scanOf(mixed),
  roof: scanOf(slates),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 9) return false
    const f = axes(p[6], p[7]),
      at = 5.35,
      rise = (ridge - eaves) / at,
      fall = (high - low) / 4.1,
      shed = (s: number) => low - fall * s
    infill(
      k,
      site,
      f,
      [
        { top: [shed(0.51), shed(0.07)], pipe: 0.3 },
        { top: [shed(0.07), shed(-4)], open: () => [dark(1.2, 3.75, 1.3, 1.5, 2), dark(2.9, 3.75, 0.6, 1.5), dark(2, 0.3, 2.2, 2.1, 3)] },
        { top: [high, high] },
        { top: [high, high], open: () => [dark(0.72, 5.27, 0.8, 1.5), dark(0.72, 3.5, 0.8, 1.5), dark(0.72, 1.2, 0.8, 1.45)] },
        { top: [high, shed(-0.16)], open: () => [dark(0.5, 5.2, 0.34, 1), dark(0.5, 2.05, 0.34, 0.92), dark(2.35, 3.6, 1.3, 1.45, 2), dark(2.35, 0.95, 1.3, 1.45, 2)] },
        {
          top: [Math.min(shed(-0.16), eaves + rise * 1.35), eaves],
          open: (ground) => [dark(0.66, 3.55, 0.86, 1.6), entry(0.66, ground(0.66) + 0.06, 0.92, 2.3)],
        },
        {
          top: [eaves, eaves],
          gutter: true,
          pipe: 0.12,
          open: () => [dark(1.15, 3.55, 0.9, 1.5), dark(4.3, 3.55, 1.25, 1.5, 2), dark(1.15, 0.95, 0.9, 1.5), dark(4.3, 0.95, 1.25, 1.5, 2)],
        },
        { top: [eaves, eaves], peak: [[at, ridge]] },
        { top: [eaves, eaves], gutter: true, open: () => [dark(1.3, 3.55, 1.25, 1.4, 2), dark(3.7, 3.55, 1.25, 1.4, 2), dark(2.4, 0.3, 2.2, 2.1, 3)] },
      ],
      [
        [
          [-0.02, -0.2, eaves - 0.2 * rise],
          [5.75, -0.2, eaves - 0.2 * rise],
          [5.62, at, ridge],
          [-0.02, at, ridge],
        ],
        [
          [5.4, 11.3, eaves - 0.1],
          [0.3, 11, eaves - 0.1],
          [-0.02, at, ridge],
          [5.62, at, ridge],
        ],
        [
          [-4.16, 0.9, shed(-4.16)],
          [-0.02, 1.2, shed(-0.02)],
          [0.56, 10.72, shed(0.56)],
          [-4.25, 10.6, shed(-4.25)],
        ],
        [
          [-4.25, 10.6, shed(-4.25)],
          [0.56, 10.72, shed(0.56)],
          [0.14, 12.86, shed(0.14)],
          [-4.1, 12.7, shed(-4.1)],
        ],
      ],
      [[[-0.02, at, ridge], [5.62, at, ridge]]],
      [
        {
          // The gable of the lower roof over the roof beside it.
          a: [-0.03, 11],
          b: [-0.03, 0],
          ring: [
            [0, eaves - 0.5],
            [9.6, eaves - 0.5],
            [9.6, eaves + 1.35 * rise],
            [11 - at, ridge],
            [0, eaves],
          ],
        },
      ]
    )
    verge(k, f, [-4.16, 0.92, shed(-4.16)], [-0.02, 1.2, shed(-0.02)])
    verge(k, f, [5.72, -0.2, eaves - 0.1], [5.62, at, ridge])
    verge(k, f, [5.62, at, ridge], [5.4, 11.3, eaves - 0.1])
    return true
  },
}
export default model
