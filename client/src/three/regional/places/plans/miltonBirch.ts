import type { Vec2 } from '../../../../geo'
import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { bushes, guards, type Edge, type Yard } from '../../yardPlan'

// w574888169 between the Arbury Road signals and Fraser Road. Distances
// start at the bend opposite the end of the path to Berrylands. Positive
// offsets are towards the even numbers, on the inbound bus lane side.
// © OpenStreetMap contributors, December 2026.
const road = ruler([
  [1161.2, -1900.9],
  [1171.4, -1918.4],
  [1179.6, -1929.4],
  [1197.7, -1951.8],
  [1210.4, -1965.5],
  [1294.4, -2046.8],
  [1305.4, -2058.1],
  [1333.3, -2084.7],
  [1407.5, -2149.1],
  [1468.8, -2203],
  [1496.3, -2227.8],
  [1553.7, -2277.6],
])
export const start = -81.46,
  end = start + road.long
export const at = (s: number, r: number) => road.at(s - start, r)
export const yaw = (s: number) => road.yaw(s - start)

// The new stops on either side of Downham’s Lane and Fraser Road. Each
// shelter faces the road, with a boarding path and a marked tactile cut
// across the red track. The platforms are on the side of the carriageway
// with the bus lane on the east. Shift the Fraser Road outbound pole off
// the mapped driving lane. Dimensions and positions of glass are estimated.
export const stops = [
  { flag: 223.48, r: -4.35, crossing: 221.43, seat: 226.12, back: -5.45 }, // n533790910
  { flag: 238.27, r: 7.39, crossing: 243.71, seat: 240.73, back: 8.84 }, // n533791454
  { flag: 433.55, r: -4.13, crossing: 429.57, seat: 436.09, back: -5.49 }, // n533791027
  { flag: 455.42, r: 6.88, crossing: 459.9, seat: 452.81, back: 8.04 }, // n297935849
]
export const shelterWidth = 3.18,
  shelterDepth = 0.99
export const shelters = stops.map(({ seat, back }) => {
  const side = Math.sign(back)
  const face = yaw(seat) + (side > 0 ? Math.PI : 0)
  const centre = at(seat, back - (side * shelterDepth) / 2)
  return { centre, face }
})

// Stand the guards on the two ends and back, leaving the seat accessible.
type Wall = NonNullable<PlacePlan['walls']>[number]
const walls = shelters.flatMap(({ centre, face }, i): Wall[] => {
  const [a, b, c, d] = boxAt(centre, face, shelterWidth - 0.08, shelterDepth - 0.1)
  const seat: Vec2 = [centre[0] - 0.25 * Math.cos(face), centre[1] + 0.25 * Math.sin(face)]
  const [e, f] = boxAt(seat, face, 2.2, shelterDepth - 0.56)
  return [
    ['screen-' + i, [d, a, b, c], 0.08, 2.34],
    ['bench-' + i, [e, f], 0.38, 0.58],
  ]
})

// n12279656195, straight crossing without a central island. Heads face
// traffic approaching from both directions. Keep both red tracks clear.
export const heads: Vec2[] = [
  [301.4, -3.94],
  [306.6, 6.8],
]
export const pillar = at(225.44, -9.97) // EIIR n21449654, behind the wider walk
export const gatepost = at(201.61, -11.16)
export const lamps: Vec2[] = [
  [-71.4, -4.64],
  [-42, 6.4],
  [-13, -4.61],
  [14.5, 6.22],
  [40.2, -4.81],
  [66.3, 6.36],
  [94.1, -4.94],
  [118.5, 6.78],
  [146.4, -4.75],
  [175.9, 6.36],
  [197.2, -4.62],
  [227.8, 7.14],
  [254.7, -4.4],
  [281.4, 7.32],
  [308.6, -4.12],
  [339.2, 7.38],
  [366.8, -4.1],
  [393, 7.75],
  [416, -4.18],
  [443.9, 7.32],
]
const points = (list: Vec2[]) => list.map(([s, r]) => at(s, r))

// Fit the nearest existing stems back into the grass, off the cycle
// running surface. Additional young street trees fill the longer breaks.
const trees: NonNullable<PlacePlan['trees']> = [
  [...at(-46.7, 6.46), 6.6, 4.6],
  [...at(8.02, 6.43), 6.8, 5.4],
  [...at(13.72, -4.75), 6.3, 4.1],
  [...at(20.55, 5.87), 6.1, 4.9],
  [...at(29.96, -4.92), 7, 5.4],
  [...at(61.72, -5.05), 5.3, 4.2],
  [...at(74.45, -5.03), 6.51, 4.3],
  [...at(79.66, 6.55), 5.92, 4.2],
  [...at(99.2, 16.62), 5.42, 3.93],
  [...at(105.7, 6.6), 4.8, 3.7],
  [...at(123.49, 16.81), 5.9, 4.4],
  [...at(141.96, 6.55), 5.91, 4.3],
  [...at(149.08, -5.04), 6.73, 4.73],
  [...at(156.79, 6.48), 6.45, 4.51],
  [...at(159.62, -5.17), 6.1, 4.62],
  [...at(173.4, 6.33), 5.95, 4.74],
  [...at(181.83, -5.2), 6.13, 4.53],
  [...at(199.51, 7.02), 6.5, 4.28],
  [...at(200.72, -5.03), 5.51, 4.7],
  [...at(220.81, -15.87), 9.76, 5.82],
  [...at(245.45, 7.97), 6.32, 4.9],
  [...at(318.65, -4.56), 5.7, 4.19],
  [...at(345.72, 18), 5.79, 4.32],
  [...at(355.8, 7.52), 4.21, 3.6],
  [...at(371.28, 17.99), 9.82, 7.14],
  [...at(440.99, -4.68), 5.45, 4.25],
]

// Public edge of the even-numbered gardens. Bound the openings by the
// mapped semis, spreading the gravel towards the front. Estimate widths
// and tints from Geograph 4831278, 5134413 and 5134408. Keep generous
// gaps in the frontage behind every drive, with no inferred gates.
type Entry = [centre: number, width: number, front: number, flare: number]
export const entries: Entry[] = [
  [75.5, 3.25, 22.56, -1.38],
  [84.83, 3.35, 23.61, 0.93], // 244–246
  [94.27, 3.18, 20.88, -0.52],
  [102.86, 3.21, 23.89, -0.33],
  [114.21, 3.01, 23.99, -0.28],
  [120.94, 3.35, 23.88, -1.92],
  [129.64, 3.18, 24.18, 0.62],
  [146.37, 3.43, 20.96, -1.73],
  [152.82, 2.94, 21.24, 0.71],
  [162.93, 3.24, 21.2, -0.87],
  [170.84, 3.08, 20.68, 1.42],
  [184.63, 3.47, 18.91, 2.03],
  [194.19, 3.53, 22.34, 1.39],
  [206.38, 3.16, 22, 0.72],
  [215.76, 3.12, 21.96, 0.83],
  [249.95, 3.68, 20.84, 1.72],
  [263.69, 3.53, 20.69, -1.09],
  [275.64, 3.02, 21.31, -1.24],
  [285.67, 3.06, 21.4, -1.58],
  [293.11, 2.83, 21.51, 1.27],
  [300.65, 2.66, 21.62, 1.62],
  [310.91, 3.32, 22.91, 1.19],
  [328.26, 3.21, 21.48, 1.12],
  [342.53, 3.12, 22.58, -2.21],
  [349.28, 3.22, 22.96, 0.78],
  [359.5, 3.33, 22.86, -3.13],
  [367.4, 3.19, 23.58, 0.25], // 298–300
]
// Left turns into the four forecourts seen in 4831282 and 5134785.
// By Middleton the nearer hedge line and breaks for drives are clear
// in 5134408. Estimate individual breaks from the building outlines.
export const westEntries: Entry[] = [
  [176.79, 3.26, -20.68, -0.27],
  [190.43, 3.2, -19.97, 0.89],
  [204.04, 3.65, -18.13, 0.46],
  [210.22, 3.36, -18.2, 0.31],
  [284.73, 3.43, -14.79, 1.2],
  [300.5, 3.19, -17.71, -0.62],
  [316.55, 3.41, -17.54, 1.07],
  [329.35, 3.27, -16.4, -0.61],
  [357.96, 3.21, -14.72, -0.58],
  [366.71, 3.38, -19.88, 1.14],
  [378.37, 3.19, -16.95, -0.31],
  [396.18, 3.4, -15.82, 1.65],
  [413.72, 3.62, -14.29, 1.28],
  [423.52, 3.79, -17.56, 1.3],
  [444.51, 3.41, -16.85, -1.52],
]

const formats = ['aggregate:#b5ac9a', 'herringbone:#ab8371', 'aggregate:#afa693', 'asphalt:#90918e']
const garden = (a: number, b: number, r: number, h: number, tint: string, wall = false): Edge => ({
  kind: wall ? 'wall' : b - a > 5 ? 'privet' : 'hedge',
  line: [at(a, r), at(b, r)],
  height: h,
  depth: wall ? 0.24 : 0.69,
  tint,
})
export const fronts = {
  paving: [
    ...[...entries, ...westEntries].map(([s, w, r, d], i) => ({
      ring: [
        at(s - w / 2, r > 0 ? 10 : -8.68),
        at(s + w / 2, r > 0 ? 10 : -8.68),
        at(s + d + w * 0.69, r + Math.sign(r) * 0.05),
        at(s + d - w * 0.69, r + Math.sign(r) * 0.05),
      ],
      finish: formats[i % formats.length],
      y: -0.018,
    })),
    // Gravel court of Parisian House. The path leads behind the bay
    // to the side entrance. Keep the adjoining entrance clear too.
    {
      ring: [at(197.08, -11.28), at(207.07, -11.64), at(207.12, -18.65), at(197.11, -18.46)],
      finish: 'aggregate:#c3ad8d',
      y: -0.016,
    },
    {
      ring: [at(205.01, -18.15), at(207.14, -18.22), at(207.4, -25.46), at(205.24, -25.39)],
      finish: 'aggregate:#bda98d',
      y: -0.017,
    },
    {
      ring: [at(209.4, -18), at(212.56, -18.05), at(212.53, -21.6), at(210.03, -21.51)],
      finish: 'asphalt:#918d81',
      y: -0.017,
    },
  ],
  edges: [
    garden(179.12, 188.22, -11.42, 1.38, '#607038'),
    garden(192.5, 196.63, -11.38, 1.14, '#4c6531'),
    garden(197.44, 201.72, -11.16, 0.67, 'brick:#ae624d', true),
    {
      kind: 'wall',
      line: [at(197.44, -11.16), at(197.06, -18.3)],
      depth: 0.22,
      height: 0.82,
      tint: 'brick:#ae624d',
    },
    garden(212.31, 224.17, -11.64, 1.64, '#56643b'),
    garden(226.57, 231.76, -11.72, 1.71, '#4c6134'),
    garden(287.03, 298.25, -10.41, 0.83, 'brick:#954d38', true),
    garden(306.53, 314.28, -10.6, 1.49, '#50682c'),
    garden(318.81, 327.13, -10.67, 1.7, '#647344'),
    garden(331.55, 340.72, -10.82, 1.18, '#79804a'),
    garden(341.54, 348.2, -10.83, 1.69, '#64733b'),
    garden(353.88, 355.71, -10.93, 1.42, '#6b8149'),
    garden(360.24, 364.39, -10.74, 0.64, 'brick:#924533', true),
    garden(368.88, 376.21, -10.64, 1.97, '#536e3d'),
    garden(380.57, 383.41, -10.72, 1.32, '#6b7445'),
    garden(398.48, 411.65, -10.47, 1.81, '#576b39'),
    garden(416.29, 421.21, -10.42, 0.71, 'brick:#b97549', true),
    garden(425.83, 435.32, -11.18, 1.58, '#667b44'),
    garden(436.7, 442.12, -11.16, 1.78, '#4a613d'),
    garden(77.41, 82.72, 12.62, 1.43, '#738147'),
    garden(86.85, 91.85, 12.83, 1.63, '#788a4f'),
    garden(96.37, 100.84, 12.53, 0.79, 'brick:#996251', true),
    garden(104.96, 112.23, 12.77, 1.86, '#526e3f'),
    garden(116.17, 118.81, 12.81, 0.58, 'brick:#a67359', true),
    garden(123, 127.44, 12.93, 1.36, '#69743e'),
    garden(131.96, 135.2, 12.81, 1.86, '#475832'),
    garden(142.12, 144.32, 13.03, 0.7, 'brick:#ae765f', true),
    garden(148.36, 150.98, 12.96, 1.64, '#514f33'),
    garden(154.63, 161.06, 12.91, 1.42, '#586833'),
    garden(165.14, 168.61, 13.03, 0.55, 'brick:#945844', true),
    garden(173.01, 182.42, 13.11, 1.85, '#436038'),
    garden(187.09, 191.87, 13.64, 1.3, '#4a542c'),
    garden(196.81, 203.13, 13.97, 0.68, 'brick:#a36c4f', true),
    garden(208.37, 213.79, 14.31, 1.58, '#4e6436'),
    garden(217.72, 221.26, 14.35, 1.26, '#5d693d'),
    garden(229.57, 233.11, 14.49, 0.84, 'brick:#a2644e', true),
    garden(239.13, 241.82, 14.46, 1.41, '#4c582f'),
    garden(252.48, 261.52, 14.33, 1.81, '#43532c'),
    garden(266.17, 273.35, 14.38, 1.62, '#404f30'),
    garden(278.14, 283.63, 14.31, 0.71, 'brick:#955b48', true),
    garden(287.77, 291.31, 14.42, 1.22, '#475b3b'),
    garden(295.26, 298.87, 14.53, 1.63, '#47542b'),
    garden(306.41, 308.88, 14.47, 0.67, 'brick:#9a5849', true),
    garden(313, 319.73, 14.45, 1.93, '#4e602e'),
    garden(330.47, 335.61, 14.66, 1.54, '#504d2b'),
    garden(338.72, 340.37, 14.51, 1.06, 'brick:#965746', true),
    garden(344.41, 347.25, 14.44, 1.35, '#545f38'),
    garden(351.33, 356.63, 14.43, 1.53, '#4a5b34'),
    garden(361.76, 365.13, 14.26, 1.41, '#5e4d36'),
    garden(369.55, 372.78, 14.3, 1.92, '#414528'),
  ],
  shrubs: [
    [...at(181.96, -13.28), 2.61, '#6a8445'],
    [...at(186.02, -12.54), 1.48, '#687839'],
    [...at(196.1, -14.21), 2.03, '#758742'],
    [...at(217.4, -13.96), 3.65, '#42602d'],
    [...at(221.26, -13.81), 2.61, '#4f7234'],
    [...at(292.34, -11.77), 2.1, '#687f3f'],
    [...at(312.61, -12.19), 2.33, '#657e3a'],
    [...at(323.37, -12.91), 2.92, '#814a2e'],
    [...at(335.18, -12.47), 2.81, '#586e3c'],
    [...at(345.51, -12.76), 1.84, '#668239'],
    [...at(362.31, -12.27), 1.74, '#576d3a'],
    [...at(371.11, -12.87), 2.72, '#5f7b3a'],
    [...at(381.97, -12.01), 1.42, '#7c893e'],
    [...at(404.91, -12.65), 2.53, '#65833f'],
    [...at(81.44, 14.82), 2.21, '#58693b'],
    [...at(91.02, 14.2), 1.18, '#839344'],
    [...at(97.78, 13.77), 1.36, '#897439'],
    [...at(109.53, 14.74), 2.92, '#586938'],
    [...at(111.13, 14.44), 1.84, '#8c7947'],
    [...at(116.84, 14.11), 1.38, '#415c34'],
    [...at(125, 14.37), 2.21, '#626d38'],
    [...at(134.89, 16.92), 3.33, '#4e612f'],
    [...at(133.49, 14.81), 2.69, '#526337'],
    [...at(177.04, 15.62), 3.15, '#617e39'],
    [...at(179.23, 15.16), 2.63, '#56753b'],
    [...at(201.57, 16.34), 2.31, '#8a7543'],
    [...at(209.82, 16.27), 2.15, '#4e6a36'],
    [...at(255.45, 16.01), 2.42, '#556b46'],
    [...at(269.94, 16.33), 2.92, '#556633'],
    [...at(281.39, 15.56), 1.54, '#76693a'],
    [...at(315.66, 17.02), 3.09, '#65843e'],
    [...at(318.08, 15.82), 1.71, '#5f7f36'],
    [...at(333.21, 16.88), 2.76, '#597541'],
    [...at(354.08, 16.18), 2.34, '#6a784b'],
    [...at(370.89, 15.66), 2.65, '#623d2b'],
  ],
} satisfies Yard

const ways = ['w574888169']
export default {
  bounds: [1150, -2285, 1563, -1893],
  ways,
  unraised: ways,
  // Keep the continuous paths flush all the way across the side roads.
  mouths: { w4047749: 6.1, w90272693: 6.2, w4047753: 6, w1023394527: 5.8 },
  walls: [...walls, ...guards(fronts).walls],
  solids: [
    ...bushes(fronts),
    ...solids.posts('lamp', points(lamps), 0.18, 3.6),
    ...solids.posts('signal', points(heads), 0.21, 3.65),
    ...solids.posts(
      'flag',
      stops.map(({ flag, r }) => at(flag, r)),
      0.18,
      2.94
    ),
    ...solids.posts('pillar', [pillar], 0.51, 1.41),
    ...solids.posts('gatepost', [gatepost], 0.41, 1.21),
  ],
  trees,
} satisfies PlacePlan
