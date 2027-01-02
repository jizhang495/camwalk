import type { Vec2 } from '../../../../geo'
import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Metres towards town from the parallel crossing at Oxford Road, then
// towards the college. Follow Huntingdon Road as far as Westfield Road.
const street = ruler([
  [-946.9, -1513.7],
  [-938.1, -1507.1],
  [-894, -1472.7],
  [-885.4, -1465.6],
  [-863.8, -1448.6],
  [-825.2, -1415.9],
  [-789.6, -1385.2],
  [-764.1, -1362.2],
])
export const at = (s: number, r: number) => street.at(s + 11, r)
export const yaw = (s: number) => street.yaw(s + 11)
export const westfield = street.long - 11
export const refuge = [-3.4, 3.55]
export const outside = [at(-3.32, -5.75), at(3.48, 5.74)]
export const lamps = [at(-2.4, 9.25), at(0.6, -9.28), at(35.1, 9.34), at(39.3, -9.45)]
export const markers = [at(19.5, 4.79), at(5.32, -6.24)]
export const directions = at(4.55, 9.36)
export const seat = at(-0.93, -9.29)
export const green = at(-2.86, -9.33)
export const grey = at(3.42, -9.51)

// The clipped college edge follows the mapped path to the entrance drive
// w4938257. Height and canopy estimates from the crossing photographs and
// the EA 1 m last-return surface in TL4055, local flight date unknown.
// Use the copper beech form for the dark red crown over the garden gate.
// Tree species are approximations.
export const college = [at(-11, 10.2), at(0, 10.41), at(27, 10.82), at(56, 10.62), at(91, 10.03)]
// Stop before the gate piers and tiled path to 130 Huntingdon Road.
export const garden = [at(-3.7, -10.38), at(1.6, -10.35), at(3.61, -10.38)]
const tree = (
  s: number,
  r: number,
  h: number,
  d: number,
  genus?: string
): [number, number, number, number, string?] => [...at(s, r), h, d, genus]

export default {
  bounds: [-956, -1520, -764, -1361],
  ways: ['w1032682158', 'w1032682162', 'w1434602140', 'w1032682161'],
  unraised: ['w1032682158', 'w1032682162'],
  walls: [
    ['college', college, 0.91, 2.07],
    ['garden', garden, 0.83, 1.47],
  ],
  solids: [
    ...refuge.map((s, i): [string, ReturnType<typeof boxAt>, number] => [
      'refuge-' + i,
      boxAt(at(s + Math.sign(s) * 0.39, 0), yaw(s), 1.28, 0.5),
      3.1,
    ]),
    ...solids.posts('beacon', outside, 0.13, 3.1),
    ...solids.posts('lamp', lamps, 0.17, 9.6),
    ...solids.posts('shared-use', markers, 0.15, 0.96),
    ...solids.posts('directions', [directions], 0.08, 2.8),
    ['seat', boxAt(seat, yaw(0), 1.81, 0.52), 0.85],
    ['green', boxAt(green, yaw(-3), 1.46, 0.55), 1.12],
    ['grey', boxAt(grey, yaw(4), 0.43, 0.28), 0.87],
  ],
  trees: [
    tree(-0.23, -13.31, 6.84, 6.32, 'Quercus ilex'),
    tree(2.35, -14.33, 7.75, 6.8),
    tree(8.87, -16.85, 9.32, 9.6, 'Fagus sylvatica Purpurea'),
    tree(12.34, -12.41, 5.69, 4.91, 'Taxus'),
    tree(20.66, -14.42, 6.3, 4.9),
    tree(30.32, -12.52, 8.21, 6.15),
    tree(-6.85, 16.5, 9.3, 9.42, 'Quercus ilex'),
    tree(6.86, 17.13, 10.84, 10.65),
    tree(12.66, 17.4, 8.82, 8.32, 'Quercus ilex'),
    tree(49.8, 17.21, 8.42, 7.2),
    tree(57.17, 17.45, 7.61, 7.12),
  ],
} satisfies PlacePlan
