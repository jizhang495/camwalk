import type { Vec2 } from '../../../../geo'
import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, post, type Edge, type Quad } from '../../yardPlan'

// South-east from the end of the separate cycle track, in metres along
// Huntingdon Road. Negative offsets are on the Sherlock Road side.
const axis: Vec2[] = [
  [-1114.5, -1648.5],
  [-1080.9, -1623.5],
  [-1075.3, -1618.8],
  [-1054.8, -1601.9],
  [-1024.5, -1576.5],
  [-1004.7, -1560.1],
  [-977.3, -1537.5],
  [-946.9, -1513.7],
]
export const { at: on, yaw: heading, long: end } = ruler(axis)
export const crossing = 75.76
const oxford: Vec2[] = [axis[7], [-916.1, -1551.1]]
export const zone = [offset(oxford, 10.65, -5.78), offset(oxford, 9.45, 6.27)]
export const patch = (right: number, ahead: number) => offset(oxford, 10.42 + ahead, -2.05 + right)
export const cornerYaw = Math.atan2(-30.8, 37.4)
export const roadName = offset(oxford, 14.8, -6.03)
export const plateYaw = cornerYaw + 1.17

// Keep a clear landing on w1432131044 between the two central signals.
export const signals: Vec2[] = [
  [crossing - 2.35, -6.15],
  [crossing - 2.35, -0.27],
  [crossing + 2.35, 6.15],
  [crossing + 2.35, 0.27],
]
export const islands: Vec2[] = [
  [crossing - 4.5, 0.25],
  [crossing + 4.5, -0.25],
  [100.2, 0],
  [197.8, 0],
]
export const lights: Vec2[] = [
  [14, -5.65],
  [25, 5.95],
  [43.8, -6.23],
  [53.7, 6.15],
  [72.7, -6.84],
  [81.2, 6.25],
  [102.7, -5.9],
  [108.2, 6.1],
  [133.1, -5.72],
  [145, 5.75],
  [165, -5.7],
  [180.2, 6.1],
  [197.9, -8.98],
]
export const cabinets: [s: number, width: number, height: number, finish: string][] = [
  [188.4, 1.2, 1.03, 'metal:#485455'],
  [190.3, 1.53, 1.18, 'metal:#42413a'],
  [192.17, 1.16, 1.01, 'metal:#333936'],
  [194.03, 1.36, 1.25, 'metal:#333d37'],
]
export const cabinetLine = -9.38
// Shift n9262024149 to the face of the modelled hedge. The measured
// point sits inside it. Keep a 1.2 m clear strip along w141699667.
export const seat = on(72.85, 9.65)
export const warnings = [on(63.9, -6.46), on(66.6, -6.22)]
const clipped = (s: number, t: number, o: number, height: number, tint: string): Edge => ({
  kind: 'privet',
  line: [on(s, o), on(t, o)],
  height,
  depth: 1.16,
  tint,
})

// The shorter gaps correspond to existing front walks. The longer ones
// leave vehicle access, including the recessed gravel drive of w161651900.
export const gardens: Edge[] = [
  {
    kind: 'leaves',
    line: [on(54.85, -10.8), on(70, -10.92), on(74.9, -11.2)],
    height: 1.92,
    depth: 1.22,
    tint: '#46542d',
    sprays: 2.9,
  },
  {
    kind: 'wall',
    line: [on(89.68, -10.65), on(94.08, -10.7)],
    height: 1.83,
    tint: 'brick:#c9ae7c',
    coping: 'brick:#8b5840',
  },
  {
    kind: 'wall',
    line: [on(99.4, -10.79), on(122.15, -10.65)],
    height: 1.83,
    tint: 'brick:#c9ae7c',
    coping: 'brick:#8b5840',
  },
  clipped(124.6, 135.5, -10.29, 1.78, '#435936'),
  clipped(146.5, 159.8, -10.16, 1.79, '#435733'),
  clipped(162.1, 180.7, -10.05, 1.89, '#50653b'),
  clipped(183.1, 195.45, -10.29, 2.11, '#435332'),
  {
    kind: 'privet',
    height: 2.01,
    depth: 1.25,
    tint: '#394c2e',
    line: [
      on(197.95, -10.07),
      on(206.85, -10.05),
      on(208.2, -10.75),
      offset(oxford, 13.2, -6.95),
      offset(oxford, 32.45, -6.93),
    ],
  },
  { kind: 'board', line: [on(101.2, 12.04), on(108, 12.4)], height: 1.68, tint: '#ece8dc' },
  clipped(188.1, 205.4, 10.24, 2.14, '#445532'),
  clipped(205.4, end, 10.2, 2.11, '#415531'),
]
const ways = ['w1032682153', 'w1032682160', 'w1032682155', 'w1032682156', 'w1032682159', 'w1032682157']
const fixed = [...signals, ...lights].map(([s, o]) => on(s, o))

export default {
  bounds: [-1119, -1655, -930, -1504],
  ways: [...ways, 'w1432131044'],
  unraised: ways,
  mouths: { w4076075: 1.64, w4195890: 1.53, w41988555: 1.38, w4076080: 1.1 },
  walls: guards({ edges: gardens }).walls,
  solids: [
    ...[...fixed, ...zone, ...warnings].map((at, i): [string, Quad, number] => [
      'column-' + i,
      post(at, 0.15),
      3,
    ]),
    ['street-plate', plot(roadName, plateYaw, 1.16, 0.06), 1.22],
    ['seat', plot(seat, heading(72.85), 1.65, 0.51), 0.93],
    ...islands.map(([s, o], i): [string, Quad, number] => ['keep-left-' + i, post(on(s, o), 0.36), 1.15]),
    ...cabinets.map(([s, w, h], i): [string, Quad, number] => [
      'cabinet-' + i,
      plot(on(s, cabinetLine), cornerYaw, w, 0.48),
      h,
    ]),
  ],
  // The 1 m last-return DSM captures the tall conifers. Estimate deciduous
  // crowns from the photographs. Keep the corner tree in surveyedGardensNorth.
  trees: [
    [-1085.3, -1607.9, 10.3, 7.3],
    [-1069.4, -1636, 9, 6.6],
    [-1059.9, -1627.3, 12.7, 8.5],
    [-1051.9, -1617.6, 11.5, 9.6],
    [-1047.7, -1614.7, 9.4, 7.5],
    [-1041.4, -1616.5, 10.3, 8.2, 'Cedrus'],
    [-1062.3, -1590, 10, 7.6, 'Taxus'],
    [-1053.8, -1581.9, 13.8, 10.4, 'Cedrus'],
    [-1048.4, -1577.3, 11.6, 8.5, 'Taxus'],
    [-1045.5, -1568, 8.4, 6.2],
    [-1020.3, -1591.3, 8.5, 6.7],
    [-1006.3, -1582.1, 8.3, 6.8],
    [-1026.1, -1559.3, 12.3, 8.5],
    [-1023, -1556.1, 10.2, 7.1],
    [-982.1, -1566, 17.5, 13, 'Cedrus'],
    [-991.1, -1532.7, 13.7, 11.2],
    [-976.6, -1522, 12.7, 8.9],
    [-968.7, -1517.6, 10.5, 7.6],
    [-961.5, -1546.1, 12.1, 7.7, 'Picea'],
    [-956, -1545, 4.5, 3.8],
  ],
} satisfies PlacePlan
