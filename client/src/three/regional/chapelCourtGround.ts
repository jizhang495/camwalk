import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { absolute, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { walkHeight } from '../walkHeight'
import {
  bastion,
  bastionLine,
  courtWalls,
  middle,
  northFace,
  patches,
  pots,
  wallLineOf,
  type Finish,
  type Patch,
} from './chapelCourtLevels'
import {
  axis,
  eastAt,
  north,
  northAt,
  passage,
  porch,
  rangeLength,
  stepFoot,
  walk,
  westAt,
} from './chapelCourtPlan'
import { quad, type Point, type UV } from './selwynStone'

// Lawns, steps, low walls and pots of Chapel Court. The levels are explained
// in chapelCourtLevels.ts, which navigation reads too.
// https://www.geograph.org.uk/photo/742875
// https://www.geograph.org.uk/photo/7110295
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_chapel_court_03.JPG
const finishes: Record<Finish, string> = {
  lawn: 'grass:#78a556',
  flags: 'flags:#cdc6b6',
  cobble: 'cobble:#d3bd98',
  steps: 'flags:#c3bba6',
}
const ashlar = 'stone:#c6c0ae',
  coping = 'stone:#b9b3a2',
  shade = 'stone:#8a8473'

const plan = ([x, , z]: Point): UV => [x, -z]
/** The floor of a walker lies on the paving itself, so the visible sheet needs no gap below it. */
function sheet(k: Kit, { kind, corners: [a, b, c, d] }: Patch) {
  quad(k, a, b, c, d, finishes[kind], [plan(a), plan(b), plan(c), plan(d)])
}

const between = (p: Point, q: Point, t: number): Point =>
  [0, 1, 2].map((i) => p[i] + (q[i] - p[i]) * t) as Point
const raised = (p: Point, y: number): Point => [p[0], y, p[2]]
/** Treads and risers of one flight, from the low edge to the high one. */
function flight(k: Kit, { corners, risers = 4 }: Patch) {
  // Corners run round the piece. The low pair can be either of two opposite edges.
  const [a, b, c, d] = corners
  const rise = (p: Point, q: Point, r: Point, s: Point) => p[1] + q[1] - r[1] - s[1]
  const turns: [Point, Point, Point, Point][] = [
    [a, b, c, d],
    [b, c, d, a],
    [c, d, a, b],
    [d, a, b, c],
  ]
  const [l, r, R, L] = turns.reduce((best, turn) => (rise(...turn) < rise(...best) ? turn : best))
  for (let i = 0; i < risers; i++) {
    const s = i / risers,
      t = (i + 1) / risers
    const front = [between(l, L, s), between(r, R, s)],
      back = [between(l, L, t), between(r, R, t)]
    const high = back.map((p) => p[1]),
      low = front.map((p) => p[1] - 0.02)
    const [p, q] = [raised(front[0], high[0]), raised(front[1], high[1])]
    // Shaded riser under a pale nosing, then the tread.
    quad(k, raised(front[0], low[0]), raised(front[1], low[1]), q, p, shade)
    const top = [p, q, raised(back[1], high[1]), raised(back[0], high[0])] as [Point, Point, Point, Point]
    quad(k, ...top, finishes.steps, [plan(top[0]), plan(top[1]), plan(top[2]), plan(top[3])])
    const lip = (e: Point, f: Point) => between(e, f, 0.14)
    const n = [p, q, lip(q, top[2]), lip(p, top[3])].map((v): Point => [v[0], v[1] + 0.006, v[2]])
    quad(k, n[0], n[1], n[2], n[3], coping)
    // Closed ends, which show where a flight stops against lower ground.
    const down = (v: Point) => raised(v, Math.min(v[1], terrainHeight(v[0], v[2])) - 0.05)
    quad(k, down(top[3]), down(p), p, top[3], ashlar)
    quad(k, down(q), down(top[2]), top[2], q, ashlar)
  }
}

/** Squared stone with a projecting coping along a line of short straight lengths. */
function lowWall(k: Kit, line: Vec2[], thick: number, top: number) {
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const foot = 1.5
      k.box(0, (foot + top - 0.12) / 2, 0, w + 0.02, top - 0.12 - foot, thick, ashlar)
      k.box(0, top - 0.06, 0, w + thick * 0.4, 0.12, thick + 0.12, coping)
      // One open joint along the courses.
      for (const s of [-1, 1]) k.box(0, top - 0.44, (s * thick) / 2, w, 0.012, 0.008, shade)
    })
  })
}

function pot(k: Kit, [x, z]: Vec2, size: number, tall: number, seed: number) {
  const y = walkHeight(x, z),
    r = size / 2,
    clay = 'matte:#6d6259'
  k.cyl(x, y + 0.31, z, r * 0.97, r * 0.7, 0.62, clay, 20)
  k.cyl(x, y + 0.6, z, r * 1.06, r * 1.06, 0.09, clay, 20)
  for (const h of [0.44, 0.5]) k.cyl(x, y + h, z, r * 0.98, r * 0.96, 0.02, 'matte:#574e47', 20)
  k.cyl(x, y + 0.645, z, r * 0.92, r * 0.92, 0.02, '#4a3d32', 16)
  const green = foliage('#48663c')
  if (tall < 1.5) leafyShrub(k, [x, y + 0.6, z], size * (tall < 0.5 ? 1.05 : 1.5), tall, green, { seed })
  // Tall shrubs are clipped into a slim cone.
  else
    for (const [h, w, part] of [
      [0, 1.25, 0.5],
      [0.34, 1.05, 0.42],
      [0.62, 0.72, 0.38],
    ])
      leafyShrub(k, [x, y + 0.6 + h * tall, z], w * size, part * tall, green, { seed: seed + h, size: 0.26 })
}

/** Paving on the ground itself, in pieces of about two metres. */
function drape(
  k: Kit,
  kind: Finish,
  frame: (u: number, v: number) => Vec2,
  [u0, u1]: Vec2,
  [v0, v1]: Vec2,
  lift = 0.045
) {
  const m = Math.ceil((u1 - u0) / 2),
    n = Math.ceil((v1 - v0) / 2)
  const at = (i: number, j: number): Point => {
    const [x, z] = frame(u0 + ((u1 - u0) * i) / m, v0 + ((v1 - v0) * j) / n)
    return [x, lift, z]
  }
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      const c: Point[] = [at(i, j + 1), at(i + 1, j + 1), at(i + 1, j), at(i, j)]
      quad(k, c[0], c[1], c[2], c[3], finishes[kind], c.map(plan))
    }
}
function paving(k: Kit) {
  // The round floor, whose mapped path only follows its edge.
  const n = 24
  const at = (r: number, i: number): Point => {
    const t = (2 * Math.PI * i) / n
    return [middle[0] + r * Math.cos(t), 0.05, middle[1] - r * Math.sin(t)]
  }
  for (let i = 0; i < n; i++)
    for (const [r, R] of [
      [0, 3.5],
      [3.5, 7],
    ]) {
      const c = [at(R, i), at(R, i + 1), at(r, i + 1), at(r, i)]
      if (!r) k.tri(c[0], c[1], c[2], finishes.flags, [plan(c[0]), plan(c[1]), plan(c[2])])
      else quad(k, c[0], c[1], c[2], c[3], finishes.flags, c.map(plan))
    }
  // Pebbles between the floor and the northern lawns, across the foot of the steps.
  const floorSide = ([x, z]: Vec2): Vec2 => {
    const d = Math.hypot(x - middle[0], z - middle[1]),
      r = Math.min(d, 7.6) / d
    return [middle[0] + (x - middle[0]) * r, middle[1] + (z - middle[1]) * r]
  }
  northFace.slice(1).forEach((q, i) => {
    const p = northFace[i],
      n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 1.2)
    const along = (t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
    for (let j = 0; j < n; j++) {
      const back = [along((j + 1) / n), along(j / n)],
        c = [floorSide(back[1]), floorSide(back[0]), ...back].map(([x, z]): Point => [x, 0.028, z])
      quad(k, c[0], c[1], c[2], c[3], finishes.cobble, c.map(plan))
    }
  })
  // Inside the porch, with cobbles in front of it and on both sides.
  const { half, front, screen } = porch
  drape(k, 'flags', westAt, [axis - half, axis + half], [screen - 0.1, front - 0.2])
  drape(k, 'cobble', westAt, [6.6, 19.9], [front - 0.2, front + 1.5])
  drape(k, 'cobble', westAt, [6.5, axis - half], [2, front - 0.2])
  drape(k, 'cobble', westAt, [axis + half, 20], [2, front - 0.2])
}
/** Through the archway of the north range. */
export const pavePassage = (k: Kit) =>
  terrain(k, () => {
    const gate = rangeLength / 2
    drape(k, 'flags', northAt, [gate - passage.half, gate + passage.half], [-passage.deep - 0.3, 0.6])
  })
/** Along the steps of the cloister. */
export const paveCloister = (k: Kit) =>
  terrain(k, () => {
    drape(k, 'flags', eastAt, [-1.2, walk.long - 0.05], [stepFoot - 0.5, stepFoot + 2.6])
    drape(k, 'cobble', eastAt, [2, walk.long - 0.05], [stepFoot + 2.6, stepFoot + 3.5])
  })

/**
 * Red name board on a thin post beside the path to the archway, as in July 2016.
 * https://www.geograph.org.uk/photo/7110295 also shows a second one at the
 * wall, whose words cannot be read.
 */
function courtSign(k: Kit) {
  const [x, z] = northAt(17.3, 20.05),
    red = 'enamel:#c3241d'
  k.at(x, walkHeight(x, z), z, north.yaw, () => {
    k.box(0, 0.35, -0.02, 0.035, 0.9, 0.02, red)
    k.box(0, 0.72, 0, 0.42, 0.3, 0.022, red)
    for (const [y, w, word] of [
      [0.782, 0.36, 'CHAPEL'],
      [0.658, 0.33, 'COURT'],
    ] as const)
      k.sign(0, y, 0.0125, w, 0.105, word, '#c3241d', '#f3efe6', 0, { height: 0.8, border: false })
  })
}

export function paintCourt(k: Kit) {
  terrain(k, () => paving(k))
  absolute(k, () => {
    for (const patch of patches) (patch.kind === 'steps' ? flight : sheet)(k, patch)
    for (const wall of courtWalls) lowWall(k, wallLineOf(wall), wall.thick, wall.top)
    lowWall(k, bastionLine, bastion.thick, bastion.coping)
    pots.forEach(({ place, size, tall }, i) => pot(k, place, size, tall, i))
    courtSign(k)
  })
}
