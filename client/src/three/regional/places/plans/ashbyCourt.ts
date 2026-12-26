import type { Vec2 } from '../../../../geo'
import { onForbes } from '../../ashbyPlan'
import { plantsIn, shrubSize } from '../../ashbyPlanting'
import type { PlacePlan } from '../../places'
import { solidShrub } from '../../solidSpans'

// The walls, railings, gate, seats and tubs stand in ../../ashbyPlan.ts.

/** The middle lawn. It follows the map, w139286036. */
export const lawn: Vec2[] = [
  [-568, -114.6],
  [-567.5, -113.5],
  [-566.5, -113],
  [-551.2, -113.3],
  [-550.1, -114.1],
  [-549.5, -115.3],
  [-549.9, -129],
  [-550.6, -130.2],
  [-552.4, -130.6],
  [-566, -130.5],
  [-567.4, -130.1],
  [-568.2, -129.2],
]
/** Planted beds, also from the map. The last two lie beside the pavilions. */
export const beds: Record<string, Vec2[]> = {
  // w139286048 and w139286049, in front of the north range.
  northWest: [
    [-568.1, -133.9],
    [-567.4, -133],
    [-566.2, -132.6],
    [-558.8, -132.7],
    [-558, -133.4],
    [-557.8, -138.05],
    [-568.1, -137.95],
  ],
  northEast: [
    [-555.7, -134.7],
    [-555.5, -133.6],
    [-554.6, -132.9],
    [-551.1, -133],
    [-549.9, -133.5],
    [-549.4, -134.5],
    [-549.5, -138.1],
    [-555.8, -138.05],
  ],
  // w139286050 and w139286052, in front of the south range.
  southWest: [
    [-567.6, -104.65],
    [-557.6, -104.65],
    [-557.7, -108.9],
    [-558.4, -110.5],
    [-560.1, -111],
    [-565.6, -111.1],
    [-567.1, -110.4],
    [-567.7, -109],
  ],
  southEast: [
    [-555.3, -104.7],
    [-548.9, -104.7],
    [-549, -109.3],
    [-549.6, -110.5],
    [-551.1, -111],
    [-553.8, -111],
    [-554.9, -110.2],
    [-555.4, -108.8],
  ],
  // w139286044 and w139286045.
  gateNorth: [
    [-575.85, -125.4],
    [-571.3, -125.7],
    [-570.9, -126.8],
    [-571, -134.8],
    [-575.95, -134.85],
  ],
  gateSouth: [
    [-575.85, -106.25],
    [-570.2, -106.3],
    [-570.4, -115.3],
    [-571, -116.7],
    [-573.3, -117.3],
    [-576.2, -117.15],
  ],
}
/** Planted corners between the library and the two ranges, below the court walls. */
export const corners: Record<string, Vec2[]> = {
  north: [onForbes(0.4, -12.6), onForbes(5.9, -12.6), [-541.75, -138.2], [-547, -138.15]],
  south: [onForbes(0.4, 12.6), [-546.2, -104.75], [-537.3, -104.75], onForbes(9.7, 12.6)],
}

/** The plants of each bed and corner, row by row. */
export const planted = [...Object.values(beds), ...Object.values(corners)].map((ring, i) =>
  plantsIn(ring, 14 + 11 * i)
)

/** The way in from the drive, between the two verges. */
export const apron: Vec2[] = [
  [-582.7, -125.35],
  [-589.2, -125.65],
  [-591.4, -126.6],
  [-594.75, -128.4],
  [-594.6, -114.2],
  [-591.4, -116],
  [-589.2, -116.95],
  [-582.35, -117.05],
]
/** Birches in front of the arcade, in metres south of its middle. */
const birches: PlacePlan['trees'] = [
  [-6.2, 6.8, 2.2],
  [4.2, 6.2, 2.1],
  [7.8, 6.5, 2.3],
].map(([z, height, crown]) => [...onForbes(-2.6, z), height, crown, 'Betula'])

export default {
  bounds: [-596, -139, -536, -104],
  ways: [
    'w99120416',
    'w99120419',
    'w99120421',
    'w99120423',
    'w99120426',
    'w139286003',
    'w139286005',
    'w139286012',
  ],
  // The escape stair of the library climbs above its yard.
  closed: ['w139286012'],
  trees: [
    ...birches,
    // The paperbark maple in the north-west bed and the pair outside the gate.
    [-565.9, -135.2, 4.6, 3.4, 'Acer'],
    [-589.4, -128.6, 7.4, 5.6],
    [-588.9, -113.9, 7.2, 5.4],
  ],
  solids: planted
    .flat(2)
    .filter(({ kind }) => kind === 'shrub')
    .flatMap((plant, i) => {
      const size = shrubSize(plant)
      return solidShrub('shrub-' + i, plant.at, 1.2 * size, 0.95 * size)
    })
    .map(({ id, points, height }): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      id,
      points as [Vec2, Vec2, Vec2, Vec2],
      height,
    ]),
} satisfies PlacePlan
