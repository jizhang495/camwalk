import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import * as plan from './aucklandPlan'
import {
  between,
  boards,
  brickWall,
  brown,
  buff,
  doors,
  flanks,
  gableTop,
  half,
  hood,
  look,
  orange,
  pane,
  pipe,
  plainSide,
  ridge,
  saddle,
  slates,
  stone,
  twinBay,
  under,
  verge,
  type Levels,
  type Pane,
} from './baileyMewsParts'
import {
  block,
  coat,
  dim,
  ground,
  on,
  panel,
  roof,
  rooflight,
  sheet,
  slope,
  wall,
  white,
  type Light,
} from './defrevilleParts'

import type { Plane } from './homePlan'
import { eavesOn, pitched } from './mitchamsParts'
import { soldiers } from './modernParts'
import { sited } from './napierParts'
import { hedge } from './placeParts'

// Bailey Mews: six town houses, three blocks of flats and a parking shelter off Auckland Road.
//
// Seen: https://www.geograph.org.uk/photo/6447929 (30 April 2020), the flats above the common with
// two gables on a bay, single gable, hood and paired roof windows, and the flats behind them.
// https://www.geograph.org.uk/photo/5455386 (9 July 2017), the end of the corner block on Auckland
// Road. Sale and letting pictures of the mews without a date (rightmove.co.uk) were looked at for
// the garages, the diamonds in the gables, the way through and the garden walls.
// Measured: eaves, ridges, bays and the step in the roof in the Environment Agency 1 m survey of
// 11 December 2019. The roof of the town houses is level while the ground falls to the north.
// Estimates: all rear and end walls, the stairs, the open front of the shelter and the ages of
// doors. The survey shows single gablets on the plain sides, drawn here over stairs.
const lift = 0.05
const west: Levels = { heads: [2.05, 4.65, 7.2], plane: 7.1, eaves: 7.55, peak: 9 },
  east: Levels = { heads: [2.65, 5.3, 8], plane: 8, eaves: 8.3, peak: 9.75 }

/** The main slopes, with hips at the ends where they are asked for. */
function planes(front: number, back: number, [u0, u1]: Vec2, [left, right]: [number, number]): Plane[] {
  const top = (front + back) / 2
  return [
    [0, 1, front],
    [0, -1, back],
    ...(left ? [[1, 0, top - left - u0] as Plane] : []),
    ...(right ? [[-1, 0, top - right + u1] as Plane] : []),
  ]
}
const raised = (list: Plane[]) => list.map(([a, b, c]): Plane => [a, b, c + lift])
const strip = ([u0, u1]: Vec2, [v0, v1]: Vec2): Vec2[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]] // prettier-ignore

/** End wall with a small window on each floor. */
function end(k: Kit, a: Vec2, b: Vec2, list: Plane[], heads: number[], at: number[], base = -0.9) {
  const tops = under(list, a, b)
  brickWall(k, a, b, tops, at.flatMap((x) => heads.map((h): Pane => ({ x, w: 0.6, low: h - 0.9, top: h }))), { base, more: () => verge(k, tops) }) // prettier-ignore
}
/** Two roof windows side by side on a slope of 45 degrees over v = 0. */
const lights = (k: Kit, u: number, plane: number, up = 1.5, turn = 0) => {
  for (const s of [-0.48, 0.48]) rooflight(k, u + s, plane + up + lift, up, turn, Math.PI / 4, 0.78, 1.15)
}
const reversed = (k: Kit, w: number, v: number, paint: () => void) => k.at(w, 0, -v, Math.PI, paint)

/** Low brick walls and gates of the gardens in front of the north flats. */
function gardens(k: Kit) {
  const cap = '#5d463b'
  for (const { line, high, hedge: green } of plan.patioWalls) {
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      const [p, q] = [
        [Math.min(a[0], b[0]) - 0.12, Math.max(a[0], b[0]) + 0.12],
        [Math.min(a[1], b[1]) - 0.12, Math.max(a[1], b[1]) + 0.12],
      ] as [Vec2, Vec2]
      // The second length starts beside the first, so that no faces share a place.
      if (i > 1) a[0] > b[0] ? (p[1] -= 0.24) : (p[0] += 0.24)
      block(k, p, q, [-0.5, high], buff)
      k.box(
        (p[0] + p[1]) / 2,
        high + 0.03,
        -(q[0] + q[1]) / 2,
        p[1] - p[0] + 0.03,
        0.07,
        q[1] - q[0] + 0.03,
        cap
      )
    }
    if (green) k.at(0, high, 0, 0, () => hedge(k, line.map(([u, v]): Vec2 => [u, -v]), green, 0.62, '#4c6b35')) // prettier-ignore
  }
  for (const [a, b] of plan.patioGates) {
    const w = b - a
    for (const y of [0.12, 0.98]) k.box((a + b) / 2, y, -plan.patio, w, 0.07, 0.05, brown)
    for (let i = 0; i <= 8; i++) k.box(a + (i / 8) * w, 0.53, -plan.patio, 0.05, 0.94, 0.04, brown)
  }
}

export function northFlats(k: Kit) {
  sited(k, plan.north, () => {
    const { bays, recesses, deep, way, step } = plan
    const edge = -0.12,
      end1 = 53.53
    const low = planes(7.1, 17.8, [0, step], [0.9, 0]),
      high = planes(8, 17.7, [step, end1], [0, 1.6])
    const level = [west, west, east, east]
    bays.forEach(([a, b, v], i) =>
      twinBay(k, [a, b], v, [recesses[i][2], recesses[i + 1][2]], level[i], { panes: [i !== 1, i !== 2] })
    )
    // Walls between the bays. The third one holds the way through and the step in the roof.
    const [r0, r1, r2, r3, r4] = recesses
    between(k, [r0[0], r0[1]], r0[2], west, edge, { at: [1.75], open: [1.9, 2.4] })
    hood(k, [0.3, r0[1] - 0.02], r0[2], 2.4)
    between(k, [r1[0], r1[1]], r1[2], west, edge, { at: [1.85, 5.1], open: [3.2, 5.1] })
    hood(k, [r1[0] + 0.02, r1[1] - 0.02], r1[2], 2.4)
    between(k, [r2[0], way.from], r2[2], west, edge, { at: [2.6], w: 0.9, lights: 1, open: [1.6, 2.5] })
    hood(k, [r2[0] + 0.02, way.from - 0.35], r2[2], 2.4)
    between(k, [way.from, step], r2[2], west, edge, { at: [0.8], w: 0.9, lights: 1, base: way.high, top: true })
    on(k, [way.to, r2[2]], [step, r2[2]], (w) => panel(k, 0, w, -0.5, way.high, 0, buff))
    between(k, [step, r2[1]], r2[2], east, edge, { at: [2], open: [2, 2.5] })
    hood(k, [step + 0.4, r2[1] - 0.02], r2[2], 3)
    between(k, [r3[0], r3[1]], r3[2], east, edge, { at: [1.85, 5.1], open: [3.2, 5.1] })
    hood(k, [r3[0] + 0.02, r3[1] - 0.02], r3[2], 3)
    between(k, [r4[0], r4[1]], r4[2], east, -0.85, { at: [1.85], w: 1.5, open: [1.8, 1.8] })
    hood(k, [r4[0] + 0.02, r4[1] - 0.1], r4[2], 2.9, 1.3)
    // The passage: walls, lintel and a pale ceiling.
    const { from, to, high: roofed } = way
    on(k, [from, r2[2]], [from, deep], (w) => panel(k, 0, w, -0.9, roofed, 0, buff, 0, 0.8))
    on(k, [to, deep], [to, r2[2]], (w) => panel(k, 0, w, -0.9, roofed, 0, buff, 0, 0.8))
    k.box((from + to) / 2, roofed + 0.02, -(r2[2] + deep) / 2, to - from, 0.05, deep - r2[2] - 0.02, '#b9b2a2')
    for (const v of [r2[2] - 0.03, deep + 0.03]) k.box((from + to) / 2, roofed + 0.13, -v, to - from + 0.3, 0.24, 0.07, stone) // prettier-ignore
    k.box((from + to) / 2, roofed - 0.05, -5.5, 0.3, 0.08, 0.3, 'light:#fff0cf')

    // Roofs.
    pitched(k, strip([-0.12, step - 0.06], [edge, deep + 0.32]), raised(low), slates)
    pitched(k, strip([step - 0.06, end1 + 0.25], [edge, deep + 0.32]), raised(high), slates)
    slope(k, [[50, 8 + edge + lift, -edge], [end1 + 0.25, 8 + edge + lift, -edge], [end1 + 0.25, 7.15 + lift, 0.85], [50, 7.15 + lift, 0.85]], slates) // prettier-ignore
    ridge(k, 1, step - 0.1, 5.35, 12.45)
    ridge(k, step, end1 - 1.7, 4.85, 12.85)
    // The east half stands higher, with an orange edge to its gable.
    const gable = under(high, [step - 0.03, deep], [step - 0.03, 0])
    wall(k, [step - 0.03, deep], [step - 0.03, 0], gable, look, { base: 6.4, more: () => verge(k, gable, 0.04, '#b4502f', 0.2) }) // prettier-ignore
    end(k, [0, deep], [0, r0[2]], low, west.heads, [5.4])
    end(k, [end1, r4[2]], [end1, deep], high, east.heads, [4.2, 8.6])
    for (const u of [11.6, 14.8, 24]) lights(k, u, 7.1)
    for (const u of [30, 39.2, 42.2, 51.6]) lights(k, u, 8)

    reversed(k, end1, deep, () => {
      const x = (u: number) => end1 - u
      const back = { ...east, plane: 6.94, eaves: 7.75, peak: 9.2 },
        lower = { ...west, plane: 7.04, eaves: 7.7, peak: 9.15 }
      plainSide(k, [0, x(step)], back, [x(47), x(34.3)])
      plainSide(k, [x(step), end1], lower, [x(19.5), x(6.7)], { skip: [x(way.to), x(way.from), way.high] })
      for (const u of [50, 43, 39, 31]) lights(k, x(u), 6.94, 1.7)
      for (const u of [23, 14.5, 11]) lights(k, x(u), 7.04, 1.7)
    })
    gardens(k)
  })
}

export function cornerFlats(k: Kit) {
  sited(k, plan.corner, () =>
    k.at(0, 0, -3.8, 0, () => {
      const L: Levels = { heads: [2.2, 4.85, 7.35], plane: 7.4, eaves: 7.75, peak: 9.3 }
      const [u0, u1, v0, v1, v2] = [-3.65, 9.3, -0.23, 0.24, 10.11]
      const list = planes(7.4, 18.1, [u0, u1], [1.6, 1.6])
      twinBay(k, [0, 6.07], -3.8, [v0, v1], L)
      between(k, [u0, 0], v0, L, -0.55, { at: [1.75], open: [1.8, 2.5] })
      hood(k, [u0 + 0.1, -0.02], v0, 2.45)
      between(k, [6.07, u1], v1, L, -0.12, { at: [1.6], open: [1.6, 1.7] })
      hood(k, [6.09, u1 - 0.2], v1, 2.45)
      pitched(k, strip([u0 - 0.25, u1 + 0.25], [-0.12, v2 + 0.32]), raised(list), slates)
      slope(k, [[u0 - 0.25, 7.33, 0.12], [0, 7.33, 0.12], [0, 6.9, 0.55], [u0 - 0.25, 6.9, 0.55]], slates) // prettier-ignore
      ridge(k, u0 + 1.7, u1 - 1.7, 5.35, 12.8)
      end(k, [u0, v2], [u0, v0], list, L.heads, [3, 7.4])
      // Hardly any windows look to Auckland Road.
      const tops = under(list, [u1, v1], [u1, v2])
      brickWall(k, [u1, v1], [u1, v2], tops, [L.heads[1], L.heads[2]].map((h) => ({ x: 3.4, w: 0.5, low: h - 0.65, top: h })), { base: -0.9, more: () => verge(k, tops) }) // prettier-ignore
      lights(k, -1.8, 7.4)
      lights(k, 7.6, 7.4, 1.8)
      reversed(k, u1, v2, () => {
        plainSide(k, [0, u1 - u0], { ...L, plane: 7.99, eaves: 8.4, peak: 9.8 }, [6.3])
        for (const x of [2.4, 10.4]) lights(k, x, 7.99)
      })
    })
  )
}

export function commonFlats(k: Kit) {
  sited(k, plan.common, () => {
    const w = 20.53,
      L: Levels = { heads: [2.3, 5, 7.6], plane: 7.7, eaves: 7.95, peak: 9.45 }
    const list = planes(7.7, 18.1, [0, w], [1.8, 1.8])
    plainSide(k, [0, w], { ...L, plane: 7.7 }, [2.3, 14], { base: -0.2 })
    for (const u of [6.5, 10, 17.6]) lights(k, u, 7.7)
    pitched(k, strip([-0.25, w + 0.25], [-0.32, 10.4]), raised(list), slates)
    ridge(k, 1.9, w - 1.9, 5.2, 12.95)
    end(k, [w, 0], [w, 11.45], list, [4.85, 7.5], [3.2])
    end(k, [0, 10.28], [0, 0], list, L.heads, [2.6, 7.4])
    // Towards the common.
    reversed(k, w, 10.28, () => {
      const N: Levels = { heads: [2.3, 5, 7.65], plane: 7.82, eaves: 7.95, peak: 9.4 }
      const split: Levels = { ...N, heads: [2.1, 4.25, 6.55] }
      slope(k, [[-0.25, 7.75, 0.12], [3.5, 7.75, 0.12], [3.5, 6.37, 1.5], [-0.25, 6.37, 1.5]], slates) // prettier-ignore
      between(k, [0, 3.5], -1.17, split, -1.5, { at: [1.85], w: 1.5, open: [1.8, 1.7], base: -0.9 })
      hood(k, [0.3, 3.48], -1.17, 2.35, 1.1)
      twinBay(k, [3.5, 9.65], -4.12, [0, 0], N, { base: -0.9 })
      between(k, [9.65, 16.1], 0, N, -0.12, { at: [1.7, 4.8], open: [3.1, 5], base: -0.9 })
      hood(k, [9.67, 16.08], 0, 2.6)
      half(k, 16.1, 4.4, -3.02, N, -0.9)
      flanks(k, [16.1, 20.5], -3.02, [0, 0], N, { base: -0.9, panes: [true, false] })
      saddle(k, [16.1, 20.5], -3.02, N)
      for (const x of [1.8, 11.3, 14.4]) lights(k, x, 7.82, 1.6)
    })
  })
}

/** Town house with its garage on the left or, drawn in the mirror, on the right. */
export function townHouse(k: Kit, index: number, level: number) {
  const site = plan.houses[index]
  const abs = (y: number) => y - level
  // Neighbours share a party wall, so each house is as wide as its outline.
  const garageLeft = index % 2 === 0,
    w = Math.hypot(site.right[0] - site.left[0], site.right[1] - site.left[1]),
    d = 9.78,
    eaves = abs(11),
    wide = 2.05
  const flip = (x: number) => (garageLeft ? x : w - x)
  // The pair of gablets meets over the party wall.
  const [g0, g1]: Vec2 = garageLeft ? [w - 0.1 - wide, w - 0.1] : [0.1, 0.1 + wide]
  const L = { eaves: abs(13.2), peak: abs(14.5), plane: eaves }
  const list: Plane[] = [
    [0, 1, eaves],
    [0, -1, abs(23)],
    ...(index === 0 ? [[1.1, 0, abs(13.2)] as Plane] : []),
    ...(index === 5 ? [[-1.1, 0, abs(13.2) + 1.1 * w] as Plane] : []),
  ]
  sited(k, site, () => {
    const first = Math.min(eaves - 0.12, abs(10.85))
    const panes: Pane[] = [
      { x: flip(1.75), w: 1.15, low: first - 1.3, top: first, lights: 2 },
      { x: flip(4.15), w: 0.75, low: first - 0.95, top: first, plain: true },
    ]
    const garage: Light = { x: flip(1.6), w: 2.3, low: 0.01, top: 2.1, panes: 'open', head: 'none', deep: 0.16 }, // prettier-ignore
      porch: Light = { x: flip(3.85), w: 0.92, low: 0.01, top: 2.12, panes: 'open', head: 'none', deep: 0.85 } // prettier-ignore
    wall(k, [0, 0], [w, 0], eaves, look, {
      base: -0.5,
      lights: [garage, porch, ...panes.map(({ x, w, low, top }): Light => ({ x, w, low, top, panes: 'open', head: 'none', deep: 0.12 }))], // prettier-ignore
      more: () => {
        for (const p of panes) {
          pane(k, p)
          soldiers(k, p.x, p.top, p.w + 0.16, orange, Math.min(0.22, eaves - p.top - 0.01))
        }
        soldiers(k, garage.x, 2.1, 2.44, orange)
        soldiers(k, porch.x, 2.12, 1.06, orange)
        // Ribbed garage door in a white frame.
        const [x, z] = [garage.x, -0.12]
        sheet(k, x - 1.15, x + 1.15, 0.01, 2.1, z, '#3e2c24')
        for (let i = 0; i < 15; i++) k.box(x - 0.98 + i * 0.14, 1, z + 0.012, 0.1, 1.94, 0.03, '#4a352b')
        for (const s of [-1, 1]) k.box(x + s * 1.09, 1.05, z + 0.05, 0.1, 2.09, 0.12, white)
        k.box(x, 2.045, z + 0.05, 2.08, 0.1, 0.12, white)
        k.box(x, 0.92, z + 0.04, 0.12, 0.06, 0.04, '#b9b4a8')
        // White door at the back of its porch.
        const p = porch.x
        k.box(p, 1.05, -0.8, 0.9, 2.1, 0.06, white)
        for (const [y, h] of [[0.5, 0.7], [1.45, 0.85]]) for (const s of [-0.19, 0.19]) k.box(p + s, y, -0.765, 0.27, h, 0.02, dim(white, 0.88)) // prettier-ignore
        k.box(p + 0.34, 1.02, -0.75, 0.05, 0.13, 0.05, 'metal:#b9b4a6')
        k.box(p, -0.02, -0.4, 0.92, 0.08, 0.86, '#a79f92')
      },
    })
    // Gablet over the front door, with its cheek above the slates.
    const x = wide / 2
    brickWall(k, [g0, 0], [g1, 0], L.eaves, [{ x, w: 0.75, low: abs(12.05), top: abs(12.95), bare: true, plain: true }], { base: eaves, more: () => gableTop(k, wide, L, 2.4, 0.26) }) // prettier-ignore
    const cheek = garageLeft ? g0 : g1
    const side: Vec2[] = [
      [0, eaves],
      [2.2, L.eaves],
      [0, L.eaves],
    ]
    const tri = (order: Vec2[]) =>
      order.map(([v, y]) => [cheek, y, -v] as [number, number, number]) as [number, number, number][]
    const [p, q, r] = tri(garageLeft ? [side[0], side[2], side[1]] : side)
    const uv = (garageLeft ? [side[0], side[2], side[1]] : side) as [number, number][]
    k.tri(p, q, r, buff.tint, uv)
    const party = garageLeft ? w : 0
    sheet(k, Math.min(party, garageLeft ? g1 : 0), Math.max(party, garageLeft ? w : g0), eaves, L.eaves, -0.06, '#4b3a2c') // prettier-ignore
    if (garageLeft) {
      k.cyl(w, (L.eaves - 0.5) / 2, 0.09, 0.05, 0.05, L.eaves + 0.5, pipe, 8)
      k.box(w, L.eaves - 0.02, 0.06, 0.24, 0.18, 0.16, pipe)
    }
    saddle(k, [g0, g1], 0, L, garageLeft ? { over: [0.12, 0.1], gutter: [true, false] } : { over: [0.1, 0.12], gutter: [false, true] }) // prettier-ignore
    // Eaves beside the gablet, then the slopes over the whole house.
    const run: [Vec2, Vec2] = garageLeft ? [[0, 0], [g0, 0]] : [[g1, 0], [w, 0]] // prettier-ignore
    eavesOn(k, ...run, eaves - 0.25, 0.3, pipe, '#6d5a4c')
    const ends: Vec2 = [index === 0 ? -0.22 : 0, index === 5 ? w + 0.22 : w]
    const [from, to] = garageLeft ? [ends[0], g0] : [g1, ends[1]]
    pitched(k, strip(ends, [0, d + 0.3]), raised(list), slates)
    slope(k, [[from, eaves + lift, 0], [to, eaves + lift, 0], [to, eaves - 0.25, 0.3], [from, eaves - 0.25, 0.3]], slates) // prettier-ignore
    ridge(k, index === 0 ? 3.4 : 0, index === 5 ? w - 3.4 : w, 6, abs(17.05))
    rooflight(k, flip(1.75), eaves + 1.35 + lift, 1.35, 0, Math.PI / 4, 0.85, 1.35)
    k.cyl(flip(2.9), eaves + 4.1, -4, 0.05, 0.05, 0.4, '#3b3d40', 8)
    // End walls under small hips.
    if (index === 0) end(k, [0, d], [0, 0], list, [], [])
    if (index === 5) end(k, [w, 0], [w, d], list, [first], [5.6])
    // Garden side.
    on(k, [w, d], [0, d], () => {
      const top = abs(13.2)
      const second = abs(12.95)
      const rear: Pane[] = [
        { x: flip(1.4), w: 1.2, low: first - 1.2, top: first, lights: 2 },
        { x: flip(3.8), w: 0.8, low: first - 1.1, top: first },
        { x: flip(1.4), w: 1.2, low: second - 1.15, top: second, lights: 2, bare: true },
        { x: flip(3.8), w: 0.8, low: second - 1.05, top: second, bare: true },
        { x: flip(4.2), w: 0.8, low: 1.05, top: 2.1 },
      ]
      k.at(0, 0, 0, 0, () => brickWall(k, [0, 0], [w, 0], top, rear))
      k.at(0, 0, 0.12, 0, () => doors(k, flip(1.7), 1.8, 0.02, 2.1, 2, [1]))
      eavesOn(k, [0, 0], [w, 0], top - 0.25, 0.3, pipe, '#6d5a4c')
    })
  })
}

const warm = coat('brick:#b8643f'),
  grey = '#a7acae'
/** Slated shelter for cars on brick piers, open to the mews. */
export function parkingShelter(k: Kit, site = plan.shelter, cover = plan.cover) {
  const { w, d, wall: t, posts, pier } = cover
  sited(k, site, () => {
    block(k, [0, t], [0, d], [-0.4, 2.62], warm)
    block(k, [w - t, w], [0, d], [-0.4, 2.62], warm)
    block(k, [t, w - t], [d - t, d], [-0.4, 2.62], warm)
    for (const u of posts) {
      const [a, b] = [Math.max(0.01, u - pier / 2), Math.min(w - 0.01, u + pier / 2)]
      block(k, [a, b], [0.02, 0.02 + pier], [-0.4, 2.6], warm)
    }
    k.box(w / 2, 2.55, -0.24, w, 0.26, 0.16, boards)
    ground(k, [[t, 0], [w - t, 0], [w - t, d - t], [t, d - t]], 'asphalt:#a3a19c', 0.012) // prettier-ignore
    k.box(w / 2, 2.7, -d / 2, w + 0.5, 0.05, d + 0.5, '#8f8371')
    for (const v of [-0.3, d + 0.3]) k.box(w / 2, 2.74, -v, w + 0.6, 0.16, 0.05, grey)
    for (const u of [-0.3, w + 0.3]) k.box(u, 2.74, -d / 2, 0.05, 0.16, d + 0.6, grey)
    roof(k, { u: [0, w], v: [0, d], along: 'u', eaves: 2.95, ridge: 5.2, ends: ['hip', 'hip'], hip: 2.6, over: 0.3, cover: slates, board: '#8f8371', gutter: '#7f8486' }) // prettier-ignore
    k.box(w / 2, 5.27, -d / 2, w - 5.4, 0.09, 0.24, '#50545a')
    // The survey shows a small raised vent in the middle of the ridge.
    k.box(w / 2, 5.45, -d / 2, 1.5, 0.55, 0.9, boards)
    roof(k, { u: [w / 2 - 0.75, w / 2 + 0.75], v: [d / 2 - 0.45, d / 2 + 0.45], along: 'u', eaves: 5.7, ridge: 6.05, ends: ['hip', 'hip'], hip: 0.45, over: 0.12, cover: slates, gutter: false }) // prettier-ignore
  })
}
