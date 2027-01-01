import type { Vec2 } from '../../../../geo'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B661, Lammas Land. Both pitches use the southwest fence corner
// as origin, with +X along the short southern side and -Z to the north.
type Solid = NonNullable<PlacePlan['solids']>[number]
type Seat = [point: Vec2, yaw: number]

// Newnham Bowls Club w31875113. The gate posts and timber store are in
// both views. Leave the west leaf folded back and the smaller gate open.
// https://www.geograph.org.uk/photo/6554313 (John Sutton, 29 July 2020)
// https://www.geograph.org.uk/photo/7559611 (Mr Ignavy, 1 August 2023)
export const yaw = Math.atan2(2.13, 41.94)
export const bowl = frameAt([-272, 768.86], yaw)
export const mesh = [
  [bowl(6.92, 0), bowl(3.46, 0), bowl(0, 0), bowl(0, -38.17)],
  [bowl(0, -40.13), bowl(18.88, -40.13)],
  [bowl(25.32, -40.13), bowl(42, -40.13), bowl(42, 0), bowl(10.74, 0)],
]
export const leaves: Vec2[][] = [
  [bowl(6.92, 0), bowl(6.78, -1.831)],
  [bowl(8.9, 0), bowl(10.74, 0)],
]
// The pale gate in the far corner folds along the existing western
// fence, clear of the opening. The shrub banks lie behind the wire.
export const returnGate = [bowl(0.047, -36.34), bowl(0.047, -38.15)]
export const screens: [line: Vec2[], depth: number, height: number][] = [
  [[bowl(-0.98, -15.32), bowl(-1.13, -22.09), bowl(-0.97, -30.4)], 1.18, 1.17],
  [[bowl(1.88, -41.02), bowl(3.88, -41.07)], 1.06, 1.38],
  [[bowl(8.45, -41.35), bowl(13.62, -41.49), bowl(17.97, -41.1)], 1.39, 2.13],
  [[bowl(18.17, -44.26), bowl(21.73, -44.5), bowl(24.51, -44.14)], 1.88, 2.72],
  [[bowl(26.92, -41.42), bowl(28.94, -41.12)], 1.23, 1.53],
  [[bowl(36.1, -41.24), bowl(42.51, -41.55)], 1.51, 1.38],
]
export const store = bowl(22.1, -40.85)
export const barrel = bowl(4.51, -39.26)

// Tennis w3997810 and fence w430861986. The 2008 bench view predates
// the resurfacing. Keep the newer w504570312 ramp free across its full
// width and use the current shared markings. Colours are estimates.
// https://www.geograph.org.uk/photo/782952 (Sebastian Ballard, 10 April 2008)
// https://www.cambridge.gov.uk/tennis-and-pickleball-courts
// https://oc2.greatercambridgeplanning.org/download/attachment/30371#page=36
export const skew = Math.atan2(-1.03, 17.06)
export const court = frameAt([-300.33, 710.44], skew)
export const courtWire = [
  court(3.1, 0),
  court(0, 0),
  court(0, -36.44),
  court(17.09, -36.44),
  court(17.09, 0),
  court(5.78, 0),
]
export const tape = [court(2.145, -18.22), court(14.945, -18.22)]
export const seats: Seat[] = [
  [bowl(0.76, -20.4), yaw + Math.PI / 2],
  [bowl(0.76, -25.4), yaw + Math.PI / 2],
  [bowl(14.28, -39.26), yaw],
  [bowl(31.84, -39.26), yaw],
  [court(5.3, 5.51), skew],
]
export const planting: [Vec2, number][] = [
  [bowl(-5.84, -12.1), 2.26],
  [bowl(-4.31, -12.67), 2.39],
  [bowl(-2.93, -11.7), 2.23],
  [bowl(-1.61, -11.97), 2.287],
  [bowl(-5.44, -8.7), 1.87],
  [court(1.1, 5.38), 1.594],
  [court(2.594, 5.417), 1.427],
  [court(3.697, 5.312), 1.328],
  [court(7.244, 5.347), 1.511],
  [court(8.488, 5.416), 1.643],
  [court(10.03, 5.131), 1.589],
  [court(11.684, 4.816), 1.458],
]

export default {
  bounds: [-302, 673, -229, 771],
  walls: [
    ...mesh.map((line, i): [string, Vec2[], number, number] => ['bowls-' + i, line, 0.061, 1.47]),
    ['west-leaf', leaves[0], 0.085, 1.438],
    ['east-leaf', leaves[1], 0.085, 1.438],
    ...screens.map(([line, depth, height], i): NonNullable<PlacePlan['walls']>[number] => [
      'screen-' + i,
      line,
      depth,
      height,
    ]),
    ['court', courtWire, 0.079, 2.821],
    ['net', tape, 0.058, 1.028],
  ],
  solids: [
    ['store', boxAt(store, yaw, 6.44, 3.14), 2.466],
    ['barrel', boxAt(barrel, yaw, 0.89, 0.79), 1.26],
    ...seats.map(([p, a], i): Solid => ['seat-' + i, boxAt(p, a, 1.86, 0.616), 0.918]),
    ...planting.map(
      ([p, h], i): Solid => ['bush-' + i, boxAt(p, i < 5 ? yaw : skew, 0.72 * h, 0.64 * h), 0.92 * h]
    ),
  ],
  // TL4055 first returns. Pull overhanging crowns back to the sides
  // of the court, the ramp and the paths w45578273 and w4679008.
  // The council identifies tree 104 west of the green as goat willow.
  // https://www.cambridge.gov.uk/media/ycwdwcib/works-order-item-2403-combined.pdf#page=7
  trees: [
    [-303.041, 679.962, 18.03, 10.736],
    [-302.721, 693.418, 15.98, 9.26],
    [-302.253, 708.379, 16.24, 9.71],
    [-295.208, 672.573, 7.37, 6.38],
    [-292.863, 667.085, 13.18, 6.28],
    [-280.041, 673.941, 16.79, 10.3],
    [-276.509, 683.12, 14.63, 10.88],
    [-277.77, 692.086, 9.97, 8.41],
    [-278.119, 704.08, 11.86, 8.44],
    [-299.434, 714.524, 4.53, 3.55],
    [-291.69, 714.826, 4.51, 3.38],
    [-287.371, 715.379, 13.54, 7.84],
    [-287.755, 725.806, 8.82, 8.21],
    [-280.642, 722.012, 13.76, 10.37],
    [-269.618, 721.333, 17.68, 10.34],
    [-262.68, 723.535, 17.21, 9.05],
    [-244.224, 708.067, 17.04, 11.36],
    [-232.317, 711.415, 12.11, 7.92],
    [-257.683, 723.681, 16.75, 10.09],
    [-250.483, 716.888, 13.46, 9.44],
    [-240.604, 721.177, 9.37, 6.18],
    [-231.579, 720.439, 17.42, 10.3],
    [-221.817, 728.726, 9.14, 7.98],
    [-219.081, 737.808, 17.66, 9.06],
    [-218.459, 750.83, 21.39, 10.67],
    [-223.719, 759.68, 8.44, 5.41],
    [-220.157, 774.788, 12.21, 7.65],
    [-249.196, 775.163, 5.92, 4.65],
    [-276.848, 729.125, 9.86, 7.51, 'Salix'],
    [-277.051, 736.121, 9.31, 8.0],
    [-286.105, 737.858, 11.34, 9.9],
    [-284.513, 751.909, 16.13, 11.34],
    [-282.98, 767.958, 13.32, 7.96],
  ],
} satisfies PlacePlan
