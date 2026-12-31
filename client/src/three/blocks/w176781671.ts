import { onFront, opening, pipe, sill, wall } from '../regional/gwydirParts'
import { casement } from '../regional/homeFronts'
import { cover } from '../regional/wallFrame'
import { coat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'
import { guestBands, guestLight, guestWall } from './w176781676'

// The flat-roofed end of the same guesthouse, east of the rainwater
// pipe. The ground-floor window is visible in the newer exterior.
// https://www.tasaccommodations.co.uk/tas-accommodations/the-cambridge-guest-house
const cap = 'metal:#56585b'
const eaves = 5.795
const garden = 3.093

export default {
  id: 'w176781671',
  name: '201A Milton Road, east wing',
  partOf: 'w176781676',
  view: [1277.245, -2045.487, 1268.468, -2050.582, 2.82],
  wall: guestWall,
  roof: 'matte:#5c5958',
  eaves,
  roofRise: 0,
  mass(k, site) {
    onFront(k, site, 4, (s) => {
      const lower = opening(1.493, 1.998, 0.832, 2.435, 0.131)
      const upper = opening(1.492, 2.048, 4.041, 5.361, 0.135)
      wall(k, s, [0, 0], [2.984, 0], { tops: eaves, bands: guestBands, ops: [lower, upper] }, () => {
        guestLight(k, lower, 'screen')
        guestLight(k, upper, 'curtain')
      })
      wall(k, s, [2.984, 0], [2.977, -5.731], { tops: eaves, bands: guestBands })
      wall(k, s, [2.977, -5.731], [-0.031, -5.731], { tops: eaves, bands: guestBands, base: 2.92 })
      wall(k, s, [-0.031, -5.731], [0, 0], { tops: eaves, bands: guestBands, base: 5.176 })
      k.box(1.486, eaves, -2.856, 3.057, 0.072, 5.829, cap)
      k.box(1.481, eaves + 0.016, 0.014, 3.098, 0.075, 0.154, cap)
      k.box(2.983, eaves + 0.016, -2.862, 0.151, 0.075, 5.765, cap)
      pipe(k, 3.024, -0.184, eaves, -1.817, cap)

      // Return wall and garden windows are inferred. Keep the west
      // step tight to the two lower rear ranges of the main house.
      const side = [
        opening(3.59, 1.096, 1.139, 2.45),
        opening(8.719, 1.503, 1.139, 2.45),
        opening(11.541, 1.432, 1.139, 2.45),
      ]
      wall(k, s, [2.977, -5.731], [2.966, -18.821], { tops: garden, bands: guestBands, ops: side }, () => {
        for (const o of side) {
          casement(k, o.x, o.low, o.w, o.top - o.low, -o.deep, 2, 'mixed', '#e9e5df', 3)
          sill(k, o, '#e9e5df')
        }
      })
      const rear = [
        opening(1.609, 1.509, 1.027, 2.44),
        opening(3.999, 1.423, 1.027, 2.44),
        opening(6.101, 1.364, 1.027, 2.44),
      ]
      wall(k, s, [2.966, -18.821], [-4.844, -18.788], { tops: garden, bands: guestBands, ops: rear }, () => {
        for (const o of rear) {
          casement(k, o.x, o.low, o.w, o.top - o.low, -o.deep, 2, 'top', '#e9e5df', 24)
          sill(k, o, '#e9e5df')
        }
        pipe(k, 0.221, -0.14, garden, 0.086, cap)
      })
      wall(k, s, [-4.844, -18.788], [-4.817, -12.54], { tops: garden, bands: guestBands })
      wall(k, s, [-0.035, -7.81], [-0.031, -5.731], { tops: garden, bands: guestBands })
      const felt = coat('felt:#5e5c57')
      cover(
        k,
        [
          [3.061, garden, -5.699],
          [3.061, garden, -18.897],
          [-0.077, garden, -18.897],
          [-0.077, garden, -5.699],
        ],
        felt
      )
      cover(
        k,
        [
          [-0.077, garden, -7.786],
          [-0.077, garden, -18.897],
          [-3.317, garden, -18.897],
          [-3.317, garden, -7.786],
        ],
        felt
      )
      cover(
        k,
        [
          [-3.317, garden, -12.496],
          [-3.317, garden, -18.897],
          [-4.941, garden, -18.897],
          [-4.941, garden, -12.496],
        ],
        felt
      )
      k.box(2.994, garden, -12.299, 0.147, 0.134, 13.192, cap)
      k.box(-0.933, garden, -18.818, 7.966, 0.136, 0.147, cap)
      k.box(-4.837, garden, -15.697, 0.148, 0.138, 6.38, cap)
    })
    return true
  },
} satisfies BuildingDetail
