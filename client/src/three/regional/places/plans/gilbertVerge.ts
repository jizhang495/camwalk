import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// Two westbound OSM axes meet opposite Stretten Avenue. Both have
// separately mapped footpaths. Drop the side kerbs across the cycle lanes.
const ways = ['w3994632', 'w37632869']
export const lane = 1.7

// Cast iron ventilator, paired with the two summer 2020 views in the painter.
// Fit the base, lip and two shared chimney heads against the EA composite.
export const vent: Vec2 = [-134.714, -1954.53]
export const south: Vec2 = [-131, -1942.2]
export const north: Vec2 = [-164.9, -1960.6]
export const yaw = Math.atan2(35.1, -168.5)
export const eastLamp: Vec2 = [205.6, -1788.61]
export const pole: Vec2 = [209.86, -1799.47]

export default {
  ways,
  unraised: ways,
  mouths: { w4072511: lane, w4072331: lane, w4072327: lane, w4076011: lane, w4076005: lane },
  bounds: [-166, -1962, -125, -1940],
  solids: [
    ['vent', post(vent, 0.4), 10.27],
    ['south-lamp', post(south, 0.18), 7.8],
    ['north-lamp', post(north, 0.18), 8],
    ['east-lamp', post(eastLamp, 0.18), 8.1],
    ['telephone', post(pole, 0.27), 8.45],
  ],
  // EA 1 m first returns over terrain, 2022 composite. Take a local high
  // point and estimate the spread above half height. Shift stems along
  // the grass to miss drive cuts and stay clear of both pavement lines.
  // Near the vent, the 2020 summer views show taller, broader crowns
  // than the sparse first returns. Estimate the leaf-on spreads from
  // the known vent height and the young staked trees on either side.
  // Heights at the edge of a survey strip are minima.
  trees: [
    [-323.2, -1995.1, 9.2, 6],
    [-309.6, -1991.3, 7.1, 5.2],
    [-258.3, -1969.2, 7.5, 4.4],
    [-256.3, -1981.3, 5.6, 4.2],
    [-242.9, -1966, 12, 4.2],
    [-223, -1972.9, 5.4, 5.6],
    [-218.4, -1960.8, 7.3, 3],
    [-205.1, -1969.3, 5.6, 4.9],
    [-188.6, -1954.4, 9.3, 4.1],
    [-185.3, -1966.2, 9.9, 6.8],
    [-174.3, -1963.9, 7.2, 5.4, 'Fagus sylvatica Purpurea'],
    [-157.7, -1959.8, 6.7, 6.2],
    [-148.2, -1946, 9.1, 6.7],
    [-146.4, -1957.5, 7.9, 6.3],
    [-131, -1954.3, 3.9, 2.1],
    [-129.4, -1959.7, 5.7, 3.3, 'Carpinus'],
    [-124.1, -1940.7, 3.6, 2.2],
    [-112.8, -1951.1, 5.6, 3.7],
    [-88.7, -1932.8, 4.5, 3.6],
    [-81.5, -1943.2, 6.7, 4.7],
    [-72.1, -1929, 11.4, 5.6],
    [-64.9, -1940.6, 5.8, 6],
    [-36.1, -1934.6, 4.3, 5.2],
    [-27.9, -1932, 5, 5.9],
    [6.8, -1924.1, 5.3, 3],
    [101.8, -1872.1, 6.4, 4.1],
    [102.3, -1884.6, 6.4, 4.8],
    [116.1, -1863, 7.7, 6.2],
    [133.3, -1851.1, 5.9, 4.8],
    [136.2, -1862.9, 6.6, 2.8],
    [147.3, -1840.7, 8, 3.7],
    [149.5, -1853, 5.7, 4.1],
    [178.9, -1828.5, 5.6, 4.9],
    [204.8, -1804, 8.3, 5.8],
    [211.7, -1782.6, 11.8, 6.8, 'Betula'],
    [219.1, -1790.5, 5.2, 3.6],
    [224.3, -1770.6, 6, 3.9],
    [235.3, -1775.2, 6, 7.2],
    [239.5, -1755.7, 7.6, 6.5],
    [245.7, -1765.4, 6.3, 6.3],
    [267.1, -1730.2, 6, 5],
    [280, -1718, 6, 5.6],
    [308.1, -1690.1, 7, 5],
    [317.9, -1696.8, 4.9, 4.2],
    [321, -1677.9, 7.3, 4.4],
    [378, -1640.2, 4.3, 3],
    [395.6, -1623.1, 12.8, 8.2],
    [403.6, -1615.7, 6.3, 3],
    [557.2, -1460.2, 14.2, 9],
    [568.9, -1445.4, 6.5, 4.7],
    [583.8, -1427.3, 6.3, 3],
    [591.7, -1418.2, 8.9, 5.6],
  ],
} satisfies PlacePlan
