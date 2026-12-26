import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { ridge, under as below, verge, type Pane } from './baileyMewsParts'
import { coat, dim, flat, ground, on, panel, rooflight, sheet, slope } from './defrevilleParts'
import type { Plane } from './homePlan'
import { eavesOn, pitched } from './mitchamsParts'
import * as plan from './montrealMewsPlan'
import {
  downpipe,
  floorAt,
  lamp,
  leanTo,
  newSlate,
  openWall,
  redSoldiers,
  twoSlopes,
  underside,
  type Opening,
} from './montrealMewsParts'
import { sited } from './napierParts'

// Ashtead Court, flats of about 1990 on the north side of Brookfields and behind.
//
// Seen: https://www.geograph.org.uk/photo/5538536 (16 September 2017), the front with the way under it, the
// windows in steps and the lower east part with its dormer. https://www.geograph.org.uk/photo/5538531 (the same
// day), its west end. https://www.geograph.org.uk/photo/1866635 (1 May 2010), the front from the east with
// slated hoods over the doors, the wide dormer and the plain gables.
// Measured: eaves, ridges, the step between the two parts and the low middle of 7 to 10 in the survey of
// 11 December 2019. Openings were scaled along the front from the two views of 2017.
// Estimates: the north side of 1 to 6, its doors under the hoods, the whole of 7 to 10, of which no
// photograph was found, and the year, which is judged by the look of the buildings.
const buff = coat('gault:#a9936e'),
  red = coat('brick:#a2583f'),
  slates = newSlate
const frame = '#3d2a23',
  gutter = '#2a2725',
  door = '#4a3027',
  lead = '#5d6367',
  cloth = '#b9b3a4'
const lift = 0.05
const raised = (list: Plane[]) => list.map(([a, b, c]): Plane => [a, b, c + lift])
const back = (k: Kit, w: number, v: number, paint: () => void) => k.at(w, 0, -v, Math.PI, paint)

type Row = {
  /** Heads of the windows, and whether red bricks stand over them. */
  top: number
  heads: boolean
}
const second: Row = { top: 8.08, heads: false },
  first: Row = { top: 5.38, heads: true }
/** One tall light with a low window beside it, as over the way in. */
const stepped = (x: number, { top }: Row, tall = 0.76, wide = 1.62, flip = false): Pane[] => {
  const s = flip ? -1 : 1
  return [
    { x: x + (s * tall) / 2, w: tall, low: top - 1.7, top },
    { x: x + s * (tall + wide / 2), w: wide, low: top - 0.88, top, lights: 3, plain: true },
  ]
}
const single = (x: number, { top }: Row, w = 1.04, h = 0.94): Pane => ({ x, w, low: top - h, top, plain: true })
const slim = (x: number, { top }: Row, w = 0.82): Pane => ({ x, w, low: top - 1.68, top })
/** Red bricks over the windows on the first floor, in one strip where two stand together. */
function heads(k: Kit, list: Pane[]) {
  const sorted = list.filter((p) => Math.abs(p.top - first.top) < 0.01 || p.top < 3).sort((a, b) => a.x - b.x)
  let from = -1,
    to = -1,
    y = 0
  const put = () => to > from && redSoldiers(k, (from + to) / 2, y, to - from + 0.02, red)
  for (const { x, w, top } of sorted) {
    if (x - w / 2 - to > 0.03 || top !== y) {
      put()
      from = x - w / 2
      y = top
    }
    to = x + w / 2
  }
  put()
}
/** Brown door with a glazed upper half. */
function flatDoor(k: Kit, x: number, w: number, foot: number, top: number, z = -0.16, tint = door) {
  k.box(x, (foot + top) / 2, z, w - 0.1, top - foot, 0.05, tint)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.04), (foot + top) / 2, z + 0.02, 0.08, top - foot, 0.09, frame)
  k.box(x, top - 0.04, z + 0.02, w - 0.16, 0.08, 0.088, frame)
  k.box(x, foot + (top - foot) * 0.68, z + 0.028, w * 0.5, (top - foot) * 0.46, 0.012, 'glass:#48525a')
  k.box(x + w * 0.33, foot + 1, z + 0.04, 0.035, 0.16, 0.05, 'metal:#b9b4a6')
  k.box(x, foot - 0.03, 0.02, w + 0.1, 0.08, 0.44, '#a39d92')
}

export function ashteadFront(k: Kit) {
  const site = plan.court,
    { w, d, step } = plan.courtSize,
    way = plan.under
  sited(k, site, () => {
    const high = twoSlopes([0, 8.2], [d, 8.2], [5.9, 10.95]),
      low = twoSlopes([0, 6.6], [d, 6.4], [5.5, 9.75])
    const floor = (u: number) => Math.max(0.02, floorAt(k, site, u, -0.4) + 0.03)
    const through = (x: number): Opening => ({ x, w: way.to - way.from, low: -0.4, top: way.high, kind: 'own', deep: way.wall }) // prettier-ignore
    const beam = (x: number) => {
      const l = way.to - way.from
      redSoldiers(k, x, way.high, l + 0.3, red, 0.27, 0.014)
      k.box(x, way.high + 0.032, -0.12, l, 0.045, 0.22, dim('#a2583f', 0.8))
    }
    const list: Pane[] = [
      slim(1.25, second),
      slim(1.25, first),
      ...stepped(6.1, second),
      ...stepped(6.1, first),
      single(12.88, second),
      single(12.88, first),
    ]
    // West part: a door in a recess and a window under a slated hood.
    const doors: Opening = { x: 2.9, w: 1.9, low: floor(2.9), top: 2.3, kind: 'own', deep: 0.55 },
      hall: Opening = { x: 5.4, w: 1.5, low: 0.95, top: 2.2, lights: 2, plain: true }
    openWall(k, [0, 0], [step, 0], 8.2, buff, [...list, doors, hall, through((way.from + way.to) / 2)], { frame, sill: frame, more: (l) => {
      heads(k, list)
      beam((way.from + way.to) / 2)
      flatDoor(k, 2.42, 0.94, doors.low, 2.3, -0.55)
      // Meter boxes on boards beside the door.
      k.box(3.38, 1.15, -0.53, 0.94, 2.3, 0.06, dim(door, 0.9))
      for (const [x, y] of [[3.18, 1.5], [3.58, 1.5], [3.38, 0.75]]) k.box(x, y, -0.48, 0.34, 0.5, 0.08, '#cfcbbf')
      k.box(2.9, doors.low - 0.03, -0.2, 1.9, 0.08, 0.72, '#a39d92')
      leanTo(k, 0.5, 6.7, 2.42, 2.86, 0.95, slates, gutter)
      eavesOn(k, [0, 0], [l, 0], 8.02, 0.26, gutter, '#6a5a4c')
      for (const x of [0.12, l - 0.1]) downpipe(k, x, -0.2, 7.95, gutter)
      dish(k, 4.35, 6.05)
      dish(k, 7.9, 3.5)
    } }) // prettier-ignore

    // East part, a storey of roof lower.
    const small: Pane[] = [
      { x: 2.43, w: 0.66, low: 3.62, top: 5.38 },
      { x: 3.58, w: 1.62, low: 4.46, top: 5.38, lights: 3, plain: true },
      { x: 5.68, w: 0.66, low: 3.72, top: 5.38 },
    ]
    openWall(k, [step, 0], [w, 0], 6.6, buff, [
      ...small,
      { x: 1.2, w: 1.5, low: 0.55, top: 2.2, lights: 2, plain: true },
      { x: 2.85, w: 0.98, low: floor(17.4), top: 2.2, kind: 'own', deep: 0.16 },
      { x: 5.6, w: 0.98, low: floor(20.2), top: 2.2, kind: 'own', deep: 0.16 },
      { x: 4.3, w: 1.1, low: 0.95, top: 2.2, lights: 2, plain: true },
    ], { frame, sill: frame, more: (l) => {
      heads(k, small)
      for (const x of [2.85, 5.6]) flatDoor(k, x, 0.98, floor(step + x), 2.2)
      for (const x of [0.85, 1.55]) sheet(k, x - 0.22, x + 0.22, 0.65, 2.12, -0.102, cloth)
      leanTo(k, 0.35, 6.3, 2.42, 2.86, 0.95, slates, gutter)
      for (const [a, b] of [[0, 0.55], [4.75, l]]) eavesOn(k, [a, 0], [b, 0], 6.42, 0.26, gutter, '#6a5a4c')
      downpipe(k, l - 0.12, -0.2, 6.4, gutter)
      dish(k, 6.15, 3.3)
    } }) // prettier-ignore
    dormer(k, step + 0.55, step + 4.75, low[0])

    // Gables. The taller part stands over the roof beside it.
    const west = below(high, [0, d], [0, 0])
    openWall(k, [0, d], [0, 0], west, buff, [single(4.6, second, 0.6, 0.9), single(4.6, first, 0.6, 0.9)], { frame, sill: frame, more: () => verge(k, west, 0.03, gutter, 0.12) }) // prettier-ignore
    const above = below(high, [step, 0], [step, d])
    openWall(k, [step, 0], [step, d], above, buff, [], { frame, base: 6.2, more: () => verge(k, above, 0.03, gutter, 0.12) })
    const east = below(low, [w, 0], [w, d])
    openWall(k, [w, 0], [w, d], east, buff, [], { frame, more: () => verge(k, east, 0.03, gutter, 0.12) })

    // Towards the car park.
    back(k, step, d, () => {
      const rear: Pane[] = [
        slim(step - 1.25, second), slim(step - 1.25, first),
        ...stepped(step - 6.1, second, 0.76, 1.62, true), ...stepped(step - 6.1, first, 0.76, 1.62, true),
        single(1.7, second), single(1.7, first), single(4.4, second, 0.7), single(4.4, first, 0.7),
      ] // prettier-ignore
      const x = step - (way.from + way.to) / 2
      openWall(k, [0, 0], [step, 0], 8.2, buff, [...rear, through(x), { x: 11.8, w: 1.5, low: 0.95, top: 2.2, lights: 2, plain: true }, { x: 8.4, w: 1, low: 0.03, top: 2.2, kind: 'own', deep: 0.16 }], { frame, sill: frame, more: (l) => {
        heads(k, rear)
        beam(x)
        flatDoor(k, 8.4, 1, 0.03, 2.2)
        eavesOn(k, [0, 0], [l, 0], 8.02, 0.26, gutter, '#6a5a4c')
        for (const u of [0.12, l - 0.12]) downpipe(k, u, -0.2, 7.95, gutter)
      } }) // prettier-ignore
    })
    back(k, w, d, () => {
      const rear = [slim(1.2, first, 0.66), single(3.3, first), single(5.4, first)]
      openWall(k, [0, 0], [w - step, 0], 6.4, buff, [...rear, { x: 1.5, w: 1.6, low: 0.95, top: 2.2, lights: 3, plain: true }, { x: 4.6, w: 1.6, low: 0.95, top: 2.2, lights: 3, plain: true }], { frame, sill: frame, more: (l) => {
        heads(k, rear)
        eavesOn(k, [0, 0], [l, 0], 6.22, 0.26, gutter, '#6a5a4c')
      } }) // prettier-ignore
    })

    // The way under the flats.
    const { from, to, wall, high: head } = way
    on(k, [from, wall], [from, d - wall], (l) => panel(k, 0, l, -0.5, head, 0, buff, 0, 0.78))
    on(k, [to, d - wall], [to, wall], (l) => panel(k, 0, l, -0.5, head, 0, buff, 0, 0.78))
    underside(k, [[from, 0.02], [to, 0.02], [to, d - 0.02], [from, d - 0.02]], head - 0.004, '#bdb7aa')
    for (const v of [3, 8.8]) lamp(k, (from + to) / 2, v, head)

    // Roofs.
    pitched(k, [[-0.08, -0.27], [step + 0.08, -0.27], [step + 0.08, d + 0.27], [-0.08, d + 0.27]], raised(high), slates) // prettier-ignore
    ridge(k, -0.08, step + 0.08, 5.9, 10.95 + lift)
    pitched(k, [[step, -0.27], [w + 0.08, -0.27], [w + 0.08, d + 0.27], [step, d + 0.27]], raised(low), slates) // prettier-ignore
    ridge(k, step + 0.08, w + 0.08, 5.5, 9.75 + lift)
    for (const u of [1.6, 10.5]) k.cyl(u, 11.25, -5.9, 0.06, 0.06, 0.5, '#4a4d50', 8)
    k.cyl(18, 10, -6.2, 0.06, 0.06, 0.6, '#4a4d50', 8)
    if (k.scope === 'building') return
    // Drive, and the strips between the walls and the footway.
    ground(k, [[-0.1, -0.95], [from, -1.5], [from, 0], [-0.1, 0]], 'asphalt:#a9a69f', -0.03) // prettier-ignore
    ground(k, [[from - 0.4, -3], [to + 0.6, -3], [to + 3, -2.2], [w + 0.1, -1.75], [w + 0.1, 0], [from - 0.4, 0]], 'asphalt:#a9a69f', -0.03) // prettier-ignore
    ground(k, [[from, -1.4], [to, -1.4], [to, d + 0.6], [from, d + 0.6]], 'asphalt:#a9a69f', -0.012) // prettier-ignore
    for (const [a, b] of [[-0.1, from], [to, w + 0.1]]) ground(k, [[a, -1.25], [b, -1.25], [b, 0.1], [a, 0.1]], 'pavers:#b98f80', -0.013) // prettier-ignore
  })
}
/** Grey dish on its bracket. */
function dish(k: Kit, x: number, y: number) {
  k.rod(x, y - 0.2, 0.02, x, y - 0.1, 0.24, 0.018, '#4a4d50', 6)
  k.cyl(x, y, 0.3, 0.3, 0.24, 0.06, '#74787b', 14, Math.PI / 2 - 0.35)
}

/** Broad dormer in lead on the front eaves, its right half glazed in white. */
function dormer(k: Kit, u0: number, u1: number, [, pitch, c]: Plane) {
  const v = 0.42,
    top = 8.02,
    foot = pitch * v + c + 0.02,
    mid = (u0 + u1) / 2,
    l = u1 - u0
  const meet = (y: number) => (y - c) / pitch
  on(k, [u0, v], [u1, v], () => {
    panel(k, 0, l, foot, top, 0, flat(lead))
    for (let i = 1; i < 4; i++) k.box(i * 0.47, (foot + top) / 2, 0.01, 0.025, top - foot, 0.03, dim(lead, 1.12))
    const [a, b] = [1.95, l - 0.2],
      n = 3,
      white = '#eceae3',
      z = 0.02
    sheet(k, a, b, foot + 0.32, top - 0.1, z, 'glass:#46515a')
    for (let i = 0; i <= n; i++) k.box(a + ((b - a) * i) / n, (foot + top) / 2 + 0.11, z + 0.03, 0.075, top - foot - 0.4, 0.06, white)
    for (const y of [foot + 0.34, top - 0.13]) k.box((a + b) / 2, y, z + 0.028, b - a, 0.075, 0.056, white)
    k.box((a + b) / 2, foot + 0.27, z + 0.05, b - a + 0.1, 0.05, 0.12, '#d6d3ca')
    // The lead gutter in front of it.
    k.box(l / 2, foot - 0.08, 0.3, l, 0.05, 0.55, dim(lead, 0.85))
    k.box(l / 2, foot - 0.02, 0.62, l, 0.14, 0.1, gutter)
  })
  for (const [s, t] of [[1, u1], [-1, u0]]) {
    const p: [number, number, number][] = [[t, foot, -v], [t, top, -meet(top)], [t, top, -v]]
    k.tri(...((s > 0 ? p : [p[0], p[2], p[1]]) as [(typeof p)[0], (typeof p)[0], (typeof p)[0]]), dim(lead, 0.92))
  }
  const deep = meet(top + 0.2) + 0.1
  k.box(mid, top + 0.06, -(v - 0.25 + deep) / 2, l + 0.4, 0.14, deep - v + 0.25, dim(lead, 0.7))
}

export function ashteadBack(k: Kit) {
  const site = plan.back,
    { w, d } = plan.backSize,
    { from, to, front, back: deep } = plan.stair
  sited(k, site, () => {
    const low = 5.35,
      planes = twoSlopes([0, low], [d, low], [d / 2, 7.15])
    const up: Row = { top: 5.12, heads: false },
      down: Row = { top: 2.3, heads: true }
    const floor = (u: number, v = -0.4) => Math.max(0.02, floorAt(k, site, u, v) + 0.03)
    const about = { frame, sill: frame }
    // Two ranges with a stair between them. Their fronts mirror each other.
    const range = (a: number, b: number, flip: boolean) => {
      const l = b - a,
        at = (x: number) => (flip ? l - x : x)
      const s = flip ? -1 : 1
      const panes: Pane[] = [
        slim(at(1.3), up, 0.8), slim(at(1.3), down, 0.8),
        ...stepped(at(4.4), up, 0.76, 1.62, flip), ...stepped(at(4.4), down, 0.76, 1.62, flip),
        single(at(9.1), up), single(at(9.1), down),
      ] // prettier-ignore
      openWall(k, [a, 0], [b, 0], low, buff, panes, { ...about, more: () => {
        for (const p of panes) if (p.top < 3) redSoldiers(k, p.x, p.top, p.w, red)
        eavesOn(k, [0, 0], [l, 0], low - 0.18, 0.26, gutter, '#6a5a4c')
        downpipe(k, at(0.12), -0.2, low - 0.25, gutter)
        dish(k, at(1.3) + s * 1.2, 3.5)
      } }) // prettier-ignore
      back(k, b, d, () => {
        const rear: Pane[] = [
          single(at(2), up, 1.5), single(at(2), down, 1.5),
          single(at(5.4), up, 0.62), single(at(5.4), down, 0.62),
          single(at(8.8), up, 1.5), single(at(8.8), down, 1.5),
        ].map((p) => ({ ...p, lights: p.w > 1 ? 2 : 1 })) // prettier-ignore
        openWall(k, [0, 0], [l, 0], low, buff, rear, { ...about, more: () => {
          for (const p of rear) if (p.top < 3) redSoldiers(k, p.x, p.top, p.w, red)
          eavesOn(k, [0, 0], [l, 0], low - 0.18, 0.26, gutter, '#6a5a4c')
          downpipe(k, 0.12, -0.2, low - 0.25, gutter)
        } }) // prettier-ignore
      })
      for (const [p, q] of [[[a, d], [a, 0]], [[b, 0], [b, d]]] as [Vec2, Vec2][]) { // prettier-ignore
        const tops = below(planes, p, q)
        openWall(k, p, q, tops, buff, [], { ...about, more: () => verge(k, tops, 0.03, gutter, 0.12) })
      }
      pitched(k, [[a - 0.08, -0.27], [b + 0.08, -0.27], [b + 0.08, d + 0.27], [a - 0.08, d + 0.27]], raised(planes), slates) // prettier-ignore
      ridge(k, a - 0.08, b + 0.08, d / 2, 7.15 + lift)
      rooflight(k, a + at(6.6), planes[0][1] * 2.2 + planes[0][2] + lift, 2.2, 0, Math.atan2(1.8, d / 2), 0.7, 0.95)
      k.cyl(a + at(3), 7.4, -d / 2 - 0.3, 0.06, 0.06, 0.5, '#4a4d50', 8)
    }
    range(0, from, false)
    range(to, w, true)
    // Stair with a flat roof, set back between the gables. It runs on behind them.
    const flatTop = 5.0,
      l = to - from,
      foot = floor((from + to) / 2, 0)
    openWall(k, [from, front], [to, front], flatTop, buff, [
      { x: l / 2, w: 1.7, low: foot, top: 2.3, kind: 'own', deep: 0.16 },
      { x: l / 2, w: 1.5, low: 3.05, top: 4.7, lights: 2 },
    ], { ...about, more: () => {
      flatDoor(k, l / 2 - 0.38, 0.94, foot, 2.3)
      k.box(l / 2 + 0.47, (foot + 2.3) / 2, -0.16, 0.72, 2.3 - foot, 0.04, 'glass:#48525a')
      k.box(l / 2 + 0.8, (foot + 2.3) / 2, -0.13, 0.08, 2.3 - foot, 0.09, frame)
      redSoldiers(k, l / 2, 4.7, 1.5, red)
      leanTo(k, 0.15, l - 0.15, 2.5, 2.86, 0.75, slates, gutter)
      k.box(l / 2, flatTop - 0.06, 0.03, l, 0.2, 0.08, gutter)
      k.box(l - 0.45, 1.5, 0.03, 0.26, 0.36, 0.06, '#cfcbbf')
    } }) // prettier-ignore
    for (const [p, q] of [[[to, d], [to, deep]], [[from, deep], [from, d]]] as [Vec2, Vec2][]) // prettier-ignore
      on(k, p, q, (l) => {
        panel(k, 0, l, -0.5, flatTop, 0, buff)
        k.box(l / 2, flatTop - 0.06, 0.03, l, 0.2, 0.08, gutter)
      })
    back(k, to, deep, () =>
      openWall(k, [0, 0], [l, 0], flatTop, buff, [
        { x: l / 2, w: 1, low: 3.05, top: 4.7 },
        { x: l / 2, w: 0.95, low: 0.03, top: 2.2, kind: 'own', deep: 0.16 },
      ], { ...about, more: () => {
        flatDoor(k, l / 2, 0.95, 0.03, 2.2)
        k.box(l / 2, flatTop - 0.06, 0.03, l + 0.1, 0.2, 0.08, gutter)
      } }) // prettier-ignore
    )
    slope(k, [[from, flatTop + 0.03, -front + 0.05], [to, flatTop + 0.03, -front + 0.05], [to, flatTop + 0.03, -deep - 0.05], [from, flatTop + 0.03, -deep - 0.05]], flat('#6b6d6c')) // prettier-ignore
    if (k.scope === 'building') return
    // Path from the drive under 1 to 6, whose course is not known.
    ground(k, [[11.1, -20.6], [12.7, -20.6], [14.5, -2.1], [12.9, -2.1]], 'asphalt:#a9a69f', -0.03) // prettier-ignore
    ground(k, [[from + 0.2, -2.2], [to - 0.2, -2.2], [to - 0.2, front + 0.2], [from + 0.2, front + 0.2]], 'pavers:#b98f80', -0.012) // prettier-ignore
  })
}
