import type { PlacePlan } from '../../places'

export default {
  bounds: [-1706, -805, -1591, -707],
  homes: ['w161871538'],
  // Three isolated groups of returns on the CAPE apron in TL4055 (11 Dec
  // 2019). Estimate the later crown sizes from Geograph 7723576, Mar 2024.
  trees: [
    [-1688.9, -720.1, 7.9, 2.6],
    [-1683.65, -718.5, 8.7, 2.9],
    [-1677.5, -717.1, 9.2, 3.1],
  ],
  // Clipped screen on the road and forecourt sides. Leave the east approach open.
  walls: [
    [
      'cycle-screen',
      [
        [-1684.8, -746.2],
        [-1686.1, -736.6],
        [-1673.6, -733.95],
      ],
      0.76,
      1.85,
    ],
  ],
} satisfies PlacePlan
