import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Paving between the footways of Mill Road and the shops from Cavendish Road to Catharine Street.
// The outlines are the fronts on the OpenStreetMap plots of the 16 December 2026 map.

/** Side of the street as mapped, metres along it, then the fronts from west to east. */
export const forecourts: { side: -1 | 1; from: number; to: number; fronts: Vec2[] }[] = [
  // The Broadway, with its splayed ends on Cavendish Road and Sedgwick Street.
  {
    side: -1,
    from: 44,
    to: 135,
    fronts: [
      [1753.6, 653.9],
      [1754.6, 652.9],
      [1755.5, 656.4],
      [1759.6, 658.1],
      [1765.4, 660.5],
      [1788, 669.9],
      [1802.9, 676.1],
      [1820.8, 683.5],
      [1825.5, 681.5],
      [1826.7, 681.1],
    ],
  },
  // From Sedgwick Street, round the shop that stands back, to the paving of 175.
  {
    side: -1,
    from: 135,
    to: 190,
    fronts: [
      [1833, 688.3],
      [1838.6, 690.4],
      [1838.9, 689.7],
      [1855.6, 696.3],
      [1855.7, 697.7],
      [1860.9, 699.6],
      [1866.7, 701.7],
      [1871.5, 703.7],
    ],
  },
  // South side: from the paving of the Baptist church to Cockburn Street.
  {
    side: 1,
    from: 60,
    to: 120,
    fronts: [
      [1765.5, 678.1],
      [1772.2, 680.8],
      [1780.6, 684.2],
      [1788.2, 687.1],
      [1793.9, 689.8],
      [1798, 691.3],
      [1803.5, 693.3],
    ],
  },
  // From Cockburn Street to the way into Hope Street Yard.
  {
    side: 1,
    from: 115,
    to: 170,
    fronts: [
      [1810.5, 697.5],
      [1811.4, 697.8],
      [1816.5, 699.6],
      [1821.4, 701.2],
      [1824.9, 702.5],
      [1825.5, 703.6],
      [1826.3, 703.1],
      [1830.8, 704.7],
      [1831.2, 703.6],
      [1836.1, 705.4],
      [1836.8, 705.7],
      [1837.3, 704.4],
      [1841.1, 705.8],
      [1846.1, 707.6],
    ],
  },
  // From 200 to Hope Street.
  {
    side: 1,
    from: 160,
    to: 200,
    fronts: [
      [1853.1, 710.6],
      [1857.5, 712.2],
      [1863, 714.5],
      [1870.6, 717.5],
      [1878.1, 720.4],
    ],
  },
]
export default { bounds: [1751, 651, 1879, 722] } satisfies PlacePlan
