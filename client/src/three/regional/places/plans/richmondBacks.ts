import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { portugal } from '../../richmondStreets'
import { pathFences } from '../../richmondYards'

// Gravel lanes and yards behind Richmond Terrace, St John's Road and Park Parade, and the court of
// the garages behind the houses of 1996. The lane is loose dark gravel from fence to fence:
// https://www.geograph.org.uk/photo/4620791 (19 August 2015)
// No photograph shows the small yard behind the turrets or the garage court. Both are estimates.
const [, r1, r2] = pathFences.richmond,
  [, j1, j2] = pathFences.johns
export const gravel: Vec2[][] = [
  [r1, r2, j2, j1],
  // Behind the turrets, up to the wall towards the lane.
  [
    [39, -723.9],
    [45.2, -719.6],
    [59, -735.6],
    [60, -736.8],
    [57.3, -738.9],
    [59.75, -742.3],
    j1,
    r1,
    [55, -744.7],
    [53.4, -741.8],
    [49.95, -743.6],
    [49.7, -742.3],
    [48.8, -740.6],
    [52.3, -738.7],
    [49.4, -733.3],
    [45.6, -735.4],
    [43.5, -731.5],
    [48.3, -728.9],
    [45.9, -724.4],
    [40.6, -727.2],
  ],
  // From Richmond Terrace round the ends of both rows to St John's Road.
  [
    [67.3, -793.4],
    [74.8, -789.4],
    [77.5, -785.7],
    r2,
    j2,
    [86.5, -773.75],
    [87.7, -775],
    [96, -767.4],
    [96.9, -770.35],
    [85.75, -780.1],
    [88.2, -784.4],
    [87, -785.5],
    [72.75, -793.7],
    [70.7, -797.2],
    [68.6, -796.6],
  ],
  // Behind 16 to 21 Park Parade.
  [
    [100.4, -757.5],
    [110.6, -749.1],
    [121.6, -739.7],
    [112.2, -728.6],
    [114.7, -726.4],
    [126.4, -740.3],
    [124.45, -740.85],
    [101.3, -760.85],
    [101.55, -762.2],
    [104.75, -764.6],
    [103.6, -765.7],
    [98.6, -760.5],
  ],
]
export const court: Vec2[] = [
  [91.4, -713.6],
  [90.1, -711],
  [106.4, -699.4],
  [110.7, -700.4],
  [122.9, -717.6],
  [126.2, -716.2],
  portugal.at(42.6, -4.3),
  portugal.at(47.6, -4.3),
  [115.2, -729.8],
  [112.2, -729.4],
  [109.2, -728],
  [108, -726.8],
  [98.7, -713.6],
  [93.7, -717],
]

export default { bounds: [38, -798, 138, -698] } satisfies PlacePlan
