import type { Vec2 } from '../../../../geo'
import { before, solids, type Front, type Garden } from '../../claraFrontsPlan'
import type { PlacePlan } from '../../places'

// Clara Rackham Street from Cromwell Road to the junction with Leah Manning Close,
// the pavement and the fronts of 1 to 53.
export const fronts: Front[] = [
  ['1', 2006.6, 75.12, 2008.9, 69.8, 'R'],
  ['3', 1965.9, 50.1, 1964.0, 54.5, 'L'],
  ['5', 1964.0, 54.5, 1961.7, 59.82, 'R'],
  ['7', 1960.19, 61.58, 1958.0, 66.8, 'L'],
  ['9', 1958.0, 66.8, 1955.7, 72.12, 'R'],
  ['11', 1955.0, 73.08, 1952.7, 78.4, 'L'],
  ['13', 1952.7, 78.4, 1950.4, 83.61, 'R'],
  ['15', 1949.5, 84.68, 1947.2, 90.0, 'L'],
  ['17', 1947.2, 90.0, 1945.21, 94.96, 'R'],
  ['19', 1944.8, 95.8, 1940.3, 106.7, 'R'],
  ['21', 1936.17, 114.7, 1935.7, 120.2, 'L'],
  ['23', 1935.7, 120.2, 1935.1, 125.99, 'R'],
  ['25', 1934.9, 127.91, 1934.3, 133.7, 'L'],
  ['27', 1934.3, 133.7, 1933.82, 139.4, 'R'],
  ['29', 1933.32, 141.3, 1933.2, 147.0, 'L'],
  ['31', 1933.2, 147.0, 1932.96, 152.8, 'R'],
  ['33', 1932.52, 154.3, 1932.4, 160.0, 'L'],
  ['35', 1932.4, 160.0, 1932.16, 165.8, 'R'],
  ['37', 1931.84, 167.7, 1931.6, 173.4, 'L'],
  ['39', 1931.6, 173.4, 1931.48, 179.2, 'R'],
  ['41', 1930.22, 181.1, 1930.1, 186.9, 'L'],
  ['43', 1930.1, 186.9, 1929.86, 192.6, 'R'],
  ['45', 1929.55, 193.91, 1928.7, 199.6, 'L'],
  ['47', 1928.7, 199.6, 1927.97, 205.29, 'R'],
  ['49', 1927.03, 206.93, 1925.7, 212.6, 'L'],
  ['51', 1925.7, 212.6, 1924.49, 218.18, 'R'],
  ['53', 1924.0, 220.6, 1922.1, 229.3, 'R'],
]
/** Left houses of the pairs which share a charging post. */
export const chargers = fronts.filter(([name, , , , , door]) => door === 'L' && name !== '21')
/** At the back of the pavement between two pairs. */
export const lamps: Vec2[] = [
  [1956.3, 58.7],
  [1945.9, 82.4],
  [1930.2, 126.6],
  [1928.3, 153.3],
  [1926.4, 179.8],
  [1923.7, 205.4],
  [1999.4, 65.2],
]
/** The houses with a shed, and the depth of their gardens from the front. */
export const gardens = fronts.flatMap((f): Garden[] => {
  const n = Number(f[0])
  return n < 3 || /^(19|21|53)$/.test(f[0]) ? [] : [[f, n < 18 ? 18 : n > 48 ? 18 : n > 44 ? 17 : 16.2]]
})
/** Ground between the blocks and the ways beside 3, 21 and 53. */
export const verges: [finish: 'blocks' | 'tarmac', outline: Vec2[]][] = [
  ['blocks', [[1966.2, 50.2], [1962.8, 49.2], [1958.6, 50.8], [1956.6, 53.4], [1957.4, 56.5], [1961, 56]]], // prettier-ignore
  ['blocks', [before(fronts[10], -2.35, -4), before(fronts[10], -2.35, 3.7), before(fronts[10], -4.6, 3.7)]],
  ['tarmac', [before(fronts[26], 8.8, 1.6), before(fronts[26], 10.2, 1.6), before(fronts[26], 10.05, -15.8), before(fronts[26], 8.8, -15.8)]], // prettier-ignore
]
/**
 * Brick wall from the back of 1 to the back of 3, in the photograph of 19 March 2022. Its
 * gate stands open to the path behind the gardens.
 */
const [one, three] = fronts
export const bricks: Vec2[][] = [
  [before(one, 5.68, -8.35), before(one, 6.31, -26.9)],
  [before(one, 6.36, -28.2), before(one, 6.72, -38)],
]
/** Boards between that wall and the ends of the two gardens. */
export const boards: Vec2[][] = [
  [before(one, 5.85, -26.8), before(one, 6.2, -26.8)],
  [before(three, 0.6, -18), before(three, 0.44, -18)],
]

export default {
  bounds: [1915, 46, 2017, 236],
  // The kerb lies level with the road and the pavement, on the side of the houses only. The short way
  // to the railway is level too, or its pavement would run out over the road at the corner.
  ways: ['w860620813', 'w1188674321'],
  unraised: ['w860620813', 'w1188674321'],
  walls: [
    ...bricks.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['bricks-' + i, line, 0.24, 1.85]),
    ...boards.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['boards-' + i, line, 0.12, 1.8]),
  ],
  solids: solids(fronts, chargers, lamps, gardens),
} satisfies PlacePlan
