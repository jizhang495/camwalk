import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { absolute, rigid, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { front, onWall, panel, railings, range, type Coat, type Door, type Look, type Range } from './causewayParts'
import { coat, dim, flat, rooflight, slope } from './defrevilleParts'
export { dim }
import { on as place, yaw, type Site } from './napierPlan'
import { bank, bankAt } from './parsonagePlan'
import { foliage, leafyShrub } from '../plants'

// Parts shared by the houses of Parsonage Street, North Terrace, Brunswick Cottages and
// Midsummer Place. Colours are read from the photographs named in the site records.
export const slate = coat('slate:#5b6168'),
  welsh = coat('slate:#747980'),
  darkSlate = coat('slate:#575a60'),
  white = '#f0eee8',
  black = '#1f2224',
  clay = '#9c5b48',
  lead = '#7f868a',
  glass = 'glass:#354153'

/** Draw on the plan of a site with y = 0 at a level over its foundation. A building on its own stands on flat ground. */
export function stand(k: Kit, site: Site, lift: number, paint: () => void) {
  k.at(site.left[0], k.scope === 'building' ? 0 : lift, site.left[1], yaw(site), paint)
}
/** Height of the ground at a point of the plan over the foundation. */
export const land = (k: Kit, b: Feature, site: Site) => {
  if (k.scope === 'building') return () => 0
  const level = foundationLevel(b)
  return (u: number, v: number) => walkHeight(...place(site, u, v)) - level
}

export type Pane = {
  x: number
  w: number
  low: number
  top: number
  /** Widths of the lights side by side, as parts. */
  lights?: number[]
  /** Height of a transom as a part of the window. */
  bar?: number
  frame?: string
  glass?: string
  sill?: string | false
  deep?: number
  /** Width of the frame. */
  t?: number
}
/** Glazing of any proportions in an opening, with its frame, posts and transom. */
export function glaze(k: Kit, p: Pane, z = -(p.deep ?? 0.1)) {
  const { x, w, low, top, lights = [1], bar, frame = white, t = 0.065 } = p
  const [h, y] = [top - low, (low + top) / 2]
  k.box(x, y, z, w - 0.02, h - 0.02, 0.03, p.glass ?? glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - t / 2 - 0.004), y, z + 0.035, t, h - 0.008, 0.08, frame)
    k.box(x, y + s * (h / 2 - t / 2 - 0.004), z + 0.034, w - 2 * t, t, 0.078, frame)
  }
  const all = lights.reduce((s, n) => s + n, 0)
  let run = 0
  for (const n of lights.slice(0, -1)) {
    run += n
    k.box(x + (run / all - 0.5) * (w - t), y, z + 0.033, t * 1.15, h - t, 0.074, frame)
  }
  if (bar) k.box(x, low + bar * h, z + 0.031, w - t, t * 0.9, 0.07, frame)
  if (p.sill !== false) k.box(x, low - 0.035, 0.02, w + 0.1, 0.07, 0.16, p.sill ?? frame)
}
const open = ({ x, w, low, top, deep = 0.1 }: Pane): Door => ({ x, w, foot: low, top, deep })
type Walls = NonNullable<Parameters<typeof front>[5]>
/** A wall with sashes, doors and windows of any kind. */
export function elevation(k: Kit, a: Vec2, b: Vec2, tops: number | Vec2[], look: Look, { panes = [], doors = [], more, ...rest }: Walls & { panes?: Pane[] } = {}) { // prettier-ignore
  front(k, a, b, tops, look, {
    ...rest,
    doors: [...doors, ...panes.map(open)],
    more: (w) => {
      for (const p of panes) glaze(k, p)
      more?.(w)
    },
  })
}
type Side = keyof NonNullable<Range['sashes']>
/** The same for a range with four walls and its roof. */
export function house(k: Kit, { panes = {}, ...r }: Range & { panes?: Partial<Record<Side, Pane[]>> }) {
  const doors = { ...r.doors },
    more = { ...r.more }
  for (const side of Object.keys(panes) as Side[]) {
    const [list, rest] = [panes[side]!, more[side]]
    doors[side] = [...(doors[side] ?? []), ...list.map(open)]
    more[side] = (w) => {
      for (const p of list) glaze(k, p)
      rest?.(w)
    }
  }
  range(k, { ...r, doors, more })
}

/** Rooflight between the eaves and the ridge of a slope, each given as its place across the roof and its height. */
export function skylight(k: Kit, u: number, v: number, eaves: Vec2, ridge: Vec2, w = 0.7, h = 1) {
  const pitch = (ridge[1] - eaves[1]) / (ridge[0] - eaves[0])
  rooflight(k, u, eaves[1] + (v - eaves[0]) * pitch, v, pitch > 0 ? 0 : Math.PI, Math.atan(Math.abs(pitch)), w, h) // prettier-ignore
}

/** Black pipe on a wall with its brackets. */
export function pipe(k: Kit, x: number, top: number, foot: number, tint = black, z = 0.07) {
  k.box(x, top - 0.09, z + 0.02, 0.17, 0.18, 0.15, tint)
  k.cyl(x, (top - 0.12 + foot) / 2, z, 0.04, 0.04, top - 0.12 - foot, tint, 8)
  for (let y = foot + 0.5; y < top - 0.5; y += 1.5) k.box(x, y, z - 0.03, 0.14, 0.05, 0.08, tint)
}

/** Slated mansard over walls that end at `foot`. A side without `lean` stands upright. */
export function mansard(
  k: Kit,
  [u0, u1]: Vec2,
  [v0, v1]: Vec2,
  [foot, top]: Vec2,
  lean: { front?: number; back?: number; left?: number; right?: number },
  cover: Coat,
  roofing = '#6f7170'
) {
  const { front = 0, back = 0, left = 0, right = 0 } = lean
  const low: Vec2[] = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], // prettier-ignore
    high: Vec2[] = [[u0 + left, v0 + front], [u1 - right, v0 + front], [u1 - right, v1 - back], [u0 + left, v1 - back]] // prettier-ignore
  low.forEach((a, i) => {
    const [b, c, d] = [low[(i + 1) % 4], high[(i + 1) % 4], high[i]]
    if ([front, right, back, left][i]) slope(k, [[a[0], foot, -a[1]], [b[0], foot, -b[1]], [c[0], top, -c[1]], [d[0], top, -d[1]]], cover) // prettier-ignore
    else
      onWall(k, a, b, (w) => {
        // The neighbouring slopes cut the ends of an upright side.
        const [p, q] = [Math.hypot(d[0] - a[0], d[1] - a[1]), Math.hypot(c[0] - b[0], c[1] - b[1])]
        const points: [number, number, number][] = [[0, foot, 0], [w, foot, 0], [w - q, top, 0], [p, top, 0]] // prettier-ignore
        upright(k, points, cover)
      })
  })
  slope(k, high.map(([u, v]): [number, number, number] => [u, top, -v]), flat(roofing)) // prettier-ignore
  high.forEach((a, i) =>
    onWall(k, a, high[(i + 1) % 4], (w) => k.box(w / 2, top + 0.03, -0.02, w + 0.1, 0.1, 0.16, '#33373b'))
  )
}
function upright(k: Kit, points: [number, number, number][], cover: Coat) {
  // The scan of the slates ends in a pale ridge after 2.8 m, so it starts at the foot of each wall.
  const foot = points[0][1]
  for (let i = 2; i < points.length; i++) {
    const part = [points[0], points[i - 1], points[i]]
    k.tri(part[0], part[1], part[2], cover.tint, part.map(([x, y]): Vec2 => [x * cover.scale, (y - foot) * cover.scale]), [cover.gain, cover.gain, cover.gain]) // prettier-ignore
  }
}
/** Slates hung on a wall between two heights. */
export function hung(k: Kit, x0: number, x1: number, y0: number, y1: number, z: number, cover: Coat) {
  const n = Math.ceil((y1 - y0) / 2.6),
    h = (y1 - y0) / n
  for (let i = 0; i < n; i++)
    upright(k, [[x0, y0 + i * h, z], [x1, y0 + i * h, z], [x1, y0 + (i + 1) * h, z], [x0, y0 + (i + 1) * h, z]], cover) // prettier-ignore
}
/** White window in a mansard, in the space of the wall below it. */
export function tilted(
  k: Kit,
  x: number,
  w: number,
  [low, high]: Vec2,
  foot: number,
  slant: number,
  lights = [1],
  frame = white
) {
  // The slope leans back by `slant` metres for each metre of height.
  const a = Math.atan(slant),
    h = (high - low) / Math.cos(a),
    y = (low + high) / 2
  k.at(x, y, -(y - foot) * slant, 0, () => {
    const put = (u: number, v: number, wide: number, tall: number, z: number, d: number, tint: string) =>
      k.box(u, v * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - v * Math.sin(a), wide, tall, d, tint, -a)
    put(0, 0, w, h, 0.03, 0.05, glass)
    for (const s of [-1, 1]) {
      put(s * (w / 2 - 0.04), 0, 0.08, h, 0.055, 0.09, frame)
      put(0, s * (h / 2 - 0.04), w, 0.08, 0.055, 0.09, frame)
    }
    const all = lights.reduce((s, n) => s + n, 0)
    let run = 0
    for (const n of lights.slice(0, -1)) {
      run += n
      put((run / all - 0.5) * w, 0, 0.08, h, 0.054, 0.085, frame)
    }
  })
}

/** Boarded wall: a sheet with a shadow under every board. */
export function boarding(k: Kit, x0: number, x1: number, y0: number, y1: number, tint: string, pitch = 0.16, upright = false, z = 0.016) { // prettier-ignore
  panel(k, x0, x1, y0, y1, z, flat(tint))
  const [from, to] = upright ? [x0, x1] : [y0, y1]
  for (let t = from + pitch; t < to - 0.02; t += pitch)
    if (upright) k.box(t, (y0 + y1) / 2, z + 0.002, 0.014, y1 - y0, 0.01, dim(tint, 0.6))
    else k.box((x0 + x1) / 2, t, z + 0.002, x1 - x0, 0.014, 0.01, dim(tint, 0.6))
}

/** Plain boarded or flush door with its frame, handle and sill. */
export function plainDoor(k: Kit, x: number, w: number, foot: number, top: number, paint: string, { z = -0.13, frame = white, boards = 0, pane }: { z?: number; frame?: string; boards?: number; pane?: Vec2 } = {}) { // prettier-ignore
  const [h, y] = [top - foot, (top + foot) / 2]
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.034), y - 0.004, z + 0.035, 0.06, h - 0.008, 0.09, frame)
  k.box(x, top - 0.035, z + 0.034, w - 0.12, 0.06, 0.088, frame)
  k.box(x, y - 0.03, z, w - 0.12, h - 0.06, 0.05, paint)
  for (let i = 1; i < boards; i++) k.box(x + (i / boards - 0.5) * (w - 0.12), y - 0.03, z + 0.022, 0.012, h - 0.08, 0.012, dim(paint, 0.62)) // prettier-ignore
  if (pane) k.box(x, foot + (h * (pane[0] + pane[1])) / 2, z + 0.022, (w - 0.12) * 0.6, h * (pane[1] - pane[0]), 0.02, glass) // prettier-ignore
  k.box(x + w * 0.33, foot + h * 0.47, z + 0.05, 0.03, 0.14, 0.05, 'metal:#b9b7b0')
  k.box(x, foot - 0.02, z + 0.1, w - 0.01, 0.06, 0.26, 'stone:#b3aca0')
}

/** Clipped or loose garden wall on the ground: brick to a level top with a coping, in the plan of a site. */
export function yardWall(
  k: Kit,
  line: Vec2[],
  foot: (u: number, v: number) => number,
  top: (u: number, v: number) => number,
  brick: Coat,
  coping: string,
  thick = 0.22
) {
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]],
      long = Math.hypot(q[0] - p[0], q[1] - p[1]),
      n = Math.max(1, Math.round(long / 2.6))
    for (let j = 0; j < n; j++) {
      const at = (t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
      const [a, b] = [at(j / n), at((j + 1) / n)],
        [ya, yb] = [top(...a), top(...b)],
        low = Math.min(foot(...a), foot(...b)) - 0.4
      for (const [c, d, y, Y] of [[a, b, ya, yb], [b, a, yb, ya]] as [Vec2, Vec2, number, number][]) // prettier-ignore
        onWall(k, c, d, (w) =>
          k.at(0, 0, thick / 2, 0, () => {
            const paint = (from: [number, number, number][]) => {
              for (let m = 2; m < from.length; m++) {
                const part = [from[0], from[m - 1], from[m]]
                k.tri(part[0], part[1], part[2], brick.tint, part.map(([x, v]): Vec2 => [x + c[0] + c[1], v]), [brick.gain, brick.gain, brick.gain]) // prettier-ignore
              }
            }
            paint([[0, low, 0], [w, low, 0], [w, Y, 0], [0, y, 0]]) // prettier-ignore
          })
        )
      onWall(k, a, b, (w) => {
        const turn = Math.atan2(yb - ya, w)
        k.box(w / 2, (ya + yb) / 2 + 0.03, 0, Math.hypot(w, yb - ya) + 0.02, 0.08, thick + 0.05, coping, 0, 0, turn)
        for (const [x, y] of [[0, ya], [w, yb]]) k.box(x, (low + y) / 2, 0, 0.012, y - low, thick - 0.01, brick.tint) // prettier-ignore
      })
    }
  }
}

const stains = ['#8b877c', '#7f7b71', '#938e7f', '#85817a', '#79766d', '#8f8a7d']
/** Stained concrete with iron railings, on the map and at a level over the Cam. */
export function retaining(k: Kit, line: Vec2[], { top = bank.top, rail = bank.high, paint = black } = {}) {
  if (k.scope === 'building') return
  absolute(k, () => {
    let bay = 0
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]],
        long = Math.hypot(q[0] - p[0], q[1] - p[1]),
        n = Math.max(1, Math.round(long / 2.5))
      for (let j = 0; j < n; j++) {
        const [x, z] = [(j + 0.5) / n].flatMap((t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])
        const foot = walkHeight(x, z) - 0.5
        k.at(x, 0, z, Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
          k.box(0, (foot + top - 0.13) / 2, 0, long / n + 0.004, top - 0.13 - foot, 0.28, 'concrete:' + stains[(bay * 5 + 2) % 6])
          k.box(0, top - 0.065, 0, long / n + 0.004, 0.13, 0.36, 'concrete:' + stains[(bay * 5 + 4) % 6])
          // Rain has left dark streaks below the coping and pale lime between them.
          for (let i = 0; i < 12; i++) {
            const t = (bay * 12 + i) * 0.618,
              w = 0.04 + 0.1 * ((t * 7.3) % 1),
              h = 0.25 + 0.75 * ((t * 3.7) % 1)
            k.box(((i + (t % 1)) / 12 - 0.5) * (long / n - 0.25), top - 0.13 - h / 2, 0, w, h, 0.286 + (i % 3) * 0.002, 'concrete:' + dim(stains[(bay * 5 + 2) % 6], i % 4 ? 0.9 : 1.06)) // prettier-ignore
          }
        })
        bay++
      }
    }
    if (rail) railings(k, line, { foot: () => top, high: rail, step: 0.13, spears: false, paint })
  })
}
/** Garden behind the retaining wall between two points along it and two at the house. */
export function garden(k: Kit, [s0, s1]: Vec2, [a, b]: [Vec2, Vec2], floor: number, finish = 'grass:#78a556') {
  if (k.scope === 'building') return
  absolute(k, () => {
    const [p, q] = [bankAt(s0), bankAt(s1)]
    slab(k, [[p[0], bank.lawn, p[1]], [q[0], bank.lawn, q[1]], [b[0], floor, b[1]], [a[0], floor, a[1]]], finish) // prettier-ignore
  })
}
/** Level or gently sloping surface with any winding. */
export function slab(k: Kit, points: [number, number, number][], finish: string) {
  for (let i = 2; i < points.length; i++) {
    const [a, b, c] = [points[0], points[i - 1], points[i]]
    const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0
    k.tri(a, up ? b : c, up ? c : b, finish)
  }
}
/** Height over the foundation of a level given over the Cam. */
export const above = (b: Feature, level: number) => level - foundationLevel(b)
/** Clipped evergreen of any width and height, on the ground of the map. */
export function yew(k: Kit, x: number, z: number, wide: number, high: number, tint: string) {
  rigid(k, k.ground(x, z), () => leafyShrub(k, [x, -0.05, z], wide, high, foliage(tint), { size: 0.36, cards: 170, sides: 8 })) // prettier-ignore
}
/** Loose shrub on a raised garden, at a place on the map and a level over the Cam. */
export function bush(k: Kit, [x, z]: Vec2, y: number, size: number, tint: string) {
  absolute(k, () => leafyShrub(k, [x, y - 0.04, z], 1.25 * size, 0.95 * size, foliage(tint), { seed: (x * 7 + z * 3) % 6 })) // prettier-ignore
}
