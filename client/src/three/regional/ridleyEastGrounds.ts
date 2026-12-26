import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafCard, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import { ring, course } from './newCourtStone'
import { level } from './newnhamFawcett'
import { aged, brick, dress, iron } from './ridleyEast'
import { board, gate, gatePiers, hedges, leaves, lowWall, lowWalls, pierTop, shrubs } from './ridleyEastPlan'

// Front boundary of Ridley Hall: low walls, clipped yew, the listed gate
// piers of Charles Luck with their scrolled iron gates, the gravel beside the
// drive and the shrubs at the foot of the range.
// https://www.geograph.org.uk/photo/4055250 (28 May 2014, piers and gates)
// https://www.geograph.org.uk/photo/787416 (14 April 2008, gates from the road)
// https://www.geograph.org.uk/photo/6451583 (23 April 2020, wall and hedge)
// https://www.geograph.org.uk/photo/5943049 (16 October 2018, corner of Newnham Walk)
// https://www.geograph.org.uk/photo/5525556 (20 May 2017, avenue gate and wall)
const wallBrick = 'brick:#d5ab93',
  gravel = 'aggregate:#b3a184',
  soil = 'aggregate:#6d5441'

function lowRun(k: Kit, a: Vec2, b: Vec2) {
  const w = length(a, b),
    bays = Math.max(1, Math.round(w / 3)),
    step = w / bays,
    { height: h, depth } = lowWall
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < bays; i++) {
      const x = (i + 0.5) * step
      k.box(x, h / 2 - 0.2, 0, step, h + 0.24, depth, wallBrick)
      k.box(x, 0.12, 0, step, 0.3, depth + 0.08, wallBrick)
      k.box(x, h - 0.03, 0, step - 0.01, 0.13, depth + 0.1, dress)
    }
  })
}

/** A clipped hedge: a leafy core with single leaves standing out of every side. */
function yew(k: Kit, a: Vec2, b: Vec2, h: number, depth: number, seed: number) {
  const w = length(a, b),
    bays = Math.max(1, Math.round(w / 2.6)),
    step = w / bays,
    r = rng(seed),
    { core, tints, light = 1 } = foliage('#3f5a2e')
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

/** Gate pier: moulded foot, brick shaft with stone blocks at its corners, and a ribbed ogee cap. */
function pier(k: Kit, [x, z]: Vec2, turn: number, high = pierTop) {
  const w = gate.pier,
    half = w / 2
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, turn, () => {
      k.box(0, 0.32, 0, w + 0.14, 1.1, w + 0.14, brick)
      const square = ring(0, 0, half, 4)
      course(
        k,
        square,
        [
          [0.07, 0.86],
          [0.13, 0.9],
          [0.13, 0.98],
          [0.05, 1.06],
          [0.03, 1.12],
          [0, 1.14],
        ],
        aged,
        { closed: true }
      )
      const neck = high - 0.98
      // Chamfered shaft: a square and a turned square of brick.
      k.box(0, (1.1 + neck) / 2, 0, w, neck - 1.1, w - 0.16, brick)
      k.box(0, (1.1 + neck) / 2, 0, w - 0.16, neck - 1.1, w, brick)
      for (const [y, h] of [
        [1.28, 0.24],
        [1.86, 0.3],
        [neck - 0.34, 0.3],
      ])
        for (const s of [-1, 1])
          for (const t of [-1, 1]) {
            k.box(s * (half - 0.12), y + h / 2, t * (half - 0.07), 0.26, h, 0.16, dress)
            k.box(s * (half - 0.07), y + h / 2, t * (half - 0.12), 0.16, h, 0.26, dress)
          }
      // Name panel of stone below the cap.
      for (const s of [-1, 1]) k.box(0, neck - 0.18, s * half, 0.3, 0.2, 0.03, dress)
      const eight = ring(0, 0, half * 0.94, 8)
      course(
        k,
        square,
        [
          [0, neck - 0.02],
          [0.06, neck + 0.03],
          [0.06, neck + 0.1],
          [-0.02, neck + 0.16],
        ],
        aged,
        { closed: true }
      )
      course(
        k,
        eight,
        [
          [0, neck + 0.08],
          [0.05, neck + 0.18],
          [0.06, neck + 0.3],
          [0.01, neck + 0.44],
          [-0.12, neck + 0.6],
          [-0.24, neck + 0.7],
          [-0.29, neck + 0.8],
        ],
        aged,
        { closed: true, shade: [0.8, 1, 0.95, 0.9, 0.85, 0.8, 0.9] }
      )
      // Eight ribs run up to the knop.
      for (let i = 0; i < 8; i++) {
        const t = ((i + 0.5) * Math.PI) / 4,
          p = (d: number, y: number): [number, number, number] => [d * Math.sin(t), neck + y, d * Math.cos(t)]
        const line = [p(half + 0.05, 0.2), p(half + 0.03, 0.42), p(half * 0.66, 0.62), p(half * 0.24, 0.82)]
        for (let j = 1; j < line.length; j++) k.rod(...line[j - 1], ...line[j], 0.028, dress, 4)
      }
      k.cyl(0, neck + 0.86, 0, 0.12, 0.09, 0.14, aged, 8)
      k.ball(0, neck + 0.96, 0, 0.11, 0.09, 0.11, aged)
    })
  )
}

/** Scroll of flat iron in the plane of a gate leaf. */
function curl(k: Kit, x: number, y: number, r: number, from: number, to: number) {
  const n = 7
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
/** One leaf of iron with spear heads and two rows of scrolls. */
function leaf(k: Kit, a: Vec2, b: Vec2, h: number, scrolls: boolean) {
  const w = length(a, b)
  rigid(k, k.ground((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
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

/** Dark board with the name, as it hung on the south pier in 2014 and stood by the avenue in 2017. */
function name(k: Kit, w: number, second: string) {
  const back = '#2d1a1f',
    ink = '#f1ece4',
    h = w * 0.98
  k.box(0, 0, -0.014, w + 0.02, h + 0.02, 0.022, back)
  k.sign(0, h * 0.02, 0.002, w * 0.86, w * 0.2, 'Ridley Hall', back, ink, 0, { border: false, height: 0.8, weight: 500, pixelsPerMetre: 700 }) // prettier-ignore
  k.box(0, -h * 0.14, 0.001, w * 0.76, 0.006, 0.004, ink)
  k.sign(0, -h * 0.29, 0.002, w * 0.86, w * 0.14, second, back, ink, 0, { border: false, height: 0.8, weight: 500, pixelsPerMetre: 700 }) // prettier-ignore
}

export function ridleyGrounds(k: Kit) {
  if (k.scope !== 'district') return
  terrain(k, () => {
    for (const line of lowWalls) for (let i = 1; i < line.length; i++) lowRun(k, line[i - 1], line[i])
    hedges.forEach(({ a, b, height, depth }, i) => yew(k, a, b, height, depth, 71 + i))
    gatePiers.forEach((p) => pier(k, p, Math.PI / 2 + 0.0356))
    leaves.forEach(({ a, b, height }, i) => leaf(k, a, b, height, i < 2))
    // Gravel between the drive and the walls, kept off the asphalt itself.
    for (const ring of [
      [
        [-410.7, 453],
        [-406.3, 453],
        [-406.8, 484],
        [-410.7, 484],
      ],
      [
        [-410.7, 424.5],
        [-405.7, 424.5],
        [-406, 445.4],
        [-410.7, 445.4],
      ],
      [
        [-402.1, 453],
        [-401.1, 453],
        [-402.3, 487],
        [-402.6, 484],
      ],
    ] as Vec2[][])
      level(k, ring, 0.006, gravel)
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
    const [x, z] = gatePiers[1]
    rigid(k, k.ground(x, z), () =>
      k.at(x + gate.pier / 2 + 0.03, 1.72, z, Math.PI / 2 + 0.0356, () => name(k, 0.46, 'Pedestrian Entrance'))
    )
    rigid(k, k.ground(...board), () =>
      k.at(board[0], 0, board[1], Math.PI, () => {
        for (const s of [-1, 1]) k.box(s * 0.36, 0.95, -0.05, 0.06, 1.9, 0.06, iron)
        k.at(0, 1.45, 0, 0, () => name(k, 0.76, '← Entrance'))
      })
    )
  })
}
function planted(k: Kit, w: number, h: number, i: number) {
  leafyShrub(k, [0, 0, 0], w, h, foliage(i % 3 ? '#54713c' : '#6d7f45'), { seed: i + 3 })
}
