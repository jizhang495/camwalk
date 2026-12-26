import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The frame of w114457677, looking along the south hall and then out
// towards the annexe. The concrete path ends between the two doors.
const c = Math.cos(0.73),
  s = Math.sin(0.73)
export const hall = (u: number, v: number): Vec2 => [1545.4 + u * c + v * s, -1232.6 + u * s - v * c]
export const hallBay = (l: number, r: number, a: number, b: number): [Vec2, Vec2, Vec2, Vec2] => [
  hall(l, a),
  hall(l, b),
  hall(r, b),
  hall(r, a),
]

// The gate leaves lie back against the verges at the entrance to
// St Andrew's Hall. Keep the 3.6 m drive w114457679 entirely open.
// Both planting lines turn away from the crossing to the office drive.
export default {
  bounds: [1560, -1229, 1589, -1193],
  ways: ['w114457684'],
  solids: [
    // The map indents into the foyer behind the closed doors.
    ['hall-doors', hallBay(9.54, 12.98, 7.61, 9.27), 3.17],
    ['annexe-doors', hallBay(9.96, 11.93, 11.3, 11.52), 2.64],
    ['inner-post', hallBay(9.52, 9.66, 11.09, 11.24), 3.19],
    ['outer-post', hallBay(14.55, 14.69, 11.09, 11.24), 3.19],
  ],
  walls: [
    [
      'gate-west',
      [
        [1570.33, -1212.41],
        [1568.08, -1213.09],
      ],
      0.12,
      0.96,
    ],
    [
      'gate-east',
      [
        [1572.85, -1216.34],
        [1571.67, -1218.36],
      ],
      0.12,
      0.96,
    ],
    [
      'hall-border',
      [
        [1573.78, -1218.03],
        [1574.71, -1219.57],
        [1576.11, -1222.44],
        [1576.95, -1225.42],
        [1577.56, -1227.65],
      ],
      0.92,
      0.61,
    ],
    [
      'office-border',
      [
        [1581.93, -1206.74],
        [1581.94, -1207.93],
        [1582.67, -1209.41],
        [1584.57, -1213.01],
        [1586.21, -1216.14],
        [1587.13, -1218.14],
        [1587.91, -1220.8],
      ],
      1.1,
      0.73,
    ],
  ],
} satisfies PlacePlan
