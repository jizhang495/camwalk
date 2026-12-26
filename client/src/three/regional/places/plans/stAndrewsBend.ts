import type { PlacePlan } from '../../places'

// The gate leaves lie back against the verges at the entrance to
// St Andrew's Hall. Keep the 3.6 m drive w114457679 entirely open.
// Both planting lines turn away from the crossing to the office drive.
export default {
  bounds: [1560, -1229, 1589, -1193],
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
