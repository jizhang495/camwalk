import type { Kit } from '../kit'
import { commonRoom, courtGlass, wall } from '../regional/wolfsonCombination'
import { cap, from, gardenRoom, lead, metal, rect, shell } from '../regional/wolfsonParts'
import { glass, hole } from '../regional/wychfieldParts'
import { sheet } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// KSJ Room of Wolfson College, between the dining hall and Bredon House. Ferrey and
// Mennim, 1977. Court and yard photos in the gallery’s December 2020 directory.
// The date of exposure is unknown. The yard glazing is an estimate.
// https://www.cambridge-colleges.co.uk/wolfson-college/
// Measured: roof 6.6 m. Environment Agency lidar, December 2019.
const model: BuildingDetail = {
  id: 'w137260112',
  name: 'KSJ Room, Wolfson College',
  partOf: 'w24620505',
  view: [-1107, 600, -1111, 588.2, 3],
  wall,
  roof: lead,
  eaves: 6.5,
  roofRise: 0,
  mass(k: Kit, site) {
    if (site.points.length !== 6) return false
    from(k, site.points[5], site.points[0], (w) => {
      const link = w - 1.7
      courtGlass(k, 0.1, link)
      commonRoom(k, 0.1, link)
      shell(k, rect(0.1, link, -12.3, 0), [-0.35, 5.4], wall, [
        null,
        // Lead side above the brick joint
        (d) =>
          sheet(
            k,
            [
              [0, 5.4, 0],
              [d, 5.4, 0],
              [d - 0.45, 6.4, -0.42],
              [0.5, 6.4, -0.3],
              [-0.167, 5.821, 0.039],
            ],
            lead
          ),
        (d) => gardenRoom(k, d, { open: 0, n: 6, h: 6.4 }),
        null,
      ])
      cap(k, [0.4, link - 0.3, -11.8, -0.5], 'x', {
        eaves: 6.38,
        ridge: 6.62,
        finish: metal,
        wall: lead,
        hips: [2, 2],
        over: 0.06,
        trim: lead,
      })
      // Brick joint to the old house
      shell(k, rect(link, w, -12.3, -0.5), [-0.35, 5.6], wall, [
        (d) =>
          glass(k, hole(d / 2, 1.216, 0.039, 2.475), 0.013, { frame: '#362922', bars: [0.821], lights: 2 }),
        null,
        undefined,
        null,
      ])
      shell(k, rect(link, w, -12.3, -0.5), [5.6, 5.62], lead, [])
      k.box(link + 0.85, 5.6, -6.4, 1.7, 0.08, 11.8, lead)
    })
    return true
  },
}
export default model
