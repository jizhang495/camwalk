import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import { chair } from '../regional/girtonReading'
import { coat, sheet } from '../regional/homeFinish'
import { sheet as facet } from '../regional/placeParts'
import { hall, yaw } from '../regional/places/plans/stGeorgeClose'
import { frameAt } from '../regional/solidSpans'
import type { BuildingDetail } from './types'

// D10 B225. REACH Ely, St George's, Chesterton, pp. 5 and 8.
// https://www.jbs.cam.ac.uk/wp-content/uploads/2020/08/2020-ccsi-reachely-casestudy-st-george-chesterton.pdf#page=5
// The EA roof is almost flat at 5.1 m with low returns. The north end
// and where the roof turns behind the entrance are estimated. Hold the
// glazed threshold on the mapped solid and bring the post out over the
// apron. The meeting rooms remain closed between bookings.
const buff = coat('gault:#d4b68a:#c9b696:0.245').tint
const cream = '#eee4cf'
const lead = 'metal:#494542'
const red = 'paintedStock:#924833'
const slate = coat('slate:#5a5854').tint
const steel = 'metal:#c0b49d'

function glass(k: Kit) {
  // The glazed leaves are divided by four transoms and narrow stops.
  sheet(k, 0.422, 4.089, 0.052, 2.555, -0.059, 'plateGlass:#b6c5b6')
  for (let i = 0; i < 5; i++) k.box(0.427 + 0.916 * i, 1.302, -0.042, 0.078, 2.559, 0.132, cream)
  for (let i = 0; i < 5; i++) k.box(2.258, 0.076 + 0.615 * i, -0.046, 3.732, 0.067, 0.111, cream)
  k.box(1.443, 1.087, 0.049, 0.033, 0.397, 0.062, steel)
  k.box(0.216, 1.384, -0.133, 0.429, 3.145, 0.265, buff)
  k.box(2.25, 2.809, -0.116, 4.008, 0.539, 0.224, buff)
  k.box(2.254, 0.043, -3.978, 4.43, 0.122, 8.013, '#9d8670')
  k.box(2.25, 1.379, -8.019, 4.456, 2.956, 0.176, cream)
  k.box(2.25, 2.912, -4.037, 4.456, 0.121, 8.056, cream)
  k.box(2.17, 1.228, -7.864, 1.051, 2.288, 0.134, 'weatheredOak:#996b42')
  for (const x of [0.499, 3.912]) {
    k.box(x, 1.434, -7.865, 1.472, 1.136, 0.122, '#616843')
    for (let i = 0; i < 3; i++)
      k.box(x + (i - 1) * 0.408, 1.322 + 0.18 * (i % 2), -7.785, 0.344, 0.471, 0.021, cream)
  }
  for (let i = 0; i < 4; i++)
    k.at(0.575, 0.105, -2.187 - i * 0.62, Math.PI / 2, () => chair(k, '#6f805d', steel))
  k.box(2.223, 2.831, -1.036, 1.186, 0.078, 0.274, '#fff2d4')
}

function canopy(k: Kit) {
  const back = 4.17,
    high = 4.434
  // Hip to the return over the glazed threshold and unequal pitches
  // over the service bay. A round painted post carries the outer corner.
  facet(
    k,
    [
      [-0.394, 3.091, 2.021],
      [4.628, 3.091, 2.021],
      [4.628, 3.639, 0.126],
      [3.229, high, -1.708],
    ],
    slate
  )
  facet(
    k,
    [
      [-0.394, 3.091, 2.021],
      [3.229, high, -1.708],
      [back, high, -3.903],
      [back, high, -12.302],
      [-0.394, 3.091, -12.302],
    ],
    slate
  )
  facet(
    k,
    [
      [3.229, high, -1.708],
      [4.628, 3.639, 0.126],
      [4.553, 3.639, -3.94],
      [back, high, -3.903],
    ],
    slate
  )
  k.box(2.106, 2.973, 0.98, 4.986, 0.166, 2.068, 'weatheredOak:#674633')
  k.box(2.127, 3.091, 2.006, 5.077, 0.128, 0.141, lead)
  k.box(-0.374, 3.096, -5.121, 0.147, 0.141, 14.394, lead)
  k.cyl(0.601, 1.394, 1.773, 0.111, 0.111, 3.113, red, 12)
  k.box(2.224, 2.898, 1.763, 4.948, 0.121, 0.149, red)
  k.box(0.602, 2.874, 0.838, 0.169, 0.12, 2.118, red)
  for (let i = 0; i < 10; i++) k.box(0.009 + 0.456 * i, 2.929, 1.839, 0.084, 0.107, 0.529, '#714335')
  k.rod(-0.393, 3.119, 2.017, 3.227, high + 0.036, -1.722, 0.069, lead, 6)
}

function hallWing(k: Kit) {
  k.box(14.876, 2.406, -9.417, 20.859, 5.341, 10.908, buff)
  k.box(14.879, 5.061, -9.419, 21.014, 0.102, 11.007, lead)
  // Low west return. A band of clerestory lights remains above its roof.
  k.box(7.781, 1.378, -1.988, 7.018, 3.289, 4.077, buff)
  k.box(4.343, 1.382, 0.887, 0.343, 3.202, 1.938, buff)
  k.box(4.309, 1.414, -2.247, 0.427, 3.381, 4.482, buff)
  k.box(0.106, 1.336, -6.042, 0.239, 3.432, 12.14, buff)
  k.box(2.327, 1.441, -10.064, 4.522, 3.369, 4.122, buff)
  facet(
    k,
    [
      [4.067, 2.887, 2.01],
      [11.629, 2.887, 2.01],
      [11.629, 4.085, -4.132],
      [4.067, 4.085, -4.132],
    ],
    slate
  )
  k.box(7.902, 2.909, 2.004, 7.654, 0.094, 0.163, lead)
  k.box(7.937, 2.809, 1.021, 7.342, 0.113, 1.915, 'weatheredOak:#68452d')
  for (let i = 0; i < 12; i++) k.box(4.91 + i * 0.56, 2.736, 1.551, 0.102, 0.121, 0.878, red)
  k.box(14.873, 4.172, -3.941, 20.971, 0.169, 0.149, 'portland:#d0bc98')
  for (let i = 0; i < 5; i++) {
    const x = 7.572 + i * 3.412
    k.box(x, 4.405, -3.929, 0.411, 0.521, 0.113, cream)
    k.box(x, 4.415, -3.861, 0.288, 0.477, 0.033, 'glass:#604738')
  }
  for (let j = 0; j < 4; j++) {
    const x = 12.924 + j * 3.521
    k.box(x, 1.972, -3.931, 1.675, 1.776, 0.145, cream)
    k.box(x, 1.981, -3.853, 1.571, 1.66, 0.036, 'glass:#5a5c51')
    k.box(x, 1.981, -3.799, 0.047, 1.693, 0.043, cream)
  }
  for (const x of [6.379, 11.054, 24.914]) {
    const z = x < 12 ? 0.181 : -3.804
    k.rod(x, 0.045, z, x, 3.088, z, 0.066, lead, 7)
    for (const y of [0.453, 2.487]) k.box(x, y, z, 0.174, 0.049, 0.35, lead)
  }
}

function entrance(k: Kit) {
  k.at(4.148, 0, 0.933, -Math.PI / 2, () => {
    k.box(0, 1.243, 0.013, 0.938, 2.537, 0.059, cream)
    for (const y of [0.274, 1.045, 1.876]) k.box(0, y, 0.062, 0.857, 0.052, 0.035, '#c5b696')
    k.box(0.293, 1.058, 0.087, 0.14, 0.027, 0.052, lead)
  })
  k.box(6.972, 0.842, 0.133, 0.541, 0.614, 0.184, cream)
  k.box(6.972, 0.294, 0.114, 0.047, 0.529, 0.093, steel)
  const style = { font: 'Arial,sans-serif', weight: 600, height: 0.81 }
  for (const [j, label] of ['St George’s', 'Church Hall'].entries())
    k.sign(7.581, 2.166 - 0.355 * j, 0.078, 1.871, 0.343, label, 'transparent', '#433d32', 0, style)
  for (const x of [6.723, 8.418]) k.box(x, 2.544, 0.133, 0.182, 0.074, 0.182, lead)
  for (const x of [9.377, 10.835]) {
    k.cyl(x, 2.657, 0.129, 0.205, 0.205, 0.139, lead, 10, Math.PI / 2)
    k.cyl(x, 2.657, 0.206, 0.17, 0.17, 0.032, cream, 10, Math.PI / 2)
  }
}

const model: BuildingDetail = {
  id: 'w223420886',
  name: 'St George’s Church Hall',
  view: [1688.72, -2241.51, 1682.86, -2254.03, 2.169],
  wall: buff,
  roof: slate,
  eaves: 4.981,
  roofRise: 0.132,
  mass(k, site) {
    if (site.points.length !== 8) return false
    if (k.scope === 'district') {
      const level = foundationLevel(site),
        local = frameAt([0, 0], -yaw)
      roofProfiles.set(site, (x, z) => {
        const [a, b] = local(x - hall[0], z - hall[1])
        return level + (a >= 4.42 && b < -3.91 ? 5.113 : 3.457)
      })
    }
    k.at(hall[0], 0, hall[1], yaw, () => {
      hallWing(k)
      glass(k)
      k.at(0, -0.212, 0, 0, () => canopy(k))
      entrance(k)
    })
    return true
  },
}
export default model
