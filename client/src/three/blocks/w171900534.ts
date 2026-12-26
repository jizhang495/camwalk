import type { Kit } from '../kit'
import {
  coat,
  cream,
  door,
  dormer,
  endWall,
  front,
  iron,
  panel,
  parapet,
  placed,
  range,
  sectionRoof,
  slates,
  sooty,
  sootyLook,
  type Look,
  type Sash,
  type Vec2,
  stack,
} from '../regional/causewayParts'
import { mansion, porch } from '../regional/causewayPlan'
import { climber } from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 73 Maids' Causeway, a house of the early nineteenth century behind a forecourt, listed Grade II (1126167).
//
// Seen: https://cambridge2000.com/cambridge2000/html/0005/P5140904.html (14 May 2000), the front with its porch,
// fanlight, wisteria, the stucco bands and four small windows in gaps of the parapet;
// https://www.geograph.org.uk/photo/5704508 (11 November 2017), the whole front with its three stacks;
// https://www.geograph.org.uk/photo/5630869 (30 June 2017) and https://www.geograph.org.uk/photo/6456387 (26 April 2020), the porch.
// Measured: parapet and ridge in the Environment Agency survey of 11 December 2019.
// Estimates: the exact spacing of the sashes, both sides and the rear.
const W = 18.4,
  top = 8.45
const xs = [2.35, 6.35, 10.35, 13.55, 15.35]
const lights: Vec2 = [3, 2]
const six = (x: number, low: number, high: number, w = 1.18): Sash => ({ x, w, low, top: high, cols: lights[0], rows: lights[1] }) // prettier-ignore
const lunettes = [2.95, 6.75, 11.35, 15.1]
const look: Look = { ...sootyLook, brick: coat('gault:#7f6f53') }

function facade(k: Kit) {
  const { x, half, out } = porch
  const opening = { x, w: 2.9, foot: 0.3, top: 3.35, rise: 0.72, deep: 0.35 }
  front(k, [0, 0], [W, 0], 7.75, look, {
    sashes: [
      ...xs.map((u) => six(u, 4.35, 6.3)),
      ...[xs[0], xs[1], xs[3], xs[4]].map((u) => six(u, 0.95, 3.02, 1.25)),
    ],
    doors: [opening],
    more: (w) => {
      // Stucco bands and the parapet with its four gaps.
      k.box(w / 2, 7.12, 0.04, w, 0.24, 0.12, 'stone:#b7a98d')
      k.box(w / 2, 7.27, 0.06, w, 0.06, 0.18, 'stone:#c4b79c')
      k.box((x + half + 0.2 + w) / 2, 3.98, 0.02, w - x - half - 0.2, 0.14, 0.07, 'stone:#c0b6a2')
      let from = 0
      for (const u of [...lunettes, W + 0.6]) {
        const to = u - 0.6
        k.at(from, 0, 0, 0, () => {
          panel(k, 0, to - from, 7.75, top, 0, look.brick)
          parapet(k, to - from, 7.5, top, look.brick, 'stone:#a99d86')
        })
        from = u + 0.6
      }
      for (const u of lunettes) {
        for (const s of [-1, 1]) k.box(u + s * 0.6, 8.1, -0.13, 0.02, 0.7, 0.26, look.brick.tint)
        // Thin iron guard before each window.
        for (const y of [7.85, 8.25]) k.box(u, y, -0.02, 1.2, 0.02, 0.02, cream)
        for (let i = 1; i < 8; i++) k.box(u + (i / 8 - 0.5) * 1.2, 8.03, -0.02, 0.016, 0.42, 0.016, cream)
      }
      // White rainwater head and pipe over the porch.
      k.cyl(9.3, 5.35, 0.09, 0.045, 0.045, 2.5, cream, 8)
      k.box(9.3, 6.65, 0.1, 0.2, 0.22, 0.18, cream)
      k.rod(9.3, 6.75, 0.1, 8.9, 7.05, 0.06, 0.04, cream, 6)
      entrance(k, opening.w)
      // Tuscan porch.
      const high = 3.28
      for (const s of [-1, 1]) {
        const u = x + s * (half - 0.28),
          z = out - 0.28
        k.box(u, 0.1, z, 0.52, 0.62, 0.52, 'stone:#a79d8c')
        k.cyl(u, 0.47, z, 0.25, 0.27, 0.12, cream, 14)
        k.cyl(u, (0.5 + high) / 2, z, 0.185, 0.22, high - 0.5, cream, 14)
        k.cyl(u, high - 0.06, z, 0.26, 0.2, 0.12, cream, 14)
        k.box(u, high + 0.05, z, 0.54, 0.12, 0.54, cream)
        k.box(u, (0.3 + high) / 2 + 0.1, 0.05, 0.34, high - 0.1, 0.1, cream)
      }
      k.box(x, high + 0.3, out / 2, 2 * half - 0.05, 0.4, out - 0.05, cream)
      k.box(x, high + 0.56, out / 2 + 0.05, 2 * half + 0.22, 0.12, out + 0.18, '#f3f1e9')
      k.box(x, high + 0.66, out / 2 + 0.02, 2 * half + 0.1, 0.09, out + 0.08, '#989c9c')
      for (const i of [0, 1]) k.box(x, 0.05 + 0.15 * (1 - i), (out + 0.15 + i * 0.32) / 2, 2 * half + 0.1 + i * 0.4, 0.15 + 0.01 * i, out + 0.15 + i * 0.32, 'stone:#a59b8a') // prettier-ignore
      wisteria(k)
      downpipe(k, 12.62, 7, 0.1, iron)
    },
  })
}

/** Panelled door between side lights and four pilasters, under a wide fanlight. */
function entrance(k: Kit, w: number) {
  const { x } = porch,
    spring = 2.62,
    z = -0.32
  k.box(x, spring / 2 + 0.1, z - 0.02, w, spring + 0.1, 0.04, cream)
  door(k, { x, w: 1.08, foot: 0.3, top: spring - 0.12, paint: '#e9e7df', style: 'glazed', z: z + 0.05 })
  for (const s of [-1, 1]) {
    k.box(x + s * 0.99, 1.75, z + 0.03, 0.36, 1.2, 0.03, 'glass:#3d4852')
    for (const y of [1.45, 1.75, 2.05]) k.box(x + s * 0.99, y, z + 0.05, 0.36, 0.025, 0.02, cream)
    k.box(x + s * 0.99, 0.7, z + 0.04, 0.34, 0.6, 0.04, '#e2dfd5')
    for (const u of [0.67, 1.32]) {
      k.box(x + s * u, 1.42, z + 0.09, 0.19, 2.2, 0.1, '#f3f1e9')
      k.box(x + s * u, 0.4, z + 0.1, 0.25, 0.2, 0.14, '#f3f1e9')
      k.box(x + s * u, 2.46, z + 0.1, 0.27, 0.12, 0.16, '#f3f1e9')
      for (const v of [-1, 1])
        k.cyl(x + s * u + v * 0.11, 2.42, z + 0.12, 0.05, 0.05, 0.14, '#f3f1e9', 8, Math.PI / 2)
    }
  }
  k.box(x, spring - 0.03, z + 0.12, w, 0.15, 0.2, '#f3f1e9')
  // The light over them: glass, a white rim and curved bars.
  const a = w / 2 - 0.03,
    b = 0.7,
    n = 18
  const at = (t: number, by: number): Vec2 => [x + a * by * Math.cos(t), spring + 0.04 + b * by * Math.sin(t)]
  for (let i = 0; i < n; i++) {
    const [p, q] = [i, i + 1].map((j) => Math.PI * (1 - j / n))
    k.tri([x, spring, z + 0.04], [...at(q, 1), z + 0.04], [...at(p, 1), z + 0.04], 'glass:#4a565f')
    for (const [r0, r1] of [
      [0.92, 1],
      [0.5, 0.55],
    ]) {
      const [e, f, g, h] = [at(p, r0), at(q, r0), at(q, r1), at(p, r1)].map((m): [number, number, number] => [...m, z + 0.07]) // prettier-ignore
      k.tri(e, f, g, cream)
      k.tri(e, g, h, cream)
    }
  }
  for (let i = 1; i < 9; i++) {
    const t = (Math.PI * i) / 9,
      [p, q] = [at(t, 0.52), at(t, 0.95)]
    k.rod(p[0], p[1], z + 0.07, q[0], q[1], z + 0.07, 0.012, cream, 4)
  }
}

function wisteria(k: Kit) {
  const leaves = ['#6f8a45', '#7e9850', '#5d7a3b', '#8aa05a']
  k.rod(4.35, 0, 0.12, 4.2, 3.1, 0.12, 0.05, '#6b5b49', 6)
  climber(k, [[0.4, 3.75], [3, 3.6], [5.2, 3.9], [7.6, 3.75]], 0.75, 170, leaves, 0.26, 0.08) // prettier-ignore
  climber(k, [[4.3, 0.4], [4.4, 2], [4.3, 3.4]], 1.15, 120, leaves, 0.27, 0.08) // prettier-ignore
}

function rest(k: Kit) {
  const D = 11.4,
    line: Vec2[] = [[0.28, 7.6], [5.75, 11.45], [D, 7.6]] // prettier-ignore
  const plain: Look = { ...look, brick: coat('gault:#94835f') }
  sectionRoof(k, [0, W], line, slates)
  const side: Vec2[] = [[0, 7.75], ...line.map(([v, y]): Vec2 => [v, y + 0.05])] // prettier-ignore
  endWall(k, 0, -1, side, plain, -0.6, [
    six(3.2, 4.35, 6.1, 1.05),
    six(8.4, 4.35, 6.1, 1.05),
    six(8.4, 1, 2.9, 1.1),
  ])
  endWall(k, W, 1, side, plain, -0.6, [
    six(3.4, 4.35, 6.1, 1.05),
    six(7.6, 4.35, 6.1, 1.05),
    six(3.4, 1, 2.9, 1.1),
  ])
  // Coping of the front parapet returns along the gables.
  front(k, [W, D], [0, D], 7.6, plain, {
    sashes: [1.8, 5.2, 9.2, 12.6, 16].flatMap((x) => [six(x, 4.35, 6.1, 1.05), six(x, 1, 2.9, 1.1)]),
    more: (w) => k.box(w / 2, 7.52, 0.12, w, 0.11, 0.14, '#24282a'),
  })
  range(k, { u: [0, 10.9], v: [D, 13.4], look: plain, eaves: [4.2, 3.1], ridge: 4.25, at: D + 0.1, over: [0, 0.18], ends: ['plain', 'plain'], skip: ['front'], sashes: { back: [{ x: 2.5, w: 1.2, low: 1, top: 2.2, cols: 2, rows: 2 }, { x: 7.5, w: 1.2, low: 1, top: 2.2, cols: 2, rows: 2 }] } }) // prettier-ignore
  for (const u of lunettes) dormer(k, u, 0.42, 7.72, { w: 1.12, h: 1.05, deep: 1.5, casement: true })
  const paint = { brick: sooty, flare: 0.12, high: 0.45, tint: '#b99a72' }
  stack(k, { ...paint, u: [0.05, 0.85], v: [2.6, 4.6], foot: 8.2, top: 11.6, pots: 5 })
  stack(k, { ...paint, u: [8.75, 9.55], v: [5.1, 6.4], foot: 10, top: 13.4, pots: 3 })
  stack(k, { ...paint, u: [W - 0.85, W - 0.05], v: [2.8, 4.8], foot: 8.2, top: 11.8, pots: 5 })
}

export default {
  id: mansion.id,
  name: "73 Maids' Causeway",
  view: [978.6, -459.4, 980.8, -475, 4.5],
  eaves: top,
  roofRise: 3,
  mass: (k) => {
    placed(k, mansion, () => {
      facade(k)
      rest(k)
    })
    return true
  },
} satisfies BuildingDetail
