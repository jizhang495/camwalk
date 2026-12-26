import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  crest,
  door,
  eavesGutter,
  glaze,
  iron,
  pierced,
  plate,
  raised,
  redPot,
  sash,
  slate,
  slopes,
  stack,
  tar,
  wallOn,
  type Opening,
  type Wall,
} from './johnStreetParts'
import { leanTo, rearSash, tarred } from './johnStreetRow'
import type { Axes } from './quaysidePlan'
import { downpipe, outline } from './quaysideParts'
import { box } from './tramYardParts'

// Early Victorian terraces of City Road and Christchurch Street in the Kite: low fronts of brown
// gault or painted brick straight on the pavement, round door heads with white rings on two
// blocks, white wedges over the sashes and a chimney with a row of pots on every party line.
// Plans are in the frame of a front: S along it from its left end, D into the building.
export const brown = 'gault:#998660',
  sooty = 'gault:#8a7b5f',
  pale = 'gault:#bdab82',
  golden = 'gault:#cdb076',
  whitewash = 'paintedStock:#eeece4',
  cream = 'paintedStock:#e6dfc6',
  joinery = '#f0ede4',
  tilesOfRidge = 'matte:#55555a'

/** Band along the round or curved head of an opening, standing out of the wall. */
export function archBand(k: Kit, o: Opening, wide: number, paint: string, out = 0.03) {
  const { x, sill, w, h, arch = 0 } = o
  if (!arch) return
  const r = (w * w) / 8 / arch + arch / 2,
    a = Math.asin(Math.min(1, w / 2 / r)),
    y = sill + h - r,
    n = arch > 0.25 ? 10 : 4
  const at = (radius: number, i: number): Vec2 => {
    const t = ((2 * i) / n - 1) * a
    return [x + radius * Math.sin(t), y + radius * Math.cos(t)]
  }
  const line = Array.from({ length: n + 1 }, (_, i) => i)
  raised(k, [...line.map((i) => at(r, n - i)), ...line.map((i) => at(r + wide, i))], out, paint)
}

/**
 * `ring` is a white arch on white blocks, `brick` an arch of the bare brick on white blocks, `key` a
 * white ring with a keystone, `flat` a square head with a light, and `stone` the same under a wedge.
 */
export type Way = 'ring' | 'brick' | 'key' | 'flat' | 'stone'
/** Front door from the step at FOOT to the top of its opening. `blind` fills the round head with a white board. */
export function frontDoor(x: number, foot: number, paint: string, way: Way = 'ring', w = 0.9, top = 2.56, blind = false): Opening {
  const step = (k: Kit) => k.box(x, foot - 0.102, 0.05, w + 0.2, 0.18, 0.3, '#b3ada0')
  if (way === 'flat' || way === 'stone') {
    const o = door(x, foot, w, top - 0.12 - foot, paint, { light: 0.32, frame: joinery, reveal: joinery, stone: way === 'stone' ? 0.3 : undefined })
    return {
      ...o,
      fill(k, own) {
        o.fill!(k, own)
        step(k)
      },
    }
  }
  const arch = w / 2 - 0.02,
    o = door(x, foot, w, top - foot, paint, { arch, frame: joinery, reveal: joinery })
  return {
    ...o,
    ...(way === 'brick' ? { head: 'gault:#8a7852', high: 0.24 } : {}),
    fill(k, own) {
      o.fill!(k, own)
      step(k)
      const spring = top - arch
      if (blind) plate(k, outline({ x, sill: spring - 0.02, w: w - 0.05, h: arch, arch: arch - 0.03 }), [], joinery, -0.13)
      if (way !== 'brick') archBand(k, own, way === 'key' ? 0.17 : 0.21, joinery)
      if (way === 'key') k.box(x, top + 0.12, 0.03, 0.13, 0.3, 0.08, joinery)
      const reach = way === 'brick' ? 0.24 : 0.3
      for (const s of [-1, 1]) k.box(x + s * (w / 2 + reach / 2 - 0.03), spring - 0.045, 0.02, reach, 0.09, 0.09, joinery)
    },
  }
}
/** Sash under a gently curved painted head with a keystone. */
export const keyed = (x: number, foot: number, w: number, h: number): Opening => ({
  ...sash(x, foot, w, h, { paint: joinery, reveal: joinery, ledge: joinery, cols: 1, arch: 0.09 }),
  fill(k, o) {
    glaze(k, o)
    archBand(k, o, 0.17, joinery)
    k.box(x, foot + h + 0.1, 0.03, 0.13, 0.27, 0.08, joinery)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.07), foot + h - 0.13, 0.014, 0.16, 0.12, 0.028, joinery)
  },
})

type Row = [sill: number, w: number, h: number]
/** One house of a terrace. Places are metres from its left party line. */
export type Front = {
  w: number
  brick: string
  door?: [x: number, paint: string, way?: Way, blind?: boolean]
  low?: number[]
  high?: number[]
  /** White wedges over the windows. */
  wedge?: boolean
  /** Panes across one half of a sash. */
  cols?: number
  rows?: Opening['rows']
  /** Sill, width and height, where they differ from the row. */
  lower?: Row
  upper?: Row
  window?: (x: number, foot: number, w: number, h: number) => Opening
  more?: (from: number, wall: Pick<Wall, 'ground'>) => Opening[]
  /** Colour of the painted foot, or none. */
  foot?: string | false
  /** Rainwater pipe on the right party line, or none. */
  pipe?: string | false
}
export type Shell = { eaves: number; ridge: number; rear?: number; at: number; deep: number; over?: number; cover?: string }

/** Homes under one roof from FROM metres along the front, with a gable or a hip at each end. */
export function terrace(
  k: Kit,
  site: Feature,
  f: Axes,
  from: number,
  roof: Shell,
  homes: Front[],
  {
    lower = [0.92, 1, 1.62],
    upper = [3.5, 0.95, 1.55],
    ends = ['gable', 'gable'],
    sides = [homes[0].brick, homes[homes.length - 1].brick],
    back = sooty,
    rear = [],
    flank = {},
    gutterPaint = iron,
    pots = {},
    near = 0,
    over,
  }: {
    lower?: Row
    upper?: Row
    ends?: ['gable' | 'hip' | 'none', 'gable' | 'hip' | 'none']
    sides?: [string, string]
    back?: string
    /** Middles of the upper windows behind, along the front. */
    rear?: number[]
    /** Windows and doors of the end walls. */
    flank?: { left?: (wall: Wall) => Opening[]; right?: (wall: Wall) => Opening[] }
    gutterPaint?: string
    /** Pots on the chimney over each party line, 0 being the left end. */
    pots?: Record<number, string[]>
    near?: number
    over?: (wall: Wall) => void
  } = {}
) {
  const lines = homes.reduce<number[]>((list, h) => [...list, list[list.length - 1] + h.w], [from]),
    end = lines[lines.length - 1],
    { eaves, ridge, rear: low = eaves, at, deep, over: hang = 0.2, cover = slate } = roof
  const wall = (a: Vec2, b: Vec2, top: Vec2[], paint: (w: Wall) => void) =>
    wallOn(k, site, f, a, b, (own) => paint({ ...own, ring: [[0, own.base], [own.w, own.base], ...top.map(([x, y]): Vec2 => [x < 0 ? own.w : x, y])] }))
  // Front, house by house.
  wall([from, near], [end, near], [[-1, eaves], [0, eaves]], (own) => {
    homes.forEach((h, i) => {
      const l = lines[i] - from,
        r = lines[i + 1] - from,
        list: Opening[] = [],
        ways: Opening[] = [],
        [a, b] = [h.lower ?? lower, h.upper ?? upper]
      const window = (x: number, [sill, w, tall]: Row) =>
        h.window
          ? h.window(l + x, sill, w, tall)
          : sash(l + x, sill, w, tall, {
              paint: joinery,
              reveal: joinery,
              ledge: joinery,
              cols: h.cols ?? 3,
              rows: h.rows ?? (h.cols === 1 ? 1 : 4),
              stone: h.wedge ? 0.3 : undefined,
            })
      for (const x of h.low ?? []) list.push(window(x, a))
      for (const x of h.high ?? []) list.push(window(x, b))
      if (h.door) {
        const [x, paint, way, blind] = h.door
        const o = frontDoor(l + x, own.ground(l + x) + 0.1, paint, way, 0.9, own.ground(l + x) + 2.6, blind)
        // The arch of a painted house is under the paint.
        ways.push(h.brick.startsWith('painted') && o.head ? { ...o, head: undefined } : o)
      }
      const extra = h.more?.(l, own) ?? []
      pierced(k, box(l, own.base, r, eaves), h.brick, [...list, ...ways, ...extra])
      if (h.foot) tarred(k, own, [l, r], [...ways, ...extra.filter((o) => o.sill < 0.5)], h.foot)
      if (h.pipe !== false && i < homes.length - 1) downpipe(k, r, own.ground(r), eaves - 0.12, h.pipe ?? gutterPaint, 0.08)
    })
    eavesGutter(k, [0, own.w], eaves, hang, gutterPaint)
    over?.(own)
  })
  wall([end, deep], [from, deep], [[-1, low], [0, low]], (own) => {
    pierced(k, own.ring, back, rear.map((s) => rearSash(end - s, Math.min(3.3, low - 1.75))))
    eavesGutter(k, [0, own.w], low, hang, gutterPaint)
  })
  for (const right of [false, true]) {
    const kind = ends[right ? 1 : 0],
      s = right ? end : from
    if (kind === 'none') continue
    const w = deep - near,
      peak: Vec2[] = kind === 'hip' ? [] : [[right ? at - near : w - (at - near), ridge]]
    const top: Vec2[] = right ? [[w, low], ...peak, [0, eaves]] : [[w, eaves], ...peak, [0, low]]
    wall(right ? [s, near] : [s, deep], right ? [s, deep] : [s, near], top, (own) => {
      pierced(k, own.ring, sides[right ? 1 : 0], (right ? flank.right : flank.left)?.(own) ?? [])
      if (kind === 'hip') eavesGutter(k, [0, own.w], eaves, hang, gutterPaint)
    })
  }
  // Slates. A hip runs in as far as the ridge lies behind the front.
  const front = (ridge - eaves) / (at - near),
    behind = (ridge - low) / (deep - at),
    d0 = near - hang,
    d1 = deep + hang,
    y0 = eaves - hang * front,
    y1 = low - hang * behind,
    run = at - near
  const side = (right: boolean) => {
    const kind = ends[right ? 1 : 0],
      s = right ? end : from,
      out = right ? 1 : -1
    return kind === 'hip' ? { edge: s + out * hang, top: s - out * run } : { edge: s + out * (kind === 'gable' ? 0.05 : 0), top: s + out * (kind === 'gable' ? 0.05 : 0) }
  }
  const [l, r] = [side(false), side(true)]
  slopes(
    k,
    f,
    [
      [[l.edge, d0, y0], [r.edge, d0, y0], [r.top, at, ridge], [l.top, at, ridge]],
      [[r.edge, d1, y1], [l.edge, d1, y1], [l.top, at, ridge], [r.top, at, ridge]],
      ...(ends[0] === 'hip' ? [[[l.edge, d1, y1], [l.edge, d0, y0], [l.top, at, ridge]] as [number, number, number][]] : []),
      ...(ends[1] === 'hip' ? [[[r.edge, d0, y0], [r.edge, d1, y1], [r.top, at, ridge]] as [number, number, number][]] : []),
    ],
    cover
  )
  crest(k, f, [l.top, at, ridge], [r.top, at, ridge], tilesOfRidge, 0.075)
  for (const [e, kind] of [[l, ends[0]], [r, ends[1]]] as const)
    if (kind === 'hip')
      for (const [d, y] of [[d0, y0], [d1, y1]]) crest(k, f, [e.edge, d, y], [e.top, at, ridge], tilesOfRidge, 0.07)
  for (const [i, list] of Object.entries(pots)) {
    const n = Number(i),
      s = lines[n] + (n === 0 ? 0.35 : n === homes.length ? -0.35 : 0)
    chimney(k, f, [s, at], ridge, list)
  }
  return lines
}

/** Chimney standing across the ridge, with its pots in one line from front to back. */
export function chimney(k: Kit, f: Axes, at: Vec2, ridge: number, pots: string[], up = 1.25, brick = sooty) {
  const deep = Math.max(0.75, pots.length * 0.34 + 0.12)
  stack(k, f, at, [ridge - 0.55, ridge + up], [0.6, deep], brick, pots, Math.max(1, pots.length))
}
export const reds = (n: number, odd = -1): string[] => Array.from({ length: n }, (_, i) => (i === odd ? 'matte:#c3a97c' : redPot))

export type Back = [s0: number, s1: number, d1: number, high: number, low: number]
/** Rooms behind the main wall under roofs that fall away from it, with a window to each floor. */
export function backs(k: Kit, site: Feature, f: Axes, from: number, brick: string, list: Back[]) {
  for (const [s0, s1, d1, high, low] of list) {
    const w = s1 - s0,
      open: Opening[] = w > 1.6 ? [rearSash(w * 0.62, 0.95, Math.min(1, w * 0.4), 1.25)] : []
    if (low > 4) open.push(rearSash(w / 2, low - 1.55, Math.min(0.9, w * 0.45), 1.3))
    if (low < 2.4) open.length = 0
    leanTo(k, site, f, [s0, s1], [from, d1], [high, low], brick, open)
  }
}
export { box, downpipe, tar }
