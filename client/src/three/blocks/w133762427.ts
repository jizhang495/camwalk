import type { Vec2 } from '../../geo'
import {
  along,
  brick,
  dark,
  foot,
  leadRoof,
  pavilion,
  postedWindows,
  stairDoor,
} from '../regional/burrellsParts'
import { quad } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Two pavilions in the same frame as H. The middle rooms follow a
// different axis along the diagonal link between their corners.
export default {
  id: 'w133762427',
  name: 'Burrell’s Field, staircases I, J and K',
  partOf: 'w133762415',
  view: [-721.5, -228.7, -733.1, -248.8, 5.6],
  eaves: 7.4,
  roofRise: 5.5,
  mass(k, site) {
    const p = site.points
    pavilion(k, site, {
      at: [-744.7, -242.55],
      yaw: -0.089,
      half: 4.89,
      base: 1.96,
      floors: 2,
      tower: 10.56,
      out: 1.69,
      sides: ['bay', 'stair', 'bay', 'bay'],
    })
    pavilion(k, site, {
      at: [-725.54, -257.6],
      yaw: -0.089,
      half: 4.9,
      base: 2.04,
      floors: 3,
      tower: 12.9,
      out: 1.67,
      sides: ['bay', 'bay', 'bay', 'stair'],
    })
    const low = foot(k, site)
    for (const edge of [8, 23])
      along(k, p[edge], p[edge + 1], (w) => {
        quad(k, 0, w, low, 7.41, 0, brick)
        for (const y of [2.8, 5.49]) postedWindows(k, 0.68, w - 0.68, 5, y, y + 1.45)
        k.box(w / 2, 7.2, 0.03, w, 0.31, 0.17, dark)
        if (edge === 23) stairDoor(k, w / 2, 0.035, 1.53)
        else for (const x of [0.29, 0.71]) k.box(x * w, 1.02, 0.04, 1.49, 0.78, 0.1, 'glass:#454f59')
      })
    // Short returns from the corners of the link to the stair and the wall of I
    const north: Vec2 = [-737.73, -243.43],
      south: Vec2 = [-743.33, -247.34]
    along(k, north, p[8], (w) => quad(k, 0, w, low, 7.41, 0, brick))
    along(k, p[24], south, (w) => quad(k, 0, w, low, 7.41, 0, brick))
    leadRoof(k, [north, p[8], p[9], p[23], p[24], south], 7.42)
    return true
  },
} satisfies BuildingDetail
