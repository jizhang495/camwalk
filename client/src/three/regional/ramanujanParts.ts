import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cutFace, triangles } from './stEdmundsChapelStone'

// Parts of Ramanujan House that repeat: window slots in stone frames, the metal storey with its
// pointed dormers, rooflights, box windows, stacks of open brickwork and copings. All in wall
// space: X runs to the right for somebody who looks at the wall, its face is at z = 0.
export type Point = [number, number, number]
export const brick = 'brick:#dcbda7',
  stone = 'portland:#ece3d2',
  metal = 'matte:#4c5153',
  surround = 'matte:#606668',
  dark = '#34383c',
  frame = '#2c3034',
  steel = 'metal:#4d565f',
  gap = '#2a1713',
  tile = 'slate:#b07359',
  glass = 'glass:#54707c',
  frosted = 'glass:#a9c0b8',
  blind = '#cdd5c6'
/** Slope of both roofs: half a gable is 3.1 m wide and rises 4.05 m. */
export const eaves = 11.45,
  crest = 15.5,
  half = 3.1,
  pitch = Math.atan2(crest - eaves, half)
const slope = (y: number) => ((y - eaves) * half) / (crest - eaves)

export function quad(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string, uv?: Vec2[]) {
  k.tri(a, b, c, tint, uv && [uv[0], uv[1], uv[2]])
  k.tri(a, c, d, tint, uv && [uv[0], uv[2], uv[3]])
}
export const rect = (l: number, r: number, low: number, high: number): Vec2[] => [
  [l, low],
  [r, low],
  [r, high],
  [l, high],
]
export const flat = (k: Kit, l: number, r: number, low: number, high: number, z: number, tint: string) =>
  quad(k, [l, low, z], [r, low, z], [r, high, z], [l, high, z], tint)
export const face = (k: Kit, ring: Vec2[], holes: Vec2[][], tint: string, z = 0) =>
  cutFace(k, ring, holes, tint, z)
/** Bricks on end, by turning the scan of the coursed wall. */
export const soldiers = (k: Kit, l: number, r: number, low: number, high: number, z = 0.012) =>
  quad(k, [l, low, z], [r, low, z], [r, high, z], [l, high, z], brick, [
    [low, l],
    [low, r],
    [high, r],
    [high, l],
  ])
/** The four sides of a rectangular opening. */
export function sides(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  front: number,
  back: number,
  tint: string
) {
  const depth = front - back,
    z = (front + back) / 2,
    e = 0.01
  for (const x of [l - e, r + e]) k.box(x, (low + high) / 2, z, 2 * e, high - low, depth, tint)
  for (const y of [low - e, high + e]) k.box((l + r) / 2, y, z, r - l, 2 * e, depth, tint)
}
/** Slats of a louvre: a dark sheet with lighter lines, two triangles each. */
export function louvre(k: Kit, l: number, r: number, low: number, high: number, z: number, step = 0.085) {
  flat(k, l, r, low, high, z, '#25282b')
  const n = Math.max(1, Math.round((high - low) / step)),
    h = (high - low) / n
  for (let i = 0; i < n; i++) flat(k, l, r, low + h * (i + 0.42), low + h * (i + 0.94), z + 0.006, '#4b5054')
}
const chance = (n: number) => {
  const v = Math.sin(n * 91.7) * 43758.5
  return v - Math.floor(v)
}
/** One glazed light: a clear pane with a frosted foot in a dark frame, and a blind in some rooms. */
export function light(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  z: number,
  seed: number,
  foot = 0.5
) {
  const e = 0.05,
    n = chance(seed)
  flat(k, l, r, low, high, z, glass)
  if (foot) flat(k, l + e, r - e, low + e, low + foot, z + 0.006, frosted)
  if (n < 0.55) flat(k, l + e, r - e, high - e - (high - low - foot) * (0.25 + n), high - e, z + 0.006, blind)
  for (const x of [l + e / 2, r - e / 2]) k.box(x, (low + high) / 2, z + 0.02, e, high - low, 0.05, frame)
  for (const y of [low + e / 2, high - e / 2]) k.box((l + r) / 2, y, z + 0.021, r - l, e, 0.05, frame)
}

/** Two tall slots in stone frames with a strip of louvres between them, through both floors. */
export const slots = { foot: 3.62, head: 9.36, w: 2.32, one: 1.04, edge: 0.13 }
export const slotHole = (x: number): Vec2[] => rect(x - slots.w / 2, x + slots.w / 2, slots.foot, slots.head)
export function slotPair(k: Kit, x: number, out: number, seed: number) {
  const { foot, head, w, one, edge } = slots,
    z = -0.17,
    deep = out - z,
    mid = (out + z) / 2,
    y = (foot + head) / 2
  for (const s of [-1, 1]) {
    const c = x + (s * (w - one)) / 2,
      [l, r] = [c - one / 2 + edge, c + one / 2 - edge]
    for (const e of [-1, 1]) k.box(c + (e * (one - edge)) / 2, y, mid, edge, head - foot, deep, stone)
    k.box(c, head - edge / 2, mid, one - 2 * edge, edge, deep, stone)
    // The sill stands a little farther out than the frame.
    k.box(c, foot + 0.045, mid + 0.03, one + 0.02, 0.09, deep + 0.06, stone)
    louvre(k, l, r, 8.7, head - edge, z)
    light(k, l, r, 6.57, 8.7, z, seed + s)
    louvre(k, l, r, 5.83, 6.57, z)
    light(k, l, r, foot + 0.09, 5.83, z, seed + s + 40)
  }
  const strip = w / 2 - one
  louvre(k, x - strip, x + strip, foot, head, -0.09, 0.15)
  k.box(x, foot + 0.02, -0.06, 2 * strip, 0.04, 0.1, dark)
}

/** What stands over a pair of slots: two windows, a dormer or nothing. */
export type Bay = { x: number; kind: 'windows' | 'dormer' }
const band = { low: 9.93, high: 11.2 }
const dormer = { sill: 10.08, inner: 0.88, outer: 1.38, shoulder: 11.45, apex: 12.85, head: 12.2 }
/** The metal storey between the stone band and the gutter, from l to r. */
export function metalStorey(k: Kit, l: number, r: number, bays: Bay[], seed: number, out = 0) {
  const z = -0.05,
    drawn = bays.filter((b) => b.kind === 'windows'),
    stops = bays
      .filter((b) => b.kind === 'dormer')
      .flatMap(({ x }) => [x - dormer.outer, x + dormer.outer])
      .sort((a, b) => a - b),
    ends = [l, ...stops, r]
  // The dormers interrupt the cladding, the shadow under the eaves and the gutter.
  for (let i = 0; i < ends.length; i += 2) {
    const [a, b] = [ends[i], ends[i + 1]],
      m = (a + b) / 2,
      own = drawn.filter(({ x }) => x > a && x < b),
      windows = own.flatMap(({ x }) => [x - 0.68, x + 0.68])
    face(
      k,
      rect(a, b, band.low, band.high),
      windows.map((x) => rect(x - 0.41, x + 0.41, 10.07, 11)),
      metal,
      z
    )
    windows.forEach((x, j) => {
      sides(k, x - 0.41, x + 0.41, 10.07, 11, z, z - 0.13, dark)
      light(k, x - 0.41, x + 0.41, 10.07, 11, z - 0.12, seed + 3 * i + j, 0)
    })
    for (const { x } of own) louvre(k, x - 0.26, x + 0.26, 10.07, 11, z + 0.01)
    for (let x = a + 0.22; x < b - 0.1; x += 0.44)
      if (own.every((o) => Math.abs(x - o.x) > 1.12))
        k.box(x, (band.low + band.high) / 2, z + 0.018, 0.026, band.high - band.low, 0.036, metal)
    k.box(m, 11.3, -0.09, b - a, 0.24, 0.1, '#26292b')
    k.box(m, 11.415, 0.05, b - a, 0.1, 0.15, '#2b2e30')
  }
  k.box((l + r) / 2, 9.965, 0.01, r - l, 0.07, 0.16, dark)
  bays.forEach((b, i) => {
    if (b.kind === 'dormer') paintDormer(k, b.x, seed + 7 * i, out)
  })
}
/** Tiles from the gutter to the ridge, cut out under the dormers. */
export function tiles(k: Kit, w: number, bays: Bay[]) {
  const reach = slope(dormer.apex),
    ring: Vec2[] = [[0, 0]]
  for (const { x } of bays.filter((b) => b.kind === 'dormer').sort((a, b) => a.x - b.x))
    ring.push([x - dormer.outer, 0], [x, reach], [x + dormer.outer, 0])
  ring.push([w, 0], [w, half], [0, half])
  const lay = ([x, d]: Vec2): Point => [x, eaves + (d * (crest - eaves)) / half, -d],
    uv = ([x, d]: Vec2): Vec2 => [x, d / Math.cos(pitch)]
  for (const [a, b, c] of triangles(ring, [])) k.tri(lay(a), lay(b), lay(c), tile, [uv(a), uv(b), uv(c)])
}
/** Pointed dormer in a wide metal surround. Its roof runs level into the tiles. */
function paintDormer(k: Kit, x: number, seed: number, out: number) {
  const { sill, inner, outer, shoulder, apex, head } = dormer,
    front = 0.05 + out,
    back = -0.42
  const outline: Vec2[] = [
      [x - outer, band.low],
      [x + outer, band.low],
      [x + outer, shoulder],
      [x, apex],
      [x - outer, shoulder],
    ],
    hole: Vec2[] = [
      [x - inner, sill],
      [x + inner, sill],
      [x + inner, shoulder],
      [x, head],
      [x - inner, shoulder],
    ]
  face(k, outline, [hole], surround, front)
  const skirt = (ring: Vec2[], from: number, to: number, tint: string) =>
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      quad(k, [...a, from], [...b, from], [...b, to], [...a, to], tint, [
        [0, 0],
        [0, 1],
        [1, 1],
        [1, 0],
      ])
    })
  skirt(hole, front, back, 'matte:#54595b')
  // Both cheeks below the eaves, then the two slopes of the little roof.
  for (const s of [-1, 1]) {
    const e = x + s * outer
    quad(k, [e, band.low, front], [e, band.low, -0.06], [e, shoulder, -0.06], [e, shoulder, front], metal)
    const ridge = -slope(apex) - 0.12
    quad(
      k,
      [e + s * 0.03, shoulder - 0.03, front + 0.03],
      [e + s * 0.03, shoulder - 0.03, -0.05],
      [x, apex + 0.02, ridge],
      [x, apex + 0.02, front + 0.03],
      metal
    )
    for (const f of [0.32, 0.66]) {
      const y = shoulder + (apex - shoulder) * f
      k.rod(
        x + s * outer * (1 - f),
        y + 0.02,
        front,
        x + s * outer * (1 - f),
        y + 0.02,
        -slope(y),
        0.018,
        metal,
        4
      )
    }
  }
  // Glass with a post in the middle over a louvred foot.
  const z = back + 0.03
  face(k, hole, [], glass, z)
  louvre(k, x - inner, x + inner, sill, sill + 0.3, z + 0.01)
  if (chance(seed) < 0.7)
    face(
      k,
      [
        [x - inner + 0.06, sill + 0.9],
        [x + inner - 0.06, sill + 0.9],
        [x + inner - 0.06, shoulder],
        [x, head - 0.06],
        [x - inner + 0.06, shoulder],
      ],
      [],
      blind,
      z + 0.008
    )
  k.box(x, (sill + head) / 2, z + 0.03, 0.06, head - sill, 0.06, frame)
  for (const s of [-1, 1]) {
    k.box(x + s * (inner - 0.03), (sill + shoulder) / 2, z + 0.03, 0.06, shoulder - sill, 0.06, frame)
    k.rod(x + s * (inner - 0.03), shoulder, z + 0.03, x, head - 0.03, z + 0.03, 0.034, frame, 4)
  }
  k.box(x, sill + 0.31, z + 0.03, 2 * inner, 0.05, 0.06, frame)
}

/**
 * Glazing on a roof that rises away from the wall: middle, width, lower and upper edge as
 * distances behind the wall, and the number of panes.
 */
export function rooflight(
  k: Kit,
  x: number,
  w: number,
  near: number,
  far: number,
  panes: number,
  tint = glass
) {
  const n = [Math.cos(pitch), Math.sin(pitch)],
    d = (near + far) / 2,
    y = eaves + (d * (crest - eaves)) / half,
    l = (far - near) / Math.cos(pitch)
  const lay = (u: number, v: number, lift: number, wide: number, long: number, thick: number, finish: string) =>
    k.box(
      x + u,
      y + v * Math.sin(pitch) + lift * n[0],
      -d - v * Math.cos(pitch) + lift * n[1],
      wide,
      thick,
      long,
      finish,
      pitch
    )
  lay(0, 0, 0.04, w, l, 0.12, dark)
  const one = w / panes
  for (let i = 0; i < panes; i++) lay(-w / 2 + one * (i + 0.5), 0, 0.075, one - 0.12, l - 0.16, 0.07, tint)
}

/** Box window of metal and glass, one storey high. The wall behind it stays closed. */
export function oriel(k: Kit, l: number, r: number, low: number, high: number, seed: number) {
  const out = 0.5,
    m = (l + r) / 2,
    w = r - l,
    foot = low + 0.57
  k.box(m, (low + high) / 2 + 0.04, 0.02, w + 0.14, high - low + 0.22, 0.05, steel)
  k.box(m, low + 0.02, out / 2 - 0.01, w - 0.02, 0.06, out - 0.02, dark)
  k.box(m, high - 0.05, out / 2, w, 0.1, out, steel)
  flat(k, l, r, low, foot, out, steel)
  flat(k, l + 0.04, r - 0.04, foot, high - 0.1, out - 0.01, 'glass:#7d94a3')
  flat(k, l + 0.051, r - 0.051, high - 0.327 - chance(seed) * 0.3, high - 0.108, out - 0.006, 'glass:#a3bbc0')
  for (const [x, turn] of [
    [l, -1],
    [r, 1],
  ]) {
    const [a, b] = turn < 0 ? [0.04, out] : [out, 0.04]
    quad(k, [x, low, a], [x, low, b], [x, foot, b], [x, foot, a], steel)
    quad(k, [x, foot, a], [x, foot, b], [x, high - 0.1, b], [x, high - 0.1, a], 'glass:#6b7f86')
    k.box(x - turn * 0.02, (foot + high) / 2 - 0.05, out - 0.02, 0.045, high - foot - 0.1, 0.05, frame)
  }
  k.box(m, foot, out - 0.015, w, 0.05, 0.05, frame)
}

/** Diamond of bricks on end that stand out of the head of a gable. */
export function diamond(k: Kit, x: number) {
  // Richard Fraser's close elevation for bb+c shows ten rows. A shorter
  // horizontal header joins each pair of projecting upright bricks.
  const rows = [6, 7, 6, 7, 6, 5, 4, 3, 2, 1],
    pitch = 0.337
  for (const [j, n] of rows.entries()) {
    const y = 12.01 + 0.225 * j
    for (let i = 0; i < n; i++) {
      const c = x + (i - (n - 1) / 2) * pitch
      k.box(c, y, 0.042, 0.106, 0.215, 0.09, (i + j) % 3 ? 'brick:#ffc9a7' : 'brick:#f3ad89')
      if (i > 0) k.box(c - pitch / 2, y, 0.029, 0.212, 0.067, 0.063, 'brick:#eeab8c')
    }
  }
}

/** Bricks left out in every second place, drawn as dark holes. */
export function openBrick(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  z = 0.008,
  [w, h]: Vec2 = [0.11, 0.075],
  tint = gap
) {
  const n = Math.max(1, Math.round((r - l) / w)),
    m = Math.max(1, Math.round((high - low) / (2 * h))),
    [dx, dy] = [(r - l) / n, (high - low) / m]
  for (let j = 0; j < m; j++)
    for (let i = j % 2; i < n; i += 2)
      flat(k, l + dx * (i + 0.08), l + dx * (i + 0.92), low + dy * (j + 0.18), low + dy * (j + 0.86), z, tint)
}

/** Square stack: open brickwork on all four sides, a course on end and a dark cap. In front space. */
export function stack(k: Kit, t0: number, t1: number, s0: number, s1: number, base: number) {
  const top = 17.5,
    [w, d] = [t1 - t0, s1 - s0]
  k.at((t0 + t1) / 2, 0, -(s0 + s1) / 2, 0, () => {
    for (const [turn, width, depth] of [
      [0, w, d],
      [Math.PI / 2, d, w],
      [Math.PI, w, d],
      [-Math.PI / 2, d, w],
    ])
      k.at((Math.sin(turn) * depth) / 2, 0, (Math.cos(turn) * depth) / 2, turn, () => {
        const e = width / 2
        flat(k, -e, e, base, 17.18, 0, brick)
        soldiers(k, -e, e, 17.18, top, 0)
        openBrick(k, -e + 0.33, e - 0.33, 15.66, 17.1, 0.008, [0.112, 0.0375])
      })
    k.box(0, top + 0.03, 0, w + 0.06, 0.06, d + 0.06, '#3a3d3e')
  })
}

/** Stone coping from an eave up to the apex, s metres deep from the front, with its kneeler. In front space. */
export function coping(k: Kit, eave: number, apex: number, near: number, far: number) {
  const s = Math.sign(apex - eave),
    l = Math.hypot(half, crest - eaves) + 0.24,
    z = -(near + far) / 2,
    d = far - near,
    m = (eave + apex) / 2
  k.box(
    m - s * 0.07 - s * Math.sin(pitch) * 0.05,
    (eaves + crest) / 2 + 0.05,
    z,
    l,
    0.17,
    d,
    stone,
    0,
    0,
    s * pitch
  )
  k.box(eave + s * 0.13, eaves - 0.09, z + 0.004, 0.38, 0.36, d + 0.004, stone)
}
