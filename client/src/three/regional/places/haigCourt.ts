import type { Vec2 } from '../../../geo'
import { terrain } from '../../kit'
import { pavementEdge } from '../../pavementEdge'
import type { Place } from '../placePainters'
import { gardenWall, shrub, type P3 } from '../placeParts'
import plan, { high, union } from './plans/haigCourt'

// John Salmon, 25 August 2009. Buff garden walls, darker caps, planting
// and an open paved entrance. The bond and planting positions are estimates.
// https://commons.wikimedia.org/wiki/File:Haig_Court,_Chesterton_-_geograph.org.uk_-_1458220.jpg
const at = ([x, z]: Vec2): P3 => [x, 0, z]
// Back of the right footway of High Street w58535225 segment 0, then
// Union Lane w3708566 segments 13 and 12. Follow both ramps, tucking
// the paving 1 cm under the flags and 8 mm below their edge.
const apron: P3[] = [
  ...high.slice(0, 4).map(at),
  [1481.16, 0.058, -1506.179],
  [1486.058, 0.058, -1509.634],
  [1487.278, -0.023, -1510.495],
  [1487.531, -0.023, -1510.675],
  [1486.904, 0.058, -1511.605],
  [1485.383, 0.058, -1513.857],
  [1482.148, 0.058, -1517.268],
  at(union[1]),
  at(union[0]),
]
const planting: Vec2[] = [
  [1478.88, -1510.48],
  [1479.85, -1509.66],
  [1480.23, -1508.39],
  [1480.09, -1507.21],
  [1478.43, -1505.65],
  [1477.41, -1504.93],
  [1479.06, -1517.99],
  [1480.19, -1517.71],
  [1478.63, -1519.31],
  [1477.91, -1520.08],
]
const tints = ['#6c853d', '#526e37', '#798b43', '#854e38']

export default {
  *paint(k) {
    terrain(k, () => {
      for (const [i, point] of apron.entries())
        k.tri(point, apron[(i + 1) % apron.length], [1482, 0, -1513], 'pavers:#d5bfaa')
      pavementEdge(k, apron[3], apron[4])
      pavementEdge(k, apron[10], apron[11])
    })
    yield
    for (const [, line, depth, height] of plan.walls) {
      gardenWall(k, line, height - 0.06, 'stock:#fff6e7:#c1ae90:0.72', 'brick:#bd887a', depth)
      yield
    }
    for (const [i, [x, z]] of planting.entries()) shrub(k, x, z, 1.18 + (i % 3) * 0.1, tints[i % 4])
  },
} satisfies Place
