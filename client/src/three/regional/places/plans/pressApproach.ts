import type { Vec2 } from '../../../../geo'
import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The University Press drive looking south, Mr Ignavy, 17 April 2022.
// https://www.geograph.org.uk/photo/7164557
// Metres from vertex 3 of w4040831, with the parking on the right.
export const drive = ruler([
  [936.2, 1760.7],
  [941.8, 1804.2],
  [946.3, 1827.9],
  [949.5, 1851.6],
  [954.9, 1884.9],
])
const { at } = drive
export const lamps = [at(50.8, 4.15), at(48.6, 11.9)]
export const posts = [at(39.4, -11.65), at(39.4, -10.3), at(50.8, 8.2), at(49.4, 10.8), at(49.4, 12.7)]
export const marker = at(40.65, 5.94)
export const gate = at(50.8, 5.72),
  north = drive.yaw(50.8) - Math.PI / 2
// Short return beside the car park, beyond the one-way drive. The arm
// points west across the parking lane, not across either mapped way.
const arm = at(50.8, 6.9)
export const beds: Vec2[][] = [
  [at(40.55, -6.68), at(44, -6.45), at(59.4, -6.4)],
  [at(62.6, -6.4), at(68, -6.4), at(78.5, -6.55)],
]
export const bedWidth = 5.4

export default {
  bounds: [925, 1770, 959, 1873],
  ways: ['w4040831', 'w4040832'],
  walls: beds.map((line, i): [string, Vec2[], number, number] => [`bed-${i}`, line, bedWidth, 0.55]),
  solids: [
    ...solids.posts('lamp', lamps, 0.18, 5.1),
    ...solids.posts('bollard', posts, 0.12, 0.8),
    ...solids.posts('marker', [marker], 0.18, 0.94),
    ['barrier', boxAt(gate, north, 0.48, 0.43), 1.06],
    ['arm', boxAt(arm, north, 2.36, 0.09), 1],
  ],
  // EA 1 m first returns put the row 7–9 m east of the drive. The
  // sparse young crowns near the crossing have only 1–3 m returns.
  // Use their apparent heights against the spandrels in the photograph.
  // The last four follow measured peaks of 5.27, 5.09, 4.59 and 3.42 m.
  trees: [
    [950.2, 1804.7, 5.9, 3.5],
    [951.8, 1813.7, 6.2, 3.2],
    [953.6, 1819.7, 5.9, 3.3],
    [954.2, 1833.7, 4.8, 3.2],
    [955.9, 1841.8, 5.3, 3.4],
    [956.8, 1846.8, 5.1, 3.4],
    [958.5, 1855.9, 4.6, 3],
    [960.2, 1866.9, 3.4, 2.4],
    // Separate crown on the Printing House side, between w160916816
    // and w160916824. EA peak 9.36 m, spread estimated from the photo.
    [933.4, 1859.15, 9.36, 8.2],
  ],
} satisfies PlacePlan
