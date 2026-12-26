import { absolute, type Kit } from '../kit'
import { coat, door, railings, roof, slope, stack, type Look, type Sash, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import { above, black, bush, elevation, garden, glaze, house, pipe, plainDoor, retaining, skylight, slab, stand, welsh, white, type Pane } from '../regional/parsonageParts' // prettier-ignore
import { on, yaw } from '../regional/napierPlan'
import { bank, bankAt, cottages, limes, westReturn, westWall } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

// Brunswick Cottages, a row of three under one hipped roof in a garden above the common.
const brick = coat('gault:#ada27e'),
  look: Look = { brick, red: coat('gault:#9d916d'), stone: '#e3dfd3', frame: white },
  low: Look = { ...look, brick: coat('gault:#a59a77') }
const long = 28.57,
  deep = 7.45,
  eaves = 5.3,
  ridge = 7.5,
  at = 3.75,
  /** Level of the ground floor and its paving, over the Cam. */
  floor = 3.74

const small = (x: number, w: number, foot: number, top: number, cols: number): Sash => ({ x, w, low: foot, top, cols, rows: 2, head: 'red' }) // prettier-ignore
/** Casements of small panes, as wide as two or three lights. */
function cottagePanes(k: Kit, p: Pane, across: number, up: number) {
  glaze(k, p)
  const h = p.top - p.low
  const n = p.lights?.length ?? 1
  for (let i = 1; i < across * n; i++) if (i % across) k.box(p.x + (i / (across * n) - 0.5) * (p.w - 0.07), p.low + h / 2, -0.075, 0.024, h - 0.1, 0.03, white) // prettier-ignore
  for (let j = 1; j < up; j++) k.box(p.x, p.low + (j / up) * h, -0.073, p.w - 0.1, 0.024, 0.03, white)
}

function front(k: Kit) {
  const wide = (x: number, w = 1.5, lights = [1, 1, 1]): Pane => ({ x, w, low: 3.55, top: 4.72, lights })
  const upper = [wide(3.15), wide(12.5, 1.45), wide(15.7), wide(22, 1.4, [1, 1]), wide(25.2, 1.4, [1, 1])]
  const lower: Pane[] = [
    { x: 12.9, w: 0.95, low: 0.75, top: 2.1, lights: [1, 1] },
    { x: 15.4, w: 1.45, low: 0.75, top: 2.1, lights: [1, 1, 1] },
  ]
  const french: Pane[] = [
    { x: 6.1, w: 1.3, low: 0.1, top: 2.2, lights: [1, 1], sill: false },
    { x: 6, w: 1.2, low: 2.95, top: 4.95, lights: [1, 1], sill: false },
    { x: 6.95, w: 0.5, low: 3.8, top: 4.95 },
  ]
  elevation(k, [0, 0], [long, 0], eaves, look, {
    base: -1,
    sashes: [small(8.6, 0.55, 3.6, 4.75, 2), small(10.2, 0.5, 3.6, 4.75, 2), small(18.05, 0.5, 3.6, 4.75, 2), small(19.7, 0.7, 3.65, 4.7, 2)], // prettier-ignore
    doors: [
      { x: 11.5, w: 0.92, foot: 0.06, top: 2.2, deep: 0.14 },
      ...[...upper, ...lower, ...french].map((p) => ({ x: p.x, w: p.w, foot: p.low, top: p.top, deep: 0.1 })),
    ],
    more: (w) => {
      for (const p of upper) cottagePanes(k, p, p.lights!.length === 3 ? 2 : 1, p.lights!.length === 3 ? 3 : 1)
      for (const p of lower) cottagePanes(k, p, 2, 3)
      for (const p of french) glaze(k, p)
      door(k, { x: 11.5, w: 0.92, foot: 0.06, top: 2.2, paint: '#35424b', style: 'glazed', z: -0.11, frame: white })
      // Railing before the glazed doors upstairs.
      railings(k, [[5.3, 0.02], [5.3, 0.22], [7.3, 0.22], [7.3, 0.02]], { foot: 2.85, high: 1, step: 0.11, spears: false }) // prettier-ignore
      k.box(6.3, 2.88, 0.12, 2.05, 0.06, 0.26, '#2b2d2f')
      for (const x of [0.12, 9.53, 19.07]) pipe(k, x, 5.15, 0)
      k.box(w / 2, 5.2, 0.05, w + 0.1, 0.18, 0.1, '#efede6')
    },
  })
  // Brick porch with its gable to the garden, and the open one under slates in the middle.
  house(k, {
    u: [0.2, 3.2],
    v: [-1.75, 0],
    look: low,
    eaves: 2.2,
    ridge: 3.55,
    along: 'v',
    ends: ['gable', 'plain'],
    over: 0.16,
    cover: welsh,
    board: '#5d5a50',
    gutter: black,
    base: -1,
    skip: ['back'],
    doors: { front: [{ x: 1.55, w: 0.92, foot: 0.06, top: 2.1, deep: 0.16 }] },
    more: { front: () => plainDoor(k, 1.55, 0.92, 0.06, 2.1, '#2e4f7d', { boards: 5 }) },
    panes: { right: [{ x: 0.85, w: 0.7, low: 0.95, top: 2, lights: [1, 1] }] },
  })
  leanTo(k, [7, 10], 1.6, [2.25, 3.05], [{ x: 1.7, w: 0.9, foot: 0.06, top: 2.05, paint: '#6f8c74' }], [])
  leanTo(
    k,
    [17, 28.45],
    1.65,
    [2.4, 3.15],
    [
      { x: 1.4, w: 0.9, foot: 0.06, top: 2.1, paint: '#e8e6df' },
      { x: 4.5, w: 0.9, foot: 0.06, top: 2.1, paint: '#e8e6df' },
      { x: 10.8, w: 0.85, foot: 0.06, top: 2.1, paint: '#2f5f86' },
    ],
    [
      { x: 6.8, w: 1.4, low: 0.7, top: 2.15, frame: '#e9e7e0' },
      { x: 9.2, w: 1.35, low: 0.75, top: 2.1, lights: [1, 1, 1] },
      { x: 2.9, w: 0.5, low: 1, top: 2.05 },
    ]
  )
}
type Way = { x: number; w: number; foot: number; top: number; paint: string }
/** Low part before the front, under slates which lean on the wall. */
function leanTo(k: Kit, [u0, u1]: Vec2, out: number, [low1, high]: Vec2, ways: Way[], panes: Pane[]) {
  const line: Vec2[] = [[0, low1], [out, high]] // prettier-ignore
  elevation(k, [u0, -out], [u1, -out], low1, low, {
    base: -1,
    panes,
    doors: ways.map((d) => ({ ...d, deep: 0.14 })),
    more: () => {
      for (const d of ways)
        plainDoor(k, d.x, d.w, d.foot, d.top, d.paint, { pane: d.paint === '#2f5f86' ? undefined : [0.5, 0.9] })
    },
  })
  elevation(k, [u1, -out], [u1, 0], line, low, { base: -1 })
  elevation(k, [u0, 0], [u0, -out], [[0, high], [out, low1]], low, { base: -1 }) // prettier-ignore
  const pitch = (high - low1) / out,
    [a, b] = [u0 - 0.1, u1 + 0.1]
  slope(k, [[a, low1 - 0.2 * pitch, out + 0.2], [b, low1 - 0.2 * pitch, out + 0.2], [b, high, 0], [a, high, 0]], welsh) // prettier-ignore
  k.box((a + b) / 2, low1 - 0.2 * pitch - 0.02, out + 0.23, b - a, 0.09, 0.1, black)
  k.box((a + b) / 2, high + 0.02, 0.03, b - a, 0.08, 0.06, '#8d9295')
}

export default {
  id: cottages.id,
  name: 'Brunswick Cottages',
  view: [1004, -609, 1010.5, -586.2, 3.4],
  mass: (k, b) => {
    stand(k, cottages, above(b, floor), () => {
      front(k)
      elevation(k, [long, 0], [long, deep], eaves, look, { base: -1, sashes: [small(3.6, 0.8, 3.6, 4.8, 2)] })
      elevation(k, [0, deep], [0, 0], eaves, look, { base: -1, sashes: [small(4.4, 0.7, 3.6, 4.75, 2)] })
      elevation(k, [long, deep], [0, deep], eaves, look, {
        base: -1,
        panes: [2.2, 5.8, 10.6, 15.2, 20, 25.4].flatMap((x): Pane[] => [
          { x, w: 1.2, low: 3.55, top: 4.7, lights: [1, 1] },
          { x: x + 0.3, w: 1.3, low: 0.9, top: 2.15, lights: [1, 1] },
        ]),
        more: () => {
          for (const x of [0.12, 9.5, 19.04]) pipe(k, x, 5.15, 0)
        },
      })
      roof(k, { u: [0, long], v: [0, deep], along: 'u', eaves, ridge, at, ends: ['hip', 'hip'], hip: 3.8, over: 0.28, cover: welsh, board: '#efede6', gutter: black }) // prettier-ignore
      for (let u = 4; u < long - 3.9; u += 0.34) k.box(u, ridge + 0.02, -at, 0.32, 0.08, 0.24, '#62676b')
      for (const e of [0, 1]) for (const v of [-0.28, deep + 0.28]) k.rod(e ? long + 0.24 : -0.24, eaves - 0.14, -v, e ? long - 3.8 : 3.8, ridge + 0.02, -at, 0.06, '#7d8387', 5) // prettier-ignore
      for (const u of [4.8, 14.2, 23.7]) stack(k, { u: [u - 0.72, u + 0.72], v: [3.2, 4.3], foot: 6.8, top: 8.85, brick, red: coat('gault:#998d6b'), flare: 0.15, pots: u < 5 ? 4 : 2, tint: u < 5 ? '#b5573d' : '#c9b186', high: 0.32 }) // prettier-ignore
      for (const [u, w] of [[6.6, 0.95], [20, 0.8], [21.6, 0.8]]) skylight(k, u, 1.55, [0, eaves], [at, ridge], w, 1.1)
    })
    if (k.scope === 'building') return true
    const [s0, s1] = [bank.ends[0], bank.ends[1]]
    retaining(k, [...westWall, bankAt(s1)])
    retaining(k, westReturn, { top: 3.98 })
    garden(k, [s0, s1], [on(cottages, long + 0.05, -0.02), on(limes, 8, 0)], floor)
    // Paving along the row, and the planting between it and the lawn.
    absolute(k, () => {
      const at = (u: number, v: number, y: number): [number, number, number] => {
        const [x, z] = on(cottages, u, v)
        return [x, y, z]
      }
      slab(k, [at(0.1, -0.02, floor + 0.015), at(long, -0.02, floor + 0.015), at(long, -3, floor + 0.075), at(0.1, -3, floor + 0.075)], 'flags:#b9ad9c') // prettier-ignore
      // Pickets with a gate before the middle house.
      k.at(...on3(cottages.left, floor), yaw(cottages), () => {
        for (let u = 6.6; u < 17; u += 0.13) if (u < 10.6 || u > 11.6) k.box(u, 0.5, 3.2, 0.07, 0.8, 0.02, '#b7a98c')
        for (const [a, b] of [[6.6, 10.6], [11.6, 17]]) for (const y of [0.3, 0.75]) k.box((a + b) / 2, y, 3.175, b - a, 0.06, 0.03, '#a4967a') // prettier-ignore
      })
    })
    for (const [u, v, size, tint] of planting) bush(k, on(cottages, u, v), floor + 0.05, size, tint)
    return true
  },
} satisfies BuildingDetail
const on3 = ([x, z]: Vec2, y: number): [number, number, number] => [x, y, z]
const planting: [number, number, number, string][] = [
  [0.7, -2.6, 0.9, '#6d8550'],
  [4.2, -3.4, 1.35, '#8a7f55'],
  [5.2, -3.7, 1.1, '#7c8553'],
  [10.2, -2, 0.8, '#5f7a45'],
  [13.9, -1, 1.25, '#4e6b38'],
  [14.3, -3.7, 1, '#7b8a56'],
  [17.6, -2.8, 0.9, '#667f49'],
  [20.4, -2.9, 1.05, '#4b6637'],
  [21.6, -3.2, 0.8, '#8a6f58'],
  [25.4, -3.4, 1, '#5f7c46'],
  [27, -3.5, 0.9, '#587541'],
]
