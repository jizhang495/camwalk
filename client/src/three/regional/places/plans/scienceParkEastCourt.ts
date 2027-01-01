import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The southern wall at 161 and the turn in the visitor court at 162.
export const unit161 = [2141.1, 0, -3306.3, Math.atan2(-1.1, 26.1)] as const
export const unit162 = [2163.5, 0, -3243.6, Math.atan2(14.8, -7.5)] as const
export const drive = [2118.4, 0, -3287.3, -Math.PI / 2] as const

const court = ([x, z]: Vec2): Vec2 => {
  const [u, , v, a] = unit162,
    c = Math.cos(a),
    s = Math.sin(a)
  return [u + c * x + s * z, v - s * x + c * z]
}

export const poles: Vec2[] = [
  [6.431, 2.76],
  [12.371, 2.76],
]
type Wall = NonNullable<PlacePlan['walls']>[number]

// OMED directions. Heights and crown widths estimated from the eaves.
// Keep the tree trunks off w898112258 and the service road w4013853.
export default {
  bounds: [2120, -3312, 2179, -3237],
  trees: [
    [2131.96, -3303.96, 12.3, 9.8, 'Acer'],
    [2139.69, -3296.16, 11.9, 5.41, 'Cedrus'],
    [2149.55, -3298.71, 10.61, 12.426, 'Acer'],
    [2160.95, -3297.66, 10.4, 9.83, 'Acer'],
    [2156.21, -3279.73, 10.3, 7.92, 'Pinus'],
    [2138.08, -3279.87, 8.82, 7.62, 'Betula'],
    [2131.89, -3268.29, 9.83, 7.51, 'Acer'],
    [2166.43, -3276.91, 10.71, 8.29, 'Acer'],
    [2170.38, -3257.78, 7.52, 6.23, 'Acer'],
  ],
  walls: [
    [
      'directory',
      [
        [2136.52, -3297.69],
        [2135.67, -3299.99],
      ],
      0.31,
      1.38,
    ],
    [
      'feeder',
      [
        [2130.79, -3281.73],
        [2130.79, -3280.89],
      ],
      0.57,
      1.062,
    ],
    [
      'marker',
      [
        [2130.66, -3296.62],
        [2130.66, -3296.37],
      ],
      0.18,
      0.74,
    ],
    [
      'light',
      [
        [2148.83, -3292.68],
        [2148.83, -3292.53],
      ],
      0.143,
      4.93,
    ],
    ['meter', [court([0.91, 0.311]), court([1.858, 0.311])], 0.538, 1.846],
    ['guard', [court([2.849, 0.717]), court([2.942, 0.717])], 0.092, 1.008],
    ['bike', [court([7.426, 0.736]), court([7.723, 2.229])], 0.597, 1.151],
    ...poles.map(
      ([x, z], i): Wall => ['pier-' + i, [court([x - 0.117, z]), court([x + 0.117, z])], 0.237, 2.951]
    ),
  ],
} satisfies PlacePlan
