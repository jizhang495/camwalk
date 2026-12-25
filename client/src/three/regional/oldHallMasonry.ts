import { ShapeUtils, Vector2 } from 'three'
import type { Kit } from '../kit'
import { along, door, paned, type P2, type V3 } from './castleEndTimber'

// Stonework shared by the School of Pythagoras and Merton Hall. Everything is
// drawn in the frame of its own wall, with x to the right, y up and z out of
// doors. All sizes are in metres.
export const barnack = 'portland:#d3cab4',
  weathered = 'portland:#96918a',
  restored = 'portland:#ecdfbd',
  paleLead = 'metal:#c4cad0'

// The scans have a colour of their own, so these tints are the wanted colour
// divided by the mean of the scan. Bed and stones of one wall belong together.
export const clunch = {
    bed: 'plaster:#9d8f76',
    tints: ['#f6f1e2', '#ebe4d0', '#e0d6bf', '#d6cdb6', '#f1ede2', '#c9bfa8', '#b2a78e', '#958a75'].map(
      (t) => 'portland:' + t
    ),
  },
  buff = {
    bed: 'plaster:#93836a',
    tints: ['#cfc5ae', '#bfb49b', '#b0a48b', '#dcd3bf', '#9f937b', '#b9a886', '#8d816b'].map(
      (t) => 'portland:' + t
    ),
  },
  fieldstone = {
    bed: 'rubble:#e6dcc6',
    tints: ['#6f6657', '#5c554b', '#85796a', '#7a6f5e', '#988b74', '#ad9c7e', '#4b463f'].map(
      (t) => 'portland:' + t
    ),
  },
  squared = ['#857a68', '#948872', '#7a6f5d', '#a19479', '#8d7f68', '#6f6555'].map((t) => 'portland:' + t),
  greyed = ['#9b9586', '#aaa391', '#8d8674', '#b5ad9a', '#988d76', '#807869'].map((t) => 'portland:' + t)

const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const less = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const plus = (a: V3, b: V3, t = 1): V3 => [a[0] + b[0] * t, a[1] + b[1] * t, a[2] + b[2] * t]
export const unit = (a: V3): V3 => {
  const l = Math.hypot(...a)
  return [a[0] / l, a[1] / l, a[2] / l]
}

/** A flat convex face with its courses level and in scale, turned to look the given way. */
export function facet(k: Kit, points: V3[], toward: V3, tint: string) {
  let n = cross(less(points[1], points[0]), less(points[2], points[0]))
  if (dot(n, toward) < 0) {
    points = points.slice().reverse()
    n = [-n[0], -n[1], -n[2]]
  }
  n = unit(n)
  // A level face takes its courses along x.
  const up: V3 = Math.abs(n[1]) > 0.999 ? [0, 0, -1] : unit([-n[0] * n[1], 1 - n[1] * n[1], -n[2] * n[1]])
  const side = cross(up, n)
  const uv = (p: V3): P2 => [dot(p, side), dot(p, up)]
  for (let i = 2; i < points.length; i++)
    k.tri(points[0], points[i - 1], points[i], tint, [uv(points[0]), uv(points[i - 1]), uv(points[i])])
}

/** An upright sheet with openings of any outline. A grain of 2 halves the stones of its scan. */
export function pierced(k: Kit, outline: P2[], z: number, tint: string, cuts: P2[][] = [], grain = 1) {
  const ring = (points: P2[], back: boolean) => {
    const r = points.map(([x, y]) => new Vector2(x, y))
    return ShapeUtils.isClockWise(r) === back ? r : r.reverse()
  }
  const contour = ring(outline, false),
    holes = cuts.map((c) => ring(c, true)),
    all = [...contour, ...holes.flat()]
  for (const [a, b, c] of ShapeUtils.triangulateShape(contour, holes)) {
    const [p, q, r] = [all[a], all[b], all[c]].map((v): V3 => [v.x, v.y, z])
    const face = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]) > 0 ? [p, q, r] : [p, r, q]
    k.tri(
      face[0],
      face[1],
      face[2],
      tint,
      face.map(([x, y]): P2 => [x * grain, y * grain])
    )
  }
}
/** The returns of an opening, from the face back to the given depth. */
export function jambs(k: Kit, cut: P2[], z: number, depth: number, tint: string) {
  const turn = ShapeUtils.isClockWise(cut.map(([x, y]) => new Vector2(x, y))) ? -1 : 1
  cut.forEach(([x, y], i) => {
    const [u, v] = cut[(i + 1) % cut.length]
    facet(
      k,
      [
        [x, y, z],
        [u, v, z],
        [u, v, z - depth],
        [x, y, z - depth],
      ],
      [turn * (y - v), turn * (u - x), 0],
      tint
    )
  })
}
export const box = (x: number, y: number, w: number, h: number): P2[] => [
  [x - w / 2, y],
  [x + w / 2, y],
  [x + w / 2, y + h],
  [x - w / 2, y + h],
]

/** Outline of an opening under an arch. A flat ellipse serves for a segmental head. */
export function arched(x: number, foot: number, half: number, spring: number, rise: number, steps = 12): P2[] {
  const line: P2[] = [
    [x - half, foot],
    [x + half, foot],
  ]
  for (let i = 0; i <= steps; i++) {
    const a = (Math.PI * i) / steps
    line.push([x + half * Math.cos(a), spring + rise * Math.sin(a)])
  }
  return line
}
/** The same under a pointed head struck from the far springing. */
export function gothic(x: number, foot: number, half: number, spring: number, rise: number, steps = 5): P2[] {
  const line: P2[] = [
    [x - half, foot],
    [x + half, foot],
  ]
  for (const s of [1, -1])
    for (let i = 0; i <= steps; i++) {
      const t = (s > 0 ? i : steps - i) / steps
      if (s < 0 && !i) continue
      line.push([x + s * half * (1 - t * t), spring + rise * t * (1.35 - 0.35 * t)])
    }
  return line
}
/** Dark glass with real lead bars. A shared pattern would run into stripes on these diagonal walls. */
export function quarries(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  z: number,
  cols: number,
  rows: number
) {
  k.box(x, y + h / 2, z, w, h, 0.02, 'glass:#39434a')
  for (let i = 1; i < cols; i++)
    k.box(x - w / 2 + (w * i) / cols, y + h / 2, z + 0.012, 0.011, h, 0.012, '#54575a')
  for (let i = 1; i < rows; i++) k.box(x, y + (h * i) / rows, z + 0.012, w, 0.011, 0.012, '#54575a')
}
// One light with a trefoiled head: two side foils, a pointed one and a cusp
// between each pair. The head is 1.75 half widths tall.
const foils: P2[] = [
  [1, 0],
  [1, 0.3],
  [0.88, 0.52],
  [0.58, 0.66],
  [0.68, 0.86],
  [0.6, 1.14],
  [0.36, 1.46],
  [0, 1.75],
]
export function trefoil(x: number, foot: number, half: number, spring: number): P2[] {
  const right = foils.map(([u, v]): P2 => [x + half * u, spring + half * v])
  const left = foils
    .slice(0, -1)
    .reverse()
    .map(([u, v]): P2 => [x - half * u, spring + half * v])
  return [[x - half, foot], [x + half, foot], ...right, ...left]
}

const noise = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return s - Math.floor(s)
}
// Lengths of a level line that lie on the wall and clear of its openings.
function runs(y: number, outline: P2[], cuts: P2[][]) {
  const crossings = (ring: P2[]) => {
    const xs: number[] = []
    ring.forEach(([x, v], i) => {
      const [u, w] = ring[(i + 1) % ring.length]
      if (v > y !== w > y) xs.push(x + ((u - x) * (y - v)) / (w - v))
    })
    return xs.sort((a, b) => a - b)
  }
  let free: P2[] = []
  const edges = crossings(outline)
  for (let i = 0; i + 1 < edges.length; i += 2) free.push([edges[i], edges[i + 1]])
  for (const cut of cuts) {
    const c = crossings(cut)
    for (let i = 0; i + 1 < c.length; i += 2)
      free = free.flatMap(([a, b]): P2[] =>
        c[i + 1] <= a || c[i] >= b
          ? [[a, b]]
          : (
              [
                [a, c[i]],
                [c[i + 1], b],
              ] as P2[]
            ).filter(([l, r]) => r > l)
      )
  }
  return free
}
const shared = (a: P2[], b: P2[]) =>
  a.flatMap(([l, r]) => b.map(([u, v]): P2 => [Math.max(l, u), Math.min(r, v)])).filter(([l, r]) => r > l)

export type Laying = {
  /** Mean height and width of a stone. */
  h: number
  w: number
  tints: string[]
  /** Share of the bed that carries stones. */
  fill?: number
  /** Swell of each face in front of its joints. Flat stones cost less. */
  proud?: number
  seed?: number
  gap?: number
}
// Field stones laid in wavering courses over a bed of mortar. Every stone keeps
// clear of the openings. The surface comes from a plain part of the ashlar scan.
export function stones(k: Kit, outline: P2[], z: number, cuts: P2[][], o: Laying) {
  const { h, w, tints, fill = 1, proud = 0, seed = 1, gap = 0.013 } = o
  const lay = (l: number, r: number, low: number, high: number, n: (j: number) => number, i: number) => {
    const c = (l + r) / 2,
      m = (low + high) / 2,
      half = (r - l) / 2,
      rise = (high - low) / 2
    const ring: V3[] = [
      [l, m + rise * (n(5) - 0.5), z],
      [c - half * (0.66 + 0.32 * n(6)), low, z],
      [c + half * (0.66 + 0.32 * n(7)), low, z],
      [r, m + rise * (n(8) - 0.5), z],
      [c + half * (0.6 + 0.38 * n(9)), high, z],
      [c - half * (0.6 + 0.38 * n(10)), high, z],
    ]
    const tint = tints[Math.floor(n(11) * tints.length)],
      uv = ([u, v]: V3): P2 => [1.05 + u - c, 2.7 + v - m]
    if (proud) {
      const peak: V3 = [
        c + half * 0.3 * (n(12) - 0.5),
        m + rise * 0.3 * (n(13) - 0.5),
        z + proud * (0.5 + n(14)),
      ]
      for (let j = 0; j < 6; j++) {
        const p = ring[j],
          q = ring[(j + 1) % 6]
        k.tri(p, q, peak, tint, [uv(p), uv(q), uv(peak)])
      }
    } else {
      // A flat slab has one knocked corner and no point at its ends.
      const chop = Math.min(half * 0.7, rise * (0.4 + n(12))),
        slab: V3[] = [
          [l, low + rise * 0.5 * n(5), z],
          [r - chop, low, z],
          [r, low + rise * (0.5 + 0.5 * n(8)), z],
          [r - rise * 0.6 * n(9), high, z],
          [l + rise * 0.6 * n(10), high, z],
        ]
      // Turn every other slab round, so the corners do not all match.
      const face = i % 2 ? slab : slab.map(([u, v]): V3 => [l + r - u, low + high - v, z])
      for (let j = 2; j < 5; j++)
        k.tri(face[0], face[j - 1], face[j], tint, [uv(face[0]), uv(face[j - 1]), uv(face[j])])
    }
  }
  const ys = outline.map((p) => p[1]),
    top = Math.max(...ys)
  let y = Math.min(...ys) + 0.01
  for (let row = 0; y < top - 0.05 && row < 200; row++) {
    const tall = Math.min(top - y, h * (0.75 + 0.5 * noise(row, seed)))
    let free = runs(y + 0.012, outline, cuts)
    for (const t of [0.5, 1]) free = shared(free, runs(y + tall * t - 0.012, outline, cuts))
    for (const [a, b] of free) {
      let x = a + gap * noise(row, 3)
      for (let i = 0; x < b - 0.05 && i < 400; i++) {
        const n = (j: number) => noise(row * 7.3 + i + a, j + seed)
        let wide = w * (0.5 + n(1))
        if (b - x - wide < w * 0.4) wide = b - x
        const l = x + gap / 2,
          r = x + wide - gap / 2
        x += wide
        if (n(2) > fill || r - l < 0.03) continue
        // Now and then two thin stones share the height of a course.
        const split = tall > 0.12 && n(15) < 0.3 ? 0.35 + 0.3 * n(16) : 1
        lay(l, r, y + gap / 2 + 0.008 * n(3), y + tall * split - gap / 2 - (split < 1 ? 0 : 0.012 * n(4)), n, i)
        if (split < 1) lay(l, r, y + tall * split + gap / 2, y + tall - gap / 2, (j) => n(j + 20), i + 1)
      }
    }
    y += tall
  }
}
// The pale clunch stands in soft irregular lumps, brown field stone in thin
// broken courses. Hidden outlines carry the bed but no stones.
export const lumps: Omit<Laying, 'tints'> = { h: 0.175, w: 0.23, proud: 0.013 },
  slabs: Omit<Laying, 'tints'> = { h: 0.092, w: 0.29, fill: 0.5, gap: 0.016 }
export function masonry(
  k: Kit,
  z: number,
  outline: P2[],
  wall: { bed: string; tints: string[] },
  laying: Omit<Laying, 'tints'>,
  cuts: P2[][] = [],
  hidden: P2[][] = []
) {
  pierced(k, outline, z, wall.bed, cuts, 2.1)
  stones(k, outline, z + 0.004, [...cuts, ...hidden], { ...laying, tints: wall.tints })
}
/** Small squared blocks in level courses, broken at the joints of the course below. */
export function courses(
  k: Kit,
  x0: number,
  x1: number,
  low: number,
  high: number,
  z: number,
  tints: string[],
  { h = 0.17, w = 0.27, seed = 1 } = {}
) {
  const rows = Math.max(1, Math.round((high - low) / h)),
    tall = (high - low) / rows,
    count = Math.max(1, Math.round((x1 - x0) / w))
  for (let row = 0; row < rows; row++) {
    const y = low + row * tall
    const joints = [x0]
    for (let i = 1; i < count + (row % 2); i++)
      joints.push(x0 + ((x1 - x0) * (i - (row % 2 ? 0.5 : 0) + 0.24 * (noise(row, i + seed) - 0.5))) / count)
    joints.push(x1)
    for (let i = 1; i < joints.length; i++) {
      const l = joints[i - 1] + 0.006,
        r = joints[i] - 0.006
      if (r - l < 0.03) continue
      facet(
        k,
        [
          [l, y + 0.006, z],
          [r, y + 0.006, z],
          [r, y + tall - 0.006, z],
          [l, y + tall - 0.006, z],
        ],
        [0, 0, 1],
        tints[Math.floor(noise(row * 3.1 + i, seed) * tints.length)]
      )
    }
  }
}
// Single tiles that have weathered or been replaced, laid on the courses of a
// slope. e runs along the ridge and f down the slope from the corner o.
export function patina(
  k: Kit,
  o: V3,
  e: V3,
  f: V3,
  long: number,
  deep: number,
  count: number,
  {
    on,
    dip,
    seed = 1,
  }: { on: (x: number, z: number) => boolean; dip?: (x: number, z: number) => number; seed?: number }
) {
  for (let i = 0; i < count; i++) {
    const u = noise(i, seed) * long,
      v = (Math.floor((noise(i, seed + 1) * deep) / 0.1036) + 0.5) * 0.1036
    if (v > deep - 0.05) continue
    const at = (s: number, t: number): V3 => {
      const p = plus(plus(o, e, u + s * 0.082), f, v + t * 0.049)
      return [p[0], p[1] + 0.013 - (dip?.(p[0], p[2]) ?? 0), p[2]]
    }
    const face = [at(-1, 1), at(1, 1), at(1, -1), at(-1, -1)]
    if (face.every(([x, , z]) => on(x, z)))
      facet(k, face, [0, 1, 0], aged[Math.floor(noise(i, seed + 2) * aged.length)])
  }
}
const aged = [
  'portland:#a79b8d',
  'portland:#95877a',
  'portland:#a48574',
  'portland:#8f7061',
  'portland:#5d5049',
  'portland:#6c5e53',
  'portland:#978b72',
]

// Dressed corner stones in alternate long and short courses. The corner points
// left or right along x and stands proud by a few millimetres on both faces.
export function quoins(
  k: Kit,
  x: number,
  z: number,
  low: number,
  high: number,
  side: number,
  tint: string,
  long = 0.36,
  short = 0.2
) {
  const n = Math.max(1, Math.round((high - low) / 0.29)),
    h = (high - low) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? long : short,
      d = i % 2 ? short : long
    k.box(x - side * (w / 2 - 0.012), low + h * (i + 0.5), z - d / 2 + 0.012, w, h - 0.014, d, tint)
  }
}

/** A white door, glazed above one fielded panel, without the dark shadow lines of a painted street door. */
export function gardenDoor(k: Kit, x: number, foot: number, w: number, head: number, z: number, net = false) {
  const h = head - foot,
    white = '#f2f0ea'
  door(k, x, foot, w, head, white, { kind: 'glazed', frame: white, z, knob: 1, step: 'portland:#c2bfb8' })
  paned(k, x, foot + h * 0.24, w * 0.76, h * 0.69, {
    cols: 3,
    rows: 5,
    frame: white,
    bar: white,
    f: 0.035,
    z: z + 0.028,
    sill: false,
    ...(net ? { drape: 'net' as const } : {}),
  })
  k.box(x, foot + h * 0.13, z + 0.031, w * 0.7, h * 0.15, 0.012, '#d3d0c7')
  k.box(x, foot + h * 0.13, z + 0.036, w * 0.62, h * 0.12, 0.014, white)
}

export type Stage = {
  /** Width along the wall and depth in front of it. */
  w: number
  d: number
  /** Height of the front edge, then the rise of the weathering above it. */
  top: number
  cap: number
}
// A staged buttress from the ground up. Each weathering leans back to the face
// of the stage above and the last one to the wall.
export function buttress(
  k: Kit,
  x: number,
  foot: number,
  stages: Stage[],
  core: string,
  edge = barnack,
  slope = weathered,
  blocks: string[] = []
) {
  let low = foot
  stages.forEach(({ w, d, top, cap }, i) => {
    const next = stages[i + 1],
      back = next?.d ?? 0,
      high = top + cap,
      l = x - w / 2,
      r = x + w / 2
    facet(
      k,
      [
        [l, low, d],
        [r, low, d],
        [r, top, d],
        [l, top, d],
      ],
      [0, 0, 1],
      core
    )
    for (const s of [-1, 1]) {
      const u = x + (s * w) / 2
      facet(
        k,
        [
          [u, low, 0],
          [u, low, d],
          [u, top, d],
          [u, high, back],
          [u, high, -0.02],
        ],
        [s, 0, 0],
        core
      )
      if (w > 0.6) quoins(k, u, d, low, top, s, edge, w > 0.7 ? 0.24 : 0.2, w > 0.7 ? 0.15 : 0.12)
      if (blocks.length)
        along(k, s > 0 ? [u, d] : [u, 0], s > 0 ? [u, 0] : [u, d], (deep) =>
          courses(k, 0, deep, low + 0.01, top - 0.01, 0.005, blocks, { seed: x + s + i })
        )
    }
    if (blocks.length) courses(k, l, r, low + 0.01, top - 0.01, d + 0.005, blocks, { seed: x + i })
    // The sloping cap oversails a little on three sides.
    const run = Math.hypot(d - back, cap)
    facet(
      k,
      [
        [l, top, d],
        [r, top, d],
        [r, high, back],
        [l, high, back],
      ],
      [0, 1, 1],
      slope
    )
    k.box(
      x,
      top + cap / 2 + 0.012,
      (d + back) / 2 + 0.025,
      w + 0.09,
      0.075,
      run + 0.07,
      slope,
      Math.atan2(cap, d - back)
    )
    if (next && next.w < w)
      facet(
        k,
        [
          [l, high, 0],
          [r, high, 0],
          [r, high, back],
          [l, high, back],
        ],
        [0, 1, 0],
        slope
      )
    low = high
  })
}

/** Lead dressed over a hip or valley: a roll with a flat wing towards a point of either slope. */
export function leadHip(k: Kit, a: V3, b: V3, slopes: [V3, V3], wide = 0.17, tint = paleLead) {
  const run = unit(less(b, a)),
    lift: V3 = [0, 0.03, 0]
  for (const p of slopes) {
    const v = less(p, a)
    const wing = unit(plus(v, run, -dot(v, run)))
    const q: V3[] = [a, b, plus(b, wing, wide), plus(a, wing, wide)]
    facet(
      k,
      q.map((c) => plus(c, lift)),
      [0, 1, 0],
      tint
    )
  }
  k.rod(a[0], a[1] + 0.03, a[2], b[0], b[1] + 0.03, b[2], 0.045, tint, 6)
}
