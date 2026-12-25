import type { Vec2 } from '../../../../geo'
import { frameAt } from '../../solidSpans'
import type { PlacePlan } from '../../places'
import type { ParkedCar } from './libraryApproach'

// The garden of Clare Memorial Court towards Queen's Road: the trees, the posts
// and cars along the drive and the belt of the Fellows' Garden of King's south
// of it. Stems, heights and crowns are from the Environment Agency 1 m survey.
// East of about x -445 the ground belongs to the central map, which has its
// own trees. The painter ../memorialGarden.ts names the photographs.

/** The weeping tree on the south lawn, in the view of 7 September 2013. */
export const weeping = { at: [-462.7, -104.5] as Vec2, height: 4, crown: 5.6 }

/** North edge of the drive. Cars stand with one end on it. */
const edge = (x: number) => -128.8 - ((x + 474.7) * 1) / 41.9
// The view of 4 October 2016 has a row of cars here. Their number, paint and direction are illustrative.
export const cars: ParkedCar[] = (
  [
    [-468.4, 2, 0],
    [-465.7, 4, Math.PI],
    [-462.9, 1, 0],
    [-460.2, 5, Math.PI],
    [-457.4, 4, 0],
    [-451.8, 0, 0],
  ] as const
).map(([x, paint, yaw]) => ({
  centre: [x, edge(x) + 2.05],
  yaw,
  paint,
  scale: 1 - (paint % 3) * 0.058,
  height: paint % 2 ? 1.05 : 0.982,
}))

/** Rope on thin posts beside the south edge of the drive. */
export const rope: { line: [Vec2, Vec2]; n: number } = {
  line: [
    [-471.6, -117.35],
    [-446.6, -118.05],
  ],
  n: 13,
}

/** Shrubs along the railing towards the garden of King's. */
export const belt: Vec2[] = [
  [-450.5, -66.2],
  [-486, -65.7],
  [-520.6, -65.5],
]

export default {
  bounds: [-523, -131, -445, -63],
  trees: [
    // A tall conifer on the north lawn and a dark cypress on the south one.
    [-471, -140, 24.8, 10.4, 'Taxus'],
    [-471, -88, 15.9, 9.2, 'Taxus'],
    // Beside the service drive.
    [-471.8, -75.6, 14.2, 8.4],
    [-478.8, -76.2, 9.1, 7],
    [-461.6, -75.6, 8.4, 6.2],
    [-454.2, -84.4, 6.9, 5.8],
    // North-east corner.
    [-449.6, -148.2, 14.6, 10],
    [-457, -162.8, 11.1, 8.4],
    [-450.6, -159.6, 9.5, 7.6],
    // Fellows' Garden of King's College, south of the railing.
    [-479, -57.4, 14.3, 8.4],
    [-487, -62.4, 12.3, 7.6],
    [-506, -59, 12.9, 8.2],
    [-471.6, -61.8, 11.4, 7.2],
    [-511.8, -63.2, 10.7, 6.4],
    [-462, -60.4, 10.7, 7],
    [-497.4, -63.2, 9.1, 6.4],
    [-454.6, -63.8, 9.5, 6.6],
    [-519.2, -59.8, 8.7, 6],
  ],
  walls: [
    ['belt', belt, 1.3, 2],
    ['rope', rope.line, 0.1, 0.8],
  ],
  solids: [
    ...cars.map(({ centre, yaw, scale }, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => {
      const at = frameAt(centre, yaw),
        [w, l] = [0.905, 2.2 * scale]
      return ['car-' + i, [at(-w, -l), at(w, -l), at(w, l), at(-w, l)], 1.4]
    }),
    [
      'weeping-tree',
      [
        [weeping.at[0] - 1.9, weeping.at[1] - 1.9],
        [weeping.at[0] + 1.9, weeping.at[1] - 1.9],
        [weeping.at[0] + 1.9, weeping.at[1] + 1.9],
        [weeping.at[0] - 1.9, weeping.at[1] + 1.9],
      ],
      2.6,
    ],
  ],
} satisfies PlacePlan
