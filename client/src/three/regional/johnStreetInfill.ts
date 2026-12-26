import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { eavesGutter, iron, pierced, raised, type Opening } from './johnStreetParts'
import { tarred } from './johnStreetRow'
import type { Point } from './magdaleneRiver'
import type { Axes } from './quaysidePlan'
import { downpipe } from './quaysideParts'
import { box, crest, eachWall, glaze, slopes } from './tramYardParts'
import { along } from './wallFrame'

// 18 and 20 John Street, a pair of flats that fills the gap between 1 to 2 and the Old
// Stables. Mixed orange-brown brick with a blue-grey band, dark timber windows and slits,
// and between them two taller parts whose roofs fall away from their common wall.
export const mixed = 'gault:#9c7757',
  timber = '#3a2c25',
  band = 'gault:#77777a',
  slates = 'slates:#66625f'

/** Dark casements with a rail near the head. */
export const dark = (x: number, sill: number, w: number, h: number, leaves = 1): Opening => ({
  x,
  sill,
  w,
  h,
  leaves,
  rails: h > 1.2 ? [0.7] : [],
  paint: timber,
  ledge: 'matte:#4f4139',
  deep: 0.1,
  rim: 0.05,
  glass: 'glass:#3b454c',
})
export const entry = (x: number, sill: number, w = 0.92, h = 2.2): Opening => ({
  x,
  sill,
  w,
  h,
  deep: 0.18,
  fill(k, o) {
    glaze(k, { ...o, paint: timber, deep: 0.18, rails: [0.86] })
    k.box(x, sill + h * 0.42, -0.14, w - 0.12, h * 0.82, 0.05, '#4a372c')
    k.box(x + w * 0.2, sill + h * 0.55, -0.11, 0.14, 0.9, 0.012, 'glass:#39424a')
    k.box(x - w * 0.34, sill + 1.02, -0.09, 0.04, 0.16, 0.05, 'metal:#9b9b98')
  },
})

export type Face = {
  /** Heights at both ends, and corners between them as [x, height]. */
  top: [number, number]
  peak?: Vec2[]
  open?: (ground: (x: number) => number) => Opening[]
  gutter?: boolean
  pipe?: number
}
/** Walls of the mapped outline with their own tops, roof planes in the frame F, and walls over the roof below. */
export function infill(
  k: Kit,
  site: Feature,
  f: Axes,
  faces: Face[],
  planes: Point[][],
  ridges: [Point, Point][],
  inner: { a: Vec2; b: Vec2; ring: Vec2[] }[]
) {
  eachWall(k, site, site.points, (w, i, base, ground) => {
    const { top, peak = [], open, gutter, pipe } = faces[i],
      list = open?.(ground) ?? []
    pierced(k, [[0, base], [w, base], [w, top[1]], ...[...peak].reverse(), [0, top[0]]], mixed, list)
    tarred(k, { base, ground }, [0, w], list.filter((o) => o.sill < 0.4), band, 0.34)
    // Band between the floors, cut where a tall window crosses it.
    let from = 0
    const cuts = list
      .filter((o) => o.sill < 3.2 && o.sill + o.h > 3)
      .map((o): Vec2 => [o.x - o.w / 2, o.x + o.w / 2])
      .sort((p, q) => p[0] - q[0])
    for (const [l, r] of [...cuts, [w, w] as Vec2]) {
      if (l - from > 0.05) raised(k, box(from, 3.04, l, 3.26), 0.012, band)
      from = r
    }
    if (gutter) eavesGutter(k, [0, w], top[0], 0.16)
    if (pipe !== undefined) downpipe(k, pipe, ground(pipe), Math.min(...top) - 0.12, iron, 0.08)
  })
  slopes(k, f, planes, slates)
  for (const [a, b] of ridges) crest(k, f, a, b, 'matte:#4a4744', 0.07)
  for (const { a, b, ring } of inner) along(k, f.map(a), f.map(b), () => pierced(k, ring, mixed, []))
}
/** Edge of a roof over a sloping wall: a dark board from A to B in the frame F. */
export function verge(k: Kit, f: Axes, a: Point, b: Point) {
  const p = f.map([a[0], a[1]]),
    q = f.map([b[0], b[1]]),
    run = Math.hypot(q[0] - p[0], q[1] - p[1])
  k.at((p[0] + q[0]) / 2, (a[2] + b[2]) / 2 - 0.06, (p[1] + q[1]) / 2, Math.atan2(p[1] - q[1], q[0] - p[0]), () =>
    k.box(0, 0, 0, Math.hypot(run, b[2] - a[2]), 0.13, 0.05, 'matte:#2d2826', 0, 0, Math.atan2(b[2] - a[2], run))
  )
}
