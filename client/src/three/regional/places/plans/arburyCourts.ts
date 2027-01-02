import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, parked, plot, post, thicketEnds, type Quad, type Yard } from '../../yardPlan'

// From Mere Way to Campkin Road. Positive offsets are south-west, on the
// odd-numbered side. Retain the distinct pavement and cycle ways.
export const axis: Vec2[] = [
  [433.7, -2695.1],
  [464.8, -2665.4],
  [537.8, -2589.7],
  [573.2, -2555.3],
  [616.2, -2510.5],
  [628.1, -2500.3],
  [645.4, -2485.7],
  [665.4, -2466.2],
  [690, -2441.9],
]
export const at = (s: number, o: number) => offset(axis, s, o)
export const yaw = -0.804
const ways = ['w1572011765', 'w37632870', 'w1572011569', 'w70296988']

// December 2026 stop locations n533791189 and n533791304. Only the
// NW-bound platform has a shelter, bench and litter bin. Keep the
// through walk clear of the shelter and leave its full front open.
// https://www.geograph.org.uk/photo/5108084
// https://www.geograph.org.uk/photo/6387298
export const flags = [at(46.94, 8.45), at(111.3, -6.82)]
export const cabin = at(44.77, 8.96)
const [a, b, c, d] = plot(cabin, yaw + Math.PI, 3.2, 1.14)
export const binAt = at(42.45, 8.66)
export const panels = [at(95.6, -25.51), at(99.67, -25.51), at(99.67, -29.83)]

// The old refuge opposite Walker Court was removed. The retained signal
// crossing is w934671998, a short distance back from Campkin Road.
export const heads = [at(346.19, -7.21), at(352.06, 5.42), at(368.52, 5.27)]
export const lamps = [
  [0.44, -6.82],
  [20.95, -7.61],
  [40.55, 8.67],
  [67.7, -7.05],
  [102.44, 7.12],
  [95.98, -11.65],
  [132.77, -7.49],
  [162.2, 7.48],
  [183.97, -7.58],
  [209.58, 7.16],
  [234.55, -8.71],
  [267.54, 7.93],
  [294.3, -8.46],
  [312.5, 8.64],
  [338.56, -8.58],
].map(([s, o]) => ({ point: at(s, o), turn: yaw + (o > 0 ? Math.PI : 0) }))

// Carry the asphalt out to the courtyard walls. The mapped cycle line
// bends slightly at each mouth and is narrower than several passages.
const aprons: Quad[] = [
  [
    [513.6, -2712.1],
    [517.1, -2714.1],
    [511, -2719.7],
    [508.2, -2717.3],
  ],
  [
    [560.4, -2666.1],
    [562.8, -2668.4],
    [555.6, -2675.5],
    [553, -2673.3],
  ],
  [
    [608.1, -2617.8],
    [610.1, -2619.9],
    [604.3, -2625.8],
    [602.1, -2623.6],
  ],
  [
    [661.3, -2564.2],
    [664.1, -2566.8],
    [658.6, -2571.9],
    [656, -2569.2],
  ],
]

// The narrow verge between Nicholson Way and Arbury Road. Break the
// hedge at the bus flag, garden paths and Walker Court approaches.
// https://www.geograph.org.uk/photo/5695053
// https://www.geograph.org.uk/photo/5695051
// https://www.geograph.org.uk/photo/5713020
export const grounds: Yard = {
  paving: [
    ...aprons.map((ring) => ({ ring, finish: 'asphalt:#918f8b', y: -0.012 })),
    {
      ring: [at(-15.3, -12.18), at(-1.22, -12.38), at(-1.19, -7.12), at(-15.3, -6.92)],
      finish: 'asphalt:#928f8c',
      y: -0.012,
    },
    {
      ring: [at(94.16, -24.67), at(112.35, -24.2), at(112.33, -15.83), at(104.91, -16.94), at(94.14, -20.72)],
      finish: 'concrete:#a19d93',
      y: -0.012,
    },
    {
      ring: [at(41.74, 5.42), at(48.48, 5.42), at(48.48, 9.6), at(41.74, 9.6)],
      finish: 'asphalt:#96918d',
      y: -0.012,
    },
    {
      ring: [at(99.49, -4.48), at(117, -4.48), at(117, -6.78), at(99.49, -6.68)],
      finish: 'asphalt:#98918c',
      y: -0.012,
    },
  ],
  edges: [
    { kind: 'hedge', line: [at(38.35, -12.6), at(49.36, -11.25)], height: 1.6, tint: '#576738' },
    {
      kind: 'privet',
      line: [at(61.94, -8.07), at(74.13, -7.4), at(88.87, -7.65)],
      height: 1.5,
      depth: 0.9,
      tint: '#586f36',
    },
    {
      kind: 'privet',
      line: [at(90.99, -7.88), at(99.64, -7.46)],
      height: 0.89,
      depth: 0.76,
      tint: '#667b44',
    },
    {
      kind: 'privet',
      line: [at(99.68, -7.46), at(104.33, -7.23), at(115.8, -7.24)],
      height: 1.38,
      depth: 0.86,
      tint: '#59773c',
    },
    {
      kind: 'privet',
      line: [at(119.41, -7.53), at(138.26, -7.97), at(160.64, -7.85)],
      height: 1.55,
      depth: 0.9,
      tint: '#60763b',
    },
    { kind: 'hedge', line: [at(162.5, -7.78), at(181.76, -7.77)], height: 1.64, tint: '#576934' },
    {
      kind: 'leaves',
      line: [at(185.11, -7.75), at(203.07, -7.99), at(232.43, -8.46)],
      height: 1.53,
      depth: 0.85,
      sprays: 2.44,
      tint: '#586e39',
    },
    {
      kind: 'hedge',
      line: [at(262.14, -8.66), at(275.1, -8.24), at(294.69, -7.84)],
      height: 1.04,
      tint: '#647943',
    },
  ],
  shrubs: [
    [...at(26.56, -10.24), 1.37, '#628444'],
    [...at(47.46, -12.94), 1.71, '#526539'],
    [...at(70.48, -9.38), 1.84, '#64783d'],
    [...at(86.36, -8.91), 1.63, '#647739'],
    [...at(105.46, -21.97), 1.6, '#576a36'],
    [...at(178.48, -21.13), 1.96, '#566639'],
    [...at(272.11, -10.08), 1.34, '#5b7b45'],
    [...at(287.3, -9.14), 1.71, '#667c41'],
  ],
  cars: [
    parked(at(-13.4, -9.58), at(-13.4, -7.8), 0, 0.94),
    parked(at(-10.58, -9.66), at(-10.61, -7.73), 1, 0.97),
    parked(at(-7.32, -9.65), at(-7.3, -7.8), 5, 0.9),
    parked(at(-3.71, -9.77), at(-3.64, -7.83), 2, 0.96),
    parked(at(99.42, -21.72), at(99.41, -23), 3, 0.94),
    parked(at(108.17, -20.62), at(108.23, -18), 4, 1.02),
  ],
}
// Mapped asphalt cycleways w881298462, w881757781, w881757759 and
// w881765391 run between the faces of the links. EA heights show a continuous
// slope above each path. Keep the path under it and allow a brick lining.
function link([a, b, c, d]: Quad, walk: Vec2[]): OpenFloor {
  const inset = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => [x + 0.02 * (u - x), z + 0.02 * (v - z)]
  const left = inset(a, b),
    right = inset(b, a),
    backRight = inset(c, d),
    backLeft = inset(d, c)
  return {
    solid: [
      [a, left, backLeft, d],
      [c, backRight, right, b],
    ],
    ceilings: [[left, right, backRight, backLeft]],
    walks: [walk],
  }
}
export const arburyMiddleGround = new Map<string, OpenFloor>([
  [
    'w881757785',
    link(
      [
        [560.4, -2666.1],
        [562.8, -2668.4],
        [559.5, -2671.6],
        [557.2, -2669.2],
      ],
      [
        [558.5, -2670.5],
        [561.6, -2667.4],
      ]
    ),
  ],
  [
    'w881298461',
    link(
      [
        [513.6, -2712.1],
        [516.3, -2714.8],
        [513.3, -2717.6],
        [510.7, -2714.9],
      ],
      [
        [512.2, -2716.5],
        [515.1, -2713.6],
      ]
    ),
  ],
  [
    'w881757761',
    link(
      [
        [605.2, -2620.6],
        [607.3, -2622.8],
        [604.3, -2625.8],
        [602.1, -2623.6],
      ],
      [
        [603.5, -2624.9],
        [606.4, -2621.9],
      ]
    ),
  ],
  [
    'w881765395',
    link(
      [
        [658.4, -2566.9],
        [661.1, -2569.6],
        [658.6, -2571.9],
        [656, -2569.2],
      ],
      [
        [657.4, -2570.6],
        [659.8, -2568.2],
      ]
    ),
  ],
])

const guardsAt = guards(grounds)
export default {
  bounds: [422, -2721, 697, -2431],
  ways,
  unraised: ways,
  // Drop the side-street kerbs clear of the red tracks. Campkin Road
  // is split at its crossing, just over four metres from the centre.
  mouths: { w356317774: 1.7, w4072388: 1.7, w4076138: 1.7, w1556155703: 1.7, w4047774: 1.7 },
  homes: [
    'w881298460',
    'w881757787',
    'w881757769',
    'w881765398',
    'w881298459',
    'w881298461',
    'w159074208',
    'w881757786',
    'w881757785',
    'w128796359',
    'w128796367',
    'w881757761',
    'w881757722',
    'w881765396',
    'w881765395',
    'w881765394',
  ],
  trees: [
    // The council maintenance schedule lists a flowering crab and a
    // thorn beside 237. Estimate the stems within the narrow strip
    // between its side garden and the mapped Mere Way path.
    // https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=69
    [...at(5.51, 13.94), 4.22, 3.72, 'Malus'],
    [...at(5.47, 24.05), 4.16, 3.57, 'Crataegus'],
    [...at(8.4, -10.55), 9.78, 9.61],
    [...at(18.9, -10.08), 9.68, 10.2],
    [...at(30.34, -11.88), 8.48, 8.91],
    [...at(43.1, -8.83), 8.36, 8.43],
    [...at(70.42, -11.57), 8.37, 6.86],
    [...at(86.21, -10.46), 8.82, 6.3],
    [...at(91.16, -21.91), 10.69, 9.56],
    [...at(120.88, -19.59), 7.34, 5.09],
    [...at(128.01, -8.14), 6.17, 5.78],
    [...at(134.99, -7.77), 6.35, 6.48],
    [...at(145.68, -7.86), 8.32, 7.48],
    [...at(154.96, -7.89), 7.68, 7.79],
    [...at(168.6, -7.78), 7.74, 7.25],
    [...at(160.66, 10.54), 13.82, 12.61],
    [...at(175.39, 10.86), 11.67, 11.27],
    [...at(177.84, -7.73), 7.52, 6.4],
    [...at(194, -7.46), 7.84, 5.92],
    [...at(208.63, -8.01), 7.12, 6.03],
    [...at(224.43, -8.32), 6.46, 5.27],
    [...at(195.76, -25.74), 8.28, 6.52],
    [...at(213.4, -44.2), 5.8, 4.27],
    // The low spreading tree on the shared lawn. Estimate summer foliage
    // from the blossom outline in Keith Edkins's April photograph.
    [...at(191.77, -50.24), 6.86, 10.64, 'Malus'],
    [...at(200.2, -59.12), 9.9, 7.51],
    [...at(272.8, -9.58), 9.89, 7.47],
    [...at(281.29, -10.07), 10.3, 7.97],
    [...at(280.14, -24.26), 9.7, 7.63],
    [...at(290.14, -9.09), 8.87, 6.45],
    [...at(322.04, -14.8), 8.67, 7.46],
    [...at(332.64, -12.89), 9.66, 8.44],
  ],
  walls: [...guardsAt.walls, ['cabin', [d, a, b, c], 0.076, 2.35], ['screen', panels, 0.22, 1.83]],
  solids: [
    ...guardsAt.solids,
    ...bushes(grounds),
    ...thicketEnds(grounds),
    ['seat', plot(at(45.02, 9.25), yaw, 2.2, 0.27), 0.57],
    ['bin', plot(binAt, yaw, 0.51, 0.51), 1.07],
    ...flags.map((p, i): [string, Quad, number] => ['stop-' + i, post(p), 2.94]),
    ...heads.map((p, i): [string, Quad, number] => ['signal-' + i, post(p), 3.71]),
    ...lamps.map(({ point }, i): [string, Quad, number] => ['lamp-' + i, post(point), 6.66]),
  ],
} satisfies PlacePlan
