import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched, stack } from '../regional/placeParts'
import { alm, span } from '../regional/places/plans/broadwayCottages'
import { entrance, lights, run } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// Four almshouses joined as a single dwelling. Only one door remains,
// beside the short end. John Sutton, 14 March 2020.
// https://www.geograph.org.uk/photo/6413542 and /photo/6413541
const wall = 'paintedStock:#e8e5d7'
const roof = 'agedClay:#625345'
const trim = '#414235'
const depth = 5.07
const eaves = 2.363
const ridge = 5.364

function front(k: Kit) {
  for (const x of [1.179, 4.612, 5.869, 7.693, 9.968, 13.503, 16.92]) {
    lights(k, x, 1.979, 0.894, 0.915)
    k.box(x, 2.052, 0.042, 1.006, 0.062, 0.066, '#e5e3da')
  }
  entrance(k, 3.091, 0.044, '#2e433f')
  // Square carriage lantern beside the door.
  k.box(3.823, 1.957, 0.154, 0.129, 0.206, 0.133, 'glass:#bfbc9a')
  for (const y of [1.836, 2.067]) k.box(3.823, y, 0.154, 0.181, 0.046, 0.183, trim)
  k.rod(3.823, 2.11, 0.16, 3.823, 2.15, 0.007, 0.021, trim, 5)
  for (const x of [0.083, 8.786, 15.13]) {
    k.cyl(x, 0.999, 0.071, 0.041, 0.041, 2.26, trim, 7)
    k.rod(x, 2.101, 0.07, x, 2.22, 0.245, 0.041, trim, 7)
  }
}

export default {
  id: 'w179316430',
  name: 'The former Almshouses, Grantchester',
  view: [-1635.138, 2489.529, -1632.414, 2499.09, 2.177],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const grade = k.scope === 'district' ? k.ground(...alm(3.091, 0)) - foundationLevel(site) : 0
    k.at(0, grade, 0, 0, () =>
      run(k, alm(0, 0), alm(span, 0), () => {
        k.box(span / 2, (eaves - 0.649) / 2, -depth / 2, span, eaves + 0.649, depth, wall)
        k.at(span / 2, 0, -depth / 2, 0, () =>
          pitched(k, {
            w: span / 2,
            d: depth / 2,
            ridge,
            eaves,
            hips: [2.582, 0],
            wall,
            finish: roof,
            trim,
            over: 0.185,
            verge: 0.147,
          })
        )
        // The joint courses stand proud of the mossy tiles on the short hip.
        for (const s of [-1, 1]) {
          k.rod(-0.18, 2.175, -depth / 2 + s * 2.715, 2.589, ridge + 0.027, -depth / 2, 0.069, '#746448', 7)
        }
        for (const [x, top, pots] of [
          [2.682, 6.979, 1],
          [10.162, 6.801, 2],
          [span - 0.365, 6.733, 1],
        ]) {
          stack(k, x, -depth / 2, 4.515, top, 'brick:#934e38', pots)
          k.box(x, top - 0.796, -depth / 2, 0.427 + pots * 0.28, 0.096, 0.692, 'brick:#ad6650')
        }
        front(k)
        k.at(span, 0, -depth, Math.PI, () => {
          for (const x of [1.728, 4.512, 7.656, 12.019, 14.341, 17.04]) lights(k, x, 1.952, 0.955, 0.953)
        })
      })
    )
    return true
  },
} satisfies BuildingDetail
