import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'

// Back gardens, yards and parking places as plain data. A plan in places/plans
// keeps one of these. Its painter draws it with yardParts.ts, and guards()
// closes the same walls, sheds and cars to walkers. Sizes are metres on the map.

export type Quad = [Vec2, Vec2, Vec2, Vec2]
export type Edge = {
  /** Close boards, upright palings, brick with a coping, a clipped or loose hedge, iron rails on a low wall. */
  kind: 'board' | 'palings' | 'wall' | 'hedge' | 'privet' | 'leaves' | 'rails'
  line: Vec2[]
  height: number
  tint: string
  depth?: number
  coping?: string
  /** Sprays per square metre of a loose hedge, 4.5 unless given. More of them hide its core. */
  sprays?: number
}
/** Local +Z faces out of the door. `roof` slopes both ways when the ridge is higher than the eaves. */
export type Shed = {
  at: Vec2
  yaw: number
  size: [wide: number, deep: number, eaves: number, ridge: number]
  walls: string
  roof: string
  door?: string
  glass?: boolean
}
/** The nose points along local +Z. Paint is an index of vehiclePanels.ts. */
export type Vehicle = { at: Vec2; yaw: number; paint: number; scale: number }
export type Yard = {
  paving?: { ring: Vec2[]; finish: string; y?: number }[]
  edges?: Edge[]
  sheds?: Shed[]
  shrubs?: [x: number, z: number, size: number, tint: string][]
  cars?: Vehicle[]
  /** Wheeled bins, with the lid opening along local +Z. */
  bins?: [x: number, z: number, yaw: number, tint: string][]
}

/** Position and direction of parked cars from their middle and the point the nose looks at. */
export const parked = (at: Vec2, towards: Vec2, paint: number, scale = 1): Vehicle => ({
  at,
  yaw: Math.atan2(towards[0] - at[0], towards[1] - at[1]),
  paint,
  scale,
})

/** Metres along a line, then to the right of it, as a place on the map. */
export function offset(line: Vec2[], s: number, r: number): Vec2 {
  for (let i = 1; ; i++) {
    const [a, b] = [line[i - 1], line[i]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (s > d && i < line.length - 1) {
      s -= d
      continue
    }
    const u = (b[0] - a[0]) / d,
      v = (b[1] - a[1]) / d
    return [a[0] + u * s - v * r, a[1] + v * s + u * r]
  }
}
/** The same line from one distance to another, with a point at each bend and every eight metres. */
export function parallel(line: Vec2[], from: number, to: number, r: number): Vec2[] {
  const stops = [from, to]
  let bend = 0
  for (let i = 1; i < line.length; i++) {
    const d = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])
    if (bend > from + 0.4 && bend < to - 0.4) stops.push(bend)
    bend += d
  }
  stops.sort((a, b) => a - b)
  return stops.flatMap((s, i) => {
    const n = i ? Math.ceil((s - stops[i - 1]) / 8) : 1
    return Array.from({ length: n }, (_, j) => offset(line, i ? stops[i - 1] + ((s - stops[i - 1]) * (j + 1)) / n : s, r))
  })
}
export const post = ([x, z]: Vec2, wide = 0.12): Quad => plot([x, z], 0, wide, wide)

/** A rectangle w along the local X axis of the yaw and d along its local Z axis. */
export function plot([x, z]: Vec2, yaw: number, w: number, d: number): Quad {
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  const at = (u: number, v: number): Vec2 => [x + u * c + v * s, z - u * s + v * c]
  return [at(-w / 2, -d / 2), at(w / 2, -d / 2), at(w / 2, d / 2), at(-w / 2, d / 2)]
}

export const depths = { board: 0.1, palings: 0.1, wall: 0.24, hedge: 0.6, privet: 0.6, leaves: 1, rails: 0.3 }

export function guards({ edges = [], sheds = [], cars = [], bins = [] }: Yard) {
  return {
    walls: edges.map(
      ({ kind, line, height, depth }, i): NonNullable<PlacePlan['walls']>[number] => [
        kind + '-' + i,
        line,
        depth ?? depths[kind],
        height,
      ]
    ),
    solids: [
      ...sheds.map(({ at, yaw, size: [w, d, eaves, ridge] }, i): [string, Quad, number] => [
        'shed-' + i,
        plot(at, yaw, w, d),
        Math.max(eaves, ridge),
      ]),
      ...cars.map(({ at, yaw, scale }, i): [string, Quad, number] => [
        'car-' + i,
        plot(at, yaw, 1.8, 4.4 * scale),
        1.45,
      ]),
      ...bins.map(([x, z, yaw], i): [string, Quad, number] => ['bin-' + i, plot([x, z], yaw, 0.58, 0.68), 1.07]),
    ],
  }
}

/**
 * The thick part of each shrub over knee height, by the size which `shrub` in
 * placeParts.ts draws. Leaves stand out from it, so it is narrower than the plant.
 */
export const bushes = ({ shrubs = [] }: Yard) =>
  shrubs.flatMap(([x, z, size], i): [string, Quad, number][] =>
    0.95 * size > 0.9 ? [['shrub-' + i, plot([x, z], 0, 0.84 * size, 0.84 * size), 0.95 * size]] : []
  )

/** The round ends of loose hedges, whose leaves reach beyond their line and a little to both sides. */
export const thicketEnds = ({ edges = [] }: Yard) =>
  edges.flatMap(({ kind, line, height, depth = depths.leaves }, i): [string, Quad, number][] =>
    kind !== 'leaves'
      ? []
      : [
          [line[0], line[1]],
          [line[line.length - 1], line[line.length - 2]],
        ].map(([end, next], j) => {
          const l = Math.hypot(end[0] - next[0], end[1] - next[1]),
            [u, v] = [(end[0] - next[0]) / l, (end[1] - next[1]) / l]
          // From a metre inside to a little over half the depth outside.
          const [from, to] = [-1, 0.6 * depth],
            m = (from + to) / 2
          return [
            `thicket-${i}-${j}`,
            plot([end[0] + u * m, end[1] + v * m], Math.atan2(u, v), 1.25 * depth, to - from),
            height,
          ]
        })
  )

export function merge(...yards: Yard[]): Yard {
  return {
    paving: yards.flatMap((yard) => yard.paving ?? []),
    edges: yards.flatMap((yard) => yard.edges ?? []),
    sheds: yards.flatMap((yard) => yard.sheds ?? []),
    shrubs: yards.flatMap((yard) => yard.shrubs ?? []),
    cars: yards.flatMap((yard) => yard.cars ?? []),
    bins: yards.flatMap((yard) => yard.bins ?? []),
  }
}

const patios = ['flags:#b9b1a1', 'brick:#8d6c5b', 'flags:#a8a59c', 'flags:#c2b59d', 'aggregate:#b9ab92']
const fences = ['#8a7558', '#7d6c56', '#96836a', '#6f6351', '#a08a68']
const greens = ['#5d7f45', '#6f8a45', '#4f7038', '#7f9061', '#8c9a55']
const flowers = ['#b5788c', '#b3ab48', '#a35d4f', '#8d7fa8']
const soil = 'grass:#8b8a5c'

type Row = {
  /** Party lines from north to south, one more than the houses. */
  parties: number[]
  /** Map X behind each house and at the foot of each garden. */
  rears: number[]
  /** With one figure more than there are gardens, each is the end of a party line. */
  foot: number | number[]
  /** Party lines that this row leaves to a neighbour or to its own wall. */
  skip?: number[]
  seed: number
  deep?: number
  /** Gardens which run north or south. Party lines are then map X, and the other figures map Z. */
  turned?: boolean
}
/**
 * Gardens of a row of houses which run east or west. Fences follow the party
 * lines. Terraces, paths, beds and the height and age of the fences vary in a
 * fixed order. None of them is recorded.
 */
export function gardenRow({ parties, rears, foot, skip = [], seed, deep = 3, turned }: Row): Yard {
  const yard = { paving: [], edges: [], shrubs: [] } as Required<Pick<Yard, 'paving' | 'edges' | 'shrubs'>>
  const end = (i: number) => (typeof foot === 'number' ? foot : foot[i])
  const lined = typeof foot !== 'number' && foot.length === parties.length
  const quad = (a: number, b: number, z0: number, z1: number): Vec2[] => [
    [a, z0],
    [b, z0],
    [b, z1],
    [a, z1],
  ]
  parties.forEach((z, i) => {
    if (skip.includes(i)) return
    // The longer of the two houses hides the start of the fence.
    const near = [rears[i - 1], rears[i]].filter((x) => x !== undefined)
    // It runs on to the end of the longer garden.
    const ends = lined ? [end(i)] : [i - 1, i].filter((j) => j in rears).map(end),
      way = Math.sign(ends[0] - near[0])
    const from = way > 0 ? Math.min(...near) : Math.max(...near),
      to = way > 0 ? Math.max(...ends) : Math.min(...ends)
    const n = seed + i * 3
    const old = n % 7 === 2
    yard.edges.push({
      kind: old ? 'wall' : 'board',
      line: [
        [from, z],
        [to, z],
      ],
      height: old ? 1.65 : 1.55 + (n % 4) * 0.1,
      tint: old ? 'gault:#a8946c' : fences[n % fences.length],
      coping: 'gault:#94825f',
    })
  })
  rears.forEach((x, i) => {
    const to = end(i),
      way = Math.sign(to - x),
      n = seed + i * 5,
      [z0, z1] = [parties[i] + 0.12, parties[i + 1] - 0.12]
    const long = Math.abs(to - x),
      wide = z1 - z0
    const step = Math.min(long - 0.6, deep * (0.8 + (n % 4) * 0.18))
    const finish = patios[n % patios.length]
    // Under the wall of the house, so that no lawn shows beside a set-back wing.
    yard.paving.push({ ring: quad(x - way * 2.6, x + way * step, z0, z1), finish })
    const north = n % 2 === 0
    if (long < 6) return
    const lane = north ? [z0 + 0.15, z0 + 1] : [z1 - 1, z1 - 0.15]
    if (n % 3) yard.paving.push({ ring: quad(x + way * step, to - way * 0.1, lane[0], lane[1]), finish })
    const bed = north ? [z1 - 0.75, z1 - 0.05] : [z0 + 0.05, z0 + 0.75]
    yard.paving.push({ ring: quad(x + way * (step + 0.4), to - way * 0.2, bed[0], bed[1]), finish: soil, y: -0.036 })
    const count = Math.max(2, Math.round((long - step) / 2.6))
    for (let j = 0; j < count; j++) {
      const m = n * 7 + j * 11,
        t = (j + 0.35 + (m % 5) * 0.08) / count,
        size = 0.55 + (m % 6) * 0.14
      yard.shrubs.push([
        x + way * (step + 0.6 + (long - step - 1.2) * t),
        (bed[0] + bed[1]) / 2 + ((m % 3) - 1) * 0.06,
        Math.min(size, wide * 0.24),
        m % 4 === 1 ? flowers[m % flowers.length] : greens[m % greens.length],
      ])
    }
  })
  if (!turned) return yard
  const swap = ([a, b]: Vec2): Vec2 => [b, a]
  return {
    paving: yard.paving.map((area) => ({ ...area, ring: area.ring.map(swap) })),
    edges: yard.edges.map((edge) => ({ ...edge, line: edge.line.map(swap) })),
    shrubs: yard.shrubs.map(([a, b, size, tint]) => [b, a, size, tint]),
  }
}
