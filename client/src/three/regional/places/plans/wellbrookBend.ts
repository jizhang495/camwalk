import type { Vec2 } from '../../../../geo'
import { boundarySpan } from '../../boundarySpan'
import type { PlacePlan } from '../../places'

// Wellbrook Way, w679235532. The 11 December 2019 EA 1 m returns show three
// groups of low objects behind the footway and a belt of taller crowns.
// Google Street View, November 2022, confirms parking and low brick walls.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=JXhgq6tRL6SOK1IbkviuNQ&heading=313.01&pitch=-6.30&fov=90
// Walls, hedge profile and stems are estimates. Set the small entrance tree
// back into the strip between the paths of w925188067 and w925188068.
const walls: NonNullable<PlacePlan['walls']> = [
  [
    'hedge',
    [
      [-1711.76, -2710.91],
      [-1705.95, -2706.62],
      [-1705.32, -2705.93],
      [-1700.8, -2698.03],
      [-1694.46, -2692.08],
      [-1692.81, -2690.5],
      [-1692.64, -2689.06],
      [-1693.43, -2686.17],
      [-1694.57, -2683.71],
    ],
    0.92,
    1.64,
  ],
  [
    'gable',
    [
      [-1715.78, -2706.7],
      [-1713.15, -2709.68],
    ],
    0.28,
    0.84,
  ],
  [
    'drive',
    [
      [-1721.41, -2698.41],
      [-1720.6, -2697.81],
      [-1721.19, -2697.04],
    ],
    0.28,
    0.57,
  ],
  [
    'west',
    [
      [-1712.62, -2687.51],
      [-1710.35, -2685.39],
    ],
    0.28,
    0.57,
  ],
  [
    'east',
    [
      [-1708.82, -2683.96],
      [-1707.12, -2682.38],
    ],
    0.28,
    0.57,
  ],
]

// Tail and nose of each illustrative car. All three sit on the level part
// of the apron, beyond the short fall from the raised pavement.
function bay(a: Vec2, b: Vec2, paint: number) {
  const { centre, yaw, points } = boundarySpan(a, b, 1.81)
  return { centre, yaw: yaw + Math.PI / 2, paint, points: points as [Vec2, Vec2, Vec2, Vec2] }
}
export const cars = [
  bay([-1713.27, -2704.68], [-1710.65, -2708.21], 4),
  bay([-1703.85, -2700.53], [-1707.65, -2698.31], 3),
  bay([-1700.28, -2689.59], [-1697.28, -2692.81], 2),
]

export default {
  bounds: [-1722, -2712, -1691, -2682],
  walls,
  solids: cars.map(({ points }, i): NonNullable<PlacePlan['solids']>[number] => ['car-' + i, points, 1.465]),
  trees: [
    [-1706.1, -2712.2, 6.2, 4.1],
    [-1698.3, -2705, 8.6, 5.4],
    [-1694.5, -2696.8, 7.3, 4.8],
    [-1688.7, -2689.7, 7.3, 4.7],
    [-1716.74, -2691.98, 3.2, 1.2],
  ],
} satisfies PlacePlan
