import type { Kit } from '../kit'
import { gridWall } from '../regional/napierParts'
import {
  coat,
  cream,
  deck,
  dim,
  door,
  front,
  gutter,
  iron,
  onWall,
  panel,
  placed,
  railings,
  range,
  roof,
  slates,
  slope,
  wall,
  type Look,
  type Sash,
  type Vec2,
  stack,
} from '../regional/causewayParts'
import { buddhist, houseArea, planters, ramp } from '../regional/causewayPlan'
import { foliage, leafyShrub } from '../plants'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The Cambridge Buddhist Centre: 38 Newmarket Road, a house of about 1795 by William Wilkins the
// elder (Grade II, 1268375), and beside it the entrance to the former Barnwell or Festival Theatre
// of 1814 to 1816 (Grade II*), altered in about 1926. The theatre itself stands behind both.
//
// Seen: https://www.geograph.org.uk/photo/5364958 (21 April 2017), https://www.geograph.org.uk/photo/6442456
// (27 October 2018) and https://www.geograph.org.uk/photo/5941909 (28 May 2018), both fronts, the raised
// letters, planters and ramp; https://cambridge2000.com/cambridge2000/html/0009/P9202551.html and P9202552.html
// (20 September 2000), the doors with rays of glass, the balconies and the area rails;
// https://www.geograph.org.uk/photo/4469385 (21 March 2015) and https://www.geograph.org.uk/photo/8401511
// (21 August 2026), the brick rear with the slate mansard over the stage.
// The Kite Conservation Area Appraisal (draft of 26 November 2013) lists the sashes, French windows and corbelled eaves.
// Measured: all roofs in the Environment Agency survey of 11 December 2019.
// Estimates: the walls hidden between the parts, and their few windows.
const brick = coat('gault:#ab935f'),
  look: Look = { brick, red: coat('gault:#b7a273'), stone: cream, frame: '#eeece4' },
  rear: Look = { brick: coat('gault:#b59f78'), red: coat('gault:#ad9468'), stone: '#b9ae98', frame: cream }
const white = '#e9e8e2',
  render = coat('render:#e8e7e1'),
  blue = '#27409a',
  letters = '#2b3f7d'
const houseWide = 8.5,
  W = 13.8,
  hall = 6.3
const xs = [2.1, 4.55, 7.2]

function house(k: Kit) {
  const eaves = 9.05
  const ground: Sash[] = [xs[0], xs[1]].map((x) => ({ x, w: 1.22, low: 0.62, top: 2.84, cols: 3, rows: 2 }))
  const third: Sash[] = xs.map((x) => ({ x, w: 1.12, low: 7.42, top: 8.52, cols: 3, rows: 1 }))
  const tall = xs.map((x) => ({ x, w: 1.02, foot: 3.62, top: 6.25, deep: 0.13 }))
  const way = { x: xs[2], w: 1.12, foot: 0.12, top: 2.86 }
  front(k, [0, 0], [houseWide, 0], eaves, look, {
    sashes: [...ground, ...third],
    doors: [...tall, way],
    more: (w) => {
      for (const { x, w: wide, foot, top } of [...tall, way]) {
        k.box(x, top + 0.13, 0.008, wide + 0.12, 0.26, 0.03, look.red.tint)
        if (foot < 1) continue
        french(k, x, wide, foot, top)
        balcony(k, x, foot)
      }
      door(k, { x: way.x, w: way.w, foot: way.foot, top: 2.45, paint: blue, light: 0.4, style: 'six' })
      k.box(way.x, 0, 0.2, 1.3, 0.2, 0.42, 'stone:#a69c88')
      // Iron guards before the top windows.
      for (const x of xs) {
        for (const y of [7.55, 7.78]) k.box(x, y, 0.12, 1.5, 0.022, 0.022, iron)
        for (const s of [-0.72, 0.72]) k.box(x + s, 7.66, 0.07, 0.022, 0.28, 0.1, iron)
      }
      // Corbelled eaves: bricks on end under two courses.
      for (let i = 0; i < 48; i++)
        k.box(((i + 0.5) / 48) * w, eaves - 0.25, 0.05, 0.1, 0.09, 0.11, look.red.tint)
      k.box(w / 2, eaves - 0.15, 0.07, w + 0.1, 0.1, 0.16, brick.tint)
      k.box(w / 2, eaves - 0.36, 0.02, w, 0.07, 0.05, brick.tint)
      k.box(5.95, 3.75, 0.05, 0.16, 0.24, 0.1, '#d9d6cc')
      downpipe(k, 0.16, eaves - 0.3, 0, iron)
      // Area rails on a white kerb.
      const { from, to, out } = houseArea
      railings(k, [[from, 0], [from, out], [to, out], [to, 0]], { high: 1.05, curb: 'stone:#cfcabd' }) // prettier-ignore
    },
  })
  front(k, [houseWide, 0], [houseWide, 10.2], eaves, look, { base: 3 })
  front(k, [0, 10.2], [0, 0], eaves, look, {
    sashes: [{ x: 7.6, w: 0.9, low: 7.4, top: 8.5, cols: 3, rows: 1 }],
  })
  front(k, [houseWide, 10.2], [0, 10.2], eaves, look, {
    sashes: xs.slice(0, 2).flatMap((x) => [
      { x, w: 1.1, low: 4, top: 6, cols: 3, rows: 2 },
      { x, w: 1.1, low: 7.3, top: 8.5, cols: 3, rows: 1 },
      { x, w: 1.1, low: 0.9, top: 2.8, cols: 3, rows: 2 },
    ]),
  })
  roof(k, { u: [0, houseWide], v: [0, 10.2], along: 'v', eaves, ridge: 10.45, ends: ['hip', 'hip'], hip: 3.9, over: 0.18, cover: slates, board: '#8e8672', gutter: '#25304a' }) // prettier-ignore
  stack(k, { u: [0.02, 0.7], v: [2.7, 4.7], foot: 8.9, top: 11.6, brick: coat('gault:#8d7b57'), flare: 0.1, pots: 4, high: 0.55 }) // prettier-ignore
}

/** Two-leaved French window with a light over each leaf. */
function french(k: Kit, x: number, w: number, foot: number, top: number) {
  const h = top - foot,
    z = -0.12,
    y = foot + h / 2
  k.box(x, y, z, w, h, 0.02, 'glass:#354153')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.03), y, z + 0.03, 0.06, h, 0.08, cream)
  k.box(x, y, z + 0.032, 0.11, h, 0.07, cream)
  k.box(x, top - 0.03, z + 0.031, w - 0.04, 0.06, 0.08, cream)
  k.box(x, foot + 0.12, z + 0.03, w - 0.04, 0.24, 0.05, cream)
  k.box(x, top - 0.72, z + 0.036, w - 0.04, 0.09, 0.08, cream)
  for (const s of [-1, 1])
    for (const t of [0.36, 0.52]) k.box(x + s * w * 0.25, foot + h * t, z + 0.025, w * 0.4, 0.025, 0.04, cream)
}
/** Bowed iron balcony at the foot of a French window. */
function balcony(k: Kit, x: number, foot: number) {
  const half = 0.76,
    out = 0.38
  k.box(x, foot - 0.03, out / 2, 2 * half, 0.05, out, iron)
  k.box(x, foot - 0.11, 0.06, 2 * half - 0.1, 0.12, 0.16, 'stone:#cfc9ba')
  for (const y of [foot + 0.1, foot + 0.62, foot + 0.9]) {
    k.box(x, y, out, 2 * half, 0.028, 0.03, iron)
    for (const s of [-1, 1]) k.box(x + s * half, y, out / 2, 0.028, 0.03, out, iron)
  }
  const n = 13
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * 2 * half, foot + 0.45, out, 0.016, 0.9, 0.016, iron)
  for (const s of [-1, 1])
    for (const z of [0.12, 0.25]) k.box(x + s * half, foot + 0.45, z, 0.016, 0.9, 0.016, iron)
  // Hoops in the band under the rail.
  for (let i = 0; i < 6; i++) {
    const u = x + ((i + 0.5) / 6 - 0.5) * 2 * half
    for (let j = 0; j < 8; j++) {
      const t = (j / 8) * Math.PI * 2
      k.box(
        u + 0.095 * Math.cos(t),
        foot + 0.76 + 0.095 * Math.sin(t),
        out + 0.012,
        0.018,
        0.075,
        0.012,
        iron,
        0,
        0,
        t
      )
    }
  }
}

function theatreFront(k: Kit) {
  const wide = W - houseWide,
    way = { x: 2.62, w: 3.96, foot: 0.14, top: 2.42, deep: 0.36 },
    small = { x: 2.72, w: 1.68, foot: 4.42, top: 5.52, deep: 0.16 }
  wall(k, [houseWide, 0], [W, 0], hall, { brick: render, red: render, stone: white }, {
    base: -0.6,
    lights: [way, small].map(({ x, w, foot, top, deep }) => ({ x, w, low: foot, top, deep, panes: 'open' as const })),
    more: () => {
      // Window of small panes.
      const y = (small.foot + small.top) / 2,
        h = small.top - small.foot
      k.box(small.x, y, -0.13, small.w, h, 0.02, 'glass:#6b7a86')
      for (let i = 0; i <= 6; i++) k.box(small.x + (i / 6 - 0.5) * (small.w - 0.05), y, -0.1, i % 3 ? 0.03 : 0.06, h, 0.05, cream)
      for (let j = 0; j <= 3; j++) k.box(small.x, small.foot + 0.025 + (j / 3) * (h - 0.05), -0.099, small.w, j % 3 ? 0.03 : 0.06, 0.046, cream) // prettier-ignore
      k.box(small.x, small.foot - 0.04, 0.03, small.w + 0.16, 0.07, 0.16, '#d5d2c8')
      for (const s of [-1, 1]) sunburst(k, way.x + s * way.w * 0.247, way.w * 0.42, way.foot, way.top - 0.1)
      k.box(way.x, 1.25, -0.28, 0.42, 2.3, 0.08, blue)
      for (const s of [-1, 1]) k.box(way.x + s * (way.w / 2 - 0.09), 1.25, -0.28, 0.18, 2.3, 0.08, blue)
      k.box(way.x, way.top - 0.05, -0.28, way.w, 0.1, 0.1, dim(blue, 0.85))
      k.box(way.x, 0.02, 0.2, way.w + 0.5, 0.24, 0.5, 'stone:#8d7f72')
      // Raised letters, as in all pictures from 2013 to 2018.
      k.sign(1.86, 3.63, 0.06, 1.72, 0.32, 'CAMBRIDGE', 'transparent', '#c98b3c', 0, { font: 'Arial,Helvetica,sans-serif', weight: 400, height: 0.92, border: false }) // prettier-ignore
      k.sign(2.62, 3.13, 0.07, 3.95, 0.62, 'buddhist centre', 'transparent', letters, 0, { font: 'Arial,Helvetica,sans-serif', weight: 700, height: 0.86, border: false, raised: true }) // prettier-ignore
      k.sign(2.66, 2.74, 0.045, 3.3, 0.13, 'BUDDHISM   MEDITATION   YOGA   TAI CHI   MINDFULNESS', 'transparent', letters, 0, { font: 'Arial,Helvetica,sans-serif', weight: 600, height: 0.8, border: false }) // prettier-ignore
      // Notice case beside the doors.
      k.box(wide - 0.42, 1.72, 0.05, 0.58, 0.86, 0.09, blue)
      k.box(wide - 0.42, 1.72, 0.1, 0.46, 0.72, 0.01, '#c9d3da')
      k.box(wide - 0.42, 1.68, 0.108, 0.3, 0.42, 0.006, '#8fa889')
    },
  }) // prettier-ignore
  k.box((houseWide + W) / 2, hall + 0.02, 0.1, wide + 0.02, 0.05, 0.26, '#cfcec7')
  onWall(k, [W, 0], [13, 16.3], (w) => {
    panel(k, 0, 0.4, -0.6, hall, 0, render)
    panel(k, 0.4, w, -0.6, 3.6, 0, coat('painted:#dcdad2'))
    panel(k, 0.4, 10.2, 3.6, 5.95, 0, rear.brick)
  })
  onWall(k, [13.3, 10.2], [houseWide, 10.2], (w) => panel(k, 0, w, 3, 5.95, 0, rear.brick))
  // Back of the tall front over the flat roof behind it.
  onWall(k, [W, 0.3], [houseWide, 0.3], (w) => panel(k, 0, w, 5.7, hall, 0, render))
  onWall(k, [W, 0], [W - 0.02, 0.4], (w) => panel(k, 0, w, 5.9, hall, 0.004, render))
  deck(k, [[houseWide, 0.25], [W - 0.02, 0.25], [13.3, 10.2], [houseWide, 10.2]], 5.9, 'matte:#77797a') // prettier-ignore
  for (const [a, b] of [
    [[W - 0.02, 0.4], [13.3, 10.2]],
    [[13.3, 10.2], [houseWide, 10.2]],
  ] as [Vec2, Vec2][])
    onWall(k, a, b, (w) => k.box(w / 2, 5.95, -0.1, w, 0.09, 0.26, '#7d8183')) // prettier-ignore
}

/** A pair of doors whose glass is cut by rays from the top of the meeting stile. */
function sunburst(k: Kit, x: number, w: number, foot: number, top: number) {
  const z = -0.25,
    h = top - foot,
    leaf = w / 2
  for (const s of [-1, 1]) {
    const u = x + (s * leaf) / 2,
      glass = leaf - 0.26,
      [low, high] = [foot + 0.3, top - 0.14]
    k.box(u, foot + h / 2, z - 0.02, leaf - 0.012, h, 0.05, blue)
    k.box(u, (low + high) / 2, z + 0.008, glass, high - low, 0.012, 'glass:#2b3138')
    // Rays start near the meeting stile and spread to the foot and the outer edge.
    const from: Vec2 = [u - (s * glass) / 2, high]
    for (const [a, b] of [
      [0.2, 0],
      [0.52, 0],
      [0.86, 0],
      [1, 0.32],
      [1, 0.62],
    ] as const) {
      // prettier-ignore
      const to: Vec2 = [from[0] + s * glass * a, low + (high - low) * b]
      const [dx, dy] = [to[0] - from[0], to[1] - from[1]]
      k.box((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, z + 0.02, Math.hypot(dx, dy), 0.045, 0.016, blue, 0, 0, Math.atan2(dy, dx)) // prettier-ignore
    }
    k.cyl(from[0], from[1], z + 0.022, 0.15, 0.15, 0.02, blue, 14, Math.PI / 2)
    k.box(x + s * 0.07, foot + h * 0.47, z + 0.035, 0.035, 0.34, 0.03, 'metal:#c0a157')
    k.box(u, foot + 0.12, z + 0.01, glass, 0.14, 0.01, dim(blue, 0.8))
  }
}

function theatre(k: Kit) {
  // Low flat rooms between the house and the auditorium.
  wall(k, [5.2, 16.8], [5.8, 10.2], 3.1, rear, { lights: [{ x: 3.2, w: 1.2, low: 1, top: 2.2, panes: [2, 1], head: 'brick' }] }) // prettier-ignore
  wall(k, [11.25, 17.3], [10.2, 17.2], 3.1, rear)
  wall(k, [10.2, 17.2], [5.2, 16.8], 3.1, rear)
  deck(k, [[5.8, 10.2], [13.3, 10.2], [13, 16.3], [11.25, 17.3], [10.2, 17.2], [5.2, 16.8]], 3.02, 'matte:#6f7170') // prettier-ignore
  for (const [a, b] of [[[5.2, 16.8], [5.8, 10.2]], [[10.2, 17.2], [5.2, 16.8]]] as [Vec2, Vec2][]) onWall(k, a, b, (w) => k.box(w / 2, 3.1, -0.1, w, 0.09, 0.26, '#7d8183')) // prettier-ignore
  // Auditorium under one slate roof with its ridge running back from the road.
  const [l, r] = [11.2, 28.9],
    [near, far] = [16.2, 29.6],
    low = 7
  const gable: Vec2[] = [[0, low], [8.85, 10.5], [17.7, low]] // prettier-ignore
  wall(k, [l, near], [r, near], gable, rear)
  wall(k, [r, near], [r, far], low, rear, { lights: [3, 7, 11].map((x) => ({ x, w: 1, low: 4.4, top: 5.6, panes: [2, 1] as [number, number], head: 'brick' as const })) }) // prettier-ignore
  wall(k, [l, far], [l, near], low, rear)
  wall(k, [r, far], [l, far], gable, rear, { base: 3 })
  roof(k, { u: [l, r], v: [near, far], along: 'v', eaves: low, ridge: 10.5, ends: ['gable', 'plain'], verge: 0.1, over: 0.16, cover: slates, board: '#7d7568', gutter }) // prettier-ignore
  // Lean-to along Wellington Street.
  wall(k, [9.25, 29.7], [8.72, 21.35], 1.9, rear)
  wall(k, [8.72, 21.35], [l, 21.1], [[0, 1.9], [2.5, 3.6]], rear) // prettier-ignore
  slope(k, [[8.62, 1.85, -21.2], [l, 3.7, -21], [l, 3.7, -29.65], [9.15, 1.85, -29.65]], slates) // prettier-ignore
  stage(k)
}

/** The stage block: brick walls, a steep slate mansard with a flat top, and lean-tos on both sides. */
function stage(k: Kit) {
  const [u0, u1, v0, v1] = [13.5, 27.5, 29.6, 39.2],
    foot = 5.1,
    top = 9.05,
    t = 1.35
  const P = (u: number, v: number, y: number): [number, number, number] => [u, y, -v]
  wall(k, [u1, v1], [u0, v1], foot, rear)
  wall(k, [u0, v1], [u0, v0], foot, rear, { base: 3 })
  wall(k, [u1, v0], [u1, v1], foot, rear, { base: 3 })
  const steep = coat('slate:#5f646b')
  slope(k, [P(u1 + 0.12, v1 + 0.12, foot), P(u0 - 0.12, v1 + 0.12, foot), P(u0 + t, v1 - t, top), P(u1 - t, v1 - t, top)], steep) // prettier-ignore
  slope(
    k,
    [
      P(u0 - 0.12, v1 + 0.12, foot),
      P(u0 - 0.12, v0 - 1.2, foot),
      P(u0 + t, v0 - 1.2, top),
      P(u0 + t, v1 - t, top),
    ],
    steep
  )
  slope(
    k,
    [
      P(u1 + 0.12, v0 - 1.2, foot),
      P(u1 + 0.12, v1 + 0.12, foot),
      P(u1 - t, v1 - t, top),
      P(u1 - t, v0 - 1.2, top),
    ],
    steep
  )
  deck(k, [[u0 + t, v0 - 1.2], [u1 - t, v0 - 1.2], [u1 - t, v1 - t], [u0 + t, v1 - t]], top, 'matte:#6f7376') // prettier-ignore
  wall(k, [u0 + t, v0 - 1.2], [u1 - t, v0 - 1.2], top, rear, { base: 7 })
  for (const [
    a,
    b,
  ] of [[[u0 + t, v1 - t], [u0 + t, v0 - 1.2]], [[u1 - t, v0 - 1.2], [u1 - t, v1 - t]], [[u1 - t, v1 - t], [u0 + t, v1 - t]]] as [Vec2, Vec2][]) // prettier-ignore
    onWall(k, a, b, (w) => k.box(w / 2, top, 0, w, 0.12, 0.14, '#4d5256'))
  for (const [a, b, c] of [
    [u0, 9.35, 1],
    [u1, 32.4, -1],
  ] as const) {
    const [l, r] = [Math.min(a, b), Math.max(a, b)],
      n0 = c > 0 ? 29.6 : 30,
      [yl, yr] = c > 0 ? [3.5, 4.95] : [4.95, 3.4]
    slope(k, [P(l - (c > 0 ? 0.12 : 0), n0, yl), P(r + (c > 0 ? 0 : 0.12), n0, yr), P(r + (c > 0 ? 0 : 0.12), v1, yr), P(l - (c > 0 ? 0.12 : 0), v1, yl)], slates) // prettier-ignore
    wall(k, [r, v1], [c > 0 ? 9.8 : l, v1], [[0, yr], [r - l, yl]], rear) // prettier-ignore
    wall(k, [l, n0], [r, n0], [[0, yl], [r - l, yr]], rear, { base: -0.3 }) // prettier-ignore
    if (c > 0) wall(k, [9.8, v1], [b, n0], 3.5, rear)
    else
      gridWall(k, [b, n0], [b, v1], 3.4, { ...rear, frame: '#4a4f52' }, [2.4, 6.4].map((x) => ({ x, w: 1.2, low: 1.1, top: 2.4, cols: 2, rows: 2 }))) // prettier-ignore
  }
}

/** Blue glazed pots with small shrubs at the doors, and the brick walls and rails of the ramp. */
function forecourt(k: Kit) {
  for (const [i, [u, v]] of planters.entries())
    k.at(u, 0, -v, 0.1 * i, () => {
      k.box(0, 0.27, 0, 0.5, 0.56, 0.5, '#1c2a58')
      k.box(0, 0.55, 0, 0.56, 0.07, 0.56, '#24356c')
      k.box(0, 0.575, 0, 0.44, 0.04, 0.44, '#4a3a2c')
      leafyShrub(k, [0, 0.5, 0], 0.75 + (i % 3) * 0.14, 0.62, foliage(['#5f7f49', '#6e8b4f', '#57763f'][i % 3]), { seed: i + 2 }) // prettier-ignore
    })
  const { from, to, out, high } = ramp
  for (const [i, u] of [from, to].entries()) {
    const n = 4
    for (let j = 0; j < n; j++) {
      const v = -0.15 - ((j + 0.5) / n) * (out - 0.15)
      k.box(u, high / 2 - 0.15, -v, 0.23, high + 0.3, (out - 0.15) / n + 0.01, 'gault:#d0b68a')
      k.box(u, high + 0.03, -v, 0.3, 0.07, (out - 0.15) / n + 0.01, '#c4beb0')
    }
    if (i) railings(k, [[u, 0.2], [u, out - 0.2]], { foot: high, high: 0.72, spears: false }) // prettier-ignore
    else railings(k, [[u, 0.2], [u, out * 0.55]], { foot: high, high: 0.85, spears: false }) // prettier-ignore
  }
}

export default {
  id: buddhist.id,
  name: 'Cambridge Buddhist Centre',
  view: [1170.4, -473.4, 1172.4, -458.6, 4],
  eaves: 9.05,
  roofRise: 1.4,
  mass: (k) => {
    placed(k, buddhist, () => {
      house(k)
      theatreFront(k)
      theatre(k)
      forecourt(k)
    })
    return true
  },
} satisfies BuildingDetail
