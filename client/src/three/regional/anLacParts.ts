import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  dining,
  eaves,
  gate,
  gateCorners,
  gateRoof,
  hinges,
  houseCorners,
  leaf,
  over,
  pitch,
  porch,
  posts,
  railings,
  roof,
  sidePosts,
  sideRoof,
  walls,
} from './anLacPlan'
import { sheet } from './homeFinish'
import { coat, facing, frameOn, heightAt, onPlan, rake, slope, wall, type Bed, type Plane } from './planBlocks'

// An Lac House, 280 Coldham's Lane: sheltered homes round a garden court, one storey under big roofs
// of brown plain tiles, and the gate over the drive.
//
// Court, north-east front with the main door, yellow brown brick with cream bands, blue-green
// joinery, roof lights and the louvred box on the ridge: photographs of the manager at
// https://housingcare.org (undated, facility 86163), looked at only.
// Gate: https://www.geograph.org.uk/photo/759624 (Colin Bell, 1 April 2008). Its side roof towards
// Vinery Way still stands in a view of January 2026, https://www.rightmove.co.uk/properties/171409856.
// Estimates: windows of the outer walls and of the ends, which no photograph shows, and the place of
// the second box on the ridge, which comes from the height survey alone.

const teal = '#4c7d76',
  darkTeal = '#36594f',
  brick = { ...coat('brick:#a07c4c'), scale: 1.25 },
  cream = 'stone:#dcc994',
  cover = 'plain:#66564b',
  crest = 'brick:#8a7466',
  gutter = 'metal:#2b2d2c',
  red = '#7f2a2c',
  steel = 'metal:#99a19e'
const top = eaves + pitch * over - 0.09

type Unit = { x: number; w: number; low?: number; top?: number; lights?: number; door?: boolean }
type Side = { units?: Unit[]; trellis?: number[]; louvres?: number[]; pipes?: number[] }
const rooms = ['glass:#3f4d52', 'glass:#6d7b7b', 'glass:#58666a', 'glass:#a7aea6']

/** Timber frame with one, two or three lights and a rail at the height of a door handle. */
function joinery(k: Kit, { x, w, low = 0.42, top = 2.18, lights = 2, door }: Unit) {
  const z = -0.09,
    f = 0.07,
    h = top - low,
    y = low + h / 2
  sheet(k, x - w / 2 + 0.02, x + w / 2 - 0.02, low + 0.02, top - 0.02, z, rooms[Math.abs(Math.round(x * 7)) % rooms.length])
  for (let i = 0; i <= lights; i++) k.box(x - w / 2 + f / 2 + ((w - f) * i) / lights, y, z + 0.045, f, h, 0.09, teal)
  for (const v of [low + f / 2, top - f / 2]) k.box(x, v, z + 0.043, w - f, f, 0.086, teal)
  if (door) {
    const one = (w - f) / lights
    k.box(x - w / 2 + f / 2 + one / 2, low + 0.2, z + 0.03, one - f, 0.3, 0.05, teal)
    for (const s of [0, 1]) k.box(x - w / 2 + 0.11 + s * (one - 0.15), y, z + 0.035, 0.09, h - 0.14, 0.06, teal)
    k.box(x - w / 2 + one - 0.05, 1.03, z + 0.09, 0.03, 0.16, 0.05, 'metal:#c4c4bb')
  } else k.box(x, low - 0.03, 0.03, w + 0.1, 0.06, 0.14, darkTeal)
}
/** Diagonal trellis of brown laths on the brick. */
function trellis(k: Kit, x: number) {
  const [w, h, y] = [1.5, 1.75, 1.25]
  for (let i = 0; i <= 8; i++) k.box(x + (i / 8 - 0.5) * w, y, 0.045, 0.028, h, 0.02, '#75492f')
  for (let i = 0; i <= 9; i++) k.box(x, y + (i / 9 - 0.5) * h, 0.062, w, 0.028, 0.02, '#75492f')
}
/** Cream courses between the openings. */
function bands(k: Kit, w: number, units: Unit[]) {
  for (const y of [0.62, 1.2, 1.78, 2.36]) {
    let from = 0
    const run = (to: number) => {
      if (to - from > 0.05) k.box((from + to) / 2, y, 0, to - from, 0.07, 0.03, cream)
    }
    for (const u of [...units].sort((a, b) => a.x - b.x)) {
      if ((u.top ?? 2.18) < y - 0.05 || (u.low ?? 0.42) > y + 0.05) continue
      run(u.x - u.w / 2 - 0.02)
      from = u.x + u.w / 2 + 0.02
    }
    run(w)
  }
}
/**
 * Eaves on rafters over a wall. The soffit follows the roof from the wall to its edge. `ends` tells how
 * far the edge runs on beyond each end of the wall.
 */
function overhang(k: Kit, w: number, ends: Vec2, { low = eaves, slope: p = pitch, out = over, step = 0.85, dark = teal } = {}) {
  const y = (z: number) => low + p * (out - z) - 0.085,
    [a, b] = [-ends[0], w + ends[1]],
    ply = '#7d837a'
  k.tri([0, y(0), 0], [a, y(out), out], [b, y(out), out], ply)
  k.tri([0, y(0), 0], [b, y(out), out], [w, y(0), 0], ply)
  k.box((a + b) / 2, low - 0.045, out - 0.015, b - a, 0.11, 0.03, dark)
  k.rod(a, low - 0.01, out + 0.05, b, low - 0.01, out + 0.05, 0.055, gutter, 6)
  const n = Math.max(2, Math.round(w / step)),
    long = Math.hypot(out, p * out),
    tilt = Math.atan(p)
  for (let i = 0; i <= n; i++) {
    const x = 0.05 + ((w - 0.1) * i) / n
    k.box(x, y(out / 2) - 0.055, out / 2 - 0.01, 0.055, 0.11, long, dark, tilt)
  }
}
function ridge(k: Kit, a: Vec2, b: Vec2, from: number, to = from, r = 0.1) {
  k.rod(a[0], from + 0.005, -a[1], b[0], to + 0.005, -b[1], r, crest, 6)
}
/** Roof light in a dark frame, w across the slope and h up it. */
export function rooflight(k: Kit, plane: Plane, p: Vec2, w: number, h: number) {
  const [a, b] = plane,
    tilt = Math.atan(Math.hypot(a, b)),
    [c, s] = [Math.cos(tilt), Math.sin(tilt)]
  k.at(p[0], heightAt(plane, p), -p[1], Math.atan2(-a, b), () => {
    k.box(0, 0.03 * c, 0.03 * s, w, 0.1, h, 'metal:#3c403f', tilt)
    k.box(0, 0.075 * c, 0.075 * s, w - 0.14, 0.02, h - 0.16, 'glass:#8ea3b0', tilt)
  })
}
/** Louvred box astride a ridge under a wide flat cap. */
function louvres(k: Kit, [u, v]: Vec2, high: number, turn: number) {
  k.at(u, high, -v, turn, () => {
    k.box(0, 0.02, 0, 1.15, 1.1, 1.15, '#3a3631')
    for (let i = 0; i < 4; i++) k.box(0, 0.14 + i * 0.12, 0, 1.22, 0.035, 1.22, '#585047')
    k.box(0, 0.62, 0, 1.75, 0.07, 1.75, 'metal:#6d7170')
    k.box(0, 0.69, 0, 1.2, 0.08, 1.2, 'metal:#5e6261')
    for (const s of [-1, 1]) k.box(0, -0.42, s * 0.62, 1.3, 0.16, 0.16, 'metal:#6d7170')
  })
}

const W = (x: number, w = 1.9, lights = 2): Unit => ({ x, w, lights })
const D = (x: number, w = 1): Unit => ({ x, w, lights: 1, low: 0.06, door: true })
const range = (n: number, first: number, step: number) => Array.from({ length: n }, (_, i) => first + i * step)

export function anLacHouse(k: Kit, site: Feature) {
  const { deep, ends, east, west } = roof
  const E = eaves,
    P = pitch,
    H = E + (P * deep) / 2,
    half = deep / 2
  const front: Plane = [0, P, E],
    back: Plane = [0, -P, E + P * deep]
  const wing = ([l, r, end]: readonly [number, number, number]): [Plane, Plane, Plane] => [
    [P, 0, E - P * l],
    [-P, 0, E + P * r],
    [0, -P, E + P * end],
  ]
  onPlan(k, site, frameOn(...houseCorners), eaves, (bed) => {
    const lowered = ([a, b, c]: Plane): Plane => [a, b, c - 0.09]
    const side = (i: number, { units = [], trellis: laths = [], louvres: slats = [], pipes = [] }: Side, edge?: Vec2, under: Plane[] | number = top) =>
      wall(bed, walls[i], walls[(i + 1) % walls.length], {
        brick,
        under,
        openings: units.map(({ x, w, low = 0.42, top = 2.18 }) => ({ x, w, low, top, deep: 0.09 })),
        phase: i * 3.1,
        detail: (w) => {
          units.forEach((u) => joinery(k, u))
          bands(k, w, units)
          for (const x of laths) trellis(k, x)
          for (const x of slats) {
            k.box(x, 1.3, 0.03, 0.62, 1.76, 0.05, darkTeal)
            for (let j = 0; j < 13; j++) k.box(x, 0.5 + j * 0.135, 0.06, 0.54, 0.03, 0.03, teal, 0.5)
          }
          for (const x of pipes) k.cyl(x, 1.25, 0.07, 0.035, 0.035, 2.5, gutter, 8)
          if (edge) overhang(k, w, edge)
        },
      })
    // North-east front, on both sides of the main door.
    side(0, { units: [W(2.3), W(5.3), W(8.3), W(12.3, 2.2, 3)], louvres: [10.75], pipes: [6.9] }, [0, 0])
    side(4, { units: [W(1.3, 1.5), W(5.2), W(8.4), W(11.4)], trellis: [3.2], pipes: [9.9] }, [0, 0])
    for (const i of [1, 3]) side(i, {}, undefined, [lowered(front)])
    // Glazed screen of the entrance up to the roof.
    facing(bed, walls[2], walls[3], (w) => {
      const high = E + P * porch.deep - 0.09,
        z = -0.05
      sheet(k, 0, w, -0.05, high, z, 'glass:#3f4d50')
      for (const x of [0.05, 0.72, 1.78, w - 0.05]) k.box(x, high / 2, z + 0.05, 0.09, high, 0.12, teal)
      for (const y of [0.06, 2.2, high - 0.05]) k.box(w / 2, y, z + 0.045, w, 0.1, 0.1, teal)
      // Door at the right with its handle at the left.
      for (const x of [1.87, w - 0.14]) k.box(x, 1.12, z + 0.06, 0.1, 2.06, 0.07, teal)
      k.box((1.87 + w - 0.14) / 2, 0.24, z + 0.055, 0.8, 0.28, 0.06, teal)
      k.box(1.88, 1.05, z + 0.12, 0.03, 0.3, 0.05, 'metal:#c4c4bb')
      k.box(1.25, 1.5, z + 0.012, 0.22, 0.3, 0.012, '#e4e2d8')
      k.box(w / 2, 0, 0.5, w - 0.04, 0.05, 1, 'flags:#9b958a')
      // Barge boards of the two cheeks.
      for (const s of [-1, 1]) {
        const x = w / 2 + s * (w / 2 + 0.02)
        k.box(x, E + (P * porch.deep) / 2 - 0.02, porch.deep / 2, 0.06, 0.2, porch.deep * Math.hypot(1, P) + 0.05, s > 0 ? '#c9d2ca' : teal, Math.atan(P))
      }
      k.box(w / 2, high + 0.05, 0.02, w, 0.12, 0.16, teal)
    })
    // Ends of the long range, gables under barge boards.
    for (const i of [5, 19]) {
      side(i, { units: [W(4.05, 1.7)] }, undefined, [lowered(front), lowered(back)])
      facing(bed, walls[i], walls[(i + 1) % 20], (w) => {
        const out = 0.4,
          x0 = -0.6
        for (const [a, b] of [
          [[x0, E], [w / 2, H]],
          [[w / 2, H], [w - x0, E]],
        ] as [Vec2, Vec2][])
          rake(k, a, b, 0.2, 0, out, teal)
      })
    }
    // Short returns beside the wings.
    side(6, {}, [0, 0])
    side(18, {}, [0, 0])
    // Outer sides and hipped ends of the wings.
    side(7, { units: [W(2.6), W(6.4), D(9), W(12), W(15.8), D(18.2)], pipes: [10.4] }, [0, over])
    side(17, { units: [D(1.6), W(4), W(8), D(10.6), W(13.4), W(17.4)], pipes: [6] }, [over, 0])
    side(8, { units: [W(2.1), D(4.6), W(6.4, 1.6)] }, [over, over])
    side(16, { units: [W(1.8, 1.6), D(3.6), W(6)] }, [over, over])
    // The court. In the photograph the left wing starts with laths, then come windows and doors.
    side(9, { units: [D(1.2), W(3), W(8), D(9.75), D(13.2), W(15)], trellis: [5.4, 11.6, 17.3], pipes: [6.6, 12.5] }, [over, -over])
    side(15, { units: [W(2.6), D(4.4), D(9), W(10.8), W(15.6), D(17.4)], trellis: [6.6, 12.8, 19.4], pipes: [7.8, 14] }, [-over, over])
    side(10, { units: [D(0.62), W(1.68, 1.05, 1)] }, [-over, 0])
    side(14, { units: [{ x: 1.02, w: 1.9, low: 0.06, lights: 2 }] }, [0, -over])
    // Dining room: posts and glass from wall to wall under the lowest part of the roof.
    facing(bed, walls[12], walls[13], (w) => {
      const z = -0.05,
        n = 8,
        head = 1.98,
        low = eaves - pitch * (dining.eave - deep)
      sheet(k, 0, w, -0.1, 2.5, z, 'glass:#46555a')
      for (let i = 0; i <= n; i++) k.box(0.05 + ((w - 0.1) * i) / n, 1.05, z + 0.05, 0.09, 2.3, 0.12, i === 2 || i === 6 ? '#6f9a92' : teal)
      k.box(w / 2, 0.06, z + 0.045, w, 0.14, 0.1, darkTeal)
      k.box(w / 2, head + 0.2, z + 0.055, w, 0.42, 0.13, teal)
      overhang(k, w, [0, 0], { low, out: dining.eave - dining.wall })
    })
    for (const i of [11, 13])
      facing(bed, walls[i], walls[i + 1], (w) => k.box(w / 2, 1.1, -0.03, w, 2.9, 0.06, teal))
    // Cheeks of the lower eaves.
    for (const [u, s] of [
      [dining.from, -1],
      [dining.to, 1],
    ]) {
      const [y0, y1] = [E, eaves - pitch * (dining.eave - deep)]
      k.tri([u + s * 0.01, y0 + 0.02, -deep + 0.02], [u + s * 0.01, y0 - 0.32, -deep + 0.02], [u + s * 0.01, y1, -dining.eave], teal)
    }

    // Roofs.
    const [a0, a1] = ends
    const cut = porch.deep
    for (const ring of [
      [[a0, 0], [porch.from, 0], [porch.from, half], [a0, half]],
      [[porch.from, cut], [porch.to, cut], [porch.to, half], [porch.from, half]],
      [[porch.to, 0], [a1, 0], [a1, half], [porch.to, half]],
    ] as Vec2[][])
      slope(bed, ring, front, cover)
    const [em, wm] = [(east[0] + east[1]) / 2, (west[0] + west[1]) / 2]
    for (const ring of [
      [[em, half], [wm, half], [west[0], deep], [east[1], deep]],
      [[dining.from, deep], [dining.to, deep], [dining.to, dining.eave], [dining.from, dining.eave]],
      [[a0, half], [em, half], [east[0], deep], [a0, deep]],
      [[wm, half], [a1, half], [a1, deep], [west[1], deep]],
    ] as Vec2[][])
      slope(bed, ring, back, cover)
    const lit: [Plane, Vec2, number, number][] = [
      [back, [19.6, 6.4], 0.78, 0.98],
      [back, [18.4, 6.4], 0.78, 0.98],
      [back, [16.6, 7.9], 0.78, 0.98],
      [back, [15.4, 7.9], 0.78, 0.98],
      [back, [12.6, 6.5], 0.78, 1.4],
      [front, [6.5, 2.4], 0.78, 0.98],
      [front, [23.4, 2.4], 0.78, 0.98],
    ]
    for (const [w, mid] of [
      [east, em],
      [west, wm],
    ] as const) {
      const [l, r, tail] = wing(w),
        end = w[2] - half
      slope(bed, [[w[0], deep], [mid, half], [mid, end], [w[0], w[2]]], l, cover)
      slope(bed, [[mid, half], [w[1], deep], [w[1], w[2]], [mid, end]], r, cover)
      slope(bed, [[w[0], w[2]], [mid, end], [w[1], w[2]]], tail, cover)
      ridge(k, [mid, half], [mid, end], H)
      for (const u of [w[0], w[1]]) ridge(k, [u, w[2]], [mid, end], E, H)
      const court = mid === em ? r : l,
        u = mid + (mid === em ? 2.5 : -2.5)
      for (const v of mid === em ? [12.5, 14.2, 21] : [12.8, 15.4, 20]) lit.push([court, [u, v], 0.72, 1.4])
    }
    for (const [plane, at, w, h] of lit) rooflight(k, plane, at, w, h)
    ridge(k, [a0, half], [a1, half], H)
    louvres(k, [em, half + 0.5], H, 0)
    louvres(k, [wm, 16.3], H, 0)
  })
}

/** Tiled roof on four posts over one side of the drive or over the railings beside it. */
function hipped(bed: Bed, from: number, to: number, depth: number, low: number, high: number, open?: -1 | 1) {
  const { k } = bed,
    p = (high - low) / depth
  const a = open === -1 ? from : from + depth,
    b = open === 1 ? to : to - depth
  const planes: [Plane, Vec2[]][] = [
    [[0, p, low + p * depth], [[from, -depth], [to, -depth], [b, 0], [a, 0]]],
    [[0, -p, low + p * depth], [[to, depth], [from, depth], [a, 0], [b, 0]]],
  ]
  if (open !== -1) planes.push([[p, 0, low - p * from], [[from, depth], [from, -depth], [a, 0]]])
  if (open !== 1) planes.push([[-p, 0, low + p * to], [[to, -depth], [to, depth], [b, 0]]])
  for (const [plane, ring] of planes) {
    slope(bed, ring, plane, cover)
    // Boards under the tiles.
    const at = (q: Vec2): [number, number, number] => [q[0], heightAt(plane, q) - 0.1, -q[1]]
    for (let i = 2; i < ring.length; i++) k.tri(at(ring[0]), at(ring[i]), at(ring[i - 1]), '#46534b')
    // Eaves board, and rafters from it up to the beam.
    const [s, e] = ring
    facing(bed, s, e, (w) => {
      k.box(w / 2, low - 0.05, -0.02, w, 0.13, 0.04, darkTeal)
      const n = Math.round(w / 0.42),
        run = Math.min(0.75, depth),
        long = Math.hypot(run, run * p)
      for (let i = 1; i < n; i++) {
        const x = (w * i) / n,
          room = Math.min(x, w - x)
        if ((open === -1 || open === 1) && room < 0.3) continue
        const size = Math.min(1, (room + 0.05) / run)
        k.box(x, low - 0.13 + (p * run * size) / 2, (-run * size) / 2, 0.05, 0.1, long * size, darkTeal, Math.atan(p))
      }
    })
  }
  ridge(k, [a, 0], [b, 0], high, high, 0.09)
  if (open !== -1) for (const v of [-depth, depth]) ridge(k, [from, v], [a, 0], low, high, 0.08)
  if (open !== 1) for (const v of [-depth, depth]) ridge(k, [to, v], [b, 0], low, high, 0.08)
}

/** The gate over the drive. */
export function anLacGate(k: Kit, site: Feature) {
  const rise = k.scope === 'building' ? 0 : terrainHeight(...gate([8.3, 0])) - foundationLevel(site)
  k.at(0, rise, 0, 0, () =>
    onPlan(k, site, frameOn(...gateCorners), gateRoof.eaves, (bed) => {
      const { from, to, half, eaves: low, ridge: high } = gateRoof
      hipped(bed, from, to, half, low, high)
      const mid = (from + to) / 2,
        p = (high - low) / half
      const post = ([u, v]: Vec2, r: number, h: number) => k.cyl(u, h / 2 - 0.1, -v, r, r, h + 0.2, red, 12)
      for (const q of posts) post(q, 0.1, low + p * 0.55)
      // Beams on the posts, along and across.
      for (const v of [-1.5, 1.5]) k.box(mid, low + 0.36, -v, 6.4, 0.2, 0.12, darkTeal)
      for (const u of [-3.05, -1.9, 1.9, 3.05]) k.box(mid + u, low + 0.32, 0, 0.1, 0.18, 3.2, darkTeal)
      for (const s of [-1, 1] as const) {
        const { inner, outer, half: d, eaves: foot, ridge: head } = sideRoof,
          [a, b] = s < 0 ? [mid - outer, mid - inner] : [mid + inner, mid + outer]
        hipped({ ...bed, eaves: foot }, a, b, d, foot, head, s < 0 ? 1 : -1)
        for (const v of [-0.85, 0.85]) k.box(mid + s * 4, foot + 0.32, -v, 1.6, 0.14, 0.09, darkTeal)
        // Open end under the main roof, with barge boards and a tie.
        const u = mid + s * inner
        for (const v of [-1, 1])
          k.rod(u - s * 0.02, foot - 0.02, v * d, u - s * 0.02, head - 0.04, 0, 0.07, teal, 4)
        k.box(u, foot + 0.3, 0, 0.08, 0.12, 2.1, teal)
        k.tri([u, foot + 0.34, -d + 0.35], [u, foot + 0.34, d - 0.35], [u, head - 0.1, 0], darkTeal)
      }
      for (const q of sidePosts) post(q, 0.085, sideRoof.eaves + 0.42)
      // Railings of grey uprights between the posts.
      for (const [a, b] of railings) {
        const w = b[0] - a[0],
          n = Math.round(w / 0.13)
        for (let i = 1; i < n; i++) k.box(a[0] + (w * i) / n, 0.82, 0, 0.025, 1.45, 0.025, steel)
        for (const y of [0.16, 1.46]) k.box((a[0] + b[0]) / 2, y, 0, w, 0.05, 0.035, steel)
        const end = a[0] < mid ? a[0] : b[0]
        k.box(end, 0.8, 0, 0.17, 1.75, 0.17, red)
      }
      // Two leaves with half a red roundel each, open into the drive.
      hinges.forEach(([u], i) => {
        const s = i ? 1 : -1
        k.cyl(u, 1.15, 0, 0.085, 0.085, 2.6, red, 12)
        k.cyl(u, 2.47, 0, 0.1, 0.1, 0.05, red, 12)
        const x = u - s * 0.02
        k.box(x, 1.2, -leaf / 2 - 0.06, 0.02, 2, leaf - 0.1, 'metal:#a3a8a4')
        for (const y of [0.18, 2.22]) k.box(x, y, -leaf / 2 - 0.05, 0.05, 0.05, leaf - 0.08, steel)
        for (const v of [0.12, leaf - 0.02]) k.box(x, 1.2, -v, 0.05, 2.08, 0.05, steel)
        // The roundel meets in the middle when the gate is shut.
        const [cv, cy, r] = [leaf - 0.05, 1.2, 0.88]
        const n = 12
        const dot = (radius: number, t: number): Vec2 => [cv - radius * Math.sin(t), cy + radius * Math.cos(t)]
        const line = (p0: Vec2, p1: Vec2, thick: number) => {
          const long = Math.hypot(p1[0] - p0[0], p1[1] - p0[1])
          k.box(x, (p0[1] + p1[1]) / 2, -(p0[0] + p1[0]) / 2, 0.045, thick, long + 0.02, red, Math.atan2(p1[1] - p0[1], p1[0] - p0[0]))
        }
        for (let j = 0; j < n; j++) line(dot(r, (Math.PI * j) / n), dot(r, (Math.PI * (j + 1)) / n), 0.075)
        for (const y of [-0.33, -0.11, 0.11, 0.33]) line([cv - Math.sqrt(r * r - y * y) + (Math.abs(y) > 0.2 ? 0.14 : 0), cy + y], [cv, cy + y], 0.07)
        for (const t of [-1, 1]) line([cv - 0.42, cy + t * 0.58], [cv, cy + t * 0.58], 0.07)
      })
    })
  )
}
