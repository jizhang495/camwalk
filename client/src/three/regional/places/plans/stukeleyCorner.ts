import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// No. 1 Stukeley Close. Take measurements in the frame of the east
// entrance. Positive d runs through the house into the rear garden.
const wall = ruler([
  [-1336.4, 575],
  [-1335, 567.4],
])
export const yaw = wall.yaw(0)
export const at = (u: number, d: number) => wall.at(u, -d)
export const seat = at(4.768, 13.904),
  seatEnd = at(6.114, 12.881)
export const table = at(4.276, 12.754),
  shade = at(2.612, 14.477),
  chair = at(2.94, 16.864)
export const store = at(8.994, 0.109)

export default {
  bounds: [-1361.72, 555.41, -1318.02, 612.81],
  homes: ['w176178449'],
  // The old through line ran across the lawn and the solid cart lodge.
  // The two ends are still private and both open onto their original roads.
  ways: ['w433457229'],
  walls: [
    [
      'gough',
      [
        at(-4.534, -11.849),
        at(-8.804, -11.946),
        at(-8.918, -13.106),
        at(-8.573, -13.709),
        at(11.551, -13.889),
        at(14.595, -13.854),
        at(14.584, -8.38),
      ],
      0.542,
      2.633,
    ],
    [
      'close',
      [at(14.59, -3.631), at(14.717, -0.793), at(13.478, 2.985), at(12.824, 8.793), at(11.114, 19.525)],
      0.636,
      2.063,
    ],
    ['side', [at(-6.625, 0.466), at(-6.196, 7.735), at(-6.355, 18.697), at(-5.427, 21.916)], 0.538, 2.274],
    ['gate', [at(10.115, 2.982), at(13.438, 3.24)], 0.116, 1.898],
  ],
  solids: [
    ['shed', boxAt(store, yaw, 2.259, 1.675), 2.364],
    ['bay', [at(-4.72, 10.512), at(-3.019, 11.718), at(-0.864, 11.718), at(0.111, 10.512)], 2.569],
    ['sofa', boxAt(seat, yaw, 2.971, 0.843), 0.829],
    ['sofa-end', boxAt(seatEnd, yaw - Math.PI / 2, 1.638, 0.821), 0.829],
    ['table', boxAt(table, yaw, 1.413, 0.789), 0.406],
    ['parasol', boxAt(shade, yaw, 0.625, 0.616), 2.526],
    ['seat', boxAt(chair, yaw, 1.416, 1.263), 1.918],
  ],
  trees: [
    [...at(-6.397, -12.582), 7.221, 4.731],
    [...at(9.838, 17.619), 9.876, 6.245],
    [...at(8.062, 20.728), 7.219, 5.637],
  ],
} satisfies PlacePlan
