import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// North verge between the telephone exchange and the eastern branch of
// Rutherford Road. Follow the two mapped lengths of the separate cycleway.
// Positive offsets face south towards the traffic.
export const at = (x: number, r: number): Vec2 => [
  x,
  (x < 495.5 ? 2619.5 + ((x - 216.3) * 32.2) / 279.2 : 2651.7 + ((x - 495.5) * 12.1) / 89) + r,
]

export const wall: Vec2[][] = [
  [at(250.35, -2.11), at(263.9, -2.11)],
  [at(268.13, -2.23), at(276.7, -2.11), at(285.52, -2.17)],
  [at(289.81, -2.15), at(303.67, -2.06)],
  [at(309.13, -2.13), at(318.17, -2.11), at(325.33, -2.17), at(326.17, -5.88)],
  [at(330.35, -4.71), at(329.98, -2.14), at(345.17, -2.09)],
  [at(350.41, -2.18), at(365.24, -2.09)],
  [at(371.17, -2.08), at(383.26, -2.04)],
  [at(387.97, -2.12), at(398.14, -2.08), at(410.93, -2.13)],
  [at(416.62, -2.21), at(424.4, -2.02)],
  [at(429.61, -2.16), at(447.1, -2.13)],
  [at(451.82, -2.11), at(469.74, -2.1)],
  [at(475.02, -2.2), at(488.37, -2.18), at(489.41, -3.72), at(490.53, -10.47)],
]
export const hedges: Vec2[][] = [
  [at(228.5, -2.91), at(243.36, -3.59), at(246.23, -7.83)],
  [at(251.8, -3.07), at(262.74, -3.43)],
  [at(272.1, -4.16), at(284.27, -3.14), at(285.49, -12.34)],
  [at(290.74, -10.47), at(298.21, -12.87), at(301.46, -16.34)],
  [at(312.56, -3.56), at(319.63, -4.13), at(324.67, -6.37), at(324.53, -13.16)],
  [at(334.71, -11.53), at(342.82, -14.09), at(345.22, -19.77)],
  [at(353.3, -4.57), at(363.82, -4.31), at(366.28, -11.6)],
  [at(374.02, -4.79), at(378.31, -6.34), at(381.24, -15.18)],
  [at(389.34, -4.34), at(399.2, -3.57), at(403.64, -3.65)],
  [at(401.53, -4.72), at(401.17, -12.78)],
  [at(417.39, -4.23), at(420.34, -4.64), at(422.28, -10.4)],
  [at(432.66, -4.92), at(446.18, -4.4)],
  [at(453.31, -3.72), at(458.33, -3.61), at(459.27, -10.21)],
  [at(477.46, -4.25), at(486.7, -4.03), at(489.03, -10.12)],
  [at(503.53, -7.61), at(504.79, -3.18), at(514.65, -3.26)],
  [at(520.67, -4.11), at(531.9, -3.19), at(532.46, -8.62)],
  [at(537.69, -3.51), at(549.36, -4.19)],
  [at(556.89, -3.27), at(567.36, -4.41)],
]
export const gate: Vec2[] = [at(406.46, -2.36), at(410.94, -2.36), at(411.56, -4.71)]
export const lamps = [
  at(248.82, 3.53),
  at(278.68, 4.89),
  at(315.86, 6.43),
  at(341.18, 7.1),
  at(376.79, 6.33),
  at(446.54, 4.12),
  at(487.97, 2.58),
  at(524.37, 2.79),
  at(561.13, 2.97),
]
export const signs: Vec2[] = [lamps[6], [500.95, 2654.67], [482.27, 2647.96], [502.27, 2650.01]]
type Line = NonNullable<PlacePlan['walls']>[number]
type Tree = NonNullable<PlacePlan['trees']>[number]
const crown = (x: number, r: number, height: number, width: number, tree = 'Acer'): Tree => [
  ...at(x, r),
  height,
  width,
  tree,
]
const ways = ['w171273436', 'w565064570', 'w148830912']
// The back of the north verge follows the far edge of the 2.9 m cycleway.
// Both carriageways approach each other again near the east end.
const kerb = (end: number, offsets: [number, number][]): Record<-1 | 1, [number, number, number][]> => ({
  [-1]: offsets.map(([s, distance]) => [s, 4, distance]),
  1: [
    [0, 4, 5.88],
    [end, 4, 5.88],
  ],
})
export default {
  bounds: [225, 2598, 573, 2667],
  ways,
  unraised: ways,
  kerbs: {
    w171273436: kerb(176.04, [
      [0, 10.72],
      [78.84, 12.5],
      [116.29, 16.16],
      [141.01, 17.34],
      [176.04, 16.32],
    ]),
    w565064570: kerb(97.93, [
      [0, 16.32],
      [25.99, 15.54],
      [97.93, 9.58],
    ]),
    w148830912: kerb(72.92, [
      [0, 9.58],
      [49.78, 9],
      [72.92, 9.9],
    ]),
  },
  walls: [
    ...wall.map((row, i): Line => ['brick-' + i, row, 0.245, i > 8 ? 0.56 : 0.424]),
    ...hedges.map(
      (row, i): Line => ['hedge-' + i, row, 1.26, i === 8 ? 1.48 : i === 13 ? 1.94 : 2.13 + (i % 3) * 0.26]
    ),
    ['timber', gate, 0.105, 1.915],
  ],
  trees: [
    crown(233.43, -8.28, 12.34, 9.67),
    crown(252.83, -5.97, 10.25, 9.12, 'Fagus'),
    crown(259.13, 2.53, 9.72, 7.05),
    crown(262.89, -8.23, 17.47, 12.84, 'Quercus'),
    crown(276.73, 2.63, 14.48, 9.62, 'Aesculus'),
    crown(290.48, -6.42, 9.73, 7.16),
    crown(296.1, 3.61, 18.87, 13.31, 'Quercus'),
    crown(311.07, 2.29, 18.16, 13.84, 'Aesculus'),
    crown(320.4, -6.23, 13.47, 10.68, 'Fagus'),
    crown(326.02, -14.39, 8.71, 7.52, 'Prunus'),
    crown(351.46, 4.1, 14.59, 10.12),
    crown(361.67, 3.6, 15.16, 11.19, 'Aesculus'),
    crown(376.1, -3.42, 9.89, 7.89),
    crown(400.05, 2.64, 19.74, 14.86, 'Aesculus'),
    crown(398.48, -7.39, 9.22, 8.93, 'Prunus'),
    crown(407.59, 2.63, 5.17, 4.57),
    crown(417.39, -6.39, 9.33, 8.71, 'Prunus'),
    crown(434.27, -8.04, 8.98, 7.81),
    crown(444.91, 2.71, 9.79, 8.74, 'Acer'),
    crown(463.41, -3.47, 10.14, 8.42),
    crown(477.44, -5.18, 10.32, 9.64),
    crown(483.48, -6.22, 7.61, 5.78),
    crown(505.76, -5.3, 11.36, 10.75),
    crown(522.15, -4.47, 8.08, 7.69),
    crown(529.04, -5.41, 9.08, 7.42),
    crown(546.86, -8.38, 11.04, 8.12),
    crown(571.32, -3.77, 14.02, 10.74, 'Quercus'),
  ],
  homes: ['w171642010'],
  solids: [...solids.posts('lamp', lamps, 0.15, 8.46), ...solids.posts('sign', signs.slice(1), 0.11, 2.25)],
} satisfies PlacePlan
