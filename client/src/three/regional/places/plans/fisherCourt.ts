import type { Vec2 } from '../../../../geo'
import { fisherSolids, toMap } from '../../fisherPlan'
import type { PlacePlan } from '../../places'

type Wall = NonNullable<PlacePlan['walls']>[0]
type Solid = NonNullable<PlacePlan['solids']>[0]

/** Middle of the brook from the avenue to the Cripps Building, from the 1 m survey. */
export const brook: Vec2[] = [
  [-305.6, -502.6],
  [-303.9, -510],
  [-302.7, -519],
  [-300.4, -525],
  [-295.9, -527.3],
  [-287.9, -529],
  [-280.2, -532.7],
  [-273.6, -538.1],
  [-266.7, -547.2],
  [-259.7, -553.3],
  [-252.3, -558.2],
  [-246.3, -562.7],
  [-241.6, -570],
  [-236.6, -575],
  [-235.3, -580.1],
  [-231.8, -585],
  [-226.2, -591.9],
  [-222.4, -597.2],
  [-219.7, -601.9],
]
export const brookHalf = 1.35
/** Where the dirt path w1564060128 and the footbridge w1564060096 cross. */
export const crossings: Vec2[] = [
  [-253.1, -557.7],
  [-245, -564.7],
]
/** The brook without those two, so that a walker can still cross there. */
export const reaches: Vec2[][] = [
  [...brook.slice(0, 10), [-254.45, -556.8]],
  [[-251.6, -558.75], brook[11], [-245.9, -563.3]],
  [[-244.15, -566], ...brook.slice(12)],
]

/** Gravel paths beside New Court and the brook, wider in the photographs than on the map. */
export const gravel: { line: Vec2[]; half: number }[] = [
  {
    line: [
      [-292, -502.6],
      [-265.7, -542.1],
      [-235.4, -567.3],
      [-228.5, -570.3],
      [-221.2, -571.9],
      [-214, -571.1],
    ],
    half: 1.45,
  },
  {
    line: [
      [-229.9, -513.4],
      [-215.7, -565.5],
    ],
    half: 1.65,
  },
]
/** Bed between the gravel and the west front of New Court. */
export const roseBed: Vec2[] = [
  [-227.4, -516.05],
  [-215.4, -560.05],
  [-211.8, -560.3],
  [-216.8, -541.7],
  [-218.4, -542.1],
  [-225.1, -517.4],
]
/** Evergreens in the angle of the two gravel paths: position and size. */
export const shrubs: [at: Vec2, size: number, tint: string][] = [
  [[-218.9, -567], 1.8, '#4f6d38'],
  [[-220.8, -566.7], 2, '#5b7a3c'],
  [[-222.8, -566.4], 2.1, '#7f8a3f'],
  [[-224.7, -565.9], 1.8, '#4c6a3b'],
  [[-219.8, -565.1], 1.9, '#567440'],
  [[-221.9, -564.7], 1.8, '#4a6636'],
  [[-231.4, -572.7], 1.1, '#6c8350'],
  [[-214.6, -556.9], 2, '#466339'],
  [[-215.3, -554.4], 1.6, '#5c7b41'],
]

/** Dark edging that holds the ground along the foot of the stair tower. */
export const edging: Vec2[] = [
  [31.5, -7.25],
  [27.2, -7.3],
].map((p) => toMap(p as Vec2))

export default {
  bounds: [-308, -604, -185, -500],
  ways: ['w23659277', 'w158932464'],
  walls: [
    ...reaches.map((line, i): Wall => ['brook-' + i, line, 2 * brookHalf, 0.45]),
    ['edging', edging, 0.1, 0.32],
  ],
  solids: [
    ...fisherSolids,
    // Leaves stand out all round the thick part of each shrub.
    ...shrubs.map(([[x, z], size], i): Solid => {
      const r = 0.42 * size
      return [
        'shrub-' + i,
        [
          [x - r, z - r],
          [x + r, z - r],
          [x + r, z + r],
          [x - r, z + r],
        ],
        0.95 * size,
      ]
    }),
  ],
  // Crowns in the 2019 survey, with each stem set beside the water. The kinds are not known.
  trees: [
    [-256.6, -552.9, 14.5, 8],
    [-247, -540.5, 13.5, 7.5],
    [-298, -522.6, 14.5, 7.5],
    [-287.2, -532.4, 11.5, 6.5],
    [-293.8, -512.2, 13, 7.5],
  ],
} satisfies PlacePlan
