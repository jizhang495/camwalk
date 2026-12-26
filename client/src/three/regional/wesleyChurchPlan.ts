import type { Vec2 } from '../../geo'
import { frameOf, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// Wesley Methodist Church, King Street and Short Street. The frame lies on the north front: u runs
// from the Short Street side to the King Street side, v into the church. Metres.
export const churchId = 'w100355822'
export const northFront: [Vec2, Vec2] = [
  [652, -385.4],
  [632.7, -390.1],
]
const frame = frameOf(...northFront)
export const at = (u: number, v: number): Vec2 => frame(u, -v)

/** Nave: middle line, half its width, length, parapet and ridge. */
export const nave = { c: 0.275, half: 5.915, deep: 28.76, parapet: 9, ridge: 12.5 }
/** Five bays of the clerestory. The first stands over the porches. */
export const bays = [2, 6.05, 10.1, 14.15, 18.2]
/** The aisles stand outside the mapped outline, which follows the upper walls. */
export const aisle = { out: 7.95, eaves: 4.5, top: 6.05, from: 3.9 }
export const porch = { out: 9.66, front: 0.25, deep: 3.9, top: 6.2, turret: 9.42, near: 0.45, far: 3.65 }
export type Transept = { side: 1 | -1; out: number; v: number; half: number; eaves: number; ridge: number }
export const transepts: Transept[] = [
  { side: -1, out: 16.92, v: 24.44, half: 4.32, eaves: 6.2, ridge: 8.4 },
  { side: 1, out: 14.92, v: 23.55, half: 4.32, eaves: 6.2, ridge: 8.5 },
]
export const chancel = { l: -3.43, r: 3.97, deep: 35.9, eaves: 7.5, ridge: 9.6 }
export const wing = { r: 14.7, deep: 37.13, eaves: 6.5, ridge: 8.4 }
/** Hall behind the church, turned off its line. From its north-west corner clockwise as seen from above. */
export const rear: Vec2[] = [
  [16.4, 37.7],
  [14.4, 45.04],
  [1.7, 41.43],
  [3.7, 34.09],
]
/** Low hall with eight sides, four of them free: middle, distance of the walls and half a side. */
export const hall = { u: -8.05, v: 31.95, r: 5.5, eaves: 2.9 }
export const octagon = (r: number): Vec2[] => {
  const s = r * Math.tan(Math.PI / 8),
    { u, v } = hall
  return [
    [u - r, v + s],
    [u - s, v + r],
    [u + s, v + r],
    [u + r, v + s],
  ]
}
/** Glazed lobby in the corner of the east aisle and the transept. */
export const lobby = { l: -10.7, front: 17.4, post: [-12.2, 17.5] as Vec2 }
/** Steel stair to the upper floor of the transept: landing and foot, along the south wall. */
export const stair = { from: -13.75, landing: -14.95, foot: -17.35, wide: 1, high: 2 }
/** Main door: half the width of its stone porch and how far it stands out. */
export const door = { half: 1.62, out: 0.95 }
export const buttress = { at: 5.35, w: 0.85, out: 0.6 }

const [corner, south, southWest] = octagon(hall.r)
const { c } = nave
/** Outline of the walls at street level. */
export const churchRing: Vec2[] = (
  [
    [-9.72, -0.1],
    [9.72, -0.1],
    [9.72, 4.15],
    [c + aisle.out, 4.15],
    [c + aisle.out, 19.23],
    [14.92, 19.23],
    [14.92, 27.87],
    [wing.r, 27.87],
    [wing.r, 37.22],
    rear[0],
    rear[1],
    rear[2],
    [3.22, chancel.deep],
    [chancel.l, chancel.deep],
    [chancel.l, 35.11],
    southWest,
    south,
    corner,
    [corner[0], 28.76],
    [-16.92, 28.76],
    [-16.92, 20.12],
    [lobby.l, 20.12],
    [lobby.l, lobby.front],
    [c - aisle.out, lobby.front],
    [c - aisle.out, 4.15],
    [-9.72, 4.15],
  ] as Vec2[]
).map(([u, v]) => at(u, v))

/** Bollards of the forecourt, seen in the photographs of 2018 to 2025. */
export const forecourtPosts: Vec2[] = [
  [640.4, -394.6],
  [643.9, -396.2],
  [647.6, -396.1],
  [650.7, -394.6],
  [653.2, -392.6],
]
/** Back of the pavement on Short Street: brick wall, then the railings of the garden beside the path. */
export const streetWall: Vec2[] = [
  [660, -378],
  [661.2, -372],
  [661.95, -364.5],
  [662.4, -357],
  [662.7, -350.6],
]
export const gardenRail: Vec2[] = [
  [662.7, -350.6],
  [661.2, -348.9],
  [656.6, -348.3],
  [646.4, -347.6],
  [631.9, -347.5],
]
/** Carved slate on the lawn, in the photographs of 2014 to 2023. */
export const slab: Vec2 = [656.1, -352.4]
/** Clipped hedge round the lawn, and the paling before the low hall. */
export const lawnHedge: Vec2[] = Array.from({ length: 9 }, (_, i) => {
  const t = ((200 + i * 17.5) * Math.PI) / 180
  return [656.9 + 3.5 * Math.cos(t), -351.7 + 3 * Math.sin(t)]
})
export const paling: Vec2[] = [at(-15.1, 31.6), at(-15.1, 37.2)]
/** Olive and clipped bush behind the wall, in the photographs of 2018 to 2023. */
export const olive: Vec2 = [659.3, -362.4]
export const bush: Vec2 = [659.2, -373]
export const cycles: Vec2[] = [0, 1, 2, 3].map((i) => [656.8 + i * 0.13, -371 + i * 1.15])

const box = (id: string, u: number, v: number, w: number, d: number, height: number) =>
  solidBox('wesley-' + id, frame, u, -v, w, d, height)
export const churchSolids: Solid[] = [
  box('door', c, -door.out / 2, door.half * 2, door.out, 4),
  ...[-1, 1].map((s) => box('door-foot-' + s, c + s * 1.55, -1.08, 0.5, 0.45, 2.5)),
  ...[-1, 1].map((s) => box('buttress-' + s, c + s * buttress.at, -0.3, buttress.w, 0.6, 5)),
  ...[-1, 1].map((s) => box('corner-' + s, s * porch.turret, -0.12, 0.6, 0.5, 2.2)),
  ...[-1, 1].flatMap((s) =>
    [porch.near, porch.far].map((v, i) => box(`foot-${s}-${i}`, s * 10.05, v, 0.5, 0.6, 2.2))
  ),
  box('east-foot', -17.15, 24.44, 0.5, 0.7, 2.5),
  box('west-foot', 15.15, 23.55, 0.5, 0.7, 2.5),
  box('lobby-post', lobby.post[0], lobby.post[1], 0.4, 0.4, 2.4),
  box('stair', (stair.from + stair.foot) / 2, 28.76 + stair.wide / 2, stair.from - stair.foot, stair.wide, 2),
  ...[-1, 1].flatMap((s) =>
    [8.07, 12.12, 16.17].map((v, i) => box(`aisle-${s}-${i}`, c + s * (aisle.out + 0.25), v, 0.55, 0.66, 2.9))
  ),
  ...solidLine('wesley-wall', streetWall, 0.32, 1.1),
  ...solidLine('wesley-rail', gardenRail, 0.12, 1.35),
  ...solidLine('wesley-hedge', lawnHedge, 0.4, 0.5),
  ...solidLine('wesley-paling', paling, 0.14, 1.05),
  solidPost('wesley-slab', slab, 0.55, 2.1),
  solidPost('wesley-olive', olive, 0.5, 2.5),
  solidPost('wesley-bush', bush, 1.5, 1.4),
  ...cycles.map((p, i) => solidPost('wesley-cycles-' + i, p, 0.7, 0.8)),
  ...forecourtPosts.map((p, i) => solidPost('wesley-post-' + i, p, 0.18, 1.05)),
]
