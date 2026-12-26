import type { Vec2 } from '../../../geo'
import { gilpinFlats } from '../gilpinFlats'
import { gilpinHouses } from '../gilpinHouses'
import type { Place } from '../placePainters'
import { alongParts, hedge, pave, shrub } from '../placeParts'
import plan from './plans/gilpin'

// Interpave, visits of 2009 and 2011. Straight margins to the paving,
// aggregate paths and low planting beside the drives.
// https://www.paving.org.uk/documents/accordia_case_study.pdf
// ACRA, 16 March 2020, pp.33, 39–42. Keep the green at the end of the road.
// https://www.greatercambridgeplanning.org/media/30wjtk0q/accordia-design-guide.pdf
// https://maa.cam.ac.uk/open-cambridge-tour-stores (2025, fence and lawn)
// Thresholds fit OSM at b4224293. Widths, planting and fence spans are
// estimates. Preserve the original raised streets and mapped clear paths.
const aprons: Vec2[][] = [
  // Lauro store and west entrance, just beyond the bend.
  [
    [789.7, 1621],
    [792.8, 1635.8],
    [774.2, 1638.6],
    [774.5, 1628.9],
  ],
  // The two groups of entry doors on the west of Gilpin Place.
  [
    [739.6, 1692.6],
    [743.1, 1711.7],
    [744.8, 1711.4],
    [742.9, 1692.1],
  ],
  [
    [746, 1731.7],
    [748.7, 1752.4],
    [750.8, 1752.1],
    [747.6, 1731.5],
  ],
  // The four garage fronts round the corner on Gilpin Road.
  [
    [719.6, 1771],
    [748, 1766],
    [748.8, 1769.8],
    [720.4, 1774.3],
  ],
  [
    [756.9, 1758.9],
    [757.9, 1765.2],
    [759.4, 1765],
    [758.3, 1758.7],
  ],
  // Outside the entrances and gabions of the Steel and Oak buildings.
  [
    [691.7, 1672.3],
    [698.2, 1719.5],
    [700.1, 1719.2],
    [693.8, 1672],
  ],
  [
    [701.6, 1736.3],
    [706.1, 1773.7],
    [708.2, 1773.5],
    [703.4, 1736],
  ],
  // Thresholds between the north walk and the two facing terraces.
  [
    [703.2, 1671.4],
    [735.2, 1667.1],
    [735, 1665.6],
    [703, 1669.9],
  ],
  [
    [745.8, 1667.2],
    [769.8, 1663.6],
    [769.5, 1660.5],
    [745.5, 1664.1],
  ],
  // The long west side of Aberdeen Avenue and the terraces facing Kingfisher Way.
  [
    [768.5, 1684.2],
    [778.5, 1754.9],
    [783.1, 1754.2],
    [772.4, 1683.6],
  ],
  [
    [708.1, 1693.8],
    [711.4, 1717.2],
    [707.8, 1717.7],
    [704.5, 1694.3],
  ],
  [
    [713.6, 1733.9],
    [717.2, 1756.4],
    [713.6, 1756.9],
    [710.1, 1734.4],
  ],
  [
    [718.5, 1803.7],
    [774.4, 1781.5],
    [773.5, 1779.3],
    [718, 1801.7],
  ],
  // Path to the corner lobby and the forecourt of the museum store.
  [
    [777.7, 1773.5],
    [796, 1771.25],
    [795.7, 1769.4],
    [777.5, 1771.7],
  ],
  [
    [689.4, 1781.7],
    [691.9, 1788.4],
    [696.1, 1781],
    [692.3, 1778.5],
  ],
]
export default {
  homes: { ...gilpinHouses, ...gilpinFlats },
  *paint(k) {
    for (const [i, ring] of aprons.entries()) {
      pave(k, ring, -0.023, i < 7 ? 'flags:#ddcdb7' : 'aggregate:#d5c3ab')
      yield
    }
    for (const [name, line, depth, h] of plan.walls) {
      if (name === 'green' || name === 'lawn') hedge(k, line, h, depth, '#6d8047')
      else
        yield* alongParts(k, line, 2.21, (d, _, last) => {
          const rail = 'metal:#414e4a'
          for (const y of [0.22, h - 0.19]) k.box(0, y, 0, d, 0.045, 0.046, rail)
          const count = Math.ceil(d / 0.15)
          for (let j = 0; j < count; j++)
            k.box((j / count - 0.5) * d, h / 2, 0, j ? 0.024 : 0.061, h, 0.045, rail)
          if (last) k.box(d / 2, h / 2, 0, 0.061, h, 0.06, rail)
        })
      yield
    }
    for (const [x, z] of [
      [717.8, 1665.3],
      [722.4, 1664.9],
      [762.3, 1659.2],
      [732.7, 1724.2],
      [736.6, 1723.9],
      [729.4, 1786.2],
      [748.8, 1783.7],
      [697.3, 1781.3],
    ]) {
      shrub(k, x, z, 0.83, '#607842')
      yield
    }
  },
} satisfies Place
