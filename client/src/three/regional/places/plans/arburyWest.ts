import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, offset, plot, post, thicketEnds, type Quad, type Yard } from '../../yardPlan'

// Distances along w945552393 from the school drive towards Mere Way.
// Positive offsets run south-west, towards St Albans Road.
const axis: Vec2[] = [
  [151.1, -2967.5],
  [224.3, -2900.9],
  [246.1, -2881.4],
  [369.5, -2759.3],
  [403.5, -2724.9],
  [433.7, -2695.1],
]
export const at = (s: number, o: number) => offset(axis, s, o)
export const yaw = Math.atan2(-66.6, 73.2)
export const schoolYaw = -0.88507
export const school = frameAt([194.5, -2963.5], schoolYaw)

// The entry court is narrower than its mapped outline. The 2022 photo and the
// EA 1 m returns put the classroom end at 6.3 m from the west wing.
// Retain the other corners of w28594251, including both rear courtyards.
export const classroom: Quad = [[200.7, -2955.5], [209.2, -2962.8], school(6.19, -10.8), school(6.3, 0.34)]

// The school fence sits behind the mapped walk. Its closed double leaf
// is set within the same run. Keep the path to the east and the public
// school crossing w4072494 clear, as well as the vehicle entrance.
export const mesh = [
  at(5.8, -15.8),
  at(5.6, -7.38),
  at(30.54, -7.14),
  at(33.43, -7.14),
  at(63.2, -7.54),
  at(84.04, -7.63),
  at(83.42, -31.2),
]
export const beacons = [at(76.2, -5.042), at(82.2, 4.95)]
export const warning = at(35.05, -6.93)
export const notice = at(28.41, -10.65)
export const frame = at(78.45, -11.25)
export const box = at(307.77, -8.91)
export const nameplate = at(309.38, -7.9)

// Geograph 5108071, 5108078, 5238338, 5527971 and 5950354. Use the
// newer kerbs and keep the posts at the backs of the public walks.
export const lamps = [
  [14, 5.95],
  [48.5, -7.05],
  [71.9, -7.03],
  [93.6, -6.66],
  [109.6, 7.27],
  [142.1, 6.38],
  [171.8, 6.24],
  [201.2, -5.16],
  [231.8, -5.28],
  [258.4, -5.34],
  [288.8, -5.26],
  [310.1, -5.13],
  [341.2, -5.04],
  [375.2, -5.51],
].map(([s, o]) => ({ point: at(s, o), turn: (s < 128 ? yaw : -0.78) + (o > 0 ? Math.PI : 0) }))

// Boundaries and crowns inferred between the views. Split them at
// St Albans Road and the crossing to each side of the cycle path. The three
// little green triangles opposite the pairs still carry mapped walks.
export const grounds: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [at(8, 9.76), at(39, 10.19), at(61, 10.47), at(72.1, 11.69)],
      height: 1.55,
      depth: 1.89,
      tint: '#657d42',
      sprays: 2.4,
    },
    {
      kind: 'hedge',
      line: [at(104.55, 15), at(104.62, 13.64), at(109.82, 8.21)],
      height: 1.87,
      tint: '#62753d',
    },
    // The fence screens the side garden at 291 but stops at the garage.
    // https://www.geograph.org.uk/photo/5108055
    { kind: 'board', line: [at(104.55, 15), at(104.3, 27.19)], height: 1.84, tint: '#876c58' },
    {
      kind: 'hedge',
      line: [at(90.3, -10.41), at(104.1, -10.32), at(110.9, -13.52)],
      height: 2.04,
      tint: '#637b36',
    },
    { kind: 'board', line: [at(111, -13.65), at(121.3, -13.42)], height: 1.93, tint: '#926f54' },
    { kind: 'hedge', line: [at(122, -13.41), at(125.7, -13.38)], height: 1.95, tint: '#638236' },
    { kind: 'hedge', line: [at(130.9, -13.09), at(151.7, -12.72)], height: 2.17, tint: '#647e39' },
    {
      kind: 'hedge',
      line: [at(175.7, -10.43), at(196.16, -9.91)],
      height: 2.18,
      tint: '#516b35',
    },
    // The two pairs at 15–21 Ashvale have garden paths onto the Arbury Road footway.
    {
      kind: 'hedge',
      line: [at(222.52, -9.48), at(229.1, -9.42)],
      height: 2.18,
      tint: '#516b35',
    },
    { kind: 'board', line: [at(231.48, -9.61), at(251.7, -10.21)], height: 1.83, tint: '#79634f' },
    { kind: 'hedge', line: [at(252.14, -10.29), at(263.13, -10.97)], height: 2.31, tint: '#5c6933' },
    { kind: 'board', line: [at(263.71, -11.15), at(278.15, -13.57)], height: 1.73, tint: '#74584a' },
    { kind: 'wall', line: [at(278.27, -13.64), at(291.88, -15.71)], height: 1.76, tint: 'brick:#ab835d' },
  ],
  shrubs: [
    [...school(-10.58, 1.04), 1.35, '#657438'],
    [...school(-9.2, 1.11), 1.57, '#5e7133'],
    [...school(-8.03, 1.12), 1.77, '#58672f'],
    [...school(5.08, -0.64), 1.61, '#415633'],
    [...school(10.33, 0.94), 1.76, '#566432'],
    [...school(20.35, 2.32), 1.55, '#617745'],
    [...at(58.4, 10.61), 1.87, '#465939'],
    [...at(63.6, 10.47), 1.72, '#536641'],
    [...at(98.36, -11.13), 2.25, '#637737'],
    [...at(202.19, -10.51), 2.42, '#5c6b38'],
  ],
}
const garden = guards(grounds)
const ways = ['w945552393']

export default {
  bounds: [145, -2979, 427, -2709],
  ways,
  unraised: ways,
  trees: [
    [...at(69.96, -10.15), 9.45, 7.46],
    [...at(82.23, -20.45), 10.06, 7.28],
    [...at(78.5, -39.8), 11.4, 9.25],
    [...at(76.9, -30.15), 6.47, 4.9],
    [...at(64.89, 12.84), 10.97, 9.25],
    [...at(72.86, 13.27), 8.42, 6.16],
    [...at(84.95, 10.29), 7.66, 5.8],
    // Rear copper beech, recorded in the council's tree report and the
    // 2024 planning statement. Spread after crown reduction is estimated.
    // https://democracy.cambridge.gov.uk/documents/s49174/Objection%20to%20TPO%2040_2019%20-%20291%20Arbury%20Road.pdf
    [...at(104.65, 34.53), 13.24, 10.45, 'Fagus'],
    [...at(91.97, -13.58), 7.39, 6.04],
    [...at(106.31, -13.2), 7.27, 5.64],
    [...at(208.77, -11.12), 6.11, 5.15],
    [...at(243.2, -11.94), 6.74, 5.85],
    [...at(270.59, -16.11), 5.65, 4.63],
    [...at(284.2, -8.71), 7.16, 5.07],
    [...at(313.6, -7.76), 7.56, 5.03],
    [...at(321.42, -8.33), 7.21, 5.45],
    [...at(338.22, -8.54), 6.87, 4.96],
    [...at(366.08, -10.12), 8.44, 6.32],
  ],
  walls: [['school', mesh, 0.085, 1.4], ...garden.walls],
  solids: [
    ...garden.solids,
    ...bushes(grounds),
    ...thicketEnds(grounds),
    ['classroom', classroom, 3.23],
    ['school-sign', plot(notice, yaw - 0.12, 1.47, 0.15), 2.2],
    ['crossing-sign', post(warning), 3.7],
    ['pickets', plot(school(16.9, 2.06), schoolYaw, 2.38, 0.113), 0.98],
    ['frame', plot(frame, yaw, 4.52, 2.3), 1.58],
    ['pillar-box', post(box, 0.49), 1.43],
    ['nameplate', plot(nameplate, -1.42, 1.47, 0.11), 1.07],
    ...beacons.map((p, i): [string, Quad, number] => ['beacon-' + i, post(p), 3.1]),
    ...lamps.map(({ point }, i): [string, Quad, number] => ['lamp-' + i, post(point), 6.68]),
  ],
} satisfies PlacePlan
