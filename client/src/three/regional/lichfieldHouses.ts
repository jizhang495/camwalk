import type { Feature, Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { coat, dim, flat, on, panel, sheet, type Coat, type Point } from './defrevilleParts'
import { face } from './homeFinish'
import { casement, paintWall, type Hole } from './homeFronts'
import { all, bays, thick, toMap, toPlan, type Plot } from './lichfieldHousesPlan'
import { hipped, roofOver, type Body } from './matthewsRoofs'
import { boardFence, along, gardenWall, hedge, pave, shrub } from './placeParts'

// Walls, windows, gables, doors and front gardens shared by seven single houses of
// Lichfield Road. A plan runs along the front (u) and into the plot (v), so a point
// lies at (u, y, -v). Bricks and tiles pass through the finishes of the house kit,
// which keeps these houses in tone with the pairs beside them.

export { box, type Body } from './matthewsRoofs'
export { coat, dim, face, flat, on, panel, sheet, type Coat, type Point }
export const both = [-1, 1]
export const white = '#f0efea'
export const pipeBlack = '#25272a'

export type Light = {
  /** Middle of the opening from the start of the wall, its width, sill and head. */
  at: number
  w: number
  low: number
  top: number
  lights?: number
  glazing?: 'mixed' | 'top' | 'plain' | 'bars' | 'sash'
  /** An opening which the caller fills. */
  open?: true
  deep?: number
  sill?: string | false
}
export type Side = {
  /** One height, or distances from the start with their heights. */
  top: number | Vec2[]
  wall?: Coat
  base?: number
  frame?: string
  sill?: string
  lights?: Light[]
  more?: (w: number) => void
}
export type Look = { wall: Coat; frame: string; sill: string; trim: string }

export class House {
  readonly level: number
  readonly street: boolean
  readonly foot: number
  constructor(
    readonly k: Kit,
    readonly plot: Plot,
    site: Feature,
    readonly look: Look
  ) {
    this.level = foundationLevel(site)
    this.street = k.scope === 'district'
    this.foot = this.street ? -0.45 : 0
  }
  /** Height of the walk at a plan point, over the datum of the model. */
  ground(p: Vec2) {
    return this.street ? walkHeight(...toMap(this.plot, p)) - this.level : 0
  }
  /** A wall from p to q, left to right seen from outside, with its windows. */
  side(p: Vec2, q: Vec2, { top, wall = this.look.wall, base = this.foot, frame, sill, lights = [], more }: Side) {
    const { k, look } = this
    on(k, p, q, (w) => {
      const holes = lights.map(({ at, w, low, top, deep = 0.09 }): Hole => ({
        kind: 'window',
        x: at,
        w,
        low,
        top,
        deep,
        lights: 1,
      }))
      paintWall(k, {
        w,
        base,
        tops:
          typeof top === 'number'
            ? [
                [0, top],
                [w, top],
              ]
            : top,
        holes,
        paint: () => wall,
        phase: p[0] + p[1] * 0.7,
      })
      for (const o of lights) {
        if (o.open) continue
        const { at, w, low, top, lights: n = 1, glazing = 'mixed', deep = 0.09 } = o
        casement(k, at, low, w, top - low, -deep, n, glazing, frame ?? look.frame, Math.round(at * 3 + low))
        const stone = o.sill ?? sill ?? look.sill
        if (stone) k.box(at, low - 0.03, 0.0, w + 0.12, 0.07, 0.17, stone)
      }
      more?.(w)
    })
  }
  /** The line of a roof over a wall: heights at both ends and at the given distances from p. */
  under(over: (p: Vec2) => number, [u, v]: Vec2, [s, t]: Vec2, marks: number[] = [], drop = 0.03): Vec2[] {
    const w = Math.hypot(s - u, t - v)
    return [0.001, ...marks, w - 0.001].map((x) => [
      Math.min(w, Math.max(0, Math.abs(x) < 0.01 ? 0 : x > w - 0.01 ? w : x)),
      over([u + ((s - u) * x) / w, v + ((t - v) * x) / w]) - drop,
    ])
  }
  /** Boards along the slopes of a gable and the underside of the roof which stands out over it. */
  verge(p: Vec2, q: Vec2, line: Vec2[], out: number, tint = this.look.trim, deep = 0.19) {
    const { k } = this
    on(k, p, q, () => {
      for (let i = 1; i < line.length; i++) {
        const [[x, y], [s, t]] = [line[i - 1], line[i]],
          long = Math.hypot(s - x, t - y),
          turn = Math.atan2(t - y, s - x)
        k.box((x + s) / 2, (y + t) / 2 - deep / 2 + 0.015, out - 0.012, long + 0.02, deep, 0.03, tint, 0, 0, turn)
        const under: Point[] = [
          [x, y - 0.05, 0],
          [s, t - 0.05, 0],
          [s, t - 0.05, out],
          [x, y - 0.05, out],
        ]
        k.tri(under[0], under[1], under[2], dim('#d8d5cb', 0.8))
        k.tri(under[0], under[2], under[3], dim('#d8d5cb', 0.8))
      }
    })
  }
  /** Small gable over a bay or a window, drawn in the frame of its wall. Its roof is a body of the main roof. */
  gablet(
    mid: number,
    half: number,
    edge: number,
    pitch: number,
    { z = 0, out = 0.22, fill, board = this.look.trim }: { z?: number; out?: number; fill: Coat; board?: string }
  ) {
    const { k } = this
    const top = edge + pitch * half,
      ring: Point[] = [
        [mid - half, edge - 0.02, z],
        [mid + half, edge - 0.02, z],
        [mid, top - 0.02, z],
      ]
    face(
      k,
      ring,
      fill,
      ring.map(([x, y]) => [x, y])
    )
    const long = Math.hypot(half, pitch * half) + 0.03,
      turn = Math.atan(pitch),
      front = z + out
    for (const s of both) {
      const [x, y] = [mid + (s * half) / 2, (edge + top) / 2]
      k.box(x - s * 0.04, y - 0.075, front - 0.012, long, 0.2, 0.035, board, 0, 0, -s * turn)
      k.box(x - s * 0.02, y - 0.015, front + 0.008, long + 0.02, 0.05, 0.03, dim(board, 0.86), 0, 0, -s * turn)
      const under: Point[] = [
        [mid, top - 0.05, z],
        [mid + s * half, edge - 0.05, z],
        [mid + s * half, edge - 0.05, front],
        [mid, top - 0.05, front],
      ]
      k.tri(under[0], under[1], under[2], '#aaa79e')
      k.tri(under[0], under[2], under[3], '#aaa79e')
    }
    // Beam over the window, and the boarded underside from the wall to the front.
    k.box(mid, edge - 0.12, z + 0.02, 2 * half - 0.06, 0.2, 0.06, board)
    k.box(mid, edge - 0.21, front / 2 - 0.02, 2 * half - 0.04, 0.025, front, '#cfccc2')
  }
  /** Tall splayed bay: brick foot, lower windows, a panel, upper windows. */
  bay(
    at: { at: number; half: number; front: number; out: number },
    [low, head, sill, top]: [number, number, number, number],
    { apron, frame = this.look.frame, ledge = this.look.sill }: { apron: Coat; frame?: string; ledge?: string }
  ) {
    const { k, look } = this
    const line = bayLine(at)
    for (let i = 1; i < line.length; i++)
      on(k, line[i - 1], line[i], (w) => {
        const n = i === 2 ? 3 : 1
        panel(k, 0, w, this.foot, low, 0, look.wall, i * 1.7, 0.86, 1)
        panel(k, 0, w, head, sill, 0, apron, i)
        for (const [y, h] of [
          [low, head - low],
          [sill, top - sill],
        ]) {
          casement(k, w / 2, y, w, h, -0.055, n, 'top', frame, i + Math.round(y), 0.085)
          k.box(w / 2, y - 0.02, 0.03, w + 0.05, 0.06, 0.13, ledge)
        }
        k.box(w / 2, head + 0.03, 0.02, w + 0.03, 0.07, 0.06, frame)
      })
  }
  /** Rainwater pipe down a wall which starts at p, with an elbow from the gutter. */
  pipe(x: number, top: number, low: number, over: number, tint = pipeBlack, r = 0.034) {
    const { k } = this
    k.rod(x, top, over, x, top - 0.3, 0.06, r, tint, 8)
    k.rod(x, top - 0.28, 0.06, x, low, 0.06, r, tint, 8)
    for (let y = low + 0.6; y < top - 0.5; y += 1.5) k.box(x, y, 0.045, 0.12, 0.05, 0.07, tint)
  }
  /** Brick stack over the roof with an oversailing head and clay pots. */
  stack(
    [u, v]: Vec2,
    [w, d]: Vec2,
    from: number,
    top: number,
    brick: Coat,
    pots: { n: number; tint: string; high: number },
    head = '#8f7a68'
  ) {
    const { k } = this
    const ring: Vec2[] = [
      [u - w / 2, v - d / 2],
      [u + w / 2, v - d / 2],
      [u + w / 2, v + d / 2],
      [u - w / 2, v + d / 2],
    ]
    ring.forEach((p, i) =>
      on(k, p, ring[(i + 1) % 4], (l) => panel(k, 0, l, from, top, 0, brick, p[0] + p[1]))
    )
    // Lead at the foot, and a thick head of rendered courses.
    k.box(u, from + 0.62, -v, w + 0.05, 0.14, d + 0.05, '#6d7276')
    k.box(u, top - 0.3, -v, w + 0.1, 0.1, d + 0.1, brick.tint)
    k.box(u, top - 0.08, -v, w + 0.22, 0.34, d + 0.22, head)
    k.box(u, top + 0.13, -v, w + 0.06, 0.1, d + 0.06, dim(head, 0.92))
    const long = Math.max(w, d) - 0.3
    for (let i = 0; i < pots.n; i++) {
      const t = pots.n > 1 ? (i / (pots.n - 1) - 0.5) * long : 0
      const [x, z] = d > w ? [u, -v + t] : [u + t, -v]
      k.cyl(x, top + 0.17 + pots.high / 2, z, 0.1, 0.125, pots.high, pots.tint, 10)
      k.cyl(x, top + 0.17 + pots.high - 0.04, z, 0.135, 0.135, 0.08, pots.tint, 10)
      k.cyl(x, top + 0.18 + pots.high, z, 0.085, 0.085, 0.012, '#201c1a', 10)
    }
  }
  /** Paving in plan points. */
  pave(line: Vec2[], finish: string, y = -0.014) {
    if (this.street) this.ground$.push([line, finish, y])
  }
  private ground$: [Vec2[], string, number][] = []
  /** Everything on the ground, in map metres. */
  yard() {
    const { k, plot } = this
    if (!this.street) return
    for (const [line, finish, y] of this.ground$)
      pave(
        k,
        line.map((p) => toMap(plot, p)),
        y,
        finish
      )
    const house = all.find(({ id }) => id === plot.id)!
    for (const e of house.edgings) {
      const line = e.line.map((p) => toMap(plot, p))
      if (e.kind === 'hedge') hedge(k, line, e.high, thick(e), e.tint)
      else if (e.kind === 'fence') boardFence(k, line, e.high, e.tint)
      else if (e.kind === 'wall') {
        const brick = coat(e.tint).tint,
          cap = e.cap?.includes('brick') ? coat(e.cap).tint : (e.cap ?? brick)
        gardenWall(k, line, e.high - 0.06, brick, cap)
        if (e.piers)
          for (const [x, z] of [line[0], line.at(-1)!])
            along(k, [[x - 0.17, z], [x + 0.17, z]], 1, () => {
              k.box(0, e.high / 2 - 0.1, 0, 0.35, e.high + 0.3, 0.35, brick)
              k.box(0, e.high + 0.09, 0, 0.42, 0.07, 0.42, cap)
            })
      } else open(k, line, e.high, e.tint, e.kind === 'rail')
    }
    for (const { at, size, tint } of house.shrubs ?? []) shrub(k, ...toMap(plot, at), size, tint)
  }
}
/** Upright pales with gaps, or two rails, between posts. */
function open(k: Kit, line: Vec2[], high: number, tint: string, rails: boolean) {
  along(k, line, 1.8, (w, _, last) => {
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, high / 2, 0, 0.1, high + 0.12, 0.1, tint)
    for (const y of rails ? [0.36, high - 0.08] : [0.25, high - 0.2])
      k.box(0, y, 0.02, w, rails ? 0.12 : 0.07, 0.035, tint)
    if (rails) return
    const n = Math.round(w / 0.14)
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) / n - 0.5) * w, high / 2, 0.05, 0.09, high - 0.06, 0.02, i % 3 ? tint : dim(tint, 0.9))
  })
}
export const bayLine = ({ at, half, front, out }: (typeof bays)['corner']): Vec2[] => [
  [at - half, 0],
  [at - front, -out],
  [at + front, -out],
  [at + half, 0],
]

type Leaf = {
  paint: string
  frame?: string
  /** Sunk panels and panes as parts of the leaf: left, right, foot, head. */
  panels?: [number, number, number, number][]
  panes?: [number, number, number, number][]
  handle?: 1 | -1
  high?: number
}
/** Door leaf and frame in an opening of a wall, seen from outside. */
export function door(k: Kit, x: number, low: number, w: number, h: number, z: number, o: Leaf) {
  const { paint, frame = white, panels = [], panes = [], handle = 1 } = o
  for (const s of both) k.box(x + s * (w / 2 - 0.035), low + h / 2, z + 0.045, 0.07, h, 0.09, frame)
  k.box(x, low + h - 0.035, z + 0.045, w - 0.14, 0.07, 0.09, frame)
  const [l, t] = [w - 0.14, h - 0.07]
  k.box(x, low + t / 2, z + 0.02, l, t, 0.05, paint)
  const at = (a: number, b: number, c: number, d: number, deep: number, tint: string, by = 0) =>
    sheet(k, x - l / 2 + a * l + by, x - l / 2 + b * l - by, low + c * t + by, low + d * t - by, z + deep, tint)
  for (const [a, b, c, d] of panels) {
    at(a, b, c, d, 0.047, dim(paint, 0.78))
    at(a, b, c, d, 0.05, paint, 0.022)
  }
  for (const [a, b, c, d] of panes) {
    at(a, b, c, d, 0.047, frame)
    at(a, b, c, d, 0.05, 'glass:#46525d', 0.02)
  }
  k.box(x + handle * (l / 2 - 0.09), low + 0.98, z + 0.065, 0.035, 0.2, 0.05, 'metal:#b9b6ac')
}

/** Model of one house. The painter draws in plan points and returns the parts of its roof. */
export const lichfieldHouse = (
  plot: Plot,
  name: string,
  view: BuildingDetail['view'],
  look: Look & { eaves: number; rise: number; roof: string },
  paint: (h: House) => Body[]
): BuildingDetail => ({
  id: plot.id,
  name,
  view,
  wall: look.wall.tint,
  roof: coat(look.roof).tint,
  eaves: look.eaves,
  roofRise: look.rise,
  mass(k, site) {
    const h = new House(k, plot, site, look)
    const { a, b } = plot
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      const over = roofOver(paint(h))
      // Sight lines use the same roof.
      if (h.street)
        roofProfiles.set(site, (x, z) => h.level + Math.max(look.eaves, over(toPlan(plot, [x, z]))))
    })
    h.yard()
    return true
  },
})
export { hipped, roofOver }
