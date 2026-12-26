import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { northAt, west, westAt, axis, porch } from './chapelCourtPlan'
import type { Floor } from './placeFloors'
import { frameAt, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// Levels of the sunken court between the library and the Chapel. The survey
// has a round floor at 7.0 m below lawns and paths at 7.8 m. The game's ground
// slopes smoothly between them, so the upper level is laid over it here with
// low stone walls and steps at its edge. Farther out it runs into the ground
// again. Shapes follow the mapped paths and lawns. Step counts are estimates.
type Point = [number, number, number]
export type Finish = 'lawn' | 'flags' | 'cobble' | 'steps'
/** One piece of the raised level. A flight slopes from its foot, a–b, to its head. */
export type Patch = { kind: Finish; corners: Floor['corners']; risers?: number }

const ground = ([x, z]: Vec2) => terrainHeight(x, z)
/** Meets the paving of the mapped paths. */
const toe = (p: Vec2) => ground(p) + 0.035
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const at = (p: Vec2, y: number): Point => [p[0], y, p[1]]
export const upperLevel = 2.52,
  copingLevel = 2.62

export const patches: Patch[] = []
/** Corners in any order round the piece. The floor list wants them anticlockwise from above. */
function lay(kind: Finish, a: Point, b: Point, c: Point, d: Point, risers?: number) {
  const area = [a, b, c, d].reduce((sum, [x, , z], i, ring) => {
    const [u, , v] = ring[(i + 1) % 4]
    return sum + z * u - x * v
  }, 0)
  patches.push({ kind, corners: area > 0 ? [a, b, c, d] : [b, a, d, c], risers })
}

// ---- North side, in the plan of the north range. V falls towards its front.
type Row = (u: number) => Point
const line =
  (points: [u: number, v: number, y?: number][]): Row =>
  (u) => {
    const i = Math.max(
      1,
      points.findIndex(([x], n) => n > 0 && u <= x + 1e-6)
    )
    const [p, q] = [points[i - 1], points[i]],
      t = (u - p[0]) / (q[0] - p[0])
    const level = (r: typeof p) => r[2] ?? toe(northAt(r[0], r[1]))
    return at(northAt(u, mix(p[1], q[1], t)), mix(level(p), level(q), t))
  }
const west0 = 0.6,
  lawnWest = 3.5,
  east0 = 27.4
const back = line([4, 11, 18, east0].reduce<[number, number][]>((l, u) => [...l, [u, 15]], [[west0, 15]])),
  far = line([
    [west0, 20.3],
    [lawnWest, 20.3, 2.44],
    [east0, 20.3, 2.5],
  ]),
  near = line([
    [west0, 23.75],
    [lawnWest, 23.75, 2.46],
    [13.5, 23.75, upperLevel],
    [east0, 23.75, upperLevel],
  ])
/** Outer faces of both lawns towards the round floor. */
const leftEdge: [number, number][] = [
  [3.5, 30.3],
  [8.3, 30.2],
  [10.96, 27.75],
  [13.5, 26.85],
]
const rightEdge: [number, number][] = [
  [17.25, 26.9],
  [20.05, 27.7],
  [22.8, 29.9],
  [25.1, 32.8],
]
const inset = 0.36
const lawnFront = line([
    [3.5, 30.3 - inset, 2.3],
    [8.3, 30.2 - inset, 2.48],
    [10.96, 27.75 - inset, 2.52],
    [13.5, 26.85 - inset, 2.54],
  ]),
  eastFront = line([
    [17.25, 26.9 - inset, 2.54],
    [20.05, 27.7 - inset, 2.54],
    [22.8, 29.9 - inset, 2.5],
    [25.1, 32.8 - inset, 2.4],
    [east0, 36.4],
  ])
const strip = (kind: Finish, us: number[], front: Row, rear: Row, risers?: number) =>
  us.slice(1).forEach((u, i) => lay(kind, front(us[i]), front(u), rear(u), rear(us[i]), risers))

strip('cobble', [west0, lawnWest], far, back)
strip('lawn', [lawnWest, 8.6, 13.6], far, back)
strip('cobble', [13.6, 14.1], far, back)
strip('flags', [14.1, 16.45], far, back)
strip('cobble', [16.45, 17], far, back)
strip('lawn', [17, 22, east0], far, back)
strip('flags', [west0, lawnWest, 8.6, 13.6, 17, 22, east0], near, far)
strip('lawn', [3.7, 8.3, 10.96, 13.3], lawnFront, near)
strip('lawn', [17.45, 20.05, 22.8, 25.1, east0], eastFront, near)
/** Steps between two cobbled banks on the line of the archway. */
export const northSteps = { l: 14.45, r: 16.25, foot: 26.75, head: 23.75, risers: 5 }
const bank = line([
  [13.3, northSteps.foot],
  [17.45, northSteps.foot],
])
strip('cobble', [13.3, northSteps.l], bank, near)
strip('steps', [northSteps.l, northSteps.r], bank, near, northSteps.risers)
strip('cobble', [northSteps.r, 17.45], bank, near)

// ---- Round the floor. Angles start in the east and turn towards the south.
export const middle: Vec2 = [-29.55, -501.25]
export const polar = (r: number, degrees: number): Vec2 => {
  const t = (degrees * Math.PI) / 180
  return [middle[0] + r * Math.cos(t), middle[1] + r * Math.sin(t)]
}
const inner = 6.95,
  outer = 9.6,
  path = 2.34
/** Level of the path above the curved steps. It rises from the north and falls again in the south. */
const pathLevel = (t: number) => {
  const full = Math.min(1, Math.max(0, (t + 46) / 24)) * Math.min(1, Math.max(0, (90 - t) / 14))
  const p = polar(outer, t)
  return Math.max(toe(p) + 0.02, mix(toe(p), path, full))
}
/** Face of the lawn wall, or the outer edge where the path widens towards the Chapel. */
const wallLine: [number, number][] = [
  [-46, 10.45],
  [-32.5, 10.7],
  [-14.3, 10.75],
  [5, 11.05],
  [25, 11.6],
  [62, 12],
  [90, 11],
]
const rim = (t: number) => {
  const i = Math.max(
    1,
    wallLine.findIndex(([a]) => t <= a + 1e-6)
  )
  const [[a, r], [b, s]] = [wallLine[i - 1], wallLine[i]]
  return mix(r, s, (t - a) / (b - a))
}
const ring = (
  kind: Finish,
  angles: number[],
  from: (t: number) => Point,
  to: (t: number) => Point,
  risers?: number
) => angles.slice(1).forEach((t, i) => lay(kind, from(angles[i]), from(t), to(t), to(angles[i]), risers))
const lowEdge = (t: number) => at(polar(inner, t), toe(polar(inner, t))),
  highEdge = (t: number) => at(polar(outer, t), pathLevel(t)),
  outside = (t: number) => {
    const p = polar(rim(t), t)
    // Beside the lawn the path stays level. Past its wall it runs out over the terrace.
    return at(p, t > 5 ? toe(p) : Math.max(toe(p), pathLevel(t)))
  }
export const eastSteps = [-46, -34, -22, -10, 2, 14],
  southSteps = [53, 64, 75, 88]
ring('steps', eastSteps, lowEdge, highEdge, 4)
ring('steps', southSteps, lowEdge, highEdge, 4)
// The last length of each flight runs in below the bastion, whose face bends away from it.
lay('steps', lowEdge(14), lowEdge(25.3), highEdge(19.8), highEdge(14), 4)
lay('steps', lowEdge(41.7), lowEdge(53), highEdge(53), highEdge(47.2), 4)
/** The straight lengths of an edge between these angles, so that two pieces share one line. */
const straight = (edge: (t: number) => Point, angles: number[]) => (t: number) => {
  const i = Math.max(
    1,
    angles.findIndex((a) => t <= a + 1e-6)
  )
  const [p, q] = [edge(angles[i - 1]), edge(angles[i])],
    turn = (t * Math.PI) / 180
  const aside = ([x, , z]: Point) => (x - middle[0]) * Math.sin(turn) - (z - middle[1]) * Math.cos(turn)
  const s = aside(p) / (aside(p) - aside(q))
  return p.map((v, j) => mix(v, q[j], s)) as Point
}
const heads = [...eastSteps, 19.8, 25, 43, 47.2, ...southSteps, 90],
  rims = [-46, -32.5, -14.3, 5, 25, 43, 62, 76, 90]
ring(
  'flags',
  [...new Set([...heads, ...rims])].sort((a, b) => a - b),
  straight(highEdge, heads),
  straight(outside, rims)
)

/** Half round bastion between both flights, with its coping at the height of a seat behind. */
export const bastion = { r: 2.3, back: 0.62, coping: 2.78, thick: 0.34, turn: 33.5 }
const [bx, bz] = polar(9, bastion.turn)
/** B runs along the rim and A towards the Chapel. */
export const bastionAt = frameAt([bx, bz], ((90 - bastion.turn) * Math.PI) / 180)
const cut = [-1.98, -1.1, 0, 1.1, 1.98]
cut.slice(1).forEach((b, i) => {
  const a = cut[i],
    reach = (x: number) => -Math.sqrt((bastion.r - 0.3) ** 2 - x * x)
  const p = (x: number, y: number) => at(bastionAt(x, y), path)
  lay('flags', p(a, reach(a)), p(b, reach(b)), p(b, bastion.back), p(a, bastion.back))
})
export const bastionLine: Vec2[] = Array.from({ length: 11 }, (_, i) => {
  const t = Math.PI * (1 - i / 10),
    r = bastion.r - bastion.thick / 2
  return bastionAt(r * Math.cos(t), -r * Math.sin(t))
})

// ---- Lawn beside the library, south of the porch.
const southEdge: Vec2[] = [
  [-34.9, -493.2],
  [-36.4, -494.4],
  [-38, -496.4],
  [-38.6, -498.5],
]
const southRear: Vec2[] = [
  [-35.6, -491.9],
  [-38.6, -492.9],
  [-41.6, -494.2],
  [-44.6, -495.5],
]
southEdge.slice(1).forEach((p, i) => {
  const q = southEdge[i],
    pull = ([x, z]: Vec2): Vec2 => {
      const d = Math.hypot(x - middle[0], z - middle[1])
      return [x + ((x - middle[0]) / d) * inset, z + ((z - middle[1]) / d) * inset]
    }
  const front = [q, p].map((r) => at(pull(r), 2.34)),
    rear = [southRear[i + 1], southRear[i]].map((r) => at(r, toe(r)))
  lay('lawn', front[0], front[1], rear[0], rear[1])
})

/** Straight steps up to the path along Second Court. */
export const flight = { foot: [-32.35, -493.7] as Vec2, head: [-33.75, -490.75] as Vec2, half: 0.85 }
{
  const { foot, head, half } = flight,
    d = Math.hypot(head[0] - foot[0], head[1] - foot[1]),
    n: Vec2 = [(-(head[1] - foot[1]) / d) * half, ((head[0] - foot[0]) / d) * half]
  const side = ([x, z]: Vec2, s: number): Vec2 => [x + s * n[0], z + s * n[1]]
  const top = toe(head) + 0.06
  lay(
    'steps',
    at(side(foot, -1), toe(foot)),
    at(side(foot, 1), toe(foot)),
    at(side(head, 1), top),
    at(side(head, -1), top),
    4
  )
}

export const courtFloors: Floor[] = patches.map(({ kind, corners }) => ({
  way: 'chapel-court-' + kind,
  corners,
  rails: 0,
}))

// ---- Walls round the lawns and the bastion, and large pots.
/** A low wall by its front face, with the level of its coping. */
export type Wall = { points: Vec2[]; top: number; thick: number }
const north = (list: [number, number][]) => list.map(([u, v]) => northAt(u, v))
/** Outer faces of the northern lawns and the foot of the steps between them, from west to east. */
export const northFace: Vec2[] = north([
  ...leftEdge,
  [northSteps.l, northSteps.foot],
  [northSteps.r, northSteps.foot],
  ...rightEdge.slice(0, 2),
])
export const courtWalls: Wall[] = [
  { points: north([[3.6, 24.2], ...leftEdge, [13.38, 23.9]]), top: copingLevel, thick: 0.34 },
  { points: north([[17.36, 23.9], ...rightEdge]), top: copingLevel, thick: 0.34 },
  { points: [...southEdge, [-42, -500.7]], top: 2.44, thick: 0.32 },
]
/** Middle line, a little inside the mapped edge. */
export function wallLineOf({ points, thick }: Wall): Vec2[] {
  const n = points.length
  return points.map((p, i): Vec2 => {
    const a = points[Math.max(0, i - 1)],
      b = points[Math.min(n - 1, i + 1)],
      d = Math.hypot(b[0] - a[0], b[1] - a[1])
    // Every line keeps the round floor on its right.
    return [p[0] + ((b[1] - a[1]) / d) * (thick / 2), p[1] - ((b[0] - a[0]) / d) * (thick / 2)]
  })
}
export const pots: { place: Vec2; size: number; tall: number; level?: number }[] = [
  ...[-1, 1].map((s) => ({ place: westAt(axis + s * 2, porch.front + 0.75), size: 0.74, tall: 2.1 })),
  { place: [-27.6, -503], size: 0.86, tall: 0.95 },
  { place: bastionAt(-1.15, 0.2), size: 0.8, tall: 0.42 },
]
// Walkers step over the ends of a wall that are lower than 0.29 m.
const wallSolids = courtWalls
  .flatMap((wall, i) =>
    solidLine('chapel-court-wall' + i, wallLineOf(wall), wall.thick, 0.5, 2).map((s) => ({
      ...s,
      height: wall.top - ground(s.centre),
    }))
  )
  .filter((s) => s.height > 0.29)
/** Raised bed below the tall windows of the north range by Penrose, in the frame of the library front. */
export const flowerBed = { l: 30.9, r: 39.1, wall: 1.13, deep: 1.15, top: 0.86, kerb: 0.12 }
export const courtSolids: Solid[] = [
  ...wallSolids,
  ...solidLine('chapel-court-bastion', bastionLine, bastion.thick, 0.5, 2).map((s) => ({
    ...s,
    height: bastion.coping - ground(s.centre),
  })),
  ...pots.map(({ place, size }, i) => solidPost('chapel-court-pot' + i, place, size, 0.8, west.yaw)),
  solidBox(
    'chapel-court-bed',
    westAt,
    (flowerBed.l + flowerBed.r) / 2,
    flowerBed.wall + flowerBed.deep / 2,
    flowerBed.r - flowerBed.l,
    flowerBed.deep,
    flowerBed.top
  ),
]
