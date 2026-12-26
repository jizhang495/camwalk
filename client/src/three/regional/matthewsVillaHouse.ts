import type { Feature, Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import { foundationLevel, roofProfiles, wallProfile } from '../foundations'
import { rigid, terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { coat, course, on, type Coat } from './defrevilleParts'
import { paintWall, type Hole } from './homeFronts'
import { black, both, deep, rail, white, type Opening } from './matthewsCornerParts'
import { onMap, onPlan, rails, splay, turnOf, villas, wide, type Canted, type Villa } from './matthewsVillaPlan'
import { fit, holesOf, type Window } from './matthewsVillaParts'
import { roofOver, type Body } from './matthewsRoofs'

// Frame, walls and grounds shared by the four middle blocks and the three hipped end
// houses of St Matthew's Gardens, built about 2000.

export const buff = coat('painted:#cfb38c'),
  cream = coat('render:#e8d9ac'),
  /** Lower part of the rendered walls, lined out like stone. */
  pale = coat('render:#ece2c6')

export type Side = {
  /** Top of the wall: one height, or a line of distances from the start and heights. */
  top: number | Vec2[]
  windows?: Window[]
  /** Openings which the caller fills. The distance is measured from the start of the wall. */
  holes?: (Omit<Opening, 'x'> & { at: number; deep?: number })[]
  paint?: (y: number) => Coat
  base?: number
  /** Heights of a pale course along the wall, with its height and how far it stands out. */
  courses?: [y: number, high?: number, out?: number][]
  /** Joints of rendered walls up to this height. */
  lines?: number
  more?: (w: number, at: (t: number) => number) => void
}

export class House {
  readonly villa: Villa
  readonly level: number
  readonly street: boolean
  readonly w: number
  readonly d: number
  constructor(
    readonly k: Kit,
    readonly site: Feature,
    readonly walls: Coat
  ) {
    this.villa = villas[site.id]
    this.level = foundationLevel(site)
    this.street = k.scope === 'district'
    this.w = wide(this.villa)
    this.d = this.villa.d
  }
  /** Draw in plan points: (u, height, -v). */
  inside(paint: () => void) {
    const { a } = this.villa
    this.k.at(a[0], 0, a[1], turnOf(this.villa), paint)
  }
  /** Height of the walk at a plan point. */
  ground(p: Vec2) {
    return this.street ? walkHeight(...onMap(this.villa, p)) - this.level : 0
  }
  /** Mirror a design for a house with its free end on the left. */
  flip([u, v]: Vec2): Vec2 {
    return this.villa.turned ? [this.w - u, v] : [u, v]
  }
  /**
   * A wall from p to q, left to right seen from outside unless the design is turned.
   * `paint` gets its length and turns the distance from p into the place along the wall.
   */
  wall(p: Vec2, q: Vec2, paint: (w: number, at: (t: number) => number) => void) {
    const { turned } = this.villa
    const [a, b] = turned ? [this.flip(q), this.flip(p)] : [p, q]
    on(this.k, a, b, (w) => paint(w, (t) => (turned ? w - t : t)))
  }
  side(
    p: Vec2,
    q: Vec2,
    { top, windows = [], holes = [], paint = () => this.walls, base, courses = [], lines, more }: Side
  ) {
    const { k } = this
    this.wall(p, q, (w, at) => {
      const [m, n] = [p, q].map((c) => onMap(this.villa, this.flip(c)))
      const foot = base ?? (this.street ? wallProfile(m, n, this.level, -0.12).base : 0)
      // Windows of the ground floor stay clear of ground which rises along the wall.
      const set = windows.map((o): Window => {
        if (o.low > 1.2) return o
        const t = o.at / w,
          [x, y] = [(q[0] - p[0]) / w, (q[1] - p[1]) / w]
        const g = this.ground([p[0] + (q[0] - p[0]) * t + y * 0.25, p[1] + (q[1] - p[1]) * t - x * 0.25])
        const foot = Math.max(o.foot ?? o.low, g + 0.05)
        return { ...o, low: Math.max(o.low, g + (o.kind === 'pair' ? 0.05 : 0.25)), foot }
      })
      const cut: (Opening & { deep: number })[] = [
        ...set.flatMap((o) => holesOf(o, at(o.at)).map((h) => ({ ...h, deep }))),
        ...holes.map(({ at: t, ...h }) => ({ deep, ...h, x: at(t) })),
      ]
      const line: Vec2[] =
        typeof top === 'number'
          ? [
              [0, top],
              [w, top],
            ]
          : top.map(([t, y]): Vec2 => [at(t), y]).sort((s, t) => s[0] - t[0])
      paintWall(k, {
        w,
        base: foot,
        tops: line,
        holes: cut.map((h): Hole => ({ kind: 'window', lights: 1, ...h })),
        paint,
        phase: p[0] + p[1] * 0.7,
      })
      if (lines) this.joints(w, foot + 0.33, lines, cut)
      for (const o of set) fit(k, o, at(o.at), paint(o.top))
      for (const [y, high = 0.12, out = 0.07] of courses)
        k.box(w / 2, y, out / 2 - 0.01, w + (w < 0.6 ? 0 : 2 * out - 0.02), high, out + 0.02, '#eee6cd')
      more?.(w, at)
    })
  }
  /** Joints of the lined lower part, left out at the openings. */
  joints(w: number, from: number, to: number, gaps: Opening[], step = 0.33) {
    const line = coat('render:#c9bfa3')
    for (let y = from; y < to; y += step)
      course(
        this.k,
        w,
        y,
        0.014,
        line,
        gaps.filter((o) => o.low < y && o.top > y).map((o): Vec2 => [o.x - o.w / 2, o.x + o.w / 2]),
        0.003
      )
  }
  /** Splayed bay. The rows give sill and head on each floor and the widths in front and at the sides. */
  bay(
    canted: Canted,
    top: number,
    rows: { low: number; top: number; front?: number; side?: number; head?: Window['head'] }[],
    { base, paint, courses, lines, bare = !!courses }: Omit<Side, 'top' | 'windows'> & { bare?: boolean } = {}
  ) {
    const line = splay(canted)
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]],
        w = Math.hypot(q[0] - p[0], q[1] - p[1])
      this.side(p, q, {
        top,
        base,
        paint,
        courses,
        lines,
        windows: rows.flatMap(({ low, top, front = 0.8, side = 0.44, head }): Window[] => {
          const size = i === 2 ? front : side
          return size ? [{ kind: size > 0.6 ? 'sash' : 'slim', at: w / 2, w: size, low, top, head, bare }] : []
        }),
      })
    }
    return line
  }
  /** Railings on their kerb, one length after the other down the slope. */
  yard() {
    const { k, villa } = this
    if (!this.street) return
    terrain(k, () => {
      for (const plan of rails(villa)) {
        const line = plan.map((p) => onMap(villa, p))
        line.slice(1).forEach((q, i) => {
          const p = line[i],
            l = Math.hypot(q[0] - p[0], q[1] - p[1])
          if (l < 0.1) return
          const n = Math.max(1, Math.round(l / 2.1))
          for (let j = 0; j < n; j++) {
            const t = (j + 0.5) / n
            const m: Vec2 = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
            rigid(k, k.ground(...m), () =>
              k.at(m[0], 0, m[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () => rail(k, l / n, j === n - 1))
            )
          }
        })
      }
    })
  }
  /** Brick wall beside an entrance, with a dark coping. */
  pier([u, v]: Vec2, [s, t]: Vec2, high: number) {
    const { k } = this
    const g = this.ground([(u + s) / 2, (v + t) / 2])
    const [x, z, w, d] = [(u + s) / 2, -(v + t) / 2, Math.abs(s - u), Math.abs(t - v)]
    k.box(x, g + high / 2 - 0.15, z, w, high + 0.3, d, buff.tint)
    k.box(x, g + high + 0.035, z, w + 0.1, 0.07, d + 0.1, '#54575a')
    k.box(x, g + high + 0.08, z, w - 0.04, 0.04, d - 0.04, '#5f6265')
  }
  /** Paving or planting in plan points, clockwise or not. */
  lay(points: Vec2[], finish: string, y = -0.012) {
    if (!this.street) return
    const area = points.reduce((s, [u, v], i) => {
      const [a, b] = points[(i + 1) % points.length]
      return s + u * b - v * a
    }, 0)
    const order = area > 0 ? points : points.slice().reverse()
    terrain(this.k, () =>
      this.k.convexGround(
        order.map(([u, v]): [number, number] => [u, -v]),
        y,
        finish
      )
    )
  }
}

/** Model of one building. The painter gets a house with its frame on the ground and returns the main roof. */
export const villa = (
  id: string,
  name: string,
  view: BuildingDetail['view'],
  { eaves, rise }: { eaves: number; rise: number },
  walls: Coat,
  paint: (h: House) => Body[]
): BuildingDetail => ({
  id,
  name,
  view,
  wall: walls === cream ? 'paintedStock:#e8d9ac' : 'stock:#d9c79f',
  roof: 'slate:#6f685f',
  eaves,
  roofRise: rise,
  mass(k, site) {
    const h = new House(k, site, walls)
    h.inside(() => {
      const over = roofOver(paint(h))
      // Sight lines use the same roof.
      if (h.street)
        roofProfiles.set(site, (x, z) => h.level + Math.max(eaves, over(h.flip(onPlan(h.villa, [x, z])))))
    })
    h.yard()
    return true
  },
})
export { black, both, white }
