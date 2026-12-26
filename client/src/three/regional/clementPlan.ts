import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { axes } from './quaysidePlan'
import { frameAt, solidBox, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

// Plan of St Clement's Church and its churchyard on Bridge Street. Distances
// run along the west front from its north corner, then eastwards into the
// church. The tower, the nave walls and the roofs are placed on the 2022 lidar
// surface, because the map draws one outline round everything. Nothing in this
// file draws anything, so that navigation can read it.
export const churchId = 'w172399445'
const ring = region.buildings.find((b) => b.id === churchId)?.points ?? []
export const west = axes(ring[7] ?? [19.2, -571.5], ring[0] ?? [28.5, -556.8])
/** Place at S metres from the north corner and D metres behind the west front. */
export const nave = (s: number, d: number): Vec2 => west.map([s, d])

/** Outer faces of the tower and the size of its cut corners. */
export const tower = { l: 6.85, r: 10.9, front: -0.65, back: 3.4, cut: 0.6 }
/** Stepped buttresses at the ends of the two nave walls: middle, width and reach. */
export const ends = [
  { s: 6.05, w: 0.95, out: 0.85 },
  { s: 11.75, w: 0.95, out: 0.85 },
]
/** Smaller buttresses: metres from the left end of the north wall, then of the south wall, with width and reach. */
export const north: [x: number, w: number, out: number][] = [
  [0.6, 0.6, 0.72],
  [5.25, 0.6, 0.72],
  [9.5, 0.6, 0.72],
  [13.55, 0.6, 0.72],
  [19.1, 0.75, 0.85],
]
export const south: [x: number, w: number, out: number][] = [
  [0.42, 0.8, 0.85],
  [5.75, 0.65, 0.75],
  [10.15, 0.65, 0.75],
  [14.2, 0.65, 0.75],
  [18.7, 0.65, 0.75],
]
/** Width of the west front and length of the aisles. */
export const wide = 17.4,
  long = 19.7
/** Doorway of the tower, in metres along the front. */
export const door = { s: 8.95, w: 1.45 }

/** Railings with their gates. The map gives the lines round the churchyard. */
const line = -0.8
export const rails: Vec2[][] = [
  // Along Bridge Street and Thompson's Lane, north of the church.
  [nave(0, line), [13.3, -582.1], [16, -595.4]],
  // In front of the west walls, broken by the buttresses and the door.
  [nave(0, line), nave(ends[0].s - 0.5, line)],
  [nave(ends[0].s + 0.5, line), nave(door.s - 1.05, line)],
  [nave(door.s + 1.05, line), nave(ends[1].s - 0.5, line)],
  [nave(ends[1].s + 0.5, line), nave(17.4, line)],
  // Round the south door, along Portugal Place and past the east end.
  [nave(17.4, line), [28.86, -556.2]],
  [
    [29.45, -555.22],
    [30, -554.3],
    [54.7, -572.7],
    [61.5, -588],
    [54.8, -592.4],
  ],
]
/** The small gate towards the south door. It stands shut. */
export const gate: [Vec2, Vec2] = [
  [28.86, -556.2],
  [29.45, -555.22],
]

/** Telephone kiosk, pillar box and cabinet on the pavement outside the railings. */
export const kiosk = { at: [15.35, -576.1] as Vec2, yaw: Math.atan2(-10.6, 5.9) }
export const pillar: Vec2 = [13.55, -579.35]
export const cabinet: Vec2 = [14.35, -577.95]
/** Table tombs and headstones: place, turn, length, width and height. */
export const tombs: [x: number, z: number, yaw: number, w: number, d: number, h: number][] = [
  [24.6, -582.6, 0.55, 1.9, 0.85, 0.85],
  [30.8, -585.4, 0.5, 1.85, 0.8, 0.8],
  [36.2, -589.2, 0.62, 1.8, 0.8, 0.75],
  [22.4, -588.2, 2.1, 0.72, 0.12, 1.05],
  [27.2, -590.8, 2.15, 0.66, 0.12, 0.9],
  [33.4, -592.6, 2.05, 0.7, 0.12, 1.1],
  [54.2, -583.6, 2.1, 0.66, 0.12, 0.95],
]
/** Stone cross on a step east of the chancel. */
export const cross: Vec2 = [55.6, -581.2]

const [a, b] = [nave(0, 0), nave(1, 0)],
  street = frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
const front = (id: string, s: number, w: number, out: number, height: number) =>
  solidBox(id, street, s, out / 2, w, out, height)

const wall = ([a, b]: Vec2, [c, d]: Vec2) => {
  const [p, q] = [nave(a, b), nave(c, d)]
  return frameAt(p, Math.atan2(p[1] - q[1], q[0] - p[0]))
}
const sideWalls = [
  ['north', wall([0, long], [0, 0]), north],
  ['south', wall([wide, 0], [wide, long]), south],
] as const

/** Ivy and self-sown shrubs along the walls and the railings: place and height. */
export const wild: [x: number, z: number, height: number][] = [
  [14.7, -583.6, 0.9],
  [15.6, -590.4, 1.1],
  [21.5, -593, 1.3],
  [27.5, -594.6, 1.2],
  [40.6, -592, 1.4],
  [49.4, -590.8, 1.5],
  [57.6, -588.9, 1.4],
  [58.9, -584.4, 1.2],
  [55.4, -577.6, 1],
  [47.4, -567.9, 0.8],
  [41.2, -563.4, 0.7],
  [23.2, -580, 0.8],
]

/** What stands outside the mapped outline, for walkers and routes. */
export const clementSolids: Solid[] = [
  front('clement-tower', (tower.l + tower.r) / 2, tower.r - tower.l, -tower.front, 15),
  ...ends.map(({ s, w, out }, i) => front('clement-buttress' + i, s, w, out, 9)),
  ...sideWalls.flatMap(([name, frame, list]) =>
    list.map(([x, w, out], i) => solidBox('clement-' + name + i, frame, x, out / 2, w + 0.1, out, 4.5))
  ),
  // Foot of the chancel, whose brick wall stands just outside the mapped line.
  ...solidLine('clement-chancel', [nave(12.15, 31.1), nave(4.95, 31.1)], 0.3, 5),
  ...tombs.map(([x, z, yaw, w, d, h], i) =>
    solidBox('clement-tomb' + i, frameAt([x, z], yaw), 0, 0, w, Math.max(d, 0.2), h)
  ),
  solidPost('clement-cross', cross, 0.7, 2.2),
  ...wild.flatMap(([x, z, h], i) => solidShrub('clement-shrub' + i, [x, z], 1.25 * h, h)),
  ...rails.flatMap((run, i) => solidLine('clement-rail' + i, run, 0.2, 1.3)),
  ...solidLine('clement-gate', gate, 0.12, 1.3),
  solidPost('clement-kiosk', kiosk.at, 0.95, 2.5, kiosk.yaw),
  solidPost('clement-pillar', pillar, 0.5, 1.55),
  solidPost('clement-cabinet', cabinet, 0.6, 1.2, kiosk.yaw),
]
