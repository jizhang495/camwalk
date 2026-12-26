import { frontGuards } from '../../lichfieldFrontsPlan'
import type { PlacePlan } from '../../places'
import type { Yard } from '../../yardPlan'

// Front gardens, drives and cars on Lichfield Road west of 37 and 22. The street file
// w3374384.ts has the homes with their own walls and fences, and the models of the single
// houses have theirs. The numbers in brackets are Geograph photographs of 2019 to 2026.
//
// The garage beside 4a and its garden come from the Environment Agency survey of
// 11 December 2019 and photograph 7651506 of October 2023. The exact places and the paint
// of the cars, which were there on one day, and the kinds of the shrubs are estimates.
export const yard: Yard = {
  edges: [
    // Low wall and evergreen hedge in front of 3 (photographs 7767425 and 8002828). They run on without a
    // break there, and leave the door a straight path here.
    {
      kind: 'wall',
      line: [
        [1978.1, 1627.8],
        [1981.1, 1627.1],
      ],
      height: 0.45,
      tint: 'brick:#96634f',
      depth: 0.24,
    },
    {
      kind: 'hedge',
      line: [
        [1977.9, 1627.1],
        [1980.9, 1626.4],
      ],
      height: 1.95,
      tint: '#7c9058',
      depth: 0.95,
    },
    {
      kind: 'wall',
      line: [
        [1982.3, 1626.8],
        [1983.8, 1626.4],
      ],
      height: 0.45,
      tint: 'brick:#96634f',
      depth: 0.24,
    },
    {
      kind: 'hedge',
      line: [
        [1982.2, 1626.1],
        [1983.6, 1625.8],
      ],
      height: 1.95,
      tint: '#7c9058',
      depth: 0.95,
    },
    // Laurel behind the wall of 35 (7990608)
    {
      kind: 'hedge',
      line: [
        [2083, 1556.8],
        [2085.3, 1555],
      ],
      height: 2.15,
      tint: '#557d38',
      depth: 1,
    },
    // Walls each side of the way in to the garage beside 4a (7651506)
    {
      kind: 'wall',
      line: [
        [1999.8, 1635.4],
        [2002.3, 1635],
      ],
      height: 1.2,
      tint: 'brick:#96634f',
      depth: 0.24,
    },
    {
      kind: 'wall',
      line: [
        [2002.3, 1635],
        [2006.2, 1633.8],
        [2010, 1632.8],
        [2013, 1632],
      ],
      height: 0.6,
      tint: 'brick:#96634f',
      depth: 0.24,
    },
  ],
  cars: [
    // 21, 23 and 29 (7088657 and 6864373)
    { at: [2039.6, 1592], yaw: -2.42, paint: 6, scale: 0.95 },
    { at: [2051.1, 1582.2], yaw: -2.43, paint: 2, scale: 0.95 },
    { at: [2065.1, 1570.4], yaw: -2.37, paint: 1, scale: 0.95 },
    // 31 (6911155)
    { at: [2071.2, 1565.2], yaw: -2.39, paint: 4, scale: 0.95 },
    { at: [2072.8, 1563.6], yaw: -2.39, paint: 6, scale: 0.95 },
    // 35 (7990608)
    { at: [2086.4, 1551.6], yaw: 0.69, paint: 6, scale: 0.95 },
    // 4 (7177708)
    { at: [1979, 1644], yaw: -0.26, paint: 3, scale: 0.95 },
    // 8, 10, 12, 18 and 20, where the survey has something as high as a car
    { at: [2030.3, 1621.6], yaw: 0.6, paint: 7, scale: 0.9 },
    { at: [2032.3, 1620.3], yaw: 0.67, paint: 0, scale: 0.884 },
    { at: [2042.2, 1612.1], yaw: 0.66, paint: 2, scale: 0.95 },
    { at: [2056.7, 1600.8], yaw: 0.73, paint: 4, scale: 0.95 },
    { at: [2064.9, 1592.9], yaw: 0.71, paint: 1, scale: 0.95 },
  ],
  bins: [
    [1985.3, 1623.8, 0.23, '#2b2d2f'],
    [1989.8, 1622.7, 0.23, '#27498f'],
    [2082.5, 1550.5, 0.69, '#2f6b3d'],
  ],
  shrubs: [
    [2043, 1590.7, 1.5, '#a4683a'],
    [2044, 1589.7, 1.7, '#6f8a45'],
    [2045.3, 1588.8, 1.6, '#8c9a55'],
    [2003.2, 1637.4, 1.4, '#6f8a45'],
    [2004.7, 1636.6, 1.5, '#8a7f45'],
    [2005.4, 1635.3, 1.8, '#5d7f45'],
    [2002.2, 1638.9, 1.8, '#4f7038'],
    [2004.2, 1639.2, 1.8, '#6f8a45'],
  ],
}

/** Brick garage beside 4a with ivy over its walls: middle, turn, size and height of the bricks and of the ivy. */
export const garage = {
  at: [1997.3, 1642.4],
  yaw: Math.PI,
  wide: 4.4,
  deep: 4.5,
  eaves: 2.75,
  ivy: 3.5,
} as const
/** Its drive, from the pavement. */
export const drive: [x: number, z: number][] = [
  [1995.6, 1635.6],
  [1999.6, 1635.3],
  [1999.4, 1640.2],
  [1995.4, 1640.2],
]

const { walls, solids } = frontGuards(yard)

export default {
  bounds: [1965, 1549, 2089, 1647],
  walls,
  solids: [
    ...solids,
    [
      'garage',
      [
        [garage.at[0] - 2.35, garage.at[1] - 2.4],
        [garage.at[0] + 2.35, garage.at[1] - 2.4],
        [garage.at[0] + 2.35, garage.at[1] + 2.4],
        [garage.at[0] - 2.35, garage.at[1] + 2.4],
      ],
      garage.ivy,
    ],
  ],
} satisfies PlacePlan
