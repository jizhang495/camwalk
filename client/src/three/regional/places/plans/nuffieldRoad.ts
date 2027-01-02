import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// West elevation of the replacement hospital, running towards the drum.
// The two paved paths meet below the deep windows of the last bay.
export const westYaw = Math.atan2(-34.1, -18.1)
export const west = frameAt([403.3, 1526.5], westYaw)
export const gateYaw = Math.atan2(-12.7, -5.6)
const w = west
export const piers: Vec2[] = [
  [354.56, 1554.52],
  [351.94, 1560.79],
]
export const limit: Vec2 = [356.94, 1555.73]
export const parkingSign: Vec2 = [350.93, 1560.59]
export const canopy = [12.5, 20.11]
const supports = canopy.map((x) => w(x, 4.06))
export const lamps: Vec2[] = [
  w(-7.32, 20.43),
  w(18.94, 20.41),
  w(37.64, 19.74),
  [383.92, 1565.26],
  [407.36, 1571.66],
  [412.25, 1588.26],
]
export const newton: Vec2[] = [
  [333.7, 1583.8],
  [374.2, 1592.5],
  [446.2, 1597.8],
  [495.4, 1598.8],
]

// Low posts carry a sagging chain behind the yellow lines. Break both
// the chain and hedge at the mapped Newton Road footway, w672500291.
export const chains = [
  [
    [360.2, 1585.19],
    [374.2, 1588.18],
    [420.69, 1591.5],
  ],
  [
    [423.42, 1591.72],
    [446.2, 1593.38],
    [464.41, 1593.69],
  ],
] satisfies Vec2[][]
export const lots = [
  { u: -12.83, v: 5.89, n: 8 },
  { u: 22.51, v: 5.89, n: 4 },
  { u: -12.83, v: 17.73, n: 18 },
]
export const drive: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [w(-15, 26.37), w(12, 30.43), w(32.73, 29.85)],
      height: 1.73,
      depth: 1.46,
      tint: '#496638',
    },
    {
      kind: 'privet',
      line: [w(37.31, 29.58), w(45.4, 29.72), piers[0]],
      height: 1.37,
      depth: 1.31,
      tint: '#436231',
    },
    {
      kind: 'leaves',
      line: [piers[1], [348.38, 1568.38], [344.28, 1575.68], [352.6, 1580.54], [360.49, 1582.79]],
      height: 1.46,
      depth: 1.61,
      tint: '#395535',
    },
    {
      kind: 'leaves',
      line: [
        [360.49, 1582.79],
        [373.8, 1585.22],
        [391.3, 1586.51],
      ],
      height: 1.07,
      depth: 1.61,
      tint: '#4f6c38',
    },
    {
      kind: 'leaves',
      line: [
        [391.3, 1586.51],
        [401.2, 1586.85],
        [408.1, 1588.06],
      ],
      height: 1.17,
      depth: 1.62,
      tint: '#455635',
    },
    {
      kind: 'leaves',
      line: [
        [408.1, 1588.06],
        [411.43, 1588.36],
        [414.45, 1588.57],
      ],
      height: 1.81,
      depth: 2.03,
      tint: '#374e31',
    },
    {
      kind: 'leaves',
      line: [
        [414.45, 1588.57],
        [420.13, 1589.21],
      ],
      height: 0.93,
      depth: 1.25,
      tint: '#6d693e',
    },
    {
      kind: 'privet',
      line: [
        [424.33, 1589.02],
        [432.58, 1589.42],
        [443.95, 1590.48],
      ],
      height: 1.57,
      depth: 1.83,
      tint: '#466129',
    },
    {
      kind: 'leaves',
      line: [
        [443.95, 1590.48],
        [454.67, 1590.04],
        [463.58, 1591.1],
      ],
      height: 1.71,
      depth: 1.95,
      tint: '#344e32',
    },
    { kind: 'hedge', line: [w(-12.13, 22.43), w(4.14, 22.39)], height: 1.12, depth: 1.04, tint: '#3f5634' },
    { kind: 'hedge', line: [w(6.95, 22.41), w(30.38, 22.3)], height: 0.93, depth: 1.03, tint: '#5a743b' },
  ],
  cars: [
    parked(w(-8.9, 5.92), w(-8.9, 10), 6),
    parked(w(-3.98, 5.86), w(-3.94, 10), 0),
    parked(w(3.76, 5.97), w(3.69, 1.21), 3),
    parked(w(23.81, 5.96), w(23.68, 11), 6),
    parked(w(29.02, 5.92), w(29.02, 10), 2),
    parked(w(-11.48, 17.73), w(-11.36, 13), 2),
    parked(w(-6.42, 17.73), w(-6.48, 13), 4),
    parked(w(1.23, 17.79), w(1.26, 13), 5),
    parked(w(13.96, 17.71), w(13.85, 13), 1),
    parked(w(16.5, 17.83), w(16.36, 23), 6),
    parked(w(21.64, 17.78), w(21.69, 13), 4),
    parked(w(29.25, 17.66), w(29.13, 13), 2),
    parked([389.25, 1572.65], [389.53, 1568.51], 6),
    parked([391.75, 1572.81], [391.93, 1568.59], 4),
    parked([399.37, 1573.35], [399.58, 1568.53], 0),
    parked([409.49, 1574.04], [409.37, 1579.51], 5),
  ],
  shrubs: [
    [358.61, 1553.74, 3.27, '#304b30'],
    [360.91, 1554.53, 2.54, '#354935'],
    [363.16, 1555.84, 2.07, '#39532d'],
    [352.92, 1562.47, 2.71, '#345932'],
    [365.67, 1566.53, 2.35, '#43632a'],
    [355.11, 1554.34, 0.86, '#496638'],
    [356.06, 1554.75, 0.75, '#6b7a3d'],
    [352.25, 1561.94, 0.94, '#51793d'],
    [367.94, 1584.73, 1.72, '#567546'],
    [375.1, 1584.34, 1.95, '#3e653a'],
    [381.48, 1586.73, 1.86, '#426335'],
    [393.47, 1586.08, 2.58, '#3b5337'],
    [406.97, 1588.37, 1.92, '#354f34'],
    [425.35, 1588.31, 1.77, '#527343'],
  ],
}
const { walls, solids } = guards(drive)
export default {
  bounds: [340, 1498, 466, 1598],
  homes: ['w672500309'],
  walls: [
    ...walls,
    ...chains.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['chain-' + i, line, 0.066, 0.64]),
  ],
  solids: [
    ...solids,
    ...piers.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'pier-' + i,
      plot(p, gateYaw, 0.78, 0.64),
      2.43,
    ]),
    ...[...lamps, ...supports, limit, parkingSign].map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'column-' + i,
      post(p, 0.131),
      i < lamps.length ? 4.5 : 2.55,
    ]),
  ],
  trees: [
    [...w(-11.32, 24.8), 12.5, 8.47],
    [...w(-5.68, 23.19), 10.48, 7.74],
    [...w(4.67, 24.85), 10.86, 9.67],
    [...w(13.85, 24.76), 14.75, 11.62],
    [...w(19.61, 25.62), 13.4, 9.64],
    [...w(23.42, 27.79), 11.24, 7.61],
    [...w(30.29, 25.91), 12.82, 11.25],
    [...w(39.81, 24.31), 12.46, 9.67],
    [...w(45.19, 25.74), 14.35, 10.69],
    [358.53, 1566.83, 12.36, 9.71],
    [365.77, 1565.81, 14.7, 9.93],
    [358.14, 1553.65, 8.35, 7.24],
    [362.69, 1555.17, 11.42, 8.15],
    [359.36, 1573.68, 16.24, 12.11],
    [350.43, 1570.84, 10.26, 9.83],
    [349.24, 1576.62, 11.21, 7.63],
    [357.73, 1581.64, 10.55, 7.14],
    [372.26, 1582.12, 6.24, 3.62],
    [393.82, 1582.13, 7.68, 6.62],
    [403.68, 1586.83, 5.25, 4.24],
    [412.4, 1584.72, 4.01, 2.24],
    [441.21, 1589.22, 6.47, 5.21],
    [453.33, 1587.64, 11.75, 9.52],
    [454.85, 1578.18, 13.91, 9.73],
  ],
} satisfies PlacePlan
