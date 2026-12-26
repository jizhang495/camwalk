import type { PlacePlan } from '../../places'
import { trunks } from '../../yorkPlanting'

// Trees and shrubs in the back gardens west of Ainsworth Street and north of Stone Street.
//
// Places and heights are read from the Environment Agency 1 m height survey of 11 December 2019
// and moved 1 to 2.5 m west with the mapped houses, which stand that far from the surveyed ones. What
// grows there is not known. The boards round each garden are the `yard` of its home in the
// street files.

/** Map X/Z and height in metres. */
export const shrubs: [x: number, z: number, high: number][] = [
  [1650.5, 201.5, 4.2],
  [1654, 191.5, 3.6],
  [1653.5, 176.5, 3.1],
  [1659.5, 164.5, 3.0],
  [1658, 192.5, 3.0],
  [1652.5, 204.5, 3.0],
  [1651, 155.5, 2.3],
  [1657.5, 199.5, 2.3],
  [1644, 272.5, 4.2],
  [1644, 275.5, 3.4],
  [1647.5, 282.5, 3.1],
  [1635, 285, 3.1],
  [1638.5, 280.5, 3.1],
  [1635.5, 282, 3.0],
  [1648, 278.5, 2.7],
  [1648, 244.5, 2.5],
  [1649, 266, 2.3],
  [1658.5, 65.5, 3.9],
  [1663, 86.5, 2.5],
  [1662, 77, 2.4],
  [1660.5, 68, 2.1],
  [1779, 88, 3.7],
  [1784, 89, 3.6],
  [1778, 84, 3.0],
  [1787, 82, 2.9],
  [1778, 81, 2.7],
  [1759, 79.5, 2.5],
  [1756, 78, 2.4],
]

export default {
  bounds: [1632, 63, 1789, 287],
  trees: [
    [1653, 160.5, 9.0, 4.9],
    [1651, 185.5, 4.6, 2.6],
    [1637, 275, 12.5, 6.9],
    [1661.5, 97.5, 7.2, 4.0],
    [1654, 119.5, 4.7, 2.6],
    [1659.5, 105.5, 4.4, 2.6],
    [1781.5, 83.5, 4.4, 2.6],
  ],
  solids: trunks(shrubs.map(([x, z, high]) => [x, z, high, ''])),
} satisfies PlacePlan
