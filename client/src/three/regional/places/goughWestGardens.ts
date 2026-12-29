import { rigid } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { along, lampColumn, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import plan, { lamp } from './plans/goughWestGardens'

// The same two 2008 views as the plan. Keep the surveyed hedge returns
// in streets/w433457215. Vary their outline with looser planted edges.
const beds = [
  // w176195869. Low growth inside the first entrance and around the stem.
  [-1597.97, 394.52, 1.49, 0.84],
  [-1596.62, 394.6, 1.56, 0.63],
  [-1595.22, 393.97, 1.9, 0.71],
  [-1593.38, 394.66, 1.86, 0.91],
  [-1591.37, 394.12, 1.62, 0.73],
  [-1592.18, 392.35, 1.63, 2.04],
  [-1590.55, 392.33, 1.87, 2.26],
  [-1589.27, 393.09, 1.69, 1.39],
  [-1588.88, 394.54, 1.58, 1.08],
  // w176195848. The break between the hedges is the garage and path.
  [-1593.66, 380.09, 1.51, 1.95],
  [-1591.74, 380.25, 1.67, 2.24],
  [-1589.91, 380.19, 1.74, 1.82],
  [-1588.73, 381.04, 1.45, 1.27],
]

export default {
  *paint(k) {
    lampColumn(k, ...lamp, 1.53, 5.7, 'metal:#bcc1c1')
    // The forecourt of w176195869 joins the two straight strips drawn
    // by the house. Tuck the infill below their edges, above the lawn.
    pave(
      k,
      [
        [-1599.22, 395.89],
        [-1594.23, 395.99],
        [-1587.66, 398.41],
        [-1588.04, 403.8],
        [-1594.54, 403.58],
        [-1594.47, 399.97],
        [-1599.28, 399.79],
      ],
      -0.023,
      'asphalt:#8f8c88'
    )
    // Concrete vehicle crossings through the verge. Run just under the
    // asphalt path on the west and stop at the kerb on the east.
    for (const [x, z] of [
      [-1583.62, 404.86],
      [-1583.12, 392.94],
    ]) {
      pave(
        k,
        [
          [x, z],
          [x + 0.13, z - 3.1],
          [x - 2.58, z - 3.62],
          [x - 2.69, z - 0.72],
        ],
        -0.028,
        'pavement:#a99f8d'
      )
    }
    yield
    for (const [, line, depth, high] of plan.walls)
      thicket(k, line, depth, high, { core: ['#496233', '#657447'], rough: 0.1, sprays: 12, size: 0.52 })
    along(
      k,
      [
        [-1593.49, 404.39],
        [-1589.47, 404.52],
      ],
      Infinity,
      (length) => {
        k.box(0, 0.22, 0, length, 0.18, 0.064, 'wood:#95866b')
        for (const side of [-1, 1])
          k.box(side * (length / 2 - 0.1), 0.16, 0.081, 0.1, 0.47, 0.1, 'wood:#827259')
      }
    )
    yield
    for (const [x, z, width, height] of beds) {
      rigid(k, k.ground(x, z), () => {
        const colour = foliage(height > 1.5 ? '#59713b' : '#6a803f')
        leafyShrub(k, [x, -0.04, z], width, height, colour, { seed: z, cards: 82 })
        clump(k, [x + width * 0.32, -0.03, z], 0.42, 0.77, '#748043', { seed: x })
      })
      yield
    }
  },
} satisfies Place
