import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  door,
  eavesGutter,
  house,
  iron,
  pierced,
  sash,
  tar,
  type Opening,
  type Roof,
  type Wall,
} from './johnStreetParts'
import { axes, type Axes } from './quaysidePlan'
import { downpipe } from './quaysideParts'
import { box } from './tramYardParts'

// A run of small terraced houses under one roof, and the rear wings behind them.
export type Home = {
  /** Party line on the right, in metres along the front of the row. */
  to: number
  brick: string
  /** Middle of the door and its paint, measured from the party line on the left. */
  door?: [x: number, paint: string]
  lower: number[]
  upper: number[]
  /** Colour of the painted foot of the wall, or none. */
  foot?: string | false
  /** Colour of the rainwater pipe on the right party line, or none. */
  pipe?: string | false
  /** Changes to the windows and the doorway of the row. */
  look?: Partial<Look>
}
export type Look = {
  /** Sill, width and height. */
  low: [sill: number, w: number, h: number]
  high: [sill: number, w: number, h: number]
  /** Width and height of the doorway, and the glass over the door. */
  way: [w: number, h: number, light: number]
  /** Height of the painted stones over the openings. */
  stone: number
  /** More about each sash. */
  sash: Partial<Opening>
  /** More about the doorway. */
  frame: Partial<Opening> & { small?: boolean; frame?: string }
}
export const plainLook: Look = {
  low: [0.85, 1.05, 1.62],
  high: [3.42, 1, 1.55],
  way: [0.9, 2.45, 0.32],
  stone: 0.33,
  sash: {},
  frame: {},
}

/** Openings of one house in the front of a row, from its left party line. */
export function openings(h: Home, from: number, { ground }: Pick<Wall, 'ground'>, row: Look): Opening[] {
  const look = { ...row, ...h.look },
    { low, high, way, stone } = look
  const list = [
    ...h.lower.map((x) => sash(from + x, low[0], low[1], low[2], { stone, ...look.sash })),
    ...h.upper.map((x) => sash(from + x, high[0], high[1], high[2], { stone, ...look.sash })),
  ]
  if (h.door) {
    const x = from + h.door[0],
      foot = ground(x) + 0.1
    list.push(door(x, foot, way[0], way[1] - foot, h.door[1], { light: way[2], stone, ...look.frame }))
  }
  return list
}

/** Tarred foot of a wall from one distance to another, open at the doors. */
export function tarred(k: Kit, { base, ground }: Pick<Wall, 'base' | 'ground'>, [l, r]: Vec2, doors: Opening[], paint = tar, high = 0.3) {
  const cuts = doors.map((o): Vec2 => [o.x - o.w / 2, o.x + o.w / 2]).sort((a, b) => a[0] - b[0])
  let from = l
  for (const [a, b] of [...cuts, [r, r] as Vec2]) {
    if (a - from > 0.05) {
      const m = (from + a) / 2,
        top = ground(m) + high
      k.box(m, (base + top) / 2, 0.011, a - from, top - base, 0.022, paint)
    }
    from = b
  }
}

/** Houses side by side under one roof. The rear has a window and a door to each unless wings cover them. */
export function row(
  k: Kit,
  site: Feature,
  f: Axes,
  from: number,
  [near, deep]: Vec2,
  roof: Roof,
  homes: Home[],
  {
    look = plainLook,
    back = homes[0].brick,
    gables = [true, true],
    gutterPaint = iron,
    pipes = true,
    rear = true,
    over,
  }: {
    look?: Look
    back?: string
    /** End walls: plain in the brick of their house or in another, or left out against a taller neighbour. */
    gables?: [string | boolean, string | boolean]
    gutterPaint?: string
    pipes?: boolean
    rear?: boolean | number[]
    /** Anything else on the front. */
    over?: (wall: Wall) => void
  } = {}
) {
  const end = homes[homes.length - 1].to
  house(k, site, f, [from, near, end, deep], roof, (side, wall) => {
    const { w, base, ring } = wall
    if (side === 'front') {
      let l = 0
      for (const h of homes) {
        const r = h.to - from,
          open = openings(h, l, wall, look),
          ways = open.slice(h.lower.length + h.upper.length)
        pierced(k, box(l, base, r, roof.eaves), h.brick, open)
        if (h.foot !== false) tarred(k, wall, [l, r], ways, h.foot || tar)
        if (pipes && h.pipe !== false && r < w - 0.1) downpipe(k, r, wall.ground(r), roof.eaves - 0.12, h.pipe ?? gutterPaint, 0.08)
        l = r
      }
      eavesGutter(k, [0, w], roof.eaves, roof.over ?? 0.2, gutterPaint)
      over?.(wall)
    } else if (side === 'rear') {
      const top = roof.rear ?? roof.eaves,
        list: Opening[] = []
      const at = rear === true ? homes.map((h, i) => (h.to + (homes[i - 1]?.to ?? from)) / 2 + 0.9) : rear || []
      for (const s of at) list.push(sash(end - s, Math.min(3.3, top - 1.75), 0.85, 1.35, { reveal: undefined, ledge: 'stone:#b8b0a0' }))
      pierced(k, ring, back, list)
      eavesGutter(k, [0, w], top, roof.over ?? 0.2, gutterPaint)
    } else {
      const [finish, home] = side === 'left' ? [gables[0], homes[0]] : [gables[1], homes[homes.length - 1]]
      if (finish) pierced(k, ring, finish === true ? home.brick : finish, [])
    }
  })
}

/** A wing behind a house with its ridge away from the street, or a lean-to when RIDGE is not above EAVES. */
export function wing(
  k: Kit,
  site: Feature,
  f: Axes,
  [s0, s1]: Vec2,
  [d0, d1]: Vec2,
  [eaves, ridge]: Vec2,
  brick: string,
  open: { end?: Opening[]; left?: Opening[]; right?: Opening[] } = {}
) {
  // S of this frame runs away from the street, and D from the right side to the left.
  const g = axes(f.map([s1, d0]), f.map([s1, d1]))
  house(k, site, g, [-0.04, 0, g.w, s1 - s0], { eaves, ridge, ends: 0.03, over: 0.12 }, (side, { w, ring }) => {
    if (side === 'left') return
    pierced(k, ring, brick, (side === 'right' ? open.end : side === 'front' ? open.right : open.left) ?? [])
    if (side !== 'right') eavesGutter(k, [0.06, w], eaves, 0.12)
  })
}
/** Plain sash of a rear wall. */
export const rearSash = (x: number, foot: number, w = 0.85, h = 1.35) =>
  sash(x, foot, w, h, { reveal: undefined, ledge: 'stone:#b8b0a0' })
/** Single storey behind a house whose roof falls away from it. */
export function leanTo(
  k: Kit,
  site: Feature,
  f: Axes,
  [s0, s1]: Vec2,
  [d0, d1]: Vec2,
  [high, low]: Vec2,
  brick: string,
  open: Opening[] = []
) {
  const g: Axes = { ...f, w: s1 - s0 }
  house(k, site, g, [s0, d0 - 0.02, s1, d1], { eaves: high, ridge: high + 0.02, at: d0, rear: low, over: 0.12, ends: 0.03 }, (side, { w, ring }) => {
    if (side === 'front') return
    pierced(k, ring, brick, side === 'rear' ? open : [])
    if (side === 'rear') eavesGutter(k, [0, w], low, 0.12)
  })
}
