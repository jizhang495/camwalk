import type { BuildingDetail } from './types'
import { slope } from '../regional/barnabasChurch'
import { chapelStone as stone, chapelWindow, cutFace, reveal } from '../regional/stEdmundsChapelStone'
import { yawOf } from '../streetPlan'

// East of the Great Hall, facing the steps on w148114015. Marathon,
// 18 September 2011, https://www.geograph.org.uk/photo/2608795
// Scale the four-light bay to edge 5 (10.44 m). Depth, tracery and
// the partly obscured entrance are estimates. Keep the passage closed.
const model: BuildingDetail = {
  id: 'w148113981',
  name: 'Homerton College Cavendish Building',
  partOf: 'w148113995',
  view: [1315.4, 2013.8, 1309.6, 2002.1, 6.65],
  extra(k, { points }) {
    const p = points[5],
      q = points[6]
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () => {
      const glass = 'glass:#344150',
        shadow = 'portland:#c3b495'
      // Projecting Bath stone surround. The transoms cross the four
      // recessed lights just above the sill and below their arched heads.
      const bay = {
        x: 0,
        w: 3.32,
        sill: 4.45,
        spring: 9.56,
        rise: 0,
        slope: 0.5,
        lights: 4,
        frame: 0.14,
        splay: 0.09,
        tooth: 0.04,
        steps: 4,
      }
      k.at(0, 0, 0.36, 0, () => {
        cutFace(
          k,
          [
            [-2.1, 3.4],
            [2.1, 3.4],
            [2.1, 10.3],
            [-2.1, 10.3],
          ],
          [reveal(bay)],
          stone
        )
        chapelWindow(k, bay)
      })
      for (const y of [5.21, 8.57]) k.box(0, y, 0.235, 3.35, 0.105, 0.14, stone)
      for (const y of [3.4, 4.27, 10.3]) k.box(0, y, 0.2, 4.43, 0.15, 0.51, stone)
      for (const s of [-1, 1]) {
        k.box(2 * s, 6.85, 0.18, 0.2, 6.9, 0.4, stone)
        k.box(1.03 * s, 3.82, 0.37, 1.77, 0.47, 0.025, shadow)
        k.box(1.03 * s, 3.82, 0.39, 1.62, 0.35, 0.04, stone)
        // The 2011 photo shows dark relief panels above the two narrow
        // windows. Suggest the raised centres without guessing the motifs.
        const x = 3.62 * s
        k.box(x, 8.1, 0.03, 0.8, 1.08, 0.08, '#35261e')
        for (const side of [-1, 1]) {
          k.box(x + side * 0.44, 8.1, 0.075, 0.14, 1.06, 0.17, shadow)
          k.box(x, 8.1 + side * 0.59, 0.075, 1.04, 0.13, 0.18, shadow)
        }
        k.ball(x, 8.21, 0.075, 0.23, 0.29, 0.082, 'portland:#a7834c')
        k.box(x, 7.78, 0.1, 0.46, 0.09, 0.08, 'portland:#b79b6b')
        // Stone head over the taller two-by-two lights in edge 5.
        k.box(x, 2.96, 0.015, 2.02, 0.17, 0.14, shadow)
      }
      // The narrower row just under the gable and its shallow hood.
      for (const i of [-1.5, -0.5, 0.5, 1.5]) {
        k.box(i * 0.77, 11.92, 0.065, 0.58, 1.76, 0.14, '#49352a')
        k.box(i * 0.77, 11.92, 0.14, 0.43, 1.58, 0.045, glass)
      }
      for (const y of [10.99, 12.84]) k.box(0, y, 0.1, 3.29, 0.15, 0.29, stone)
      k.box(0, 13.03, 0.19, 4, 0.14, 0.54, '#51392f', 0.34)
      slope(
        k,
        [
          [-2, 13.01, 0.47],
          [2, 13.01, 0.47],
          [2, 13.18, -0.01],
          [-2, 13.18, -0.01],
        ],
        'plainClay:#694339'
      )
      // Square entrance with glazed sidelights on either side of the timber leaves.
      k.box(0, 2.86, 0.16, 4.04, 1, 0.4, stone)
      k.box(0, 1.19, 0.09, 1.23, 2.38, 0.15, '#724323')
      k.box(0, 1.19, 0.173, 0.046, 2.38, 0.044, '#412b20')
      for (const s of [-1, 1]) {
        k.box(0.83 * s, 1.15, 0.15, 0.46, 2.43, 0.4, stone)
        k.box(1.78 * s, 1.15, 0.15, 0.48, 2.43, 0.4, stone)
        k.box(1.3 * s, 1.18, 0.08, 0.51, 2.4, 0.14, glass)
        k.box(0.31 * s, 1.7, 0.17, 0.41, 0.47, 0.04, glass)
        k.box(0.12 * s, 1.08, 0.21, 0.048, 0.27, 0.09, 'metal:#b39152')
      }
    })
  },
}
export default model
