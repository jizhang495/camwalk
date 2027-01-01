import type { PlacePlan } from '../../places'
import { trunks } from '../../yorkPlanting'

// South side of Barton Road. The survey puts Maitland House further back
// than the map does. Keep its lawn and the two approaches clear by moving
// the western tree away from the wall. Cherwell Court is set behind a very
// low brick wall with taller shrubs (Barton Road appraisal pp. 10–11).
export const planting: [number, number, number, string][] = [
  [-573.75, 832.18, 1.33, '#6d813f'],
  [-572.2, 832.73, 1.68, '#69763d'],
  [-570.7, 832.88, 1.87, '#839858'],
  [-568.4, 832.95, 1.61, '#6b843a'],
  [-566.61, 833.11, 1.52, '#668248'],
  [-563.2, 833.78, 1.57, '#455f3c'],
  [-561.5, 833.96, 2.42, '#4a6631'],
  [-559.66, 834.21, 2.08, '#567343'],
  [-557.85, 834.27, 1.36, '#88924a'],
  [-554.34, 834.46, 1.93, '#5f7139'],
  [-550.16, 834.44, 1.24, '#687c39'],
  [-548.73, 834.62, 0.97, '#a5ac76'],
  [-546.85, 834.75, 1.51, '#6d743d'],
  [-544.17, 835.2, 1.44, '#7e8839'],
  [-562.29, 841.33, 1.56, '#687748'],
  [-562.39, 843.22, 2.17, '#405d35'],
  [-562.67, 845.72, 1.76, '#799d51'],
  [-562.78, 847.4, 1.37, '#b0ac62'],
  [-562.97, 849.43, 1.35, '#9da54e'],
  [-563.32, 851.42, 1.69, '#728a4a'],
  [-529.18, 837.59, 1.44, '#597438'],
  [-527.58, 837.67, 1.21, '#94a439'],
  [-526.56, 837.71, 1.08, '#657943'],
  [-518.53, 842.78, 0.64, '#8e8a4e'],
  [-516.13, 842.86, 0.75, '#8c9b52'],
  [-514.74, 843.04, 0.71, '#bdb66f'],
  [-511.4, 843.59, 0.94, '#608246'],
  [-502.65, 843.97, 0.71, '#899047'],
  [-499.31, 844.43, 0.91, '#717740'],
]
export default {
  bounds: [-576, 830, -496, 856],
  // Heights based on the 2022 Environment Agency 1 m composite. Estimate
  // subsequent growth and form from Geograph 7846398, 10 August 2024. The two rounded,
  // dense crowns use the holm oak form. Their species is not confirmed.
  trees: [
    [-571.6, 831.8, 7.94, 7.3, 'Quercus ilex'],
    [-551.71, 833.42, 16.7, 12.58, 'Quercus ilex'],
    [-530.84, 838.15, 14.6, 9.41],
    [-507.2, 841.5, 14.6, 9.27],
  ],
  walls: [
    [
      'college',
      [
        [-575.45, 830.39],
        [-564.35, 831.48],
        [-566.28, 853.95],
      ],
      0.214,
      0.72,
    ],
    [
      'court',
      [
        [-564.35, 831.48],
        [-542.31, 833.62],
        [-543.44, 847.46],
      ],
      0.219,
      0.55,
    ],
    [
      'lawn-west',
      [
        [-532.1, 838.23],
        [-531.87, 836.24],
        [-523.89, 837.07],
      ],
      0.202,
      0.448,
    ],
    [
      'lawn-east',
      [
        [-521.84, 837.28],
        [-497.68, 839.9],
      ],
      0.202,
      0.448,
    ],
  ],
  solids: trunks(planting),
} satisfies PlacePlan
