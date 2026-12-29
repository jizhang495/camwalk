import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, merge, plot, post, thicketEnds, type Quad, type Yard } from '../../yardPlan'

// Mitcham's Corner and Chesterton Road: the pavements before both parades, the
// garden of the Old Spring, the gardens behind the tall terrace, and the
// signals, posts, cabinets and cycle stands of the junction.
//
// The trees and the depth of the gardens behind the terrace are measured on the
// Environment Agency 1 m height survey of 11 December 2019. The furniture is read
// from the photographs in places/mitchamsCorner.ts to about a metre.

/** Along the fronts of the terrace, and of the two parades south of the road. */
export const terrace: Vec2[] = [
  [536.4, -1155.9],
  [603.6, -1178.5],
]
export const road: Vec2[] = [
  [666.4, -1188.9],
  [646.2, -1179.6],
  [628.4, -1173.8],
  [604.5, -1167.7],
  [574.4, -1158.6],
]
export const avenue: Vec2[] = [
  [561.5, -1124.8],
  [562.2, -1095.6],
  [562.8, -1071.8],
]
/** Along the east kerb of Victoria Avenue, between the two turns into Trafalgar Street. */
export const trafalgarMouth: Vec2 = [24, 32.5]
export const east: Vec2[] = [
  [666.4, -1188.9],
  [703.2, -1202.4],
  [718.7, -1207.6],
  [744.6, -1216.9],
]

/** Behind the terrace: metres along it from the west, then behind its rear wall. */
const rear = (u: number, v: number): Vec2 => [
  533.6 + 0.9482 * u - 0.3175 * v,
  -1164.4 - 0.3175 * u - 0.9482 * v,
]
const back: Vec2[] = [
  [539, -1168.6],
  [552, -1175.6],
  [566, -1180.4],
  [586, -1187.4],
  [597.4, -1190],
  [600, -1188.4],
]
const gault = 'gault:#a8976f',
  coping = 'gault:#8f7d5c'
const gardens: Yard = {
  paving: [14, 22, 30, 38, 53, 61].map((u, i) => ({
    ring: [rear(u, -0.4), rear(u + 6.6, -0.4), rear(u + 6.6, 2), rear(u, 2)],
    finish: i % 2 ? 'flags:#a8a59c' : 'brick:#8d6c5b',
  })),
  edges: [
    { kind: 'wall', line: back, height: 1.9, tint: gault, coping },
    ...[11, 18.5, 26, 33.5, 41, 56, 63].map((u, i): NonNullable<Yard['edges']>[number] => ({
      kind: 'board',
      line: [rear(u, -0.5), rear(u, 2.6 + Math.min(2.2, u * 0.05))],
      height: 1.6 + (i % 3) * 0.1,
      tint: ['#8a7558', '#7a6a55', '#6f6351'][i % 3],
    })),
  ],
  shrubs: [9, 15, 21, 28, 36, 39, 58, 61, 66].map((u, i): [number, number, number, string] => [
    ...rear(u, 2.6 + (i % 2) * 0.5),
    0.8 + (i % 4) * 0.2,
    ['#5d7f45', '#6f8a45', '#4f7038'][i % 3],
  ]),
}

/** Garden wall of the pub, with a stone ball on each pier. */
export const pubWall: Vec2[] = [
  [701, -1189.3],
  [700.3, -1191.8],
  [684.3, -1186.4],
  [684, -1183.4],
]
export const piers: Vec2[] = [
  [700.3, -1191.8],
  [697.1, -1190.72],
  [693.9, -1189.64],
  [690.7, -1188.56],
  [687.5, -1187.48],
  [684.3, -1186.4],
]
export const tables: [x: number, z: number, yaw: number][] = [
  [698.6, -1185.6, 0.3],
  [699.9, -1181.6, 0.2],
  [691.2, -1183.4, 0.4],
  [700.9, -1177.8, 0.1],
]
const pub: Yard = {
  paving: [
    {
      ring: [
        [701.2, -1189],
        [700.4, -1191.6],
        [684.4, -1186.3],
        [683.2, -1180],
        [683.2, -1166],
        [697.8, -1168.5],
        [705.6, -1168.7],
        [704.8, -1176.2],
      ],
      finish: 'aggregate:#b8a88c',
      y: -0.036,
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [
        [696.4, -1189.5],
        [685.2, -1185.7],
      ],
      height: 1.15,
      tint: '#4f7038',
      depth: 0.55,
    },
    {
      kind: 'board',
      line: [
        [684, -1183.4],
        [684, -1171.4],
      ],
      height: 1.7,
      tint: '#6f6351',
    },
  ],
}
const corner: Yard = {
  edges: [
    // Brambles and shrubs against the east gable of the terrace.
    {
      kind: 'leaves',
      line: [
        [602.9, -1184.6],
        [604.1, -1180.4],
      ],
      height: 1.9,
      tint: '#5b7440',
      depth: 1.15,
    },
  ],
}
export const yard = merge(gardens, pub, corner)

/** Seen by drivers along local +Z. */
export const signals: [x: number, z: number, yaw: number][] = [
  [604.4, -1163.1, 1.87],
  [600.6, -1172.3, 1.87],
  [606.5, -1181.4, 2.94],
  [616.6, -1181.2, 2.94],
  // The fork beyond the shops. On the islands either side of cycleway
  // w834724834 and on the east pavement south of w834724833.
  [552.85, -1144.45, 0.98],
  [556.45, -1142.35, 0.67],
  [563.74, -1143.4, -2.95],
]
export const cabinets: [x: number, z: number, w: number, h: number][] = [
  [600.4, -1161.9, 1.35, 1.08],
  [596.9, -1160.8, 0.78, 1.25],
  [604.4, -1188.2, 0.7, 1.1],
]
/** Posts along the kerb before the terrace. */
export const posts: Vec2[] = Array.from(
  { length: 14 },
  (_, i): Vec2 => [575.2 + i * 1.96, -1163.75 - i * 0.602]
)
/** Posts beside the shops of Victoria Avenue. */
export const avenuePosts: Vec2[] = [
  [565.1, -1123.4],
  [565.12, -1119.6],
  [565.15, -1115.8],
  [565.2, -1112],
  [565.24, -1108.2],
  [565.26, -1104.6],
  [565.6, -1092.4],
  [565.5, -1088.8],
  [565.4, -1100.9],
]
export const stands: { from: Vec2; to: Vec2; count: number; bikes: number[] }[] = [
  { from: [590.8, -1169], to: [593.6, -1169.9], count: 3, bikes: [1, 2, 1] },
  { from: [664.3, -1181.8], to: [668.6, -1183.2], count: 3, bikes: [1, 1, 2] },
  { from: [652.6, -1178], to: [655.8, -1179.1], count: 3, bikes: [0, 1, 0] },
  { from: [702.8, -1193], to: [706, -1194.1], count: 3, bikes: [1, 2, 1] },
  { from: [609.2, -1163.6], to: [612, -1164.5], count: 3, bikes: [2, 1, 1] },
]
/** Tall columns beside the main road, then the green ones of Victoria Avenue. */
export const lamps: [x: number, z: number, yaw: number, paint: 'grey' | 'green'][] = [
  [661.2, -1182.3, 3.46, 'grey'],
  // Keep this estimated column east of the crossing mapped on
  // 21 December 2026 (OSM w1596130254). The old spot was on its centre line.
  [625, -1167.56, 3.4, 'grey'],
  [585.4, -1155.5, 3.4, 'grey'],
  [588.9, -1168.2, 0.3, 'grey'],
  [697.4, -1193.4, 3.5, 'grey'],
  [558, -1108, Math.PI / 2, 'green'],
  [565.2, -1113.9, -Math.PI / 2, 'green'],
  [557.25, -1093.5, Math.PI / 2, 'green'],
]
export const islands: { at: Vec2; yaw: number }[] = [
  { at: [705.4, -1203.14], yaw: 0.324 },
  { at: [712.8, -1205.62], yaw: 0.324 },
]
// The order and spacing of the three posts on the west walk are estimated
// from the 2022 view along the kerb. Keep a clear walk against the houses.
export const turnLeft: Vec2 = [557.33, -1090.85]
export const warning: Vec2 = [557.14, -1092.25]
// One-way exit. Signs face the two approaches along Victoria Avenue.
export const exitSigns: Vec2[] = [
  [565.95, -1099.62],
  [568.28, -1093.98],
]
export const kegs: Vec2[] = [
  [554.7, -1125.4],
  [554.8, -1124.7],
  [554.9, -1124],
]
const { walls, solids } = guards(yard)
const named = (name: string, list: Quad[], height: number) =>
  list.map((quad, i): [string, Quad, number] => [name + '-' + i, quad, height])

export default {
  bounds: [535, -1208, 720, -1072],
  trees: [
    [564.2, -1177.4, 7.8, 4.4],
    [568.6, -1179, 8.6, 5],
    [574.6, -1182.2, 7.6, 4.2],
    [587.2, -1185.4, 8, 4.6],
    [594.4, -1187.3, 7.3, 4.2],
    [686.4, -1175.8, 10.1, 6],
    [688.6, -1180.4, 9.2, 5.6],
    [686, -1184, 7, 4],
    [687, -1171.6, 7.8, 4.6],
    [666.6, -1199.6, 6.9, 4.4],
  ],
  walls: [...walls, ['pub', pubWall, 0.34, 1.35]],
  solids: [
    ...solids,
    ...named(
      'table',
      tables.map(([x, z, yaw]) => plot([x, z], yaw, 1.8, 1.5)),
      0.76
    ),
    ...named(
      'signal',
      signals.map(([x, z]) => post([x, z], 0.16)),
      3.7
    ),
    ...named(
      'cabinet',
      cabinets.map(([x, z, w]) => plot([x, z], -0.3, w, 0.5)),
      1.2
    ),
    ...named(
      'post',
      [...posts, ...avenuePosts].map((at) => post(at, 0.16)),
      1
    ),
    ...stands.flatMap(({ from, to, count }, j) =>
      named(
        'stand-' + j,
        Array.from({ length: count }, (_, i) =>
          plot(
            [from[0] + ((to[0] - from[0]) * i) / (count - 1), from[1] + ((to[1] - from[1]) * i) / (count - 1)],
            Math.atan2(from[1] - to[1], to[0] - from[0]) + Math.PI / 2,
            1.3,
            0.4
          )
        ),
        1
      )
    ),
    ...named(
      'lamp',
      lamps.map(([x, z]) => post([x, z], 0.18)),
      6
    ),
    ...named(
      'island',
      islands.map(({ at, yaw }) => plot(at, yaw, 0.4, 0.3)),
      1
    ),
    ...named('turn', [post(turnLeft), post(warning)], 2.9),
    ...named(
      'exit',
      exitSigns.map((at) => post(at)),
      2.8
    ),
    ...thicketEnds(corner),
    ...named(
      'keg',
      kegs.map((at) => post(at, 0.44)),
      0.9
    ),
  ],
} satisfies PlacePlan
