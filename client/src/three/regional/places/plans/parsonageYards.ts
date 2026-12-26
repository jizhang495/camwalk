import type { Vec2 } from '../../../../geo'
import { askew, bushes, type Fittings, fittingSolids, leafEnds, shrubSolids } from '../../graftonFittings'
import { on, type Site } from '../../napierPlan'
import { four, three } from '../../parsonagePlan'
import type { PlacePlan } from '../../places'
import { guards, merge, parked, type Yard } from '../../yardPlan'

// Gardens on both sides of Parsonage Street, behind Brunswick Cottages and at Midsummer Place.
//
// Measured in the Environment Agency survey of 11 December 2019: the trees, and a second pair of houses under
// curved roofs west of 3 and 4 Midsummer Place. The map leaves that pair out. In the survey it has the size and roofs
// of Nos. 3 and 4 (moved by 21.8 m west and 7.5 m south), so it is drawn like them, without numbers.
// Estimates: party lines, paving, plants, the garden wall south of No. 21 and the parked cars.
const east = -21.8,
  south = 7.5
const moved = (site: Site): Site => ({
  ...site,
  left: [site.left[0] + east, site.left[1] + south],
  right: [site.right[0] + east, site.right[1] + south],
})
export const pair = [moved(four), moved(three)] as const
const drive = 'brick:#a8927a'

const terrace: Yard = askew([978.9, -541.8], [-0.302, -0.953], [0.953, -0.302], {
  parties: [0.2, 4.4, 8.8, 13.7, 18.6, 23.6, 28.7, 33.7, 38.7, 42.8],
  rears: [12.6, 12.6, 14.8, 14.8, 13.5, 13.5, 13.8, 13.8, 15],
  foot: 24.4,
  seed: 1,
})
const lower: Yard = askew([986.2, -518.5], [0.2857, 0.9583], [0.9583, -0.2857], {
  parties: [0.6, 5, 10, 15, 20, 25, 30, 35],
  rears: [9, 9, 9, 9, 9, 9, 10],
  foot: 18.4,
  seed: 8,
})
const cottages: Yard = askew([1025.8, -588.7], [-0.966, 0.259], [0.259, 0.966], {
  parties: [0.4, 5.7, 11.4, 17.1, 22.8, 28.5],
  rears: [7.4, 7.4, 7.4, 7.4, 7.4],
  foot: 14.4,
  seed: 3,
  deep: 2.4,
})
const pairs = [four.left, pair[0].left].map((origin, i) =>
  askew(origin, [-0.271, -0.962], [-0.962, 0.271], {
    parties: [0.1, 7.8, 15.4],
    rears: [8, 8],
    foot: 13.4,
    seed: 6 + i,
    deep: 2.2,
  })
)
const west: Yard = askew([971.4, -528.1], [-0.312, -0.95], [-0.95, 0.312], {
  parties: [0.2, 6.7, 13.4],
  rears: [11.8, 11.8],
  foot: [17, 15.5],
  seed: 5,
  deep: 2,
})
const rest: Yard = {
  paving: [
    // Court of Midsummer Place
    { ring: [[1044, -552.6], [1051, -556.6], [1081, -566], [1085.2, -567.4], [1084.2, -574.6], [1078, -573], [1059.4, -567.6], [1055.4, -571.8], [1051.8, -584], [1049.9, -584.2], [1042.4, -582], [1037.7, -578.4], [1030.2, -576.2], [1029.4, -573.6], [1016.6, -567.4], [1018, -559.9], [1022.6, -561.4], [1030.6, -565.4], [1039.4, -567.6], [1041.7, -560]], finish: drive, y: -0.02 }, // prettier-ignore
    // Court of the Old Brewery House
    { ring: [[991, -530], [998.9, -528], [1008.3, -530.6], [1006.2, -537.6], [1001.5, -536.2], [1000.2, -540.6], [990.6, -537.8]], finish: 'aggregate:#b8a685' }, // prettier-ignore
  ],
  edges: [
    { kind: 'wall', line: [[978.4, -511.7], [983.4, -493.2]], height: 1.8, tint: 'gault:#a08c67', coping: 'gault:#80714f' }, // prettier-ignore
    { kind: 'leaves', line: [[976.8, -505.8], [964, -502.4], [951, -499]], height: 1.5, depth: 1.1, tint: '#5b7640' }, // prettier-ignore
    {
      kind: 'board',
      line: [
        [951, -499],
        [954.8, -521.6],
      ],
      height: 1.7,
      tint: '#7d6c56',
    },
    {
      kind: 'leaves',
      line: [
        [1049.6, -550.4],
        [1064, -554.8],
      ],
      height: 1,
      depth: 0.9,
      tint: '#6c8544',
    },
    {
      kind: 'hedge',
      line: [
        [1052.4, -555.4],
        [1064.4, -559.2],
      ],
      height: 0.9,
      depth: 0.7,
      tint: '#4c6a35',
    },
  ],
  shrubs: [
    ...bushes([964.6, -494.4], [975.4, -497.2], 5, 1.1),
    ...bushes([956.8, -507], [960.4, -520], 4, 1, 2),
    ...bushes([1007.4, -548.8], [1004.6, -561], 5, 1, 1),
    ...bushes([989, -575], [992.6, -586], 4, 0.9, 3),
    ...bushes([1057, -572.6], [1054.6, -581], 4, 0.8),
  ],
  cars: [parked([1026.4, -568.4], [1034, -571.6], 1, 0.98), parked([1047.6, -581.2], [1048.8, -577], 4, 1.03)],
  bins: [
    [1031.8, -576, 0.27, '#3b4245'],
    [1032.6, -576.2, 0.27, '#2f5b7a'],
  ],
}
export const yard = merge(terrace, lower, cottages, ...pairs, west, rest)
export const fittings: Fittings = { lamps: [[1053.8, -570.6, 4.2]] } // prettier-ignore
const { walls: lines, solids: things } = guards(yard)
const solids = [...things, ...shrubSolids(yard)]
const walls = [...lines, ...leafEnds(yard)]

export default {
  bounds: [949, -591, 1086, -486],
  ways: ['w224655795'],
  unraised: ['w224655795'],
  trees: [
    [979.4, -506.4, 14, 7],
    [980.2, -501.2, 11.7, 5],
    [981.2, -494.8, 5.4, 3.4],
    [983.4, -534.4, 11.2, 9],
    [997.2, -538, 14.5, 6],
    [992.2, -541.2, 7.3, 4.4, 'Betula'],
    [961.5, -495.5, 4.3, 4],
    [957.5, -503.8, 3.6, 3.2],
    [1037.2, -548.2, 7.7, 3.6],
    [1057, -553.9, 5.7, 3],
    [1026.2, -545.4, 6.1, 3],
    [995.6, -583.6, 3.4, 3],
  ],
  walls,
  solids: [
    ...solids,
    ...fittingSolids(fittings),
    ...pair.map((site, i): NonNullable<PlacePlan['solids']>[number] => [
      'curved-' + i,
      ([[0, 0], [7.75, 0], [7.75, 8], [0, 8]] as Vec2[]).map(([u, v]) => on(site, u, v)) as [Vec2, Vec2, Vec2, Vec2], // prettier-ignore
      7,
    ]),
  ],
} satisfies PlacePlan
