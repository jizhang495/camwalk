import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, plot } from '../../yardPlan'

// John Sutton, 11 October 2017, https://www.geograph.org.uk/photo/5566334
// Front of 81 (w430376604), north to south. Estimate the line of bins
// 70 cm from the plot boundary, leaving the entrance and footway clear.
const front: Vec2[] = [
  [2245.3, 1051.3],
  [2244.1, 1056.9],
]
const yaw = Math.atan2(-1.2, 5.6)
export const bins = ['#284980', '#517f39', '#264476', '#414342'].map(
  (tint, i) => [...offset(front, 0.7, 7.78 - 0.62 * i), yaw, tint] as const
)
// Meet the inside of the paling and the left edge of the drive (3 m plus the 15 cm margin).
const drive = Math.hypot(1.2, 5.6) - 3.15
export const binPad = [
  offset(front, 0.12, 8.61),
  offset(front, drive, 8.61),
  offset(front, drive, 4.1),
  offset(front, 0.12, 4.1),
]

// Trees in the gardens of the council rows on Suez Road. The Environment Agency 1 m
// height survey flown on 11 December 2019 gives the places, heights and crowns.
// Places were moved back with the roofs around them, which the map draws about 2 m
// further west. No source names the species. Trunks on the mapped back lane were put beside it.
export default {
  // Only the drive and a short reach of the footway need a painter.
  bounds: [2233, 1034, 2242, 1054],
  // The handles project 3 cm further back than the rim of each bin.
  solids: [['bins', plot(offset(front, 0.67, 6.85), yaw, 2.44, 0.72), 1.07]],
  trees: [
    // In the front gardens of 76, 80, 95 and 102.
    [2227.4, 1027.8, 4.7, 3.2],
    [2223.6, 1044.9, 4.7, 2.4],
    [2228.4, 1096.7, 4.2, 2.2],
    [2210.7, 1107.1, 4, 2.4],
    // Behind the west side.
    [2195.3, 1028, 13.6, 4.8],
    [2199.9, 1071.7, 4.9, 3.2],
    [2191.3, 1111, 5.6, 3.6],
    [2191.3, 1104.5, 4.5, 3.8],
    // Along the back lane of the east side and at its bend.
    [2297, 976, 14, 6],
    [2293.2, 997.6, 9.5, 5],
    [2271.8, 1064.5, 11.5, 6.2],
    [2281.4, 1066, 11.4, 6.2],
    [2274.2, 1042.6, 4.2, 4.2],
    [2263.6, 1108.8, 8.1, 7],
    [2256.8, 1107.6, 7.9, 6.6],
    [2248.9, 1118.6, 4.4, 4.2],
  ],
} satisfies PlacePlan
