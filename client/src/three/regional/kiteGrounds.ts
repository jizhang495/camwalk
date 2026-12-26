import type { Vec2 } from '../../geo'
import type { Yard } from './yardPlan'

// Back gardens of the terraces round New Square, Maids' Causeway and Brunswick Terrace as
// plain data. gardenRow in yardPlan.ts lays them out along the map axes. These rows stand at an
// angle, and their gardens end at lanes which run at another one.

/** A place U metres along a wall and V metres away from it. */
export type Laid = (u: number, v: number) => Vec2
/** U runs from a to b. V runs to the left of that direction, or to the right with side -1. */
export function laid(a: Vec2, b: Vec2, side: 1 | -1 = 1): Laid {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [p, q] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return (u, v) => [a[0] + p * u + side * q * v, a[1] + q * u - side * p * v]
}
/** Metres from the wall to a line on the map, straight out from a place along the wall. */
export function reach(at: Laid, u: number, line: Vec2[]) {
  const o = at(u, 0),
    e = at(u, 1),
    [p, q] = [e[0] - o[0], e[1] - o[1]]
  let least = Infinity
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      [r, s] = [b[0] - a[0], b[1] - a[1]],
      turn = p * s - q * r
    if (Math.abs(turn) < 1e-6) return
    const v = ((a[0] - o[0]) * s - (a[1] - o[1]) * r) / turn,
      t = ((a[0] - o[0]) * q - (a[1] - o[1]) * p) / turn
    if (t > -0.001 && t < 1.001 && v > 0.5) least = Math.min(least, v)
  })
  return Number.isFinite(least) ? least : 0
}

const patios = ['flags:#b9b1a1', 'brick:#8d6c5b', 'flags:#a8a59c', 'flags:#c2b59d', 'aggregate:#b9ab92'],
  fences = ['#8a7558', '#7d6c56', '#96836a', '#6f6351'],
  greens = ['#5d7f45', '#6f8a45', '#4f7038', '#7f9061', '#8c9a55'],
  flowers = ['#b5788c', '#b3ab48', '#8d7fa8'],
  soil = 'grass:#8b8a5c'
export const oldBrick = 'gault:#94815d',
  oldCap = 'gault:#857350'

type Row = {
  at: Laid
  /** Party lines, one more than the gardens. */
  parties: number[]
  /** Where each party line leaves the houses. */
  near: number | number[]
  /** Line on the map at which the gardens end. */
  far: Vec2[]
  /** Metres that the gardens end before that line, when a wall of its own stands there. */
  short?: number
  seed: number
  /** Party lines which a neighbour draws. */
  skip?: number[]
  /** Share of old brick walls among the fences: all, every third or none. */
  brick?: 'all' | 'some'
  /** Gardens with a shed at the far end. */
  sheds?: number[]
  /** Nothing but paving, as in a yard of a few metres. */
  yards?: boolean
}
/** Walls or fences on the party lines, and a terrace, a path, a bed with shrubs and now and then a
 * shed in each garden. They vary in a fixed order. No record gives them. */
export function backs({ at, parties, near, far, short = 0, seed, skip = [], brick = 'some', sheds = [], yards }: Row): Yard {
  const yard = { paving: [], edges: [], shrubs: [], sheds: [] } as Required<Pick<Yard, 'paving' | 'edges' | 'shrubs' | 'sheds'>>
  const from = (i: number) => (typeof near === 'number' ? near : near[Math.min(i, near.length - 1)])
  const quad = (u: number, U: number, v: number, V: number): Vec2[] => [at(u, v), at(U, v), at(U, V), at(u, V)]
  parties.forEach((u, i) => {
    if (skip.includes(i)) return
    const start = from(i),
      end = reach(at, u, far) - short,
      n = seed + i * 3
    if (end - start < 0.8) return
    const old = brick === 'all' || n % 3 === 1
    yard.edges.push({
      kind: old ? 'wall' : 'board',
      line: [at(u, start), at(u, end)],
      height: old ? 1.75 + (n % 2) * 0.1 : 1.6 + (n % 4) * 0.07,
      tint: old ? oldBrick : fences[n % fences.length],
      coping: oldCap,
    })
  })
  parties.slice(1).forEach((U, i) => {
    const u = parties[i],
      [l, r] = [u + 0.14, U - 0.14],
      start = Math.max(from(i), from(i + 1)),
      end = Math.min(reach(at, l, far), reach(at, r, far)) - short - 0.12,
      long = end - start,
      n = seed + i * 5,
      finish = patios[n % patios.length]
    if (long < 1) return
    if (yards || long < 5) {
      yard.paving.push({ ring: quad(l, r, start - 0.4, end), finish })
      return
    }
    const deep = Math.min(long - 1.6, 2.6 + (n % 4) * 0.5)
    yard.paving.push({ ring: quad(l, r, start - 0.4, start + deep), finish })
    const left = n % 2 === 0,
      lane = left ? [l + 0.1, l + 0.95] : [r - 0.95, r - 0.1],
      bed = left ? [r - 0.8, r - 0.05] : [l + 0.05, l + 0.8]
    yard.paving.push({ ring: quad(lane[0], lane[1], start + deep, end), finish })
    yard.paving.push({ ring: quad(bed[0], bed[1], start + deep + 0.3, end), finish: soil, y: -0.036 })
    const shed = sheds.includes(i) && long > 7
    const [w, d] = [Math.min(2.6, (r - l) * 0.6), 2]
    if (shed) {
      const [x, z] = at((l + r) / 2, 0),
        [a, b] = at((l + r) / 2, 1)
      yard.sheds.push({
        at: at(left ? r - w / 2 - 0.1 : l + w / 2 + 0.1, end - d / 2 - 0.15),
        yaw: Math.atan2(x - a, z - b),
        size: n % 3 ? [w, d, 1.95, 2.35] : [w, d, 2.2, 2.2],
        walls: ['matte:#7d6a52', 'matte:#8b8272', 'matte:#66705f'][n % 3],
        roof: n % 3 ? 'plain:#5b564f' : '#5a5c5d',
      })
    }
    const run = long - deep - (shed ? d + 0.5 : 0.4),
      count = Math.max(1, Math.round(run / 2.7))
    for (let j = 0; j < count; j++) {
      const m = n * 7 + j * 11
      yard.shrubs.push([
        ...at((bed[0] + bed[1]) / 2 + ((m % 3) - 1) * 0.05, start + deep + 0.5 + (run * (j + 0.35 + (m % 5) * 0.08)) / count),
        Math.min(0.6 + (m % 6) * 0.14, (r - l) * 0.24),
        m % 4 === 1 ? flowers[m % flowers.length] : greens[m % greens.length],
      ])
    }
  })
  return yard
}
/** A garden wall with shut board gates. The gates are part of its solid line. */
export type Gate = { at: Vec2; yaw: number; w: number; high: number; tint: string }
export function gated(line: [Vec2, Vec2], high: number, doors: [s: number, w: number, tint: string][], tint = oldBrick) {
  const [a, b] = line,
    long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  const on = (s: number): Vec2 => [a[0] + ((b[0] - a[0]) * s) / long, a[1] + ((b[1] - a[1]) * s) / long]
  const edges: NonNullable<Yard['edges']> = [],
    gates: Gate[] = []
  let from = 0
  const wall = (to: number) => {
    if (to - from > 0.2) edges.push({ kind: 'wall', line: [on(from), on(to)], height: high, tint, coping: oldCap })
  }
  for (const [s, w, paint] of doors) {
    wall(s - w / 2)
    gates.push({ at: on(s), yaw, w, high: Math.min(high - 0.05, 2), tint: paint })
    from = s + w / 2
  }
  wall(long)
  return { edges, gates }
}
