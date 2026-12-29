import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  along,
  casement,
  downpipe,
  edge,
  gable,
  iron,
  opening,
  outset,
  panel,
  saddle,
  stack,
  wall,
  white,
  type Opening,
  type Point,
} from './magdaleneVillage'
import { pantiles, ridgeTiles, soffit } from './memorialCourt'

// Low brown-brick homes on Honey Hill, by C. J. Bourne, 1957-59. The
// dated views show plain white lights below dark pantiled eaves.
// https://www.geograph.org.uk/photo/2210783
// https://www.geograph.org.uk/photo/4434676
// https://www.geograph.org.uk/photo/5905378
// https://www.geograph.org.uk/photo/6308667 (John Sutton, 29 October 2019)
export const brick = 'stock:#cdc2a8',
  tile = 'slate:#80716a',
  greenTile = 'pantile:#a8abac'
const crest = 'slate:#6b5d57',
  coursed = 'stock:#ab9b8d'

export interface Side {
  windows?: number[]
  doors?: number[]
  /** Three lights over one painted panel. */
  bay?: number
  fanlights?: boolean
}

/** Window and door positions run from the left end, in metres. */
export function front(k: Kit, site: Feature, a: Vec2, b: Vec2, eaves: number, side: Side = {}) {
  const holes: (Opening & { kind: string })[] = [
    ...(side.windows ?? []).map((x) => ({ ...opening(x, 1.05, 0.98, 2.1, 0.09), kind: 'window' })),
    ...(side.doors ?? []).map((x) => ({ ...opening(x, 0.94, 0.03, 2.1, 0.14), kind: 'door' })),
    ...(side.bay
      ? [-1.12, 0, 1.12].map((u) => ({ ...opening(side.bay! + u, 0.86, 0.98, 2.34, 0.08), kind: 'bay' }))
      : []),
  ]
  const kinds = holes.map((o) => o.kind)
  wall(k, site, a, b, eaves, brick, holes, (list, w, base, grade) => {
    list.forEach((o, i) => {
      if (kinds[i] === 'door') return entry(k, o, base, grade)
      if (kinds[i] === 'bay') {
        // Three separate fanlights above pale curtains on the green gable.
        casement(k, o, 1, { sill: white })
        const rail = o.head - 0.34
        k.box(o.x, rail, -0.035, o.w - 0.08, 0.08, 0.08, white)
        panel(
          k,
          o.x,
          (o.sill + rail) / 2,
          -0.07,
          o.w - 0.1,
          rail - o.sill - 0.08,
          i === 1 ? '#c7be9f' : '#d7d2bb',
          0.95,
          0.68
        )
        return
      }
      casement(k, o, 2, { sill: white, curtain: i % 2 ? '#a9a69b' : undefined })
      if (side.fanlights) k.box(o.x, o.head - 0.29, -0.041, o.w - 0.08, 0.072, 0.08, white)
    })
    if (side.bay) {
      const x = side.bay - w / 2
      // Shallow ribbed blue-green apron on two dark brackets below
      // the three lights. The photograph does not resolve its contents.
      k.box(x, 0.72, 0.105, 3.3, 0.33, 0.22, '#245a68')
      k.box(x, 0.88, 0.12, 3.36, 0.04, 0.26, '#326875')
      k.box(x, 0.55, 0.115, 3.32, 0.035, 0.23, '#163c49')
      for (const s of [-1, 1]) k.box(x + s * 0.8, 0.48, 0.09, 0.045, 0.24, 0.045, iron, 0.74)
      for (let i = -10; i <= 10; i++) panel(k, x + i * 0.15, 0.71, 0.218, 0.022, 0.29, '#387380')
    }
    k.box(0, 0.2, 0.004, w, 0.075, 0.01, coursed)
    if (side.doors || side.windows?.length === 2) downpipe(k, w / 2 - 0.2, eaves - 0.15, base, iron, 0.08)
  })
}

function entry(k: Kit, o: Opening, base: number, grade: (x: number) => number) {
  const step = Math.max(0.03, grade(o.x)) + 0.05,
    h = o.head - step,
    z = -o.depth + 0.03
  k.box(o.x, step + h / 2, z, o.w, h, 0.05, '#2d5275')
  k.box(o.x, step + h * 0.72, z + 0.03, 0.46, 0.62, 0.02, 'glass:#59666c')
  for (const s of [-1, 1]) {
    k.box(o.x + s * (o.w / 2 - 0.03), step + h / 2, z + 0.02, 0.06, h, 0.07, white)
    k.box(o.x + s * 0.25, step + h * 0.72, z + 0.035, 0.03, 0.68, 0.03, '#24435f')
  }
  k.box(o.x, o.head - 0.03, z + 0.02, o.w, 0.06, 0.07, white)
  k.box(o.x + 0.34, step + 1.02, z + 0.05, 0.03, 0.14, 0.04, '#b6b4ae')
  k.box(o.x, (step + base) / 2, 0.1, o.w + 0.24, step - base, 0.5, 'stone:#aaa498')
}

const mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]

export function roof(k: Kit, corners: Vec2[], eaves: number, ridge: number, stacks: number[], tint = tile) {
  if (tint.startsWith('pantile:')) greenRoof(k, corners, eaves, ridge, tint)
  else
    saddle(k, corners, eaves, ridge, {
      tint,
      wall: brick,
      over: 0.3,
      verge: 0.07,
      crest,
      under: '#ddd9cc',
      gutter: iron,
    })
  const [a, b, c, d] = corners
  const yaw = Math.atan2(a[0] - d[0], a[1] - d[1])
  for (const u of stacks)
    stack(k, ...along(mid(a, d), mid(b, c), u), 0.72, 0.72, ridge - 0.7, ridge + 0.85, brick, { yaw })
}

// The low roofs beside the green show a waved edge. Fold the existing
// 295 mm pantile profile over the surveyed slopes.
function greenRoof(k: Kit, corners: Vec2[], eaves: number, ridge: number, tint: string) {
  const [a, b, c, d] = corners
  const over = 0.3,
    verge = 0.07
  const [A, B, C, D] = outset(corners, [over, verge, over, verge])
  const drop = eaves - (over * (ridge - eaves) * 2) / Math.hypot(a[0] - d[0], a[1] - d[1])
  const low = ([x, z]: Vec2, h = drop): Point => [x, h, z]
  const left = low(mid(A, D), ridge),
    right = low(mid(B, C), ridge)
  for (const [p, q, l, r] of [
    [A, B, left, right],
    [C, D, right, left],
  ] as const) {
    pantiles(k, [low(p), low(q), r, l], tint)
    soffit(k, p, q, drop, over)
    edge(k, low(p, drop - 0.02), low(q, drop - 0.02), 0.058, iron)
    edge(k, low(p), l, 0.052, white)
    edge(k, low(q), r, 0.052, white)
  }
  gable(k, d, a, eaves, ridge, brick)
  gable(k, b, c, eaves, ridge, brick)
  ridgeTiles(k, left, right)
}

/** Carry a ridge into the slope of the house in front, between two valleys. */
export function valley(k: Kit, left: Vec2, right: Vec2, eaves: number, ridge: number, reach: number) {
  const w = Math.hypot(right[0] - left[0], right[1] - left[1])
  const n: Vec2 = [(right[1] - left[1]) / w, (left[0] - right[0]) / w]
  const at = ([x, z]: Vec2, d: number, y: number): Point => [x - d * n[0], y, z - d * n[1]]
  const near = at(mid(left, right), 0, ridge),
    far = at(mid(left, right), reach, ridge)
  pantiles(k, [at(left, 0, eaves), at(left, 0.45, eaves), far, near], greenTile, 'plain')
  pantiles(k, [at(right, 0.45, eaves), at(right, 0, eaves), near, far], greenTile, 'plain')
  ridgeTiles(k, near, far)
}
