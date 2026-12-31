import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Horizontal coordinates follow each wall from the left, then out over
// the front lawn. The long side combines the first two west-facing edges.
export const frontYaw = Math.atan2(-23.9, -14.4)
export const northYaw = Math.atan2(-7.1, 11.9)
export const front = frameAt([115.1, -1939.9], frontYaw)
export const north = frameAt([109.5, -1946.1], northYaw)
export const board = front(7.65, 5.88)
export const rails: [Vec2, Vec2][] = [
  [front(-0.24, 8.5), front(11.14, 6.13)],
  [front(15.36, 5.22), front(27.41, 2.65)],
]
const street = ['w4072327']

export default {
  bounds: [98, -1947, 142, -1906],
  ways: street,
  unraised: street,
  walls: [
    ['north-rail', rails[0], 0.11, 0.86],
    ['south-rail', rails[1], 0.11, 0.86],
  ],
  solids: [
    ['canopy-left', post(north(4.45, 1.91), 0.114), 2.25],
    ['canopy-right', post(north(6.75, 1.91), 0.114), 2.25],
    ['court-name', plot(board, frontYaw, 1.47, 0.1), 0.64],
  ],
  // Local peaks in the 2022 EA first returns. The council report from
  // April 2006 identifies the ash by the garage drive and garden birches.
  // Stems follow the grass beside drives and the two separate walks.
  trees: [
    [52.4, -1909.7, 5.2, 4.9],
    [81.7, -1918.9, 3.9, 5.8],
    [64.1, -1934.4, 9.2, 8.2],
    [68.2, -1937.3, 6.7, 7],
    [61.5, -1948.5, 10.6, 4.9],
    [71.9, -1960.2, 7.5, 8.1],
    [66.9, -1962.3, 9.1, 9.8],
    [76.3, -1973.1, 5, 6],
    [107.6, -1955.1, 5.6, 4.5],
    [118, -1962.6, 12.2, 9.2, 'Fraxinus'],
    [118.9, -1969.2, 10.8, 8.4],
    [106.4, -1976.2, 9.5, 6.7],
    [119.9, -1974.4, 9.1, 6.7],
    [107.6, -1984.2, 7.9, 6.2],
    [148.1, -1966, 12.5, 7, 'Betula'],
    [148.3, -1971, 8.1, 7.3, 'Betula'],
    [153.2, -1969.8, 11.9, 6.4, 'Betula'],
    [123.7, -1981.1, 4.4, 5.4],
    [103.8, -1992.3, 9.6, 5.3],
    [133.5, -1911.4, 13.4, 8.7],
    [135.7, -1919.3, 13.9, 4.7],
    [139.9, -1926.2, 6.2, 4.9],
    [131.2, -1902.4, 11, 7.4],
    [96.1, -1946.3, 5.8, 4.2],
    [102.9, -1973.4, 10.5, 5.8],
  ],
} satisfies PlacePlan
