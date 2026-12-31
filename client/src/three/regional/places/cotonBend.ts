import type { Feature, Vec2 } from '../../../geo'
import { stack } from '../../blocks/grantchesterCottages'
import type { Kit } from '../../kit'
import {
  door,
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  sill,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../gwydirParts'
import { coat, face, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { posts } from './plans/cotonBend'

// D04 B789, two pairs of houses along the bend. John Sutton's winter
// view shows the end gables through bare branches. By April 2026 the
// same low roof at the first entrance is just visible over the hedge.
// https://www.geograph.org.uk/photo/2826783
// https://www.geograph.org.uk/photo/8306521
const dark = 'metal:#302f2e'
const oak = 'weatheredOak:#604734'
const plinth = coat('painted:#595046')
const eave = 3.568
const peak = 7.724
const depth = 0.447

type House = {
  tone: string
  tiles: string
  left: boolean
  flue: number
  paint: string
  canopy?: boolean
}

function pane(k: Kit, o: Opening) {
  lights(k, o, { parts: o.w > 1.45 ? 3 : 2, transom: o.top - 0.316 })
  sill(k, o, '#c9c5b7')
}

function porch(k: Kit) {
  for (const x of posts) {
    k.box(x, 1.076, 1.2, 0.128, 2.477, 0.128, oak)
    k.box(x, 0.126, 1.2, 0.174, 0.392, 0.174, 'stone:#ada390')
    k.box(x, 2.17, 0.978, 0.087, 0.094, 0.517, oak, 0.683)
  }
  k.box(1.93, 2.297, 1.2, 3.86, 0.114, 0.135, oak)
  k.box(1.93, 2.768, 0.694, 4.132, 0.12, 1.696, coat('agedClay:#483c32').tint, 0.559)
  k.box(1.93, 2.31, 1.441, 4.145, 0.113, 0.121, dark)
}

function walls(k: Kit, s: Site, h: House) {
  const [a, b, c, d] = s.ring
  const bands: Bands = [
    [0.243, plinth],
    [9, coat('render:' + h.tone)],
  ]
  const w = s.width
  const leaf = opening(h.left ? 1.681 : w - 1.681, 1.062, 0.073, 2.21, 0.143)
  const windows = [opening(h.left ? w - 1.946 : 1.946, 2.089, 0.721, 2.213)]
  if (w > 10) windows.push(opening(h.left ? 5.263 : w - 5.263, 1.624, 0.888, 2.213))
  wall(k, s, b, c, { tops: eave, base: -0.44, bands, ops: [leaf, ...windows] }, () => {
    door(k, leaf, { paint: h.paint, kind: 'glazed', glass: 'glass:#514e49' })
    for (const o of windows) pane(k, o)
    pipe(k, h.left ? w - 0.284 : 0.284, -0.17, eave - 0.162)
    if (h.canopy) porch(k)
  })
  const rear = [opening(1.733, 1.695, 0.795, 2.172), opening(w - 1.582, 1.194, 1.073, 2.17)]
  wall(k, s, d, a, { tops: eave, base: -0.44, bands, ops: rear }, () => {
    for (const o of rear) pane(k, o)
  })

  const from = h.left ? a : c,
    to = h.left ? b : d
  const len = Math.hypot(to[0] - from[0], to[1] - from[1])
  const end = len * (h.left ? 1 - depth : depth)
  const tops: Vec2[] = [
    [0, eave],
    [end, peak],
    [len, eave],
  ]
  const o = opening(end + (h.left ? 0.462 : -0.31), 1.327, 3.795, 5.151, 0.132)
  wall(k, s, from, to, { tops, bands, base: -0.44, ops: [o] }, () => {
    pane(k, o)
    verge(k, tops, 0.033, '#ddd6c6', 0.14, 0.094)
  })
}

// Keep the ridge on the same point on either side of each party wall.
// Each map quadrilateral has a slightly different depth and skew.
function roof(k: Kit, s: Site, h: House) {
  const [a, b, c, d] = s.ring
  const foot = (p: Vec2, q: Vec2, t: number, y: number): Point => [
    p[0] + (q[0] - p[0]) * t,
    y,
    p[1] + (q[1] - p[1]) * t,
  ]
  const l = foot(b, a, depth, peak),
    r = foot(c, d, depth, peak)
  const tile = coat(h.tiles)
  function cover(p: Point, q: Point, u: Point, v: Point) {
    const rise = Math.hypot(u[1] - q[1], u[2] - q[2])
    face(k, [p, q, u, v], tile, [
      [p[0], 0],
      [q[0], 0],
      [u[0], rise],
      [v[0], rise],
    ])
  }
  cover(foot(b, a, -0.018, eave - 0.167), foot(c, d, -0.018, eave - 0.167), r, l)
  cover(foot(d, c, -0.018, eave - 0.135), foot(a, b, -0.018, eave - 0.135), l, r)
  eavesBoard(k, b, c, eave, { trim: '#d8d5c6', gutter: dark, out: 0.17, drop: 0.167 })
  eavesBoard(k, d, a, eave, { trim: '#d8d5c6', gutter: dark, out: 0.17, drop: 0.135 })
  ridge(k, l, r, '#665446')
  const z = l[2] + ((r[2] - l[2]) * (h.flue - l[0])) / (r[0] - l[0])
  stack(k, h.flue, z, 8.491, 2, 'stock:#b1906b')
}

function house(h: House) {
  return (k: Kit, site: Feature) =>
    onFront(k, site, 1, (s) => {
      walls(k, s, h)
      roof(k, s, h)
    })
}

export default {
  homes: {
    w179425620: house({
      left: true,
      tone: '#ede4cd',
      tiles: 'mossyClay:#54453b',
      paint: '#584b40',
      flue: 1.423,
      canopy: true,
    }),
    w201593315: house({
      left: false,
      tone: '#e1d7bd',
      tiles: 'agedClay:#514337',
      paint: '#445049',
      flue: 4.692,
    }),
    w179425611: house({ left: true, tone: '#f0eee6', tiles: 'plain:#413c39', paint: '#424e55', flue: 2.482 }),
    w201593332: house({ left: false, tone: '#e8e0cb', tiles: 'plain:#48413c', paint: '#5e483c', flue: 1.083 }),
  },
} satisfies Place
