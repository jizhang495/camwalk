import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { Floor } from './placeFloors'

// River Court of St John's College, between New Court and the Cripps Building.
// Arne Maynard's garden opened on 31 May 2026. Its opening booklet has a picture
// straight down on it, from which every bed, path and lawn here was measured:
// https://johnian.joh.cam.ac.uk/wp-content/uploads/2026/05/River-Court-A5-web.pdf
// U runs east from the Fisher Building along the south face of the Cripps
// Building and V runs south from that face, in metres.
export const garden = ([u, v]: Vec2): Vec2 => [-187.5 + 0.972 * u - 0.235 * v, -601.3 + 0.235 * u + 0.972 * v]
export const gardenYaw = Math.atan2(-0.235, 0.972)
const ground = (u: number, v: number) => terrainHeight(...garden([u, v]))

export type Kind = 'soil' | 'gravel' | 'path' | 'lawn' | 'setts'
export type Plot = [u0: number, u1: number, v0: number, v1: number]

/** Later pieces lie on earlier ones. */
export const plots: [Kind, ...Plot][] = [
  ['soil', -0.3, 42.9, 6, 32.6],
  // Paths of sawn stone, and the frame of the long lawn.
  ['path', -0.3, 9.4, 14, 15.9],
  ['path', 9.4, 10.9, 6, 18.5],
  ['path', 6.9, 12.2, 6.8, 8.3],
  ['path', 19.1, 37.7, 6.9, 8.4],
  ['path', 6.9, 21.7, 18.5, 25.6],
  ['path', 21.7, 28.3, 21, 22.9],
  ['path', 21.7, 28.3, 24.2, 25.6],
  ['path', 20, 21.7, 25.6, 32.6],
  ['path', 26.7, 28.3, 6, 25.6],
  ['path', 34.8, 36.4, 6, 19.7],
  ['path', 36.2, 42.9, 26.7, 28.2],
  // Terraces of narrow dark setts for the tables.
  ['setts', 36.4, 41.6, 11.9, 18.2],
  ['setts', 25.3, 36.2, 25.6, 30.4],
  ['setts', 34.7, 36.2, 30.4, 32.6],
  ['lawn', 12.2, 19.1, 6, 11.3],
  ['lawn', 28.3, 34.8, 10, 19.7],
  ['lawn', 8.1, 20.1, 19.7, 24.2],
]
/** Oval of pale gravel below the paths. */
export const oval = { u: 20.8, v: 17.8, a: 16.3, b: 12 }

/** Riven paving from New Court to the Cripps Building, which the mapped ways follow. */
export const walk: Plot = [2.9, 42.9, 34.3, 38.7]
/** The rill beside it, in three lengths between the ways across. */
export const rill: Plot[] = [
  [2.9, 20, 32.6, 34.3],
  [21.7, 34.7, 32.6, 34.3],
  [36.2, 42.4, 32.6, 34.3],
]

// ---- Raised levels. The ground of the walk falls evenly from the court to the
// river, where the garden has four steps of lawn about 0.4 m high. It also dips
// towards the paving below the Cripps Building. Low levels over it make up both.
type Point = [number, number, number]
export type Level = { kind: Kind | 'steps'; corners: Floor['corners']; risers?: number }
export const levels: Level[] = []
/** From the west edge at u0 to the east edge at u1. Heights run west north, west south, east north, east south. */
function lay(kind: Level['kind'], [u0, u1, v0, v1]: Plot, [a, b, c, d]: number[], risers?: number) {
  const at = (u: number, v: number, y: number): Point => {
    const [x, z] = garden([u, v])
    return [x, y, z]
  }
  levels.push({ kind, risers, corners: [at(u0, v1, b), at(u1, v1, d), at(u1, v0, c), at(u0, v0, a)] })
}
/** The head of the terraces, the lawn on each and the stone in front of it. */
export const terraces = {
  v: [20.9, 32.6] as Vec2,
  water: [33.1, 34.1] as Vec2,
  end: 35.8,
  from: 46.7,
  /** East face and level of each step. */
  steps: [
    [48.9, 1.82],
    [50.9, 1.67],
    [52.85, 1.53],
    [54.85, 1.4],
  ] as Vec2[],
}
const top = terraces.steps[0][1]
/** Head of the walk below the river arm, where it rises to the landing of the cloister. */
export const rise = { u: [42.35, terraces.from] as Vec2, v: [20.45, 22.6] as Vec2, level: 1.975 }
lay('path', [...rise.u, ...rise.v], [rise.level, ground(rise.u[0], rise.v[1]) + 0.012, rise.level, top])
for (const [v0, v1] of [
  [22.6, 26.7],
  [26.7, 32.6],
  [32.6, 38.7],
]) {
  const edge = (v: number) => ground(42.9, v) + 0.012
  lay('path', [42.9, terraces.from, v0, v1], [edge(v0), edge(v1), top, top])
}
terraces.steps.forEach(([face, y], i) => {
  const from = i ? terraces.steps[i - 1][0] : terraces.from
  lay('lawn', [from, face, terraces.v[0], terraces.end], [y, y, y, y])
})
/** Steps with handrails from the walk to the lower lawn, on the line of the mapped way. */
export const flight = { u: [terraces.from, 57.6] as Vec2, v: [36, 38.3] as Vec2, risers: 9 }
{
  const [a, b] = flight.v.map((v) => ground(flight.u[1], v) + 0.015)
  lay('steps', [...flight.u, ...flight.v], [top, top, a, b], flight.risers)
}
/** Level paving out from the cloister, in place of the dip in the ground. */
const cloister = 1.92,
  far = 6
const slope = (kind: Kind, u0: number, u1: number) => {
  const y = (u: number) => ground(u, far) + 0.012,
    near = (u: number) => Math.max(y(u) - 0.12, Math.min(cloister, y(u) + 0.25))
  lay(kind, [u0, u1, 0.4, far], [near(u0), y(u0), near(u1), y(u1)])
}
for (const [kind, u0, u1] of [
  ['soil', 0.3, 8.4],
  ['setts', 8.4, 12.3],
  ['soil', 12.3, 18.4],
  ['soil', 18.4, 24.4],
  ['setts', 24.4, 28.4],
  ['soil', 28.4, 35],
  ['soil', 35, 41.6],
] as const)
  slope(kind, u0, u1)

export const riverCourtFloors: Floor[] = levels.map(({ kind, corners }) => ({
  way: 'river-court-' + kind,
  corners,
  rails: 0,
}))

/** Reflecting pool on the lower lawn. The map draws it smaller and farther south. */
export const pool = { plot: [62.3, 70.5, 26.5, 34.9] as Plot, level: 1.04, edge: 0.32 }

// ---- Planting and furniture, by U and V.
/** Clipped blocks of copper beech: place, width and height. */
export const beeches: [u: number, v: number, w: number, h: number][] = [
  [12.8, 4.9, 1.3, 1.7],
  [23.4, 4.9, 1.3, 1.6],
  [5, 10.3, 1.2, 1.4],
  [7.6, 10.4, 1.2, 1.5],
  [12.9, 11.2, 1.4, 1.5],
  [18.4, 11.3, 1.4, 1.7],
  [23.6, 11.1, 1.2, 2.1],
  [29, 10.9, 1.3, 1.5],
  [34.1, 10.9, 1.3, 1.6],
  [4.9, 17.6, 1.2, 1.7],
  [7.5, 17.6, 1.1, 2],
  [13.1, 17.7, 1.3, 1.6],
  [18.6, 17.7, 1.2, 1.8],
  [23.5, 18.8, 1.2, 2.1],
  [29, 18.8, 1.3, 1.6],
  [34, 18.8, 1.3, 1.5],
  [7.5, 25.9, 1.3, 1.9],
  [13.2, 26, 1.2, 2],
  [18.6, 26.1, 1.2, 1.6],
  [23.5, 24.8, 1.2, 1.9],
  [28.8, 24.7, 1.3, 1.6],
  [34.2, 24.7, 1.4, 1.5],
  [18.6, 31.2, 1.2, 1.9],
  [23.5, 31.2, 1.2, 1.7],
  [35.3, 3.8, 1.3, 1.6],
]
/** Loose shrubs and small trees: place, width, height and the look of the leaves. */
export type Leaf = 'tamarisk' | 'fresh' | 'green' | 'dark' | 'olive'
export const bushes: [u: number, v: number, w: number, h: number, leaf: Leaf][] = [
  [3.6, 7.6, 3.2, 2.6, 'tamarisk'],
  [20.4, 3.2, 2.3, 2, 'tamarisk'],
  [3.8, 23.4, 3.6, 2.9, 'tamarisk'],
  [10.7, 30.2, 3.6, 2.8, 'tamarisk'],
  [5.2, 2.5, 1.7, 2.1, 'fresh'],
  [2.6, 19.3, 1.6, 1.9, 'fresh'],
  [4.5, 28.6, 1.2, 1.7, 'fresh'],
  [15.6, 30.3, 0.9, 1.5, 'fresh'],
  [15.2, 2.9, 1.5, 1.3, 'olive'],
  [32.3, 3.4, 1.6, 1.8, 'green'],
  [37.2, 2.4, 3.2, 3.4, 'green'],
  [38.8, 21.2, 2.4, 1.9, 'fresh'],
  [40.6, 10.1, 1.5, 1.6, 'dark'],
  [38.7, 30.6, 2.3, 1.8, 'green'],
  [61.2, 25.2, 1.3, 1, 'dark'],
  [61.2, 36.6, 1.3, 1, 'dark'],
  [58.7, 28.4, 1, 0.8, 'dark'],
]
/** Espaliered apples on wires beside the walk to the Cripps Building. */
export const espaliers: [from: Vec2, to: Vec2][] = [
  [
    [42.2, 22.4],
    [42.2, 26.3],
  ],
  [
    [42.2, 28.6],
    [42.2, 32.2],
  ],
]
/** Red tables with chairs, red benches and oak benches: place and the length along U or V. */
export const tables: [u: number, v: number, along: 'u' | 'v'][] = [
  [10, 2.7, 'v'],
  [26.2, 2.7, 'v'],
  [39.8, 14.9, 'v'],
  [31.2, 28.2, 'u'],
]
type Seat = [x: number, z: number, yaw: number]
/** Chairs round a table and the length of the bench on its other side, in the frame of the table. */
const settings: { chairs: Seat[]; bench?: [x: number, z: number, w: number] }[] = [
  {
    chairs: [
      [-0.6, -0.86, 0],
      [0.1, -0.95, 0.14],
      [0.75, -0.84, -0.06],
      [1.5, 0.05, -Math.PI / 2],
    ],
    bench: [0, 0.82, 1.5],
  },
  {
    chairs: [
      [-0.55, 0.85, Math.PI],
      [0.5, 0.88, Math.PI - 0.12],
      [-0.5, -0.86, 0.1],
      [0.55, -0.85, 0],
      [-1.45, -0.1, Math.PI / 2],
    ],
  },
]
export const seatsAt = (table: number) => settings[table % 2]
export const redBenches: [u: number, v: number][] = [
  [11.4, 15],
  [28.8, 22.1],
]
export const oakBenches: [u: number, v: number, length: number][] = [
  [15.2, 17.6, 2.9],
  [10.3, 26.3, 2.9],
]

export const noise = (i: number) => {
  const f = Math.sin(i * 91.7 + 47.3) * 43758.5453
  return f - Math.floor(f)
}
/** Sweet box and witch hazel below the redwoods, in rows. Every seventeenth plant is a tall hazel. */
export const understorey: { u: number; v: number; i: number; hazel: boolean }[][] = []
export const hazel = { w: 1.7, h: 1.8 }
for (let v = 39.6, i = 0; v < 47.4; v += 1.1) {
  const row: (typeof understorey)[0] = []
  for (let u = 3.6; u < 41.8; u += 1.2) {
    i++
    const a = u + 0.5 * (noise(i) - 0.5)
    // Leave the paved way from the tower and the stems of the trees clear.
    if (Math.abs(a - 34.4) < 1.9) continue
    row.push({ u: a, v: v + 0.4 * (noise(i + 300) - 0.5), i, hazel: i % 17 === 0 })
  }
  understorey.push(row)
}

/** Level of the garden at a point: a raised piece where there is one, or the ground. */
export function surface(u: number, v: number) {
  const [x, z] = garden([u, v])
  let y = terrainHeight(x, z)
  for (const { corners } of levels) {
    const [a, b, , d] = corners
    // The pieces are rectangles, so two sides give the shares of the way across.
    const share = (p: Point) =>
      ((x - a[0]) * (p[0] - a[0]) + (z - a[2]) * (p[2] - a[2])) / ((p[0] - a[0]) ** 2 + (p[2] - a[2]) ** 2)
    const [s, t] = [share(b), share(d)]
    if (s < 0 || s > 1 || t < 0 || t > 1) continue
    const c = corners[2]
    y = Math.max(y, a[1] * (1 - s) * (1 - t) + b[1] * s * (1 - t) + c[1] * s * t + d[1] * (1 - s) * t)
  }
  return y
}
/** The top piece of the garden at a point. */
export function kindAt(u: number, v: number): Kind | 'out' {
  let kind: Kind | 'out' = 'out'
  for (const [name, u0, u1, v0, v1] of plots) if (u >= u0 && u <= u1 && v >= v0 && v <= v1) kind = name
  if (kind === 'soil' && ((u - oval.u) / oval.a) ** 2 + ((v - oval.v) / oval.b) ** 2 < 1) return 'gravel'
  return kind
}
