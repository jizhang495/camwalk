import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { rigid, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { walkHeight } from '../walkHeight'
import { coat, dim, flat, ground, on, panel, slope, type Coat, type Point } from './defrevilleParts'
import { face } from './homeFinish'
import { onMap, place, type Front } from './trafalgarPlan'

// Joinery, lettering and low roofs shared by the buildings round the north end
// of Trafalgar Road and Ferry Path. Walls use the plan frame of the corner
// villas: a point (u, v) lies at (u, y, -v) and the street is on the +Z side.
export const black = '#26282a'
const both = [-1, 1]

/** Paint in the frame of a front. */
export function onFront(k: Kit, front: Front, paint: () => void) {
  const { x, z, yaw } = place(front)
  k.at(x, 0, z, yaw, paint)
}
/** Ground over a convex piece of the map. */
export const mapGround = (k: Kit, points: Vec2[], finish: string) =>
  ground(
    k,
    points.map(([x, z]): Vec2 => [x, -z]),
    finish
  )
/** Height of the pavement over the floor of the building, at a plan point. */
export function threshold(k: Kit, site: Feature, front: Front, u: number, v: number) {
  return k.scope === 'building' ? 0 : walkHeight(...onMap(front)(u, v)) - foundationLevel(site)
}

/** A flat-roofed range over any outline whose corners can all be seen from `from`. */
export function lowRange(
  k: Kit,
  ring: Vec2[],
  top: number,
  {
    brick,
    roof = '#6d6f70',
    edge = black,
    walls = ring.map((_, i) => i),
    from = 0,
    base = -0.3,
  }: {
    brick: Coat
    roof?: string
    edge?: string
    /** Sides to draw, the others stand against another part. */
    walls?: number[]
    from?: number
    base?: number
  }
) {
  for (const i of walls)
    on(k, ring[i], ring[(i + 1) % ring.length], (w) => {
      panel(k, 0, w, base, top, 0, brick, ring[i][0] + ring[i][1])
      k.box(w / 2, top - 0.02, 0.02, w + 0.08, 0.16, 0.1, edge)
    })
  for (let i = 1; i < ring.length - 1; i++)
    slope(
      k,
      [ring[from], ring[(from + i) % ring.length], ring[(from + i + 1) % ring.length]].map(
        ([u, v]): Point => [u, top - 0.03, -v]
      ),
      flat(roof)
    )
}

/** A frame with glass, divided by posts at the given places and rails at the given heights. */
export function glazing(
  k: Kit,
  l: number,
  r: number,
  low: number,
  top: number,
  z: number,
  {
    posts = [] as number[],
    rails = [] as number[],
    frame = '#e8e6de',
    bar = 0.05,
    glass = 'glass:#354153',
    deep = 0.07,
  } = {}
) {
  const w = r - l,
    h = top - low,
    x = (l + r) / 2,
    y = (low + top) / 2
  k.box(x, y, z - 0.02, w, h, 0.02, glass)
  for (const s of both) {
    k.box(x + s * (w / 2 - bar / 2), y, z + deep / 2 - 0.01, bar, h, deep, frame)
    k.box(x, y + s * (h / 2 - bar / 2), z + deep / 2 - 0.012, w - 2 * bar, bar, deep - 0.004, frame)
  }
  for (const u of posts) k.box(u, y, z + deep / 2 - 0.014, bar, h - 2 * bar, deep - 0.01, frame)
  for (const v of rails) k.box(x, v, z + deep / 2 - 0.016, w - 2 * bar, bar, deep - 0.014, frame)
}

/**
 * The room behind a shop window: back, sides, floor and ceiling seen from the street.
 * They start behind the reveal of the opening, which the wall draws itself.
 */
export function showroom(
  k: Kit,
  l: number,
  r: number,
  low: number,
  top: number,
  deep: number,
  tint = '#57595a',
  reveal = 0
) {
  const quad = (a: Point, b: Point, c: Point, d: Point, paint: string) => {
    k.tri(a, b, c, paint)
    k.tri(a, c, d, paint)
  }
  const z = -deep,
    y = -reveal
  quad([l, low, z], [r, low, z], [r, top, z], [l, top, z], tint)
  quad([l, low, y], [l, low, z], [l, top, z], [l, top, y], dim(tint, 0.8))
  quad([r, low, z], [r, low, y], [r, top, y], [r, top, z], dim(tint, 0.8))
  quad([l, low, y], [r, low, y], [r, low, z], [l, low, z], dim(tint, 0.9))
  quad([l, top, z], [r, top, z], [r, top, y], [l, top, y], dim(tint, 0.6))
}
/** Thin dark verge along the edge of a roof, from one point of the plan to another. */
export function edging(k: Kit, a: Point, b: Point, tint = '#3d3c3c', thick = 0.05) {
  k.rod(...a, ...b, thick, tint, 4)
}

/** Barge boards with a scalloped lower edge, down both sides of a gable in the wall plane. */
export function scallops(k: Kit, low: Vec2, top: Vec2, end: Vec2, z: number, tint = black, deep = 0.2) {
  for (const [a, b] of [
    [low, top],
    [top, end],
  ]) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
      turn = Math.atan2(b[1] - a[1], b[0] - a[0]),
      [c, s] = [Math.cos(turn), Math.sin(turn)]
    const at = (t: number, drop: number): Vec2 => [a[0] + c * t + s * drop, a[1] + s * t - c * drop]
    k.box(...at(l / 2, deep / 2), z, l, deep, 0.045, tint, 0, 0, turn)
    const n = Math.max(2, Math.round(l / 0.23))
    for (let i = 0; i < n; i++)
      k.cyl(...at(((i + 0.5) * l) / n, deep), z, l / n / 2, l / n / 2, 0.04, tint, 8, Math.PI / 2)
  }
}

export type Skew = {
  /** Ends of the range at a depth v. They need not be square to the front. */
  left: (v: number) => number
  right: (v: number) => number
  /** Front wall, ridge and rear wall. */
  v: [front: number, crown: number, back: number]
  eaves: Vec2
  ridge: number
  over?: Vec2
  cover: Coat
  gutter?: string
  board?: string
  tile?: string
}
/** Pitched roof between two gables which stand askew. */
export function skewRoof(k: Kit, r: Skew) {
  const { left, right, ridge, cover, over = [0.2, 0.2], gutter = black, board = '#4a4745' } = r
  const [front, crown, back] = r.v
  const P = (u: number, v: number, y: number): Point => [u, y, -v]
  ;[
    [front - over[0], r.eaves[0] - (over[0] * (ridge - r.eaves[0])) / (crown - front)],
    [back + over[1], r.eaves[1] - (over[1] * (ridge - r.eaves[1])) / (back - crown)],
  ].forEach(([v, y], i) => {
    slope(
      k,
      [P(left(v), v, y), P(right(v), v, y), P(right(crown), crown, ridge), P(left(crown), crown, ridge)],
      cover
    )
    for (const end of [left, right])
      edging(k, P(end(v), v, y - 0.05), P(end(crown), crown, ridge - 0.05), board, 0.055)
    if (over[i] <= 0) return
    const [l, m] = [left(v), right(v)]
    const wallAt = i ? back : front
    k.box((l + m) / 2, y - 0.03, -(v + (i ? 0.04 : -0.04)), m - l, 0.11, 0.11, gutter)
    k.box((l + m) / 2, y - 0.09, -(v + wallAt) / 2, m - l, 0.03, over[i], dim(board, 0.8))
  })
  const [l, m] = [left(crown), right(crown)]
  k.box((l + m) / 2, ridge + 0.02, -crown, m - l, 0.08, 0.22, r.tile ?? '#5a5754')
}

/** Folding shutters: level louvres between upright stiles. */
export function louvres(
  k: Kit,
  l: number,
  r: number,
  low: number,
  top: number,
  leaves: number,
  tint: string,
  z = 0
) {
  const w = r - l,
    n = Math.round((top - low - 0.16) / 0.1)
  k.box((l + r) / 2, (low + top) / 2, z - 0.03, w, top - low, 0.02, '#2b2927')
  for (let i = 0; i < n; i++)
    k.box((l + r) / 2, low + 0.08 + ((i + 0.5) * (top - low - 0.16)) / n, z, w - 0.04, 0.066, 0.014, tint, 0.62)
  for (let i = 0; i <= leaves; i++) {
    const edge = i === 0 || i === leaves
    k.box(
      l + (i * w) / leaves + (i ? (edge ? -0.03 : 0) : 0.03),
      (low + top) / 2,
      z + 0.012,
      edge ? 0.06 : 0.11,
      top - low,
      0.045,
      tint
    )
    if (!edge) k.box(l + (i * w) / leaves, (low + top) / 2, z + 0.036, 0.012, top - low, 0.004, '#3a3632')
  }
  for (const y of [low + 0.04, top - 0.04]) k.box((l + r) / 2, y, z + 0.013, w, 0.08, 0.044, tint)
}

export type Dormer = {
  /** Middle along the wall and half the width. */
  x: number
  half: number
  /** Distance of its front behind the wall. */
  back: number
  /** Main roof: height at the wall and rise per metre into the plot. */
  eaves: number
  pitch: number
  /** Eaves and point of its own gable. */
  top: number
  apex: number
  cover: Coat
  cheek: Coat
  front?: Coat
  board?: string
  over?: number
  verge?: number
}
/** Gabled dormer on a slope, drawn in the frame of the wall below. `paint` adds its window at the front. */
export function dormer(k: Kit, d: Dormer, paint: () => void) {
  const { x, half, back, eaves, pitch, top, apex, cover, cheek, front = cheek, board = '#eeece4' } = d
  const { over = 0.17, verge = 0.24 } = d
  const slopeAt = (deep: number) => eaves + pitch * deep
  const low = slopeAt(back) - 0.05,
    meet = (top - eaves) / pitch,
    crown = (apex - eaves) / pitch
  k.at(0, 0, -back, 0, () => {
    panel(k, x - half, x + half, low, top, 0, front)
    k.tri([x - half, top, 0], [x + half, top, 0], [x, apex, 0], front.tint)
    paint()
  })
  for (const s of both)
    on(k, s < 0 ? [x - half, meet] : [x + half, back], s < 0 ? [x - half, back] : [x + half, meet], (w) => {
      const line: Vec2[] =
        s < 0
          ? [
              [0, top],
              [w, low],
              [w, top],
            ]
          : [
              [0, low],
              [w, top],
              [0, top],
            ]
      face(
        k,
        line.map(([u, y]): Point => [u, y, 0]),
        cheek,
        line
      )
    })
  const fall = (apex - top) / half,
    edge = top - over * fall,
    out = back - verge
  for (const s of both) {
    const e = x + s * (half + over)
    slope(
      k,
      [
        [e, edge, -out],
        [e, edge, -Math.max(back, (edge - eaves) / pitch)],
        [x, apex, -crown],
        [x, apex, -out],
      ],
      cover
    )
    // Board, soffit and the side of the eaves.
    const l = Math.hypot(half + over, apex - edge),
      turn = Math.atan2(apex - edge, half + over)
    k.box(
      x + (s * (half + over)) / 2 + s * 0.05,
      (edge + apex) / 2 - 0.09,
      -out + 0.012,
      l,
      0.17,
      0.04,
      board,
      0,
      0,
      -s * turn
    )
    k.box(e, edge - 0.05, -(out + meet) / 2, 0.05, 0.12, Math.max(0.1, meet - out), board)
    k.box(
      e - (s * over) / 2,
      edge - 0.09,
      -(out + meet) / 2,
      over,
      0.03,
      Math.max(0.1, meet - out),
      dim(board, 0.66)
    )
  }
  k.box(x, apex, -(out + 0.05 + crown) / 2, 0.13, 0.05, crown - out - 0.05, '#54575a')
}

/** Single bricks of another colour scattered over a wall between two heights. */
export function flecks(
  k: Kit,
  w: number,
  low: number,
  high: number,
  count: number,
  tint: string,
  holes: { x: number; w: number; low: number; top: number }[] = []
) {
  if (count < 1 || w < 0.5 || high - low < 0.2) return
  // One brick in each cell of a loose grid, at a place of its own, keeps them from lining up.
  const tall = high - low - 0.1,
    across = Math.max(1, Math.round(Math.sqrt((count * (w - 0.28)) / tall))),
    up = Math.max(1, Math.round(count / across))
  const chance = (i: number, salt: number) => {
    const n = Math.sin(i * 127.1 + salt * 311.7 + w * 74.7 + low * 19.3) * 43758.5453
    return n - Math.floor(n)
  }
  for (let i = 0; i < across * up; i++) {
    // Whole courses and half bricks.
    const x = 0.14 + Math.floor((((i % across) + chance(i, 1)) / across) * ((w - 0.28) / 0.115)) * 0.115,
      y = low + 0.05 + Math.floor(((Math.floor(i / across) + chance(i, 2)) / up) * (tall / 0.075)) * 0.075
    if (holes.some((h) => Math.abs(x - h.x) < h.w / 2 + 0.2 && y > h.low - 0.12 && y < h.top + 0.2)) continue
    k.box(x, y, 0.001, 0.215, 0.064, 0.008, chance(i, 3) > 0.25 ? tint : dim(tint, 0.86))
  }
}

/** Lead flashing in steps up a slope, against the wall behind it. */
export function flashing(k: Kit, a: Vec2, b: Vec2, z: number, steps = 6) {
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) / steps
    k.box(
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t + 0.07,
      z,
      Math.abs(b[0] - a[0]) / steps,
      0.17,
      0.02,
      '#5b5e60'
    )
  }
}

/** Railings between posts with ball tops, following a line along local X. Bars bend over in pairs. */
export function railings(k: Kit, a: number, b: number, z: number, high = 0.95, step = 0.115) {
  const n = Math.max(1, Math.round((b - a) / 1.9)),
    bay = (b - a) / n
  for (let i = 0; i <= n; i++) {
    k.box(a + i * bay, high / 2 + 0.03, z, 0.06, high + 0.1, 0.06, black)
    k.ball(a + i * bay, high + 0.13, z, 0.05, 0.055, 0.05, black)
  }
  for (const y of [0.13, high - 0.1]) k.box((a + b) / 2, y, z, b - a, 0.035, 0.022, black)
  for (let i = 0; i < n; i++) {
    const m = Math.floor((bay - 0.1) / step)
    for (let j = 1; j <= m; j++) {
      const x = a + i * bay + (j * bay) / (m + 1)
      k.box(x, high / 2 + 0.02, z, 0.013, high - 0.06, 0.013, black)
    }
  }
}

/** Low shrubs in a bed between two plan points. */
export function planting(
  k: Kit,
  a: Vec2,
  b: Vec2,
  high: number,
  n: number,
  tints = ['#5f7a42', '#6d8450', '#53703b', '#7d8f58']
) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      size = 0.85 + 0.3 * ((i * 0.618) % 1)
    const [u, v] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    rigid(k, k.ground(u, -v), () =>
      leafyShrub(
        k,
        [u, 0, -v],
        Math.min(1.3, (1.25 * l) / n) * size,
        high * size,
        foliage(tints[i % tints.length]),
        { seed: i * 1.7 + a[0], cards: 26 }
      )
    )
  }
}

/** Bracket, chains and a basket of leaves on a wall. */
export function hangingBasket(k: Kit, x: number, y: number, z = 0) {
  k.box(x, y - 0.1, z + 0.02, 0.025, 0.36, 0.03, black)
  k.box(x, y, z + 0.17, 0.02, 0.02, 0.34, black)
  k.rod(x, y - 0.24, z + 0.02, x, y - 0.02, z + 0.26, 0.009, black, 4)
  k.box(x, y - 0.16, z + 0.32, 0.012, 0.3, 0.012, black)
  k.cyl(x, y - 0.4, z + 0.32, 0.17, 0.08, 0.16, '#4b3b2c', 8)
  k.ball(x, y - 0.3, z + 0.32, 0.21, 0.12, 0.21, '#6c7a43')
  for (let i = 0; i < 5; i++)
    k.ball(
      x + 0.14 * Math.cos(i * 1.257),
      y - 0.31 - (i % 2) * 0.05,
      z + 0.32 + 0.14 * Math.sin(i * 1.257),
      0.065,
      0.055,
      0.065,
      i % 2 ? '#a76a63' : '#8d9a56'
    )
}

// Letters of the pub sign as strokes of a broad pen, read from the photographs.
// One unit is the height of a round letter. Each list is one pull of the pen.
const curve = (cx: number, cy: number, rx: number, ry: number, from: number, to: number, n = 9): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = ((from + ((to - from) * i) / n) * Math.PI) / 180
    return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]
  })
const letters: Record<string, [wide: number, strokes: Vec2[][]]> = {
  t: [
    0.62,
    [
      [
        [0, 0.93],
        [0.6, 0.95],
      ],
      [[0.28, 0.93], ...curve(0.4, 0.34, 0.3, 0.32, 160, 320)],
    ],
  ],
  h: [
    0.72,
    [
      [
        [0.1, 1.42],
        [0.12, 0.02],
      ],
      [[0.12, 0.72], ...curve(0.36, 0.55, 0.27, 0.4, 140, -20, 7), [0.6, 0.02]],
    ],
  ],
  e: [
    0.72,
    [
      curve(0.38, 0.48, 0.34, 0.46, 60, 310, 12),
      [
        [0.08, 0.5],
        [0.62, 0.54],
      ],
    ],
  ],
  O: [0.86, [curve(0.42, 0.48, 0.38, 0.47, 90, 450, 18)]],
  L: [
    0.56,
    [
      [
        [0.1, 1.42],
        [0.12, 0.06],
        [0.5, 0.05],
      ],
    ],
  ],
  D: [
    0.86,
    [
      curve(0.42, 0.42, 0.36, 0.41, 60, 420, 18),
      [
        [0.6, 0.76],
        [0.38, 1.04],
        [0.06, 1.2],
      ],
    ],
  ],
  S: [0.66, [[...curve(0.32, 0.7, 0.24, 0.22, 35, 250, 8), ...curve(0.3, 0.26, 0.26, 0.24, 80, -150, 9)]]],
  P: [
    0.72,
    [
      [
        [0.1, 0.92],
        [0.12, -0.5],
      ],
      [...curve(0.36, 0.52, 0.28, 0.38, 130, -130, 11)],
    ],
  ],
  R: [
    0.72,
    [
      [
        [0.1, 0.94],
        [0.12, 0.02],
      ],
      curve(0.3, 0.7, 0.26, 0.22, 130, -90, 8),
      [
        [0.32, 0.48],
        [0.64, 0.02],
      ],
    ],
  ],
  I: [
    0.28,
    [
      [
        [0.1, 0.94],
        [0.12, 0.02],
      ],
    ],
  ],
  N: [
    0.84,
    [
      [
        [0.1, 0.94],
        [0.12, 0.02],
      ],
      [
        [0.1, 0.9],
        [0.66, 0.1],
      ],
      [
        [0.68, 0.94],
        [0.68, 0.02],
      ],
    ],
  ],
  G: [
    0.72,
    [
      curve(0.38, 0.5, 0.3, 0.42, 55, 270, 10),
      [[0.36, 0.08], ...curve(0.42, -0.14, 0.24, 0.22, 60, -110, 7)],
      [
        [0.38, 0.42],
        [0.66, 0.44],
      ],
    ],
  ],
}
const gap = 0.12,
  space = 0.42
export const uncialWidth = (text: string) =>
  [...text].reduce((w, c) => w + (c === ' ' ? space : letters[c][0] + gap), -gap)

/** Uncial lettering, centred on x with its foot at y. */
export function uncial(
  k: Kit,
  text: string,
  x: number,
  y: number,
  size: number,
  z: number,
  tint = '#201f1e',
  nib = 0.17
) {
  let at = x - (uncialWidth(text) * size) / 2
  // The pen is held at a shallow angle, so that upright strokes are the broad ones.
  const [p, q] = [(nib / 2) * Math.cos(0.42), (nib / 2) * Math.sin(0.42)]
  for (const c of text) {
    if (c === ' ') {
      at += space * size
      continue
    }
    const [wide, strokes] = letters[c]
    for (const line of strokes)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]]
        const quad = [
          [a[0] - p, a[1] - q],
          [b[0] - p, b[1] - q],
          [b[0] + p, b[1] + q],
          [a[0] + p, a[1] + q],
        ].map(([u, v]): Point => [at + u * size, y + v * size, z])
        const turn = (b[0] - a[0]) * q - (b[1] - a[1]) * p
        // A stroke along the pen would vanish. Give it a hairline.
        if (Math.abs(turn) < 0.0012) continue
        const order = turn > 0 ? quad : quad.reverse()
        k.tri(order[0], order[1], order[2], tint)
        k.tri(order[0], order[2], order[3], tint)
      }
    at += (wide + gap) * size
  }
}

/** Lantern on a scrolled bracket: tapered glass under a small roof. */
export function wallLantern(k: Kit, x: number, y: number, z: number) {
  k.box(x, y - 0.12, z + 0.02, 0.05, 0.36, 0.035, black)
  k.box(x, y + 0.02, z + 0.2, 0.025, 0.03, 0.36, black)
  k.rod(x, y - 0.24, z + 0.03, x, y, z + 0.3, 0.012, black, 4)
  k.cyl(x, y + 0.3, z + 0.36, 0.17, 0.1, 0.36, 'glass:#8f9798', 6)
  for (let i = 0; i < 6; i++) {
    const t = (i * Math.PI) / 3
    const [c, s] = [Math.sin(t), Math.cos(t)]
    k.rod(
      x + 0.1 * c,
      y + 0.11,
      z + 0.36 + 0.1 * s,
      x + 0.172 * c,
      y + 0.49,
      z + 0.36 + 0.172 * s,
      0.009,
      black,
      4
    )
  }
  k.cyl(x, y + 0.56, z + 0.36, 0.05, 0.2, 0.15, black, 6)
  k.cyl(x, y + 0.68, z + 0.36, 0.01, 0.03, 0.12, black, 6)
}
/** Black cylinder which lights the wall above and below it. */
export function wallLight(k: Kit, x: number, y: number, z = 0) {
  k.box(x, y, z + 0.03, 0.05, 0.08, 0.06, black)
  k.cyl(x, y, z + 0.1, 0.055, 0.055, 0.24, black, 8)
}
export { coat, dim }
