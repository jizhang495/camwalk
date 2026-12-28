import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafCard, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import { backPavement } from './pavementBacks'
import { ring, course } from './newCourtStone'
import { level } from './newnhamFawcett'
import { broadTree } from './castleEndTrees'
import { aged, brick, dress, face, iron, quad } from './ridleyEast'
import { board, cornerPier, gate, gatePiers, gravelled, hedges, leaves, lowWall, lowWalls, paved, pierTop, plateAt, shrubs, thicket, trees, yews } from './ridleyEastPlan' // prettier-ignore

// Front boundary of Ridley Hall: low walls, clipped yew, the listed gate
// piers of Charles Luck with their scrolled iron gates, the gravel beside the
// drive and the shrubs at the foot of the range.
// https://www.geograph.org.uk/photo/4055250 (28 May 2014, piers and gates)
// https://www.geograph.org.uk/photo/787416 (14 April 2008, gates from the road)
// https://www.geograph.org.uk/photo/6451583 (23 April 2020, wall and hedge)
// https://www.geograph.org.uk/photo/5943049 (16 October 2018, corner of Newnham Walk)
// https://www.geograph.org.uk/photo/5525556 (20 May 2017, avenue gate and wall)
// https://www.geograph.org.uk/photo/4055317 (28 May 2014, avenue entrance from the east)
const wallBrick = 'brick:#d5ab93',
  gravel = 'aggregate:#b3a184',
  soil = 'aggregate:#6d5441'

function lowRun(k: Kit, a: Vec2, b: Vec2, avenue: boolean) {
  const w = length(a, b),
    bays = Math.max(1, Math.round(w / 3)),
    step = w / bays,
    { height: h, depth } = lowWall
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < bays; i++) {
      const x = (i + 0.5) * step
      k.box(x, h / 2 - 0.2, 0, step, h + 0.24, depth, avenue ? 'brick:#969e93:#725f4e:0.85' : wallBrick)
      k.box(x, 0.12, 0, step, 0.3, depth + 0.08, avenue ? 'brick:#687e75:#554c3d:0.8' : wallBrick)
      if (!avenue) k.box(x, h - 0.03, 0, step - 0.01, 0.13, depth + 0.1, dress)
    }
    if (!avenue) return
    // Moss on the sloping shoulders of the shaded Sidgwick Avenue wall.
    const stones = Math.round(w / 1.25)
    const caps = ['stone:#7b875f', 'stone:#8e9279', 'stone:#777c65', 'stone:#848c6e']
    for (let i = 0; i < stones; i++)
      course(
        k,
        [
          [(i * w) / stones, 0],
          [((i + 1) * w) / stones - 0.005, 0],
        ],
        [
          [0.21, h - 0.1],
          [0.21, h - 0.055],
          [0.14, h + 0.035],
          [-0.14, h + 0.035],
          [-0.21, h - 0.055],
          [-0.21, h - 0.1],
        ],
        caps[i % caps.length]
      )
  })
}

/** A clipped hedge: a leafy core with single leaves standing out of every side. */
function hedge(k: Kit, a: Vec2, b: Vec2, h: number, depth: number, seed: number, tint = '#3f5a2e') {
  const w = length(a, b),
    bays = Math.max(1, Math.round(w / 2.6)),
    step = w / bays,
    r = rng(seed),
    { core, tints, light = 1 } = foliage(tint)
  const leaf = (at: (across: number, up: number) => [number, number, number]) => {
    const t = tints[Math.floor(r(tints.length))]
    leafCard(k, at, t, [0.65 * light, 1.05 * light])
  }
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < bays; i++) {
      const m = (i + 0.5) * step
      rigid(k, k.ground(m, 0), () => {
        k.box(m, h / 2 - 0.1, 0, step + 0.02, h + 0.1, depth, core)
        for (const s of [-1, 1])
          for (let j = 0; j < step * h * 7; j++) {
            const x = m + (r() - 0.5) * step,
              y = 0.05 + r(h - 0.35),
              t = (r() - 0.5) * 2.2,
              l = 0.22 + r(0.14)
            leaf((u, v) => [
              x + u * l * 0.42 * Math.cos(t) + v * l * Math.sin(t),
              y - u * l * 0.42 * Math.sin(t) + v * l * Math.cos(t),
              s * (depth / 2 + 0.01 + 0.09 * v),
            ])
          }
        for (let j = 0; j < step * depth * 10; j++) {
          const x = m + (r() - 0.5) * step,
            z = (r() - 0.5) * depth,
            t = r(6.283),
            l = 0.2 + r(0.12)
          leaf((u, v) => [
            x + u * l * 0.42 * Math.cos(t) + v * l * 0.8 * Math.sin(t),
            h - 0.06 + 0.13 * v,
            z - u * l * 0.42 * Math.sin(t) + v * l * 0.8 * Math.cos(t),
          ])
        }
      })
    }
  })
}

/** Square of brick with its corners cut off by `cut`, from its front left corner round to the east. */
const eight = (h: number, cut: number): Vec2[] => {
  const n = h - cut
  return [
    [-n, h],
    [n, h],
    [h, n],
    [h, -n],
    [n, -h],
    [-n, -h],
    [-h, -n],
    [-h, n],
  ]
}
/** One stage of a shaft. The cut corners are of stone where it has stone blocks, as wide as `block`. */
function stage(k: Kit, h: number, cut: number, low: number, high: number, tint = face, block = 0) {
  const plan = eight(h, cut)
  plan.forEach(([x, z], i) => {
    const [u, w] = plan[(i + 1) % 8],
      long = Math.hypot(u - x, w - z),
      part = (from: number, to: number, paint: string) => {
        const p = (t: number, y: number): [number, number, number] => [x + (u - x) * t, y, z + (w - z) * t]
        const uv = (t: number, y: number): Vec2 => [i * 0.63 + t * long, y]
        quad(k, p(from, low), p(to, low), p(to, high), p(from, high), paint, [
          uv(from, low),
          uv(to, low),
          uv(to, high),
          uv(from, high),
        ])
      }
    if (!block) return part(0, 1, tint)
    if (i % 2) return part(0, 1, dress)
    const t = block / long
    part(0, t, dress)
    part(t, 1 - t, tint)
    part(1 - t, 1, dress)
  })
}
const corners = [0, 1, 2, 3].map((i) => Math.PI / 4 + (i * Math.PI) / 2)

/** Gate pier: a moulded foot, and a square shaft that stone blocks turn into an octagon under a ribbed ogee cap. */
function pier(k: Kit, [x, z]: Vec2, turn: number, high = pierTop) {
  const h = gate.pier / 2,
    wide = h * 0.586,
    top = high - 1.18
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, turn, () => {
      k.box(0, 0.16, 0, 2 * h + 0.16, 0.76, 2 * h + 0.16, brick)
      course(
        k,
        ring(0, 0, h, 4),
        [
          [0.08, 0.53],
          [0.09, 0.62],
          [0.14, 0.64],
          [0.14, 0.68],
          [0.05, 0.71],
          [0.04, 0.75],
          [0, 0.77],
        ],
        aged,
        { closed: true }
      )
      stage(k, h, 0.002, 0.76, 1.62)
      stage(k, h, 0.07, 1.62, 1.84, face, 0.17)
      stage(k, h, 0.09, 1.84, 1.98)
      stage(k, h, 0.13, 1.98, 2.32, face, 0.17)
      stage(k, h, wide, 2.32, top + 0.04)
      // Broach stops below and stepped mouldings above on the cut corners.
      for (const t of corners) {
        const p = (d: number, a: number, y: number): [number, number, number] => [
          d * Math.sin(t) + a * Math.cos(t),
          y,
          d * Math.cos(t) - a * Math.sin(t),
        ]
        const d = Math.SQRT2 * h - 0.05,
          tip = p(d - 0.002, 0, 1.79)
        k.tri(p(d, -0.05, 1.622), p(d + 0.05, 0, 1.622), tip, dress)
        k.tri(p(d + 0.05, 0, 1.622), p(d, 0.05, 1.622), tip, dress)
        for (const [i, y] of [2.05, 2.15, 2.26].entries()) {
          const reach = Math.SQRT2 * h - 0.09 + i * 0.012
          k.box(reach * Math.sin(t), y, reach * Math.cos(t), 0.2 + i * 0.035, 0.05, 0.06, dress, 0, t)
        }
      }
      course(
        k,
        eight(h, wide),
        [
          [0, top],
          [0.07, top + 0.06],
          [0.08, top + 0.12],
          [0.02, top + 0.17],
          [0.03, top + 0.27],
          [-0.02, top + 0.29],
          [0, top + 0.36],
          [-0.03, top + 0.46],
          [-0.13, top + 0.58],
          [-0.24, top + 0.68],
          [-0.3, top + 0.8],
          [-0.31, top + 0.86],
        ],
        aged,
        { closed: true, shade: [0.7, 0.9, 1, 0.85, 0.95, 0.8, 1, 1, 0.95, 0.9, 0.85, 0.9] }
      )
      const plan = eight(h, wide)
      plan.forEach(([a, b], i) => {
        const [c, d] = plan[(i + 1) % 8],
          yaw = Math.atan2((a + c) / 2, (b + d) / 2),
          far = h + 0.045
        // Small battlements at the foot of the dome.
        for (let j = 0; j < 4; j++) {
          const u = (j - 1.5) * 0.085
          k.box(
            far * Math.sin(yaw) + u * Math.cos(yaw),
            top + 0.235,
            far * Math.cos(yaw) - u * Math.sin(yaw),
            0.055,
            0.07,
            0.05,
            aged,
            0,
            yaw
          )
        }
        // A rib on every edge runs up to the collar.
        const t = Math.atan2(a, b),
          p = (r: number, y: number): [number, number, number] => [r * Math.sin(t), top + y, r * Math.cos(t)]
        const line = [p(h * 1.05, 0.3), p(h * 1.05, 0.44), p(h * 0.76, 0.6), p(h * 0.38, 0.72), p(0.09, 0.86)]
        for (let j = 1; j < line.length; j++) k.rod(...line[j - 1], ...line[j], 0.022, dress, 4)
      })
      k.cyl(0, top + 0.87, 0, 0.12, 0.12, 0.05, aged, 8)
      k.cyl(0, top + 0.95, 0, 0.055, 0.085, 0.12, aged, 8)
      for (const t of corners)
        k.ball(0.08 * Math.sin(t), top + 1.03, 0.08 * Math.cos(t), 0.05, 0.045, 0.05, aged)
      k.ball(0, top + 1.09, 0, 0.07, 0.09, 0.07, aged)
    })
  )
}

/** The smaller pier at the corner of the avenue: brick with a band of stone, a smooth dome and a cross. */
function domed(k: Kit) {
  const {
      at: [x, z],
      width,
      top,
    } = cornerPier,
    h = width / 2,
    cut = h * 0.586
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.PI * 0.72, () => {
      stage(k, h, cut, -0.3, 1.5)
      stage(k, h + 0.004, cut, 1.5, 1.84, dress)
      stage(k, h, cut, 1.84, 2.04)
      course(
        k,
        eight(h, cut),
        [
          [0, 2.02],
          [0.05, 2.06],
          [0.05, 2.11],
          [0.01, 2.14],
          [0, 2.22],
          [-0.05, 2.33],
          [-0.13, 2.42],
          [-0.23, 2.48],
          [-0.26, 2.54],
          [-0.27, 2.58],
        ],
        dress,
        { closed: true }
      )
      k.box(0, top - 0.17, 0, 0.09, 0.36, 0.08, dress)
      k.box(0, top - 0.13, 0, 0.3, 0.1, 0.078, dress)
      for (const s of [-1, 1]) k.box(s * 0.14, top - 0.13, 0, 0.05, 0.14, 0.08, dress)
      k.at(0, 1.15, h + 0.02, 0, () => name(k, 0.36))
    })
  )
}

/** Scroll of flat iron in the plane of a gate leaf. */
function curl(k: Kit, x: number, y: number, r: number, from: number, to: number, n = 7) {
  const p = (i: number): Vec2 => {
    const t = from + ((to - from) * i) / n,
      d = r * (1 - (0.62 * i) / n)
    return [x + d * Math.cos(t), y + d * Math.sin(t)]
  }
  for (let i = 0; i < n; i++) {
    const [a, b] = p(i),
      [c, d] = p(i + 1)
    k.box(
      (a + c) / 2,
      (b + d) / 2,
      0,
      Math.hypot(c - a, d - b) + 0.01,
      0.018,
      0.018,
      iron,
      0,
      0,
      Math.atan2(d - b, c - a)
    )
  }
}
/** The side gates on the avenue have swept top rails and paired curls at the waist. */
function avenueLeaf(k: Kit, w: number, h: number) {
  const top = (t: number) => h - 0.13 * Math.sin(Math.PI * t)
  for (const y of [0.15, 0.76, 1.09]) k.box(w / 2, y, 0, w, 0.027, 0.03, iron)
  for (const x of [0.03, w - 0.03]) {
    k.box(x, h / 2 + 0.06, 0, 0.05, h + 0.08, 0.05, iron)
    k.cyl(x, h + 0.18, 0, 0.004, 0.037, 0.17, iron, 5)
  }
  const n = Math.round(w / 0.27)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n,
      low = top(i / n),
      high = top((i + 1) / n)
    for (const offset of [0.08, 0.28])
      k.box(x, (low + high) / 2 - offset, 0, Math.hypot(w / n, high - low) + 0.003, 0.032, 0.032, iron, 0, 0, Math.atan2(high - low, w / n)) // prettier-ignore
    curl(k, x, 0.985, 0.105, Math.PI / 2, -Math.PI * 1.25, 9)
    curl(k, x, 0.865, 0.105, -Math.PI / 2, -Math.PI * 2.25, 9)
  }
  for (let i = 1; i < 2 * n; i++) {
    const t = i / (2 * n),
      y = top(t) + (i % 2 ? 0 : 0.045)
    // Alternate uprights end on the rails, leaving the curls in open space.
    const start = i % 2 ? 1.09 : 0.1
    if (i % 2) k.box(t * w, 0.43, 0, 0.015, 0.66, 0.015, iron)
    k.box(t * w, (y + start) / 2, 0, 0.015, y - start, 0.015, iron)
    k.cyl(t * w, y + 0.055, 0, 0.002, 0.019, 0.12, iron, 4)
  }
}

/** One open leaf of the three sets of iron gates. */
function leaf(k: Kit, a: Vec2, b: Vec2, h: number, entrance: 'road' | 'avenue' | 'walk') {
  const w = length(a, b)
  rigid(k, k.ground((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      if (entrance === 'avenue') return avenueLeaf(k, w, h)
      const scrolls = entrance === 'road'
      const rails = scrolls ? [0.14, 0.62, 1.02, h - 0.5, h - 0.12] : [0.16, 0.95, h - 0.16]
      for (const y of rails) k.box(w / 2, y, 0, w, 0.045, 0.03, iron)
      for (const x of [0.03, w - 0.03]) {
        k.box(x, h / 2 + 0.1, 0, 0.055, h + 0.16, 0.055, iron)
        k.cyl(x, h + 0.29, 0, 0.004, 0.05, 0.24, iron, 5)
      }
      const n = Math.round(w / 0.145)
      for (let i = 1; i < n; i++) {
        const x = (i * w) / n,
          top = h + (i % 2 ? 0.08 : -0.02)
        k.box(x, top / 2 + 0.05, 0, 0.02, top - 0.1, 0.02, iron)
        k.cyl(x, top + 0.07, 0, 0.002, 0.028, 0.15, iron, 4)
      }
      if (!scrolls) return
      const m = 4
      for (const [low, high] of [
        [0.62, 1.02],
        [h - 0.5, h - 0.12],
      ])
        for (let i = 0; i < m; i++) {
          const x = ((i + 0.5) * w) / m,
            y = (low + high) / 2
          for (const s of [-1, 1])
            curl(k, x + s * 0.09, y, 0.11, s > 0 ? Math.PI : 0, s > 0 ? -2.6 : Math.PI + 2.6)
        }
    })
  )
}

/** Dark board with the name, as it hung on a gate pier in 2008 and 2014 and stood by the avenue in 2017. */
function name(k: Kit, w: number, second = '', arrow = 0) {
  const back = '#2d1a1f',
    ink = '#e6e0dc',
    h = w * (arrow ? 1.5 : 1.28),
    style = { border: false, height: 0.8, weight: 500, font: 'sans-serif', pixelsPerMetre: 700 }
  k.box(0, 0, -0.014, w + 0.02, h + 0.02, 0.022, back)
  // One tapered S-shaped flame above the college's name.
  const flame = (t: number, side: number): [number, number, number] => {
    const bend = -0.024 * Math.sin(2 * Math.PI * t)
    const half = 0.002 + 0.013 * Math.sin(Math.PI * t)
    return [w * (bend + side * half), h * (0.253 + t * 0.176), 0.001]
  }
  for (let i = 0; i < 12; i++) {
    const a = i / 12,
      b = (i + 1) / 12
    quad(k, flame(a, -1), flame(a, 1), flame(b, 1), flame(b, -1), ink)
  }
  if (arrow) {
    // Fine white border and a separate directional arrow below the rule.
    for (const s of [-1, 1]) {
      k.box(s * w * 0.49, 0, 0, 0.009, h, 0.007, ink)
      k.box(0, s * h * 0.495, 0, w, 0.009, 0.007, ink)
      k.box(-arrow * 0.075, -0.15 + s * 0.022, 0, 0.08, 0.014, 0.007, ink, 0, 0, -s * arrow * 0.62)
    }
    k.box(-arrow * 0.11, -0.15, 0, 0.14, 0.014, 0.007, ink)
    k.sign(0, h * 0.145, 0.002, w * 0.78, w * 0.22, 'Ridley Hall', back, ink, 0, style)
    k.box(0, 0, 0, w * 0.74, 0.006, 0.007, ink)
    k.sign(0, -h * 0.32, 0.002, w * 0.78, w * 0.22, second, back, ink, 0, style)
    return
  }
  k.sign(0, h * 0.08, 0.002, w * 0.86, w * 0.2, 'Ridley Hall', back, ink, 0, style)
  k.box(0, -h * 0.1, 0.001, w * 0.76, 0.006, 0.004, ink)
  if (second) k.sign(0, -h * 0.27, 0.002, w * 0.86, w * 0.14, second, back, ink, 0, style)
}

/** Mixed shrubs grown together behind the wall on Newnham Walk. */
function growth(k: Kit) {
  hedge(k, thicket.a, thicket.b, 1.65, 1.2, 83, '#58763b')
  const { a, b } = thicket,
    w = length(a, b),
    n = Math.round(w / 2.2),
    r = rng(29)
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      x = a[0] + (b[0] - a[0]) * t,
      z = a[1] + (b[1] - a[1]) * t + (r() - 0.5) * 0.3,
      h = 1.9 + r(0.9),
      tint = ['#5d7c3e', '#6f8a47', '#4f7038', '#7b8f4c'][i % 4]
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, r(6.28), () =>
        leafyShrub(k, [0, 0, 0], 2.5, h, foliage(tint), { seed: 40 + i, size: 0.6, cards: 74 })
      )
    )
  }
}

/** A four-sided piece of ground in parts of about four metres, so that it keeps to the slope. */
const bands = ([a, b, c, d]: Vec2[]): Vec2[][] => {
  const on = (p: Vec2, q: Vec2, t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t],
    at = (s: number, t: number) => on(on(a, b, s), on(d, c, s), t)
  const n = Math.max(1, Math.round(length(a, b) / 4)),
    m = Math.max(1, Math.round(length(a, d) / 4))
  return Array.from({ length: n * m }, (_, i) => {
    const s = i % n,
      t = Math.floor(i / n)
    return [at(s / n, t / m), at((s + 1) / n, t / m), at((s + 1) / n, (t + 1) / m), at(s / n, (t + 1) / m)]
  })
}

export function ridleyGrounds(k: Kit) {
  if (k.scope !== 'district') return
  backPavement(k, 'w3997833', 0, 1, [405, 489.7], 0.6)
  backPavement(k, 'w3997937', 1, 1, [-436.7, -403.6], 0.5)
  terrain(k, () => {
    for (const ring of paved) for (const part of bands(ring)) level(k, part, 0.008, 'asphalt:#b4afa7')
    for (const [j, line] of lowWalls.entries())
      for (let i = 1; i < line.length; i++) lowRun(k, line[i - 1], line[i], j === 4)
    hedges.forEach(({ a, b, height, depth }, i) => hedge(k, a, b, height, depth, 71 + i))
    gatePiers.forEach((p) => pier(k, p, Math.PI / 2 + 0.0356))
    leaves.forEach(({ a, b, height }, i) => leaf(k, a, b, height, i < 2 ? 'road' : i < 4 ? 'avenue' : 'walk'))
    for (const ring of gravelled) for (const part of bands(ring)) level(k, part, 0.006, gravel)
    // Bed and flagged margin at the foot of the wall.
    for (const [n, s] of [
      [424.6, 445.2],
      [452.2, 469.8],
    ])
      level(
        k,
        [
          [-410.7, n],
          [-409.1, n],
          [-409.1, s],
          [-410.7, s],
        ],
        0.014,
        soil
      )
    shrubs.forEach(([x, z, w, h], i) =>
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, i * 1.7, () => planted(k, w, h, i)))
    )
    growth(k)
    for (const [i, [x, z, w, h]] of yews.entries())
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, i * 2.1, () =>
          leafyShrub(k, [0, 0, 0], w, h, foliage('#35502b'), { seed: 60 + i, size: 0.62 })
        )
      )
    domed(k)
    const [x, z] = gatePiers[0]
    rigid(k, k.ground(x, z), () =>
      k.at(x + gate.pier / 2 + 0.03, 1.3, z, Math.PI / 2 + 0.0356, () => name(k, 0.35, 'Pedestrian Entrance'))
    )
    // The board by the avenue has two faces. The arrows on both point in through the gate.
    rigid(k, k.ground(...board), () => {
      for (const s of [-1, 1]) {
        k.box(board[0], 0.95, board[1] + s * 0.33, 0.05, 2, 0.05, iron)
        k.at(board[0] + s * 0.035, 1.5, board[1], (s * Math.PI) / 2, () => name(k, 0.62, 'Entrance', -s))
      }
    })
    rigid(k, k.ground(...plateAt), () =>
      k.at(plateAt[0], 0, plateAt[1], Math.PI / 2 + 0.0356, () => {
        for (const s of [-1, 1]) k.box(s * 0.45, 0.32, -0.03, 0.06, 0.9, 0.05, iron)
        k.box(0, 0.74, 0, 1.14, 0.18, 0.02, '#1d1f1f')
        k.sign(0, 0.74, 0.012, 1.1, 0.15, 'RIDLEY HALL ROAD', '#e9e8e2', '#1d1f1f', 0, { border: false, height: 0.72, weight: 600, font: 'sans-serif', pixelsPerMetre: 700 }) // prettier-ignore
      })
    )
  })
  for (const [i, { at, h, r }] of trees.entries())
    broadTree(k, {
      at,
      h,
      r,
      clear: i ? 2.6 : 2,
      girth: h / 55,
      tints: i ? ['#b4c986', '#c3d396', '#a3ba78'] : ['#9ab46c', '#abc37c', '#8ba65e'],
      bark: '#574c47',
      limbs: i ? 16 : 12,
      sprays: i ? 34 : 40,
      size: i ? 0.62 : 0.46,
      tight: 0.9,
      stems: i ? 1 : 3,
    })
}
function planted(k: Kit, w: number, h: number, i: number) {
  leafyShrub(k, [0, 0, 0], w, h, foliage(i % 3 ? '#54713c' : '#6d7f45'), { seed: i + 3 })
}
