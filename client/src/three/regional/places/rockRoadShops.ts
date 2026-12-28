import { rigid, terrain, type Kit } from '../../kit'
import { pavementEdge } from '../../pavementEdge'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { along } from '../wallFrame'

// John Sutton, 20 August 2014. Continuous hardstanding behind the flags.
// Estimate worn asphalt, the join with the next garden and the extent
// along Rock Road. The pharmacy later took over the premises.
// https://commons.wikimedia.org/wiki/File:Rock_Road,_adding_a_floor_-_geograph.org.uk_-_4135054.jpg
const apron: P3[] = [
  // w172228396 edge 8, from the start of shop 5 at 23.36 m. Take the
  // surface 12 cm under both shopfronts and the return on edge 9.
  [1645.176, 0, 1736.585],
  // Overlap the backs of the two footways by 1 cm, falling with the
  // drop at station 248.1 on Cherry Hinton Road w44367572 segment 4.
  [1646.892, 0.058, 1729.546],
  [1631.671, 0.058, 1725.782],
  [1631.108, 0.026, 1725.643],
  // Rock Road w3993179 segment 0, to the first bend in the shop wall.
  [1631.221, 0.058, 1726.247],
  [1633.589, 0.058, 1738.852],
  [1634.535, 0, 1738.675],
  [1635.979, 0, 1734.343],
]

// No. 102 after the move, John Sutton, 28 March 2019. The NHS lists
// the same pharmacy in December 2026. Estimate the sign sizes, colours
// and window cards. Omit small print and opening hours.
// https://www.geograph.org.uk/photo/6103026
// https://www.nhs.uk/services/pharmacy/numark-pharmacy/FW459
function pharmacy(k: Kit) {
  const { datum, frame, wide, site } = homePlans.get('w172228396')![6]
  const white = '#f6f5ed',
    teal = '#31aeb7',
    grey = '#62686a'
  const lettering = (x: number, z: number) =>
    k.sign(x, 2.86, z, 3.44, 0.34, 'NUMARK PHARMACY', white, '#203859', 0, {
      font: 'Arial,sans-serif',
      border: false,
      weight: 500,
      height: 0.86,
    })
  rigid(k, datum, () => {
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      lettering(wide / 2, 0.091)
      // The notice and reflective outer pane sit in the 12 cm recess.
      k.box(1.69, 2.54, -0.043, 2.72, 0.19, 0.04, teal)
      k.box(0.88, 1.49, -0.068, 0.88, 1.38, 0.018, '#d8e4e8')
      k.box(0.88, 2.06, -0.053, 0.88, 0.18, 0.014, '#649ead')
      k.box(2, 1.47, -0.036, 3.36, 1.39, 0.008, 'plateGlass:#b8cdd3')
      for (const x of [1.443, 2.575]) k.box(x, 1.49, -0.05, 0.046, 1.48, 0.09, 'enamel:#879091')
      // Double-sided projecting cross just above the corner cornice.
      const x = wide - 0.29
      k.box(x, 3.55, 0.47, 0.11, 0.78, 0.94, white)
      k.cyl(x, 3.55, 0.54, 0.31, 0.31, 0.13, teal, 20, 0, 0, Math.PI / 2)
      k.box(x, 3.55, 0.54, 0.15, 0.46, 0.14, white)
      k.box(x, 3.55, 0.54, 0.16, 0.14, 0.46, white)
    })
    // Only the first side wall has the return. The next one bends
    // away from Rock Road and keeps its domestic openings.
    along(k, site.points[9], site.points[10], (w) => {
      k.box(w / 2, 2.86, 0.06, w - 0.14, 0.44, 0.14, white)
      k.box(w / 2, 3.1, 0.09, w - 0.06, 0.09, 0.22, grey)
      lettering(w / 2, 0.136)
      k.box(3.08, 1.54, 0.036, 2.64, 2.2, 0.094, grey)
      k.box(3.08, 2.54, 0.101, 2.52, 0.19, 0.04, teal)
      for (const x of [2.5, 3.66]) {
        k.box(x, 1.58, 0.09, 1.12, 1.69, 0.026, white)
        k.box(x, 1.58, 0.112, 1.05, 1.62, 0.02, '#326b91')
        k.box(x, 2.2, 0.131, 1.05, 0.3, 0.014, '#438eac')
      }
      k.box(3.08, 1.58, 0.148, 2.32, 1.71, 0.008, 'plateGlass:#a1b7be')
    })
  })
}

export default {
  *paint(k) {
    // Leave the existing door paths in the walking plan below the apron.
    terrain(k, () => {
      for (const [i, point] of apron.entries())
        k.tri(point, apron[(i + 1) % apron.length], [1634, 0.012, 1730], 'asphalt:#b7ada2')
      pavementEdge(k, apron[0], apron[1])
      pavementEdge(k, apron[5], apron[6])
    })
    yield
    pharmacy(k)
  },
} satisfies Place
