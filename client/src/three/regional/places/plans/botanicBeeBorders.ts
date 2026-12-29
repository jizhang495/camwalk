import type { PlacePlan } from '../../places'

// Bee Borders w375947635, south of Lynch Walk. The EA 1 m survey of 11 December
// 2019 shows two overlapping crowns, 5.86 m at (598.18,1080.88) and 8.46 m
// at (602.18,1080.99). Estimate the four stems and intervening heights from
// Jim Osley's view across the Main Lawn, 18 July 2020, Geograph 6543724.
export const palms: [x: number, z: number, height: number][] = [
  [598.4, 1081, 5.9],
  [599.8, 1081.3, 5.5],
  [600.82, 1081.5, 6.8],
  [601.98, 1082.38, 8.45],
]

// The botanicWest painter supplies fan crowns instead of the usual tree canopy.
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  solids: palms.map(
    ([x, z], i): Solid => [
      'palm-' + i,
      [
        [x - 0.18, z - 0.18],
        [x + 0.18, z - 0.18],
        [x + 0.18, z + 0.18],
        [x - 0.18, z + 0.18],
      ],
      3,
    ]
  ),
} satisfies PlacePlan
