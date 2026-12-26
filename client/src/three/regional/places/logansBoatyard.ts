import { rigid } from '../../kit'
import { blockPlans } from '../homeBlockPlan'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { along } from '../wallFrame'

// South elevation of the Combined Colleges boathouse, looking from Riverside.
// https://www.e-architect.com/cambridge/combined-colleges-boathouse-in-cambridge
// https://www.ribaj.com/buildings/combined-colleges-boathouse-cambridge-rh-partnership-riba-awards-2017-east
// The 2016 loggia, deeper corner and forked column are visible well across
// the Cam. Approximate dimensions and plain glass in place of the artwork.
// The slope and extent of both launching aprons follow the 16 Dec 2026
// local OSM riverbank, stopping short of the water itself.
const steel = 'metal:#585e60'
const pale = 'metal:#bcbfbc'
const timber = 'board:#997454'

export default {
  *paint(k) {
    pave(
      k,
      [
        [1486.5, -821.6],
        [1514.6, -827.5],
        [1517.15, -816.7],
        [1511.9, -815.33],
        [1489.22, -810.26],
      ],
      -0.028,
      'flags:#aaa69e'
    )
    yield
    pave(
      k,
      [
        [1539.8, -833.8],
        [1557.1, -838.1],
        [1559.31, -829.89],
        [1542.42, -823.98],
      ],
      -0.028,
      'flags:#b4b1a8'
    )
    yield

    // Work from the same foundation and sill as the five boat bays.
    // The V starts on the loggia beam, leaving every opening unobstructed.
    const hall = blockPlans.get('w14022162')!
    const { points } = hall.site
    const y = hall.volumes[0].floors[1]
    rigid(k, hall.datum, () =>
      along(k, points[0], points[1], (w) => {
        const corner = w * 0.81
        for (const [left, right, deep] of [
          [0, corner, 1.54],
          [corner, w, 2.54],
        ]) {
          const middle = (left + right) / 2,
            span = right - left
          k.box(middle, y - 0.12, deep / 2, span, 0.22, deep, pale)
          k.box(middle, y - 0.09, deep - 0.02, span, 0.14, 0.09, steel)
          k.box(middle, y + 0.53, deep - 0.078, span, 1.06, 0.031, 'glass:#879fa6')
          k.box(middle, y + 1.07, deep - 0.078, span, 0.055, 0.064, steel)
          const panels = Math.ceil(span / 1.72)
          for (let i = 0; i <= panels; i++)
            k.box(left + (span * i) / panels, y + 0.52, deep - 0.084, 0.038, 1.06, 0.054, pale)
          k.box(middle, 7.08, deep / 2, span, 0.19, deep + 0.16, steel)
          for (let i = 0; i < 3; i++) k.box(middle, 6.86, deep - 0.36 + i * 0.22, span, 0.063, 0.155, timber)
        }
        k.box(corner, y + 0.53, 1.966, 0.03, 1.06, 1.02, 'glass:#879fa6')
        k.box(corner, y + 1.07, 1.966, 0.058, 0.055, 1.02, steel)
        for (const [x, d] of [
          [0.04, 1.46],
          [w - 0.04, 2.46],
        ]) {
          k.box(x, y + 0.53, d / 2, 0.03, 1.06, d, 'glass:#879fa6')
          k.box(x, y + 1.07, d / 2, 0.06, 0.055, d, steel)
        }
        const x = w - 1.35
        k.box(x, y + 0.59, 2.16, 0.28, 1.23, 0.23, timber)
        for (const end of [x - 1.12, x + 1.12]) k.rod(x, y + 1.14, 2.16, end, 7.04, 2.16, 0.085, pale, 6)
        for (let j = 1; j <= 4; j++) k.box((w * j) / 4.88, (7 + y) / 2, 1.21, 0.088, 7 - y, 0.12, steel)
      })
    )
  },
} satisfies Place
