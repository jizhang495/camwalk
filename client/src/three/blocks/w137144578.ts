import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flat, on, roof, slope, wall, type Look } from '../regional/defrevilleParts'
import {
  glassGable,
  glassShade,
  gridWall,
  maroon,
  sited,
  slates,
  warm,
  yardLook,
  type Grid,
} from '../regional/napierParts'
import { mews } from '../regional/napierPlan'
import type { BuildingDetail } from './types'

// Midsummer Mews, a brick group of the 1980s round Tredgold Lane.
//
// Seen: https://www.geograph.org.uk/photo/744036 (30 March 2008), the south end with a glazed
// gable over a maroon window and the slate mansard behind it. https://www.geograph.org.uk/photo/4363319
// (11 February 2015), glazed gables over the eaves and a red arched doorway between pilasters.
// Measured: eaves, ridges and the flat top in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the number and places of windows on every side, and the exact place of the doorway.
const look: Look = { ...yardLook, red: warm }
const lead = '#6d7276',
  gutter = '#2a2725'
const eaves = 5.4,
  flatTop = 8.6

/** Two rows of windows, or one where `rows` says so. */
const lights = (
  at: number[],
  w = 1.35,
  rows: Vec2[] = [
    [0.85, 2.2],
    [3.35, 4.75],
  ]
): Grid[] => at.flatMap((x) => rows.map(([low, top]) => ({ x, w, low, top, cols: 2, rows: 1 }))) // prettier-ignore

/** Doorway with a round head between brick pilasters. */
function doorway(k: Kit, x: number) {
  const r = 0.62,
    y = 2.15
  k.box(x, y / 2, 0.0, 2 * r, y, 0.06, maroon)
  k.box(x, 1.05, 0.04, 0.9, 1.9, 0.04, glassShade)
  for (const u of [-0.46, 0, 0.46]) k.box(x + u, 1.05, 0.06, 0.07, 2.0, 0.05, maroon)
  k.box(x, 0.35, 0.06, 0.95, 0.4, 0.05, maroon)
  k.box(x, y, 0.06, 2 * r, 0.1, 0.07, maroon)
  const n = 12
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => (Math.PI * j) / n)
    k.tri([x, y, 0.03], [x + r * Math.cos(a), y + r * Math.sin(a), 0.03], [x + r * Math.cos(b), y + r * Math.sin(b), 0.03], glassShade) // prettier-ignore
    const m = (a + b) / 2
    k.box(x + (r + 0.14) * Math.cos(m), y + (r + 0.14) * Math.sin(m), 0.03, 0.22, 0.29, 0.1, warm.tint, 0, 0, m - Math.PI / 2) // prettier-ignore
  }
  k.box(x, y + r / 2, 0.05, 0.05, r, 0.05, maroon)
  for (const s of [-1, 1]) k.box(x + s * (r + 0.14), y / 2, 0.03, 0.29, y, 0.1, warm.tint)
}

function lane(k: Kit) {
  // West range beside Tredgold Lane: a low part with the doorway, then a taller one.
  wall(k, [0, 0], [3.9, 0], [[0, 2.35], [3.9, 3.05]], look, { lights: [{ x: 2.2, w: 1.1, low: 0.9, top: 2.0, panes: [2, 1], head: 'brick' }] }) // prettier-ignore
  gridWall(k, [3.9, 0], [9, 0], 4.9, look, [
    { x: 1.4, w: 1.2, low: 0.9, top: 2.2, cols: 2, rows: 1 },
    { x: 3.7, w: 1.2, low: 0.9, top: 2.2, cols: 2, rows: 1 },
    { x: 2.55, w: 1.5, low: 3.2, top: 4.3, cols: 3, rows: 1 },
  ])
  gridWall(
    k,
    [9, 0],
    [9, 6.6],
    4.9,
    look,
    [
      { x: 1.2, w: 1.2, low: 0.9, top: 2.2, cols: 2, rows: 1 },
      { x: 5.4, w: 1.2, low: 0.9, top: 2.2, cols: 2, rows: 1 },
      { x: 3.3, w: 2.0, low: 3.35, top: 4.35, cols: 3, rows: 1 },
    ],
    (w) => {
      doorway(k, 3.3)
      for (const x of [0.2, 2.1, 4.5, w - 0.2]) k.box(x, 1.45, 0.03, 0.36, 2.9, 0.1, warm.tint)
      k.box(w / 2, 3.0, 0.04, w, 0.2, 0.13, warm.tint)
    }
  )
  gridWall(k, [9, 6.6], [9, 14], 6.1, look, lights([1.4, 3.7, 6]), (w) => {
    glassGable(k, 3.7, 1.15, 6.0, 7.15, 1.35, slates)
    k.box(w / 2, 2.75, 0.02, w, 0.22, 0.06, warm.tint)
    k.rod(0.15, 0, 0.09, 0.15, 5.9, 0.09, 0.05, gutter, 6)
  })
  wall(k, [2.6, 6.6], [9, 6.6], [[0, 5], [6.4, 6.1]], look, { base: 3 }) // prettier-ignore
  wall(k, [3.9, 6.6], [3.9, 0], 4.9, look, { base: 2.7 })
  wall(k, [2.6, 14.1], [2.6, 6.6], 5, look, { lights: [{ x: 5.4, w: 1.2, low: 3.5, top: 4.5, panes: [2, 1], head: 'brick' }] }) // prettier-ignore
  wall(k, [0, 11.9], [0, 0], 2.35, look)
  wall(k, [2.6, 11.9], [0, 11.9], [[0, 2.82], [2.6, 2.35]], look) // prettier-ignore
  const low = (u: number) => 2.35 + 0.18 * u
  slope(k, [[-0.2, low(-0.2), 0.2], [-0.2, low(-0.2), -6.6], [3.9, low(3.9), -6.6], [3.9, low(3.9), 0.2]], slates) // prettier-ignore
  slope(k, [[-0.2, low(-0.2), -6.6], [-0.2, low(-0.2), -12.1], [2.6, low(2.6), -12.1], [2.6, low(2.6), -6.6]], slates) // prettier-ignore
  const paint = { cover: slates, board: '#4a2e28', gutter }
  roof(k, { ...paint, u: [3.9, 9], v: [0, 6.6], along: 'v', eaves: 4.9, ridge: 6, ends: ['hip', 'plain'], hip: 2.2 }) // prettier-ignore
  roof(k, { ...paint, u: [2.6, 9], v: [6.6, 15.4], along: 'v', eaves: [5, 6.1], ridge: 8.15, at: 6.5, ends: ['hip', 'plain'], hip: 1.1 }) // prettier-ignore
}

function mansard(k: Kit) {
  gridWall(k, [-5.5, 14], [2.6, 14], eaves, look, lights([1.4, 4, 6.6]), () => {
    glassGable(k, 4, 1.15, eaves - 0.05, 6.55, 1.25, slates)
  })
  gridWall(k, [9, 14], [16.6, 14], eaves, look, lights([1.5, 5.4]), () => {
    glassGable(k, 5.4, 1.15, eaves - 0.05, 6.55, 1.25, slates)
  })
  // South end, with its glazed gable over the window.
  gridWall(k, [16.6, 14], [16.6, 23.2], eaves, look, [
    { x: 2.7, w: 1.7, low: 3.05, top: 4.85, cols: 2, rows: 1 },
    { x: 6.9, w: 1.3, low: 3.35, top: 4.75, cols: 2, rows: 1 },
  ], () => {
    glassGable(k, 2.7, 1.5, eaves - 0.05, 6.75, 1.0, slates)
  }) // prettier-ignore
  gridWall(k, [16.6, 23.2], [4.65, 23.2], eaves, look, lights([1.6, 4.4, 7.2, 10]), () => {
    glassGable(k, 4.4, 1.15, eaves - 0.05, 6.55, 0.7, slates)
  })
  wall(k, [4.65, 23.2], [-5.5, 23.2], eaves, look, { base: 2.6 })
  wall(k, [-5.5, 14.2], [-5.5, 14], eaves, look)
  wall(k, [-5.5, 20.9], [-5.5, 14], eaves, look, { base: 4 })
  // Steep slates to a flat top.
  const e = eaves - 0.12,
    P = (u: number, v: number, y: number): [number, number, number] => [u, y, -v]
  const [a, b, c, d] = [P(-5.7, 13.78, e), P(16.85, 13.78, e), P(16.85, 23.42, e), P(-5.7, 23.42, e)]
  const [p, q, r, s] = [P(-3.9, 17.5, flatTop), P(15.3, 17.5, flatTop), P(15.3, 21.8, flatTop), P(-3.9, 21.8, flatTop)] // prettier-ignore
  slope(k, [a, b, q, p], slates)
  slope(k, [b, c, r, q], slates)
  slope(k, [c, d, s, r], slates)
  slope(k, [d, a, p, s], slates)
  slope(k, [p, q, r, s], flat(lead))
  for (const [m, n] of [[p, q], [q, r], [r, s], [s, p]]) k.rod(m[0], m[1] + 0.03, m[2], n[0], n[1] + 0.03, n[2], 0.08, lead, 6) // prettier-ignore
  const trim = (m: Vec2, n: Vec2) =>
    on(k, m, n, (w) => {
      k.box(w / 2, e + 0.02, 0.03, w, 0.11, 0.12, gutter)
      k.box(w / 2, e - 0.04, -0.1, w, 0.03, 0.26, '#4a2e28')
    })
  trim([-5.7, 13.78], [2.5, 13.78])
  trim([9.1, 13.78], [16.85, 13.78])
  trim([16.85, 13.78], [16.85, 23.42])
  trim([16.85, 23.42], [4.7, 23.42])
}

function northWing(k: Kit) {
  gridWall(k, [-11.9, 11.6], [-5.5, 11.6], 4.5, look, lights([1.6, 4.6], 1.3, [[0.85, 2.2], [3.1, 4.2]])) // prettier-ignore
  wall(k, [-5.5, 11.6], [-5.5, 14], 4.5, look)
  gridWall(k, [-11.9, 20.9], [-11.9, 11.6], 4.5, look, lights([1.8, 4.6, 7.4], 1.3, [[0.85, 2.2], [3.1, 4.2]])) // prettier-ignore
  gridWall(k, [-11.9, 25.4], [-11.9, 20.9], [[0, 5.6], [2.25, 8.2], [4.5, 5.6]], look, lights([2.25], 1.5, [[0.85, 2.2], [3.3, 4.7], [5.6, 6.6]])) // prettier-ignore
  wall(k, [-11.9, 20.9], [-5.5, 20.9], 5.6, look, { base: 4 })
  gridWall(k, [-5.5, 25.4], [-11.9, 25.4], 5.6, look, lights([1.6, 4.6]))
  wall(k, [-5.5, 20.9], [-5.5, 25.4], [[0, 5.6], [2.25, 8.2], [4.5, 5.6]], look, { base: 2.3 }) // prettier-ignore
  // Lean-to beside it.
  wall(k, [4.65, 25.4], [-5.5, 25.4], 2.45, look, {
    lights: [1.6, 4.4, 7.2].map((x) => ({ x, w: 1.2, low: 1, top: 2.05, panes: [2, 1] as [number, number], head: 'brick' as const })),
  }) // prettier-ignore
  wall(k, [4.65, 23.2], [4.65, 25.4], [[0, 3.45], [2.2, 2.45]], look) // prettier-ignore
  slope(k, [[-5.5, 2.36, -25.6], [4.8, 2.36, -25.6], [4.8, 3.45, -23.2], [-5.5, 3.45, -23.2]], slates) // prettier-ignore
  const paint = { cover: slates, board: '#4a2e28', gutter }
  roof(k, { ...paint, u: [-11.9, -5.5], v: [11.6, 20.9], along: 'v', eaves: 4.5, ridge: 6.2, ends: ['hip', 'plain'], hip: 2.6 }) // prettier-ignore
  roof(k, { ...paint, u: [-11.9, -5.42], v: [20.9, 25.4], along: 'u', eaves: 5.6, ridge: 8.2, ends: ['gable', 'plain'] }) // prettier-ignore
}

export default {
  id: mews.id,
  name: 'Midsummer Mews',
  view: [1142.4, -406.8, 1146.2, -415.8, 3.6],
  eaves,
  roofRise: flatTop - eaves,
  mass: (k) => {
    sited(k, mews, () => {
      lane(k)
      mansard(k)
      northWing(k)
    })
    return true
  },
} satisfies BuildingDetail
