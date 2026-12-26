import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { rooflight } from './anLacParts'
import { holes, pane, pipe, type Pane } from './cromwellShops'
import { convexParts } from './homeRoof'
import { coat, facing, frameOn, onPlan, slope, wall, type Bed, type Plane } from './planBlocks'

// St Philip's CofE Primary School, 2 Vinery Way, in two buildings behind Coldham's Lane.
//
// No photograph was found. The mapped outlines and the Environment Agency 1 m height survey flown on
// 11 December 2019 give the plan and all roofs: a wide low hall range whose spine stands above its
// hipped ends, two lower wings and a bay under roofs of their own, and flat-roofed classrooms with
// three small pyramids. Next to the spine the survey looks through to the floor in long strips, so
// large roof lights are drawn there. Brick, tiles, windows and doors are an estimate, and there is
// no sign.
const brick = coat('gault:#b79c72'),
  cover = 'concrete:#6b5243',
  crest = 'brick:#8d7060',
  white = '#e8e7e1',
  boards = '#d9d8d0'
const E = 3,
  P = 0.272,
  over = 0.35

function ridge(k: Kit, a: Vec2, b: Vec2, from: number, to = from) {
  k.rod(a[0], from + 0.005, -a[1], b[0], to + 0.005, -b[1], 0.09, crest, 6)
}
function eave(k: Kit, w: number, high: number, ends: Vec2 = [0, 0], pitch = P) {
  const y = high - pitch * over,
    long = w + ends[0] + ends[1],
    x = (w + ends[1] - ends[0]) / 2
  k.box(x, y - 0.07, over - 0.015, long, 0.17, 0.03, white)
  k.box(x, y - 0.12, over / 2, long, 0.03, over - 0.03, white)
  k.rod(-ends[0], y - 0.02, over + 0.05, w + ends[1], y - 0.02, over + 0.05, 0.05, 'metal:#3a3d3e', 6)
}
type Row = { windows?: number[]; doors?: number[]; w?: number; low?: number; h?: number }
/** Wall with windows of three lights and glazed doors at the given places. */
function classroom(bed: Bed, p: Vec2, q: Vec2, under: Plane[] | number, { windows = [], doors = [], w = 2.4, low = 0.85, h = 1.55 }: Row, trim?: (w: number) => void) {
  const { k } = bed
  const panes = windows.map((x): Pane => ({ x, w, low, h, posts: [0.33, 0.67], bar: 0.72 }))
  wall(bed, p, q, {
    brick,
    under,
    openings: [...holes(panes), ...doors.map((x) => ({ x, w: 1.7, low: 0.04, top: 2.2, deep: 0.1 }))],
    phase: p[0] + p[1],
    detail: (long) => {
      for (const one of panes) pane(k, one)
      for (const x of doors) {
        k.box(x, 1.12, -0.09, 1.7, 2.16, 0.03, 'glass:#536067')
        for (const s of [-0.8, 0, 0.8]) k.box(x + s, 1.12, -0.05, 0.1, 2.16, 0.07, '#33566b')
        for (const y of [0.2, 1.02, 2.15]) k.box(x, y, -0.052, 1.6, y < 0.5 ? 0.3 : 0.09, 0.06, '#33566b')
      }
      trim?.(long)
    },
  })
}
const every = (from: number, to: number, step: number) =>
  Array.from({ length: Math.floor((to - from) / step + 1e-6) + 1 }, (_, i) => from + i * step)

export const schoolCorners: [Vec2, Vec2] = [
  [2490, 345.3],
  [2491.8, 391.7],
]
export function schoolHall(k: Kit, site: Feature) {
  onPlan(k, site, frameOn(...schoolCorners), E, (bed) => {
    const [long, wide] = [54.3, 30.2],
      mid = wide / 2,
      H = E + P * mid,
      [n, s] = [9, 46.8]
    const west: Plane = [0, P, E],
      east: Plane = [0, -P, E + P * wide],
      north: Plane = [P, 0, E],
      south: Plane = [-P, 0, E + P * long]
    const lower = ([a, b, c]: Plane): Plane => [a, b, c - 0.07]
    const top = E - 0.07
    const [o, l, w] = [-over, long + over, wide + over]
    slope(bed, [[o, o], [l, o], [s, long - s], [s, mid], [n, mid], [n, n]], west, cover)
    slope(bed, [[l, w], [o, w], [n, wide - n], [n, mid], [s, mid], [s, wide - long + s]], east, cover)
    slope(bed, [[o, w], [o, o], [n, n], [n, wide - n]], north, cover)
    slope(bed, [[l, o], [l, w], [s, wide - long + s], [s, long - s]], south, cover)
    ridge(k, [n - 0.3, mid], [s + 0.3, mid], H)
    for (const [a, b] of [
      [[o, o], [n, n]],
      [[o, w], [n, wide - n]],
      [[l, o], [s, long - s]],
      [[l, w], [s, wide - long + s]],
    ] as [Vec2, Vec2][])
      ridge(k, a, b, E - P * over, E + P * (b[0] === n ? n : long - s))
    // Ends of the spine, boarded, with a band of high windows.
    for (const [p, q] of [
      [[n, wide - n], [n, n]],
      [[s, long - s], [s, wide - long + s]],
    ] as [Vec2, Vec2][])
      wall(bed, p, q, {
        brick: coat('board:' + boards),
        under: [lower(west), lower(east)],
        foot: E + P * (p[0] === n ? n : long - s) - 0.05,
        detail: (w) => {
          const y = E + P * (p[0] === n ? n : long - s)
          k.box(w / 2, y + 0.55, 0.03, 4.6, 0.62, 0.05, white)
          for (let i = 0; i < 5; i++) k.box(w / 2 + (i - 2) * 0.9, y + 0.55, 0.05, 0.8, 0.5, 0.03, 'glass:#56646b')
        },
      })

    // Low wing to the north.
    const N = { from: 13.8, to: 24.7, end: -14.1, eaves: 3.2, p: 0.285 },
      nm = (N.from + N.to) / 2,
      nh = N.eaves + N.p * (nm - N.from)
    const nw: Plane = [0, N.p, N.eaves - N.p * N.from],
      ne: Plane = [0, -N.p, N.eaves + N.p * N.to]
    const foot = (N.eaves - N.p * over - E) / P,
      peak = (nh - E) / P
    slope(bed, [[N.end - over, N.from - over], [foot, N.from - over], [peak, nm], [N.end - over, nm]], nw, cover)
    slope(bed, [[foot, N.to + over], [N.end - over, N.to + over], [N.end - over, nm], [peak, nm]], ne, cover)
    ridge(k, [N.end - over, nm], [peak, nm], nh)
    const verge = (p: number, high: number) => (w: number) => {
      const half = w / 2,
        t = Math.atan(p),
        run = (half + over) / Math.cos(t)
      for (const s of [-1, 1])
        k.box(half + (s * (half + over)) / 2, high + (p * (half - over)) / 2 - 0.08, over - 0.02, run, 0.18, 0.04, white, 0, 0, -s * t)
      for (const s of [-1, 1])
        k.box(half + (s * (half + over)) / 2, high + (p * (half - over)) / 2 - 0.13, over / 2, run, 0.03, over - 0.04, white, 0, 0, -s * t)
    }
    classroom(bed, [N.end, N.to], [N.end, N.from], [lower(nw), lower(ne)], { windows: [2.2, 8.7], doors: [5.45] }, verge(N.p, N.eaves))
    classroom(bed, [N.end, N.from], [0, N.from], N.eaves - 0.07, { windows: [2.6, 6.8, 11] }, (w) => eave(k, w, N.eaves, [over, 0], N.p))
    classroom(bed, [0, N.to], [N.end, N.to], N.eaves - 0.07, { windows: [3.2, 7.4, 11.6] }, (w) => eave(k, w, N.eaves, [0, over], N.p))

    // Bay at the north-east corner.
    const B = { from: -0.6, to: 9.2, out: 33.9, eaves: 2.95, p: 0.23 },
      bm = (B.from + B.to) / 2,
      bh = B.eaves + B.p * (bm - B.from)
    const bn: Plane = [B.p, 0, B.eaves - B.p * B.from],
      bs: Plane = [-B.p, 0, B.eaves + B.p * B.to]
    const meet = (y: number) => wide - (y - E) / P
    slope(bed, [[B.from - over, B.out + over], [B.from - over, N.to], [bm, N.to], [bm, B.out + over]], bn, cover)
    slope(bed, [[B.to + over, meet(B.eaves - B.p * over)], [B.to + over, B.out + over], [bm, B.out + over], [bm, meet(bh)]], bs, cover)
    ridge(k, [bm, B.out + over], [bm, meet(bh)], bh)
    classroom(bed, [B.to, B.out], [B.from, B.out], [lower(bn), lower(bs)], { windows: [2.5, 7.3] }, verge(B.p, B.eaves))
    classroom(bed, [B.from, B.out], [B.from, N.to], B.eaves - 0.07, { windows: [2.4, 6.4] }, (w) => eave(k, w, B.eaves, [over, 0], B.p))
    classroom(bed, [B.to, wide], [B.to, B.out], B.eaves - 0.07, {}, (w) => eave(k, w, B.eaves, [0, over], B.p))

    // West arm at the south end.
    const A = { from: 46.4, to: long, out: -12, p: 0.3 },
      am = (A.from + A.to) / 2,
      ah = E + A.p * (am - A.from)
    const an: Plane = [A.p, 0, E - A.p * A.from],
      as: Plane = [-A.p, 0, E + A.p * A.to]
    const under = (-A.p * over) / P,
      crown = (ah - E) / P
    slope(bed, [[A.from - over, A.out - over], [am, A.out - over], [am, crown], [A.from - over, under]], an, cover)
    slope(bed, [[am, A.out - over], [A.to + over, A.out - over], [A.to + over, under], [am, crown]], as, cover)
    ridge(k, [am, A.out - over], [am, crown], ah)
    classroom(bed, [A.from, A.out], [A.to, A.out], [lower(an), lower(as)], { windows: [2, 5.9] }, verge(A.p, E))
    classroom(bed, [A.from, 0], [A.from, A.out], top, { windows: [2.4, 9.4], doors: [6] }, (w) => eave(k, w, E, [0, over], A.p))
    // Long walls of the hall range.
    classroom(bed, [A.to, A.out], [A.to, wide], top, { windows: every(2.4, 40, 4.3), doors: [] }, (w) => {
      eave(k, w, E, [over, over])
      for (const x of [12.8, 27]) pipe(k, x, 2.8)
    })
    classroom(bed, [0, 0], [A.from, 0], top, { windows: [3, 7.2, 14.8, 19, 26.4, 30.6, 38, 42.2], doors: [11, 34.3] }, (w) => {
      eave(k, w, E, [over, 0])
      for (const x of [16.9, 28.5, 40.1]) pipe(k, x, 2.8)
    })
    classroom(bed, [0, N.from], [0, 0], top, { windows: [3, 7.2, 11.2] }, (w) => eave(k, w, E, [0, over]))
    classroom(bed, [long, wide], [B.to, wide], top, { windows: [3, 7.2, 14.6, 18.8, 26.2, 30.4, 40.6], doors: [10.9, 22.5] }, (w) => {
      eave(k, w, E, [over, 0])
      for (const x of [12.7, 28.3]) pipe(k, x, 2.8)
    })
    // Low gable over the doors on the east side.
    const G = { from: 14.5, to: 19.9, p: 0.38 },
      gm = (G.from + G.to) / 2,
      gh = E + G.p * (gm - G.from)
    const gn: Plane = [G.p, 0, E - G.p * G.from],
      gs: Plane = [-G.p, 0, E + G.p * G.to]
    slope(bed, [[G.from, w + 0.05], [G.from, wide], [gm, meet(gh)], [gm, w + 0.05]], gn, cover)
    slope(bed, [[G.to, wide], [G.to, w + 0.05], [gm, w + 0.05], [gm, meet(gh)]], gs, cover)
    classroom(bed, [G.to, wide + 0.04], [G.from, wide + 0.04], [lower(gn), lower(gs)], { doors: [2.7] })
    ridge(k, [gm, w + 0.05], [gm, meet(gh)], gh)

    // Long roof lights beside the spine, and a few single ones.
    for (const [plane, u, v, size] of [
      [west, 29, 8.9, 9.2],
      [west, 29, 11.7, 9.2],
      [east, 29, 18.2, 9.2],
      [east, 27, 21, 5.2],
      [west, 37, 11.4, 1.8],
      [west, 45, 10.6, 1.8],
    ] as [Plane, number, number, number][])
      rooflight(k, plane, [u, v], size, 1.3)
  })
}

/** Flat classrooms beside the hall range. */
export const classCorners: [Vec2, Vec2] = [
  [2500, 420],
  [2510, 420],
]
export function schoolClasses(k: Kit, site: Feature) {
  onPlan(k, site, frameOn(...classCorners), 3, (bed) => {
    const ring = site.points.map(([x, z]): Vec2 => [x - 2500, 420 - z]),
      high = 2.95
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % ring.length],
        w = Math.hypot(q[0] - p[0], q[1] - p[1])
      if (w < 0.1) return
      const n = Math.floor((w - 1) / 3.4)
      const spots = Array.from({ length: n }, (_, j) => (w * (j + 0.5)) / n)
      const door = w > 9 && i % 2 === 1 ? [spots[Math.floor(n / 2)]] : []
      classroom(bed, p, q, high, { windows: spots.filter((x) => !door.includes(x)), doors: door, w: 2.1 }, () => {
        k.box(w / 2, high + 0.06, 0.05, w + 0.1, 0.3, 0.14, boards)
        k.box(w / 2, high + 0.22, 0.03, w + 0.12, 0.04, 0.24, 'metal:#6a6f70')
      })
    })
    for (const part of convexParts(ring)) slope(bed, part, [0, 0, high + 0.08], 'felt')
    // Pyramids on the slanting ends.
    for (const [u, v] of [
      [8.4, 9.2],
      [37.4, 10.1],
      [28.4, 31.6],
    ] as Vec2[]) {
      const [r, y0, y1] = [4, high + 0.2, 4.75]
      const base: Vec2[] = [[u, v - r], [u + r, v], [u, v + r], [u - r, v]]
      const p = (y1 - y0) / (r / Math.SQRT2)
      base.forEach((a, i) => {
        const b = base[(i + 1) % 4],
          [mx, my] = [(a[0] + b[0]) / 2 - u, (a[1] + b[1]) / 2 - v],
          m = Math.hypot(mx, my),
          g: Vec2 = [(-mx / m) * p, (-my / m) * p]
        slope(bed, [a, b, [u, v]], [g[0], g[1], y1 - g[0] * u - g[1] * v], cover)
        ridge(k, a, [u, v], y0, y1)
        facing(bed, a, b, (w) => k.box(w / 2, y0 - 0.06, 0, w, 0.2, 0.08, boards))
      })
      k.cyl(u, y1 + 0.02, -v, 0.12, 0.2, 0.14, 'metal:#6a6f70', 8)
    }
    // Raised middle under a low double pitch, with a band of windows.
    const [u0, u1, v0, v1] = [16, 25.6, 7.6, 14.6],
      vm = (v0 + v1) / 2,
      [y, p] = [3.6, 0.2]
    const s: Plane = [0, p, y - p * v0],
      n: Plane = [0, -p, y + p * v1]
    slope(bed, [[u0 - 0.2, v0 - 0.2], [u1 + 0.2, v0 - 0.2], [u1 + 0.2, vm], [u0 - 0.2, vm]], s, cover)
    slope(bed, [[u1 + 0.2, v1 + 0.2], [u0 - 0.2, v1 + 0.2], [u0 - 0.2, vm], [u1 + 0.2, vm]], n, cover)
    ridge(k, [u0 - 0.2, vm], [u1 + 0.2, vm], y + p * (vm - v0))
    const corners: Vec2[] = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
    corners.forEach((a, i) => {
      wall(bed, a, corners[(i + 1) % 4], {
        brick: coat('board:' + boards),
        under: i % 2 ? [s, n].map(([c, d, e]): Plane => [c, d, e - 0.05]) : y - 0.05,
        foot: high,
        detail: (w) => {
          if (i % 2) return
          for (let j = 0; j < 8; j++) k.box((w * (j + 0.5)) / 8, y - 0.26, 0.01, w / 8 - 0.12, 0.3, 0.03, 'glass:#5a676d')
        },
      })
    })
  })
}
