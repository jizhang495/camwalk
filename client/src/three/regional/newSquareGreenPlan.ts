import type { Vec2 } from '../../geo'
import { terraceAt } from './newSquarePlan'

// The green of New Square and its lime avenue. Seen in:
//   https://www.geograph.org.uk/photo/5365147, posts with one rail, a gap in them, setts at the
//     kerb, the tall lantern with a bin and two benches before the north terrace
//   https://www.geograph.org.uk/photo/8438686 (autumn 2025 or earlier), the same lantern, bin and benches
//   https://www.geograph.org.uk/photo/5612163, a bench, two bins and a lantern on the crossing paths
//   https://www.geograph.org.uk/photo/5941808 (28 May 2018), two grey columns before Nos 36 to 48
// The trees stand where the 2022 height survey has them, with its heights. Old photographs and
// the shape of the crowns make the avenue limes. The young trees along the north side are of
// unknown kind. The places of the lanterns, benches and bins are read from those views to about
// three metres.
export const rails: Vec2[][] = [
  // Along the road of the north terrace, open at both paths.
  [[676.3, -329.25], [712, -318.15], [750.2, -306.3]],
  [[754.6, -304.95], [793.4, -292.9]],
  // Along Emmanuel Road, with the gap that the photograph shows near the corner.
  [[675.1, -327.4], [671.2, -316.2], [664.6, -300.6]],
  [[663.4, -297.7], [648, -260.9]],
] // prettier-ignore
/** Timber pole on the edge of the lawn before the pediment, in https://www.geograph.org.uk/photo/5337088 and 6955837. The wires are estimates. */
export const pole = {
  at: [762.9, -301.7] as Vec2,
  high: 8.6,
  ends: [30.8, 36.9, 46.2, 52.3, 58.5, 64.6].map((u): [number, number, number] => {
    const [x, z] = terraceAt(u, 0.2)
    return [x, 6, z]
  }),
}
export const lanterns: { at: Vec2; yaw: number; high: number }[] = [
  { at: [756.4, -286.1], yaw: 0.4, high: 6.4 },
  { at: [706.4, -276.4], yaw: 0.4, high: 6.4 },
]
export const benches: { at: Vec2; yaw: number }[] = [
  { at: [762.6, -286.6], yaw: 0.21 },
  { at: [768.4, -287.9], yaw: 0.21 },
  { at: [748.2, -283.3], yaw: 0.21 },
]
export const litterBins: { at: Vec2; yaw: number }[] = [
  { at: [754.7, -285.7], yaw: 0.21 },
  { at: [753.9, -285.55], yaw: 0.21 },
]
export const columns: { at: Vec2; yaw: number }[] = [
  { at: [757.1, -310.65], yaw: -0.29 },
  { at: [784.2, -302.3], yaw: -0.06 },
]
export const trees: [x: number, z: number, height: number, crown: number, genus?: string][] = [
  [663.6, -267.2, 15, 8.5, 'Tilia'],
  [651.6, -262, 14, 8, 'Tilia'],
  [679.9, -267.4, 17, 9, 'Tilia'],
  [677.8, -272.6, 15, 8, 'Tilia'],
  [694, -276, 15.6, 9, 'Tilia'],
  [713.2, -265.4, 12.5, 8, 'Tilia'],
  [720.8, -268.4, 16, 9, 'Tilia'],
  [719.8, -277.2, 16.6, 9, 'Tilia'],
  [730, -279.4, 10, 7, 'Tilia'],
  [744.4, -284.6, 13.5, 8.5, 'Tilia'],
  [746, -274.6, 19, 10, 'Tilia'],
  [752.4, -288, 15.9, 8.5, 'Tilia'],
  [757.2, -276.6, 13, 8.5, 'Tilia'],
  [771.2, -281.6, 16.7, 10, 'Tilia'],
  [771.4, -291.8, 7.9, 5.5, 'Tilia'],
  [786.3, -287.2, 14.5, 8.5, 'Tilia'],
  [796.6, -289.2, 16.8, 9, 'Tilia'],
  [797.2, -274.4, 11, 7.5, 'Tilia'],
  [781, -239.4, 8.7, 5.5],
  [684.5, -323.4, 5.4, 3.2],
  [692.4, -320.3, 4.6, 3],
  [698.6, -319, 5.7, 3.2],
  [706.1, -316.5, 5, 3],
  [711.5, -314.6, 6.5, 3.6],
  [677.6, -325, 4, 2.6],
  [672.6, -308.4, 7.2, 3.6],
]
