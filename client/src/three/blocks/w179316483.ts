import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { chimney, cottage, cut, eave, finish, front, gable, ridge, top, west } from './grantCottages'
import { lights, lime, wall } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// The street gable and low tiled addition are visible from the north
// pavement of Coton Road. John Sutton, 13 April 2020.
// https://www.geograph.org.uk/photo/6442061
const tile = 'agedClay:#795e48'
const lead = 'metal:#383534'
// Same wall as the cut in drawnWalls. Leave the footway on Burnt Close
// clear of the mapped western corners that fall on the road centreline.
const end = 19.95
const back = -8.405

function westEnd(k: Kit) {
  const x = gable + 0.264
  const a: P3 = [x, eave, front],
    b: P3 = [x, top, ridge],
    c: P3 = [x, 2.296, -8.981]
  const down = ([x, y, z]: P3): P3 => [x, y - 0.304, z]
  for (const [l, r] of [
    [a, b],
    [b, c],
  ])
    sheet(k, [down(l), down(r), r, l], cut)
  const slope: P3[] = [
    [gable, 2.133, 0],
    [gable, 2.133, back],
    [gable, 2.707, back],
    [gable, top, ridge],
    [gable, 3.394, 0],
  ]
  sheet(k, slope, lime)
  k.at(gable, 0, 0, Math.PI / 2, () => {
    k.rod(0.564, 2.913, 0.053, 1.748, 4.076, 0.053, 0.056, lead, 6)
    k.cyl(1.983, 4.341, 0.048, 0.049, 0.049, 0.061, lead, 8, Math.PI / 2)
    k.cyl(4.541, 3.571, 0.021, 0.341, 0.341, 0.119, '#70695c', 16, Math.PI / 2)
    k.cyl(4.541, 3.571, 0.083, 0.247, 0.247, 0.04, 'glass:#475154', 16, Math.PI / 2)
    k.box(4.541, 3.404, 0.118, 0.534, 0.169, 0.052, '#b8b09c')
    k.box(4.541, 3.599, 0.124, 0.032, 0.381, 0.042, '#d5cec2')
  })
  // Single tall buff-brick flue continues below the ridge, disappearing
  // into the return of the hipped tiles.
  k.box(gable + 0.161, 4.692, ridge, 0.489, 3.507, 0.545, 'stock:#b8af9a')
  chimney(k, gable + 0.161, 7.94)
}

function addition(k: Kit) {
  const low = 2.09
  wall(k, gable, end, low + 0.102)
  k.at(end, 0, 0, Math.PI / 2, () => wall(k, 0, -back, low + 0.102))
  const l: P3 = [gable - 0.028, 3.363, -1.547],
    r: P3 = [gable - 0.028, 3.363, -6.915]
  const a: P3 = [end + 0.156, low, 0.163],
    b: P3 = [end + 0.156, low, back - 0.15]
  sheet(k, [a, b, r, l], tile)
  sheet(k, [[gable, low, 0.163], a, l], tile)
  sheet(k, [b, [gable, low, back - 0.15], r], tile)
  k.box(end + 0.132, low - 0.034, back / 2, 0.144, 0.08, -back + 0.31, lead)
  for (const z of [0.119, back - 0.121])
    k.box((gable + end) / 2, low - 0.034, z, end - gable + 0.261, 0.08, 0.095, lead)
  k.cyl(end + 0.083, 1.024, -0.079, 0.047, 0.047, 2.137, lead, 8)
}

export default {
  id: 'w179316483',
  name: 'Grant Cottages',
  view: [-1718.34, 2561.515, -1707.397, 2567.462, 3.511],
  ...finish,
  mass(k, b) {
    return cottage(k, b, west, gable, [13.475, 16.694], 14.995, () => {
      chimney(k, 12.1, 7.946)
      westEnd(k)
      addition(k)
      k.at(end, 0, back, Math.PI, () => wall(k, 0, end - gable, 2.162))
      k.at(gable, 0, back, Math.PI - 0.0637, () => {
        wall(k, 0, gable - west + 0.016, 2.366)
        lights(k, 1.812, 2.025, 1.232, 0.844)
        lights(k, 5.098, 2.025, 1.357, 0.932)
      })
      sheet(
        k,
        [
          [west, 2.346, -8.832],
          [gable, 2.346, back],
          [gable, 2.735, back],
          [west, 2.413, -8.832],
        ],
        lime
      )
    })
  },
} satisfies BuildingDetail
