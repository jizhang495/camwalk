import type { Vec2 } from '../../geo'
import { bend, type Corner } from './cornerPlan'
import { ruler, type ParkedCar } from './laidStreet'
import {
  east,
  eastAt,
  eastPlots,
  garden,
  jesusAt,
  south,
  southAt,
  southPlots,
  tenAt,
  type Plot,
} from './squareRowsPlan'
import { frameAt, type Frame } from './solidSpans'
import type { Edge } from './sturtonEdges'
import type { Yard } from './yardPlan'

// Front gardens of the south and east terraces of New Square, Jesus Terrace and the ground in
// front of the homes of 2023 in Elm Street. Figures only, no drawing. Seen in:
//   https://www.geograph.org.uk/photo/3820967 (5 October 2013), piers, rails and shrubs, posts of the green
//   https://www.geograph.org.uk/photo/1162660 (8 February 2008), the east gardens
//   https://www.geograph.org.uk/photo/8098545 (July 2025), box hedges, lamp and rails at No. 21
//   https://www.geograph.org.uk/photo/7826192 (16 July 2023), wall and gate north of 10 Jesus Terrace
//   https://www.geograph.org.uk/photo/7573431 (21 August 2023), beds in Elm Street
//   https://www.geograph.org.uk/photo/7859184 (August 2024), birch and beds
// The photographs show the gardens up to a metre deeper than the map leaves room for. Which
// garden has which shrub is an estimate away from those views.
type Sides = Record<-1 | 1, Edge>
const brick = 'stock:#b9b7a6',
  cap = 'stone:#bdb5a3'
export type Pier = { at: Vec2; yaw: number; high: number }
export const piers: Pier[] = []
const edges: NonNullable<Yard['edges']> = [],
  shrubs: NonNullable<Yard['shrubs']> = []

/** Half the free width at a garden gate. */
const gap = 0.56
function row(at: Frame, plots: Plot[], deep: (u: number) => number, end: number) {
  const yaw = Math.atan2(at(0, 0)[1] - at(1, 0)[1], at(1, 0)[0] - at(0, 0)[0])
  const pier = (u: number) => piers.push({ at: at(u, deep(u)), yaw, high: 1.1 })
  pier(0.17)
  for (const { l, w, doors } of plots) {
    const stops = [l, ...doors.flatMap((d) => [l + d - gap, l + d + gap]), l + w]
    for (let i = 0; i < stops.length; i += 2) {
      const [a, b] = [stops[i], stops[i + 1]]
      if (i) pier(a + 0.17)
      if (i < stops.length - 2) pier(b - 0.17)
      const [p, q] = [a + (i || !l ? 0.34 : 0), b - (i < stops.length - 2 ? 0.34 : 0)]
      if (q - p > 0.15)
        edges.push({
          kind: 'rails',
          line: [at(p, deep(p)), at(Math.min(q, end), deep(q))],
          height: 1,
          tint: brick,
          coping: cap,
        })
    }
  }
  pier(end - 0.17)
}
row(southAt, southPlots, garden.south, south.w)
row(eastAt, eastPlots, garden.east, east.w)
// The gardens close towards Jesus Terrace, Portland Place and the drive at the west end.
for (const [at, u, out] of [
  [southAt, 0.12, garden.south(0)],
  [southAt, south.w - 0.12, garden.south(south.w)],
  [eastAt, 0.12, garden.east(0)],
  [eastAt, east.w - 0.12, garden.east(east.w)],
] as const)
  edges.push({ kind: 'rails', line: [at(u, 0.05), at(u, out - 0.17)], height: 1, tint: brick, coping: cap })

const green = ['#4c6d3b', '#5d7f45', '#6f8a45', '#4f7038', '#8a9a4c']
for (const [u, out, size, tint] of [
  [2, 0.75, 1.3, 0],
  [7.4, 0.75, 1, 1],
  [12.9, 0.8, 1, 3],
  [18.6, 0.8, 0.9, 2],
  [24, 0.8, 0.8, 4],
  [35.4, 0.85, 1, 1],
  [48.6, 0.85, 1.05, 0],
  [55.6, 1, 0.9, 3],
  [61.2, 1, 0.8, 4],
  [66.6, 1.05, 1.1, 2],
  [77.9, 1.1, 0.9, 1],
  [83.4, 1.1, 1.2, 0],
] as const)
  shrubs.push([...southAt(u, out), size, green[tint]])
for (const [u, out, size, tint] of [
  [3.7, 0.65, 1, 1],
  [8.8, 0.65, 0.9, 2],
  [14.2, 0.65, 1, 3],
  [19.2, 0.65, 1.1, 0],
  [24.6, 0.65, 1.35, 1],
  [29.1, 0.65, 1.3, 1],
  [35, 0.65, 0.9, 2],
  [41, 0.65, 0.9, 3],
] as const)
  shrubs.push([...eastAt(u, out), size, green[tint]])
// Clipped box behind the rails of 22 to 24, light green in the summer of 2025.
for (const i of [6, 7, 8]) {
  const { l } = eastPlots[i + 1]
  edges.push({
    kind: 'hedge',
    line: [eastAt(l + 0.3, 0.75), eastAt(l + 3.3, 0.75)],
    height: 1.2,
    depth: 0.6,
    tint: '#87a04a',
  })
}
// Garden wall from 10 Jesus Terrace to the terrace of the square, with a boarded gate that is shut.
const [c, d]: Vec2[] = [tenAt(14.25, -0.13), [771.1, -217.1]]
const between = (t: number): Vec2 => [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t]
edges.push(
  {
    kind: 'wall',
    line: [between(0), between(0.52)],
    height: 1.95,
    tint: 'stock:#d0cfbd',
    coping: 'stock:#a3a192',
  },
  { kind: 'board', line: [between(0.52), between(0.58)], height: 1.9, tint: '#38473f' },
  {
    kind: 'wall',
    line: [between(0.58), between(0.985)],
    height: 1.8,
    tint: 'stock:#c3c3b3',
    coping: 'stock:#a3a192',
  },
  // The wall of No. 9 comes forward to the wall along Elm Street.
  {
    kind: 'wall',
    line: [jesusAt(43.6, -0.12), [762.35, -178.2]],
    height: 2.1,
    tint: brick,
    coping: 'stock:#a3a192',
  }
)
// Elm Street: louvred gates in the gaps between the homes, gravel yards and small beds.
const lane = frameAt([691.9, -222.9], Math.atan2(222.9 - 218.7, 700.9 - 691.9))
/** Middle, direction and width of each gate. */
export const gates: { at: Vec2; yaw: number; w: number }[] = (
  [
    [
      [681.1, -228.1],
      [682, -227.7],
    ],
    [
      [737.9, -198.05],
      [738.6, -195.95],
    ],
  ] as [Vec2, Vec2][]
).map(([a, b]) => ({
  at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
  yaw: Math.atan2(a[1] - b[1], b[0] - a[0]),
  w: Math.hypot(b[0] - a[0], b[1] - a[1]),
}))
const gravel = 'aggregate:#cdb98f',
  slabs = 'pavement:#c3bdb0'
// The first ring runs along the fronts of 18 to 11 and ends under the edge of the lane.
const paving: NonNullable<Yard['paving']> = (
  [
    [
      gravel,
      [676.5, -230.2],
      [686.6, -225.5],
      [691.9, -222.9],
      [700.9, -218.7],
      [711.3, -213.9],
      [715.4, -212],
      [721.5, -209.6],
      [725, -208],
      [726.5, -211.2],
      [727.9, -210.6],
      [725.8, -205.8],
      [729.3, -204.2],
      [729.9, -202.8],
      [733.8, -201],
      [735.9, -205.6],
      [737.4, -204.9],
      [734.8, -199.4],
      [738, -198],
      [740.6, -203.5],
      [741.8, -202.9],
      [738.5, -195.8],
      [742, -194.2],
      [741.5, -192],
      [727.4, -202.6],
      [718.7, -208.5],
      [709.1, -213.8],
      [676.6, -229],
    ],
    [gravel, [686.6, -225.5], [691.9, -222.9], [695.1, -229.8], [691.2, -231.7]],
    [
      gravel,
      [700.9, -218.7],
      [711.3, -213.9],
      [714.1, -219.9],
      [709.6, -222.1],
      [707.6, -223.6],
      [704, -225.3],
    ],
    [gravel, [715.4, -212], [721.5, -209.6], [724.4, -216], [721.5, -216.7], [718.4, -218.2]],
    // Beside 9, 9a and 10 the slabs reach the walls.
    [
      slabs,
      [742, -194.2],
      [742.7, -193.8],
      [747.5, -191.5],
      [746.8, -189.8],
      [751.2, -187.7],
      [751.3, -186.8],
      tenAt(0, 0),
      [756.8, -180.6],
      [748.8, -186.6],
      [741.5, -192],
    ],
    // Both corners of Portland Place.
    [slabs, [781.5, -217.2], [800.2, -209.9], [800.5, -210.9], [781, -218.3]],
    // Tarmac before the wide shutter behind the corner house. No photograph shows it.
    [
      'asphalt:#b4afa5',
      [800.1, -209.9],
      [800.35, -210.5],
      [804.35, -208.95],
      [802.35, -204.1],
      [797.85, -204.8],
    ],
    [slabs, eastAt(east.w, 0.1), eastAt(east.w, -8.6), eastAt(east.w + 1.2, -8.6), eastAt(east.w + 1.2, 0.1)],
  ] as [string, ...Vec2[]][]
).map(([finish, ...ring]) => ({ ring, finish }))
for (const [u, out] of [
  [0.7, 0.35],
  [1.9, 0.4],
  [5.9, 0.35],
  [7, 0.4],
] as const)
  shrubs.push([...lane(u, out), 0.6 + 0.12 * (Math.round(u) % 2), green[Math.round(u) % 5]])
export const birch = { at: [706, -216.6] as Vec2, high: 13 }
for (const [x, z, size, tint] of [
  [702.4, -219.2, 0.8, 1],
  [709.2, -216.1, 0.7, 2],
  [728.6, -204.0, 0.75, 1],
  [727.6, -204.4, 0.6, 4],
] as const)
  shrubs.push([x, z, size, green[tint]])
export const yard: Yard = { paving, edges, shrubs }

export const square = ruler([
  [636.8, -254.3],
  [642.3, -252],
  [645.7, -252.6],
  [692.1, -267.4],
  [711.3, -259.2],
  [770.3, -232.1],
  [781.5, -227.4],
])
export const side = ruler([
  [781.5, -227.4],
  [805.8, -286.8],
])
export const terrace = ruler([
  [757.4, -178.4],
  [778.7, -220.5],
  [781.5, -227.4],
])
/** Metres along each way, to the kerb and to the back of the pavement, on the left (-1) and right. */
export const kerbs: Record<'w147495423' | 'w3986808' | 'w3986856', Sides> = {
  w147495423: {
    // The green comes up to a plain kerb.
    [-1]: [
      [0, 2.95, 3.1],
      [50, 2.95, 3.1],
      [62, 2.3, 2.45],
      [150, 2.3, 2.45],
      [156.1, 2.95, 3.1],
    ],
    1: [
      [0, 2.95, 4.43],
      [55, 2.95, 4.43],
      [58.5, 1.8, 3.25],
      [75, 2, 3.5],
      [90, 2, 3.45],
      [105, 1.85, 3.3],
      [120, 1.8, 3.25],
      [135, 1.7, 3.1],
      [148, 1.7, 3.12],
      [151, 2.2, 4.2],
      [156.1, 2.95, 4.43],
    ],
  },
  w3986808: {
    [-1]: [
      [0, 2.4, 2.55],
      [58, 2.4, 2.55],
      [64.2, 2.75, 2.9],
    ],
    1: [
      [0, 1.7, 3.1],
      [58, 1.7, 3.1],
      [61, 2.3, 3.8],
      [64.2, 2.75, 4.23],
    ],
  },
  w3986856: {
    [-1]: [
      // Up to the corner of Elm Street, which has its own kerb below
      [0, 4.4, 4.42],
      [4.3, 4.4, 4.42],
      [4.4, 2.06, 3.46],
      [5.4, 1.75, 3.2],
      [10, 2.05, 3.5],
      [15, 2.55, 3.95],
      [19.5, 2.75, 4.2],
      [26, 2.9, 4.35],
      [44, 2.9, 4.35],
      [54.6, 2.9, 4.3],
    ],
    1: [
      [0, 3.4, 5.1],
      [5, 3.6, 5.3],
      [16, 3.35, 5.1],
      [23, 3.1, 4.8],
      [30, 2.8, 4.5],
      [38, 2.6, 4.3],
      [44.5, 2.4, 3.95],
      [49.4, 1.7, 3.1],
      [54.6, 1.7, 3.1],
    ],
  },
}
/** The corner of Jesus Terrace and Elm Street, round the house at 1 Jesus Terrace. */
export const elmCorner: Corner = {
  kerb: bend([753.9, -183.1], [755.9, -181.7], [757.55, -183.26]),
  back: [
    [756.85, -184.42],
    [755.35, -185.06],
  ],
  finish: 'pavement:#cbc5b9',
  yaw: -0.641,
}
/** Where a side road leaves no kerb. */
export const mouths: Record<keyof typeof kerbs, Record<-1 | 1, Vec2[]>> = {
  w147495423: { [-1]: [[151.5, 156.1]], 1: [[150.6, 156.1]] },
  w3986808: { [-1]: [[0, 3.4]], 1: [[61.6, 64.2]] },
  w3986856: {
    [-1]: [
      [0, 4.4],
      [48.6, 54.6],
    ],
    1: [
      [0, 4.6],
      [44.9, 49.6],
    ],
  },
}
/** Double yellow lines. */
export const lines: Record<keyof typeof kerbs, [side: -1 | 1, from: number, to: number][]> = {
  w147495423: [
    [1, 58.5, 150],
    [-1, 62, 151],
  ],
  w3986808: [[1, 0, 61]],
  w3986856: [
    [1, 4.8, 44.7],
    [-1, 5, 21],
  ],
}
/** Black posts round the green. */
export const posts: Vec2[] = [
  ...Array.from({ length: 29 }, (_, i) => square.at(62 + i * 3.05, -2.85)),
  ...Array.from({ length: 17 }, (_, i) => side.at(5 + i * 3.1, -2.95)),
]
/** The old lamp at No. 21 and the tall columns of the south side. */
export const lantern: Vec2 = side.at(1.4, 1.95)
export const columns: Vec2[] = [square.at(83, 2.25), square.at(121, 2.05)]
export const cars: ParkedCar[] = [
  [24.5, 0, 0],
  [30.2, 3, 0],
  [35.9, 6, 1],
].map(([s, paint, turned]) => ({
  at: terrace.at(s, -1.9),
  yaw: terrace.yaw(s) + (turned ? Math.PI : 0),
  paint,
}))
