import type { Vec2 } from '../../../../geo'
import { avenueTree, stem } from '../../avenuePlan'
import type { PlacePlan } from '../../places'
import { gardenRow, guards, merge, offset, plot, type Quad, type Yard } from '../../yardPlan'

// Behind and between the flats on Davy Road, and the lines on the road in front of them.
// The flats, their paths, the service road and most of the green are in davyFlats.ts.
//
// The council's undated aerial shows the paved garden on the green, the store at the head
// of the east yard, the way out of it to Davy Road and the pale fence behind the north
// yard. The corners of the three blocks place them to about 2.5 m.
// https://cambridge.gov.uk/news/2025/12/16/share-your-views-on-the-redevelopment-of-davy-road
// The Environment Agency survey of 11 December 2019 has that fence and the stems behind
// the flats, but not yet the garden and the store. Bare trees read low in it.
// Estimates: everything smaller than a metre in the garden, the walls and doors of the
// store, and the crowns of the trees.
export const road: Vec2[] = [
  [1635, 1151.3],
  [1905.7, 1207.9],
  [2000.5, 1228.4],
]

/** The mapped grass of the green stops short of the kerbs. The same grass goes on below them. */
export const green: Vec2[] = [
  [1811.6, 1185.2],
  [1813.6, 1177],
  [1815.6, 1172.8],
  [1829.8, 1156.9],
  [1833, 1154.3],
  [1836.2, 1153.7],
  [1890.8, 1164.6],
  [1894.6, 1166.8],
  [1895.9, 1169.6],
  [1903.6, 1204],
]
/** Paved garden beside the first bend of the service road, turned with the road. */
export const garden = { at: [1837.4, 1165.1] as Vec2, yaw: -0.197, wide: 7.4, deep: 9.4 }
const inGarden = ([u, v]: Vec2): Vec2 => {
  const c = Math.cos(garden.yaw),
    s = Math.sin(garden.yaw)
  return [garden.at[0] + u * c + v * s, garden.at[1] - u * s + v * c]
}
/** Benches of sleepers and raised beds: middle, size and height. */
export const benches: [at: Vec2, wide: number, deep: number][] = [
  [[2.9, 1.4], 0.5, 3.6],
  [[1.2, 3.9], 2.4, 0.45],
]
export const beds: [at: Vec2, wide: number, deep: number][] = [
  [[-2.7, 2.7], 1.1, 2.6],
  [[-2.7, -0.6], 1.1, 2.6],
]
export const planters = [
  ...benches.map(([at, w, d]) => ({ at: inGarden(at), w, d, high: 0.45, bed: false })),
  ...beds.map(([at, w, d]) => ({ at: inGarden(at), w, d, high: 0.42, bed: true })),
]
export const slabs = plot(garden.at, garden.yaw, garden.wide, garden.deep)
export const red = plot(inGarden([-0.4, -2.4]), garden.yaw, 3.2, 2.8)
const line = (...points: Vec2[]) => points.map(inGarden)

const ground: Yard = {
  paving: [
    // Tarmac of the east yard, up to the store and down to the path.
    {
      ring: [
        [1923.9, 1150.9],
        [1934.8, 1148.6],
        [1936.6, 1158.8],
        [1940.7, 1180.8],
        [1941.2, 1191.6],
        [1935.6, 1192.4],
        [1932.9, 1182.8],
      ],
      finish: 'asphalt:#a5a39f',
      y: 0.006,
    },
    {
      ring: [
        [1937.9, 1191.9],
        [1939.6, 1191.7],
        [1940.4, 1208.3],
        [1938.6, 1207.9],
      ],
      finish: 'pavement:#bdb6a8',
      y: 0.014,
    },
  ],
  edges: [
    // From the corner of 82 to the corner of 35 Brackyn Road.
    {
      kind: 'board',
      line: [
        [1849.7, 1113.4],
        [1868.1, 1117.3],
      ],
      height: 1.7,
      tint: '#b59b7c',
    },
    // Loose shrubs round the garden, open towards the service road, and behind the east block.
    {
      kind: 'leaves',
      line: line([-4.2, -4.6], [-4.2, 5.1], [3.9, 5.1]),
      height: 0.9,
      depth: 0.8,
      tint: '#56743f',
    },
    {
      kind: 'leaves',
      line: [
        [1909.2, 1149.6],
        [1914.8, 1147.4],
        [1921.2, 1148.2],
      ],
      height: 1.5,
      depth: 1.2,
      tint: '#4f6b3a',
    },
  ],
  sheds: [
    {
      at: [1930.5, 1154.6],
      yaw: 0.278,
      size: [6.4, 5.4, 2.35, 2.35],
      walls: 'brick:#8f5f4c',
      roof: 'matte:#77797b',
      door: '#dfe0dc',
    },
  ],
}
// Gardens of the council terrace, along its front from the west corner and back from it. The survey
// of 2019 shows the rooms behind the homes and most of the fences. The rest is an estimate, and so
// is the depth of the gardens. The last one ends before the house 30A.
const corner: Vec2 = [1729.2, 1155.1]
const [dx, dz] = [0.9796, 0.2011]
const behind = ([u, v]: Vec2): Vec2 => [corner[0] + u * dx - v * dz, corner[1] + u * dz + v * dx]
const row = gardenRow({
  parties: [0, 6.45, 12.9, 18.65, 26.7, 33.2, 39.7, 46.2, 53.1],
  rears: [-6.3, -9.8, -9.6, -10.1, -6.3, -6.3, -6.3, -11],
  foot: [-27.5, -27.5, -27.5, -27.5, -27.5, -27.5, -27.5, -21],
  turned: true,
  skip: [8],
  seed: 6,
})
const gardens: Yard = {
  paving: row.paving!.map((area) => ({ ...area, ring: area.ring.map(behind) })),
  edges: [
    ...row.edges!,
    // Across the ends of the gardens, and beside the lane to 30A.
    ...[
      [0, -27.6, 26.7, -27.6],
      [26.7, -27.6, 46.2, -27.6],
      [46.2, -21.1, 53.1, -21.1],
      [53.1, -21.1, 53.1, -11.2],
    ].map(([a, b, c, d], i): NonNullable<Yard['edges']>[number] => ({
      kind: 'board',
      line: [
        [a, b],
        [c, d],
      ],
      height: 1.7,
      tint: ['#83705a', '#968469', '#7a6a55', '#7a6a55'][i],
    })),
  ].map((edge) => ({ ...edge, line: edge.line.map(behind) })),
  shrubs: row
    .shrubs!.filter((_, i) => i % 2 === 0)
    .map(([u, v, size, tint]) => [...behind([u, v]), size, tint]),
}
export const yard = merge(ground, gardens)

/**
 * Trees in the verges of Davy Road, north then south side. The bare crowns of the survey are drawn wider and a little taller, as in the photograph of
 * 29 November 2023, https://www.geograph.org.uk/photo/7661017.
 */
export const roadside = [
  avenueTree([1702.7, 1169.6], 5.6, 4.2, 'forked'),
  avenueTree([1722, 1165.3], 7, 5.6, 'forked'),
  avenueTree([1741.2, 1169.4], 7.6, 6, 'upright'),
  avenueTree([1762.1, 1173.7], 7.8, 6.4, 'forked'),
  avenueTree([1727.2, 1174.7], 6, 4.4, 'upright'),
  avenueTree([1748.7, 1179.2], 5.4, 4.2, 'forked'),
  avenueTree([1783, 1186.4], 6.4, 4.8, 'forked'),
  // The great trees between the road and the path of the recreation ground. The aerial gives their
  // crowns and the survey a few twigs of each. They stand on the grass that is drawn here.
  avenueTree(offset(road, 170, 4.8), 9.5, 7.6, 'upright'),
  avenueTree(offset(road, 189.5, 4.8), 10, 8.4, 'forked'),
  avenueTree(offset(road, 202.4, 4.8), 9, 6.8, 'upright'),
  avenueTree(offset(road, 209.8, 4.9), 8.4, 6.2, 'upright'),
  avenueTree(offset(road, 228.2, 4.9), 10.8, 9.2, 'forked'),
  avenueTree(offset(road, 254.3, 4.9), 11.6, 10, 'forked'),
  avenueTree([1905.6, 1216.2], 11, 8.4, 'upright'),
]
const { walls, solids } = guards(yard)
export default {
  bounds: [1690, 1112, 1943, 1223],
  trees: [
    // Between the yards and the gardens of Brackyn Road.
    [1891.6, 1124.6, 7.4, 5.4],
    [1902.4, 1124, 7.6, 5.6],
    [1910.6, 1127.4, 14.2, 7.4],
    [1919.6, 1122.4, 8.2, 5.6],
    // Along the east side of the last yard.
    [1941.9, 1171.4, 7, 5.4],
    [1943.6, 1180.6, 7.6, 5.8],
    [1944.2, 1189.4, 7, 5.4],
  ],
  walls,
  solids: [
    ...solids,
    // The shrubs of the garden grow round its corner by the service road.
    ['corner', plot(inGarden([-4.35, 5.25]), garden.yaw, 1.1, 1.1), 0.95],
    ...roadside.map((tree, i): [string, Quad, number] => ['tree-' + i, stem(tree), 3]),
    ...planters.map(({ at, w, d, high }, i): [string, Quad, number] => [
      'planter-' + i,
      plot(at, garden.yaw, w, d),
      high,
    ]),
  ],
} satisfies PlacePlan
