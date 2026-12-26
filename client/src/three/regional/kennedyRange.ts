import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, dusky, girdle, panel, pipe, roof, sash } from './cloughHall'
import {
  arc,
  carved,
  cut,
  iron,
  lead,
  pane,
  panes,
  ribbon,
  shapedWall,
  side,
  sides,
  tile,
  wall,
  white,
  type Point,
} from './newnhamLibrary'

// The Kennedy Building: a long house under a mansard roof, two gabled bays
// towards the garden and a lower range with a stone arcade on the avenue.
// U runs east along the garden front from its west corner, V south out of
// it. See blocks/w125080874.ts for the sources.
const eave = 7.4,
  level = 3.55,
  bend = 10.2,
  crest = 13.05,
  slope = 0.55
// Brown-red facing brick and bright rubbed brick. The two differ more here
// than on Clough Hall, on every photograph since 2000.
const red = 'brick:#d2a897',
  field = 'brick:#b58c7d',
  rubbed = 'brick:#f2ac88'
const stone = 'portland:#ebe3d3',
  worn = 'stone:#978e7a',
  brown = 'brick:#a98776',
  dim = 'glass:#5d7384'
/** Distance in from the wall and height along the bell-cast lower slope. */
const cast: Vec2[] = [
  [-0.55, eave],
  [0.05, 7.95],
  [0.45, 8.75],
  [1.15, bend],
]
const start = 0.85,
  top = bend + 0.2

// Rusticated brick: level courses with a sunk joint between them.
export function quoin(k: Kit, x: number, w: number, low: number, high: number, out = 0.09) {
  const n = Math.max(1, Math.round((high - low) / 0.38)),
    step = (high - low) / n
  for (let i = 0; i < n; i++)
    k.box(x, low + (i + 0.5) * step, out / 2 - 0.03, w, step - 0.07, out + 0.06, rubbed)
}
/** One at both ends of a wall. They pass the corner, so two walls meet in one block. */
function corners(k: Kit, w: number, low: number, high: number, which = sides) {
  for (const s of which) quoin(k, s * (w / 2 - 0.275), 0.69, low, high)
}

type Arched = { posts?: number[]; pitch?: number; surround?: number; z?: number; sill?: boolean }
// Round-headed white window with a grid of small panes up to the curve.
export function gridArch(
  k: Kit,
  x: number,
  low: number,
  spring: number,
  w: number,
  cols: number,
  { posts = [], pitch = 0.33, surround = 0.2, z = 0, sill = true }: Arched = {}
) {
  const r = w / 2,
    f = 0.09,
    inner = r - f * 0.8,
    h = spring - low
  if (h > 0.05) {
    k.box(x, low + h / 2, z + 0.02, 2 * inner, h, 0.03, pane)
    for (const s of sides) k.box(x + s * (r - f / 2), low + h / 2, z + 0.04, f, h, 0.12, white)
  }
  const rim = arc(x, spring, inner, inner, 0, Math.PI, 12)
  for (let i = 1; i < rim.length; i++)
    k.tri([x, spring, z + 0.035], [...rim[i - 1], z + 0.035], [...rim[i], z + 0.035], pane)
  ribbon(k, arc(x, spring, r - f / 2, r - f / 2, 0, Math.PI, 12), z + 0.04, f, 0.12, white)
  k.box(x, low + f / 2, z + 0.042, w - 0.02, f, 0.124, white)
  for (let i = 1; i < cols; i++) {
    const u = 2 * inner * (i / cols - 0.5),
      t = spring + Math.sqrt(inner * inner - u * u)
    k.box(x + u, (low + t) / 2, z + 0.05, posts.includes(i) ? 0.085 : 0.028, t - low, 0.05, white)
  }
  for (let y = low + pitch; y < spring + inner - 0.15; y += pitch) {
    const half = y < spring ? inner : Math.sqrt(inner * inner - (y - spring) ** 2)
    k.box(x, y, z + 0.047, 2 * half, 0.028, 0.044, white)
  }
  if (surround)
    ribbon(k, arc(x, spring, r + surround / 2, r + surround / 2, 0, Math.PI, 12), z, surround, 0.07, rubbed)
  if (sill) k.box(x, low - 0.05, z + 0.05, w + 0.16, 0.1, 0.18, dusky)
}

// Fanlight with one inner arch and spokes, over two rows of panes. `ry`
// flattens the head.
export function spokes(
  k: Kit,
  x: number,
  low: number,
  spring: number,
  r: number,
  ry: number,
  z: number,
  tint = pane,
  n = 8
) {
  const f = 0.07,
    h = spring - low
  const at = (t: number, s: number): Vec2 => [
    x + (r - f / 2) * s * Math.cos(t),
    spring + (ry - f / 2) * s * Math.sin(t),
  ]
  const curve = (s: number, m: number) => Array.from({ length: m + 1 }, (_, i) => at((Math.PI * i) / m, s))
  k.box(x, low + h / 2, z, 2 * r - f, h, 0.02, tint)
  const rim = curve(1, 12)
  for (let i = 1; i < rim.length; i++)
    k.tri([x, spring, z + 0.01], [...rim[i - 1], z + 0.01], [...rim[i], z + 0.01], tint)
  ribbon(k, rim, z + 0.02, f, 0.09, white)
  ribbon(k, curve(0.52, 8), z + 0.02, 0.03, 0.04, white)
  for (let i = 1; i < n; i++) {
    const t = (Math.PI * i) / n,
      a = at(t, 0.52),
      b = at(t, 0.97)
    ribbon(k, [a, b], z + 0.02, 0.028, 0.036, white)
  }
  k.box(x, (low + spring + ry) / 2, z + 0.02, 0.06, spring + ry - low - 0.04, 0.05, white)
  for (const s of sides) {
    k.box(x + s * (r - f / 2), low + h / 2, z + 0.02, f, h, 0.09, white)
    k.box(x + s * (r - f) * 0.5, low + h / 2, z + 0.02, 0.028, h, 0.036, white)
  }
  for (const y of [low + h * 0.5, spring]) k.box(x, y, z + 0.021, 2 * r - f, 0.03, 0.038, white)
  k.box(x, low + f / 2, z + 0.022, 2 * r, f, 0.1, white)
}

// Lead-faced dormer with a flat white cornice, in the plane of the wall
// below. Its head joins the white band at the bend of the roof.
function dormer(k: Kit, x: number, units = 1) {
  const w = 1.22 * units,
    front = -0.4,
    low = 8.55
  k.box(x, (low + bend) / 2, (front - 1.5) / 2, w + 0.12, bend - low, 1.5 + front, 'metal:#777f83')
  k.box(x, low - 0.03, front - 0.05, w + 0.3, 0.07, 0.34, lead)
  for (let i = 0; i < units; i++)
    k.at(x + (i - (units - 1) / 2) * 1.22, 0, front, 0, () =>
      panes(k, 0, low + 0.04, 1.22, bend - low - 0.08, 4, 4, { mid: true, cill: false })
    )
  k.box(x, bend + 0.03, front - 0.42, w + 0.36, 0.12, 1.3, white)
  k.box(x, bend + 0.13, front - 0.4, w + 0.5, 0.09, 1.46, white)
  k.box(x, bend + 0.19, front - 0.4, w + 0.44, 0.03, 1.4, lead)
}

// Tall stack with a blind arch on two sides and four oversailing courses.
function chimney(
  k: Kit,
  x: number,
  z: number,
  low: number,
  high: number,
  w: number,
  d: number,
  tint = brown,
  niche = true
) {
  const cap = high - 0.62,
    neck = high - 2.6
  k.box(x, (low + cap) / 2, z, w, cap - low, d, tint)
  k.box(x, neck - 0.3, z, w + 0.1, 0.12, d + 0.1, tint)
  k.box(x, neck - 0.42, z, w + 0.05, 0.1, d + 0.05, dusky)
  for (const [y, out] of [
    [0, 0.07],
    [0.12, 0.15],
    [0.24, 0.24],
  ])
    k.box(x, cap + y, z, w + 2 * out, 0.12, d + 2 * out, y ? tint : dusky)
  k.box(x, cap + 0.36, z, w + 0.18, 0.1, d + 0.18, dusky)
  k.box(x, cap + 0.44, z, w - 0.1, 0.1, d - 0.1, tint)
  for (const s of sides)
    k.cyl(
      x + (w > d ? s * w * 0.24 : 0),
      cap + 0.58,
      z + (w > d ? 0 : s * d * 0.24),
      0.1,
      0.12,
      0.24,
      'brick:#d8b08d',
      8
    )
  if (!niche) return
  for (const s of sides) {
    const face = z + s * (d / 2 + 0.004),
      n = Math.min(0.42, w * 0.4)
    k.box(x, neck + 0.62, face, n, 1.3, 0.012, 'brick:#7d5547')
    k.cyl(x, neck + 1.27, face, n / 2, n / 2, 0.012, 'brick:#7d5547', 12, Math.PI / 2)
    for (const t of sides) k.box(x + t * (n / 2 + 0.05), neck + 0.62, face, 0.09, 1.3, 0.05, rubbed)
  }
}

// White soffit on small blocks behind a black gutter.
function cornice(k: Kit, a: Vec2, b: Vec2, ends: [number, number] = [0.5, 0.5]) {
  side(k, a, b, (w) => {
    const l = -w / 2 - ends[0],
      r = w / 2 + ends[1],
      x = (l + r) / 2
    k.box(x, eave - 0.07, 0.24, r - l, 0.09, 0.56, white)
    k.box(x, eave - 0.2, 0.05, r - l - 0.8, 0.2, 0.12, white)
    k.box(x, eave - 0.01, 0.545, r - l + 0.06, 0.13, 0.11, iron)
    const n = Math.round((r - l) / 0.56)
    for (let i = 0; i < n; i++) k.box(l + ((i + 0.5) * (r - l)) / n, eave - 0.15, 0.29, 0.13, 0.09, 0.3, white)
  })
}

// Mansard on an outline with a notch in its north-east corner.
function mansard(k: Kit, p: Vec2[]) {
  const e = p[4][0],
    m = p[6][0],
    n = -11.5,
    c = p[5][1]
  const ring: Vec2[] = [
    [0, 0],
    [e, 0],
    [e, c],
    [m, c],
    [m, n],
    [0, n],
  ]
  // Signs that move each corner in from the eaves.
  const into: Vec2[] = [
    [1, -1],
    [-1, -1],
    [-1, 1],
    [-1, 1],
    [-1, 1],
    [1, 1],
  ]
  const at = (i: number, d: number, y: number): Point => {
    const j = i % 6
    return [ring[j][0] + into[j][0] * d, y, ring[j][1] + into[j][1] * d]
  }
  const facing: Point[] = [
    [0, 0.4, 1],
    [1, 0.4, 0],
    [0, 0.4, -1],
    [1, 0.4, 0],
    [0, 0.4, -1],
    [-1, 0.4, 0],
  ]
  for (let i = 0; i < 6; i++)
    for (let j = 1; j < cast.length; j++) {
      const [d, y] = cast[j - 1],
        [f, h] = cast[j]
      panel(k, [at(i, d, y), at(i + 1, d, y), at(i + 1, f, h), at(i, f, h)], tile, facing[i])
    }
  // The upper roof is one hip over the whole width.
  const mid = n / 2,
    reach = -mid - start,
    peak = top + reach * slope
  const w = start,
    x = e - start,
    s = -start,
    t = n + start
  const a: Point = [-mid, peak, mid],
    b: Point = [e + mid, peak, mid]
  panel(k, [[w, top, s], [x, top, s], b, a], tile, [0, 1, 1])
  panel(k, [[w, top, t], [w, top, s], a], tile, [-1, 1, 0])
  panel(k, [[x, top, s], [x, top, t], b], tile, [1, 1, 0])
  panel(k, [[x, top, t], [w, top, t], a, b], tile, [0, 1, -1])
  // Over the notch the lower slope runs on up to the hip.
  const over = (v: number) => top + (v - t) * slope,
    lip = c + 1.15,
    run = lip + 0.55
  panel(
    k,
    [
      [m - 1.15, bend, lip],
      [e - 1.15, bend, lip],
      [e - 1.55, over(run), run],
      [m - 1.15, over(run), run],
    ],
    tile,
    [0, 0.4, -1]
  )
  panel(
    k,
    [
      [m - 1.15, bend, n + 1.15],
      [m - 1.15, bend, run],
      [m - 1.15, over(run), run],
      [m - 1.15, over(n + 1.15), n + 1.15],
    ],
    tile,
    [1, 0.2, 0]
  )
  // White band at the bend, and tiles along the hips and the ridge.
  const band = (u: Vec2, v: Vec2) =>
    side(k, u, v, (l) => {
      k.box(0, bend + 0.06, -0.02, l + 0.3, 0.14, 0.36, white)
      k.box(0, bend + 0.16, 0, l + 0.44, 0.08, 0.5, white)
    })
  const q = 1.05
  band([q, -q], [e - q, -q])
  band([e - q, -q], [e - q, c + q])
  band([m - q, n + q], [q, n + q])
  band([q, n + q], [q, -q])
  const clay = 'brick:#c98673'
  k.rod(...a, ...b, 0.1, clay, 6)
  for (const [u, v, o] of [
    [w, s, a],
    [w, t, a],
    [x, s, b],
    [x, t, b],
  ] as [number, number, Point][]) {
    k.rod(u, top, v, ...o, 0.09, clay, 6)
  }
  for (const i of [0, 1, 2, 5])
    for (let j = 1; j < cast.length; j++) k.rod(...at(i, ...cast[j - 1]), ...at(i, ...cast[j]), 0.075, clay, 6)
}

// White canted bay on the first floor, with a swept foot and a curved head.
function oriel(k: Kit, x: number) {
  const ring = (half: number, front: number, out: number, y: number): Point[] => [
    [x - half, y, 0],
    [x - front, y, out],
    [x + front, y, out],
    [x + half, y, 0],
  ]
  const skin = (a: Point[], b: Point[], finish: string) => {
    for (let i = 1; i < 4; i++)
      panel(k, [a[i - 1], a[i], b[i], b[i - 1]], finish, [i - 2, 0.01, i === 2 ? 1 : 0.5])
  }
  const sill = 4.55,
    head = 6.55
  const foot = [
    ring(1.52, 1.12, 0.82, level + 0.12),
    ring(1.5, 1.1, 0.8, level + 0.26),
    ring(1.36, 0.98, 0.64, level + 0.42),
    ring(1.3, 0.92, 0.6, sill),
  ]
  panel(k, foot[0], white, [0, -1, 0])
  for (let i = 1; i < foot.length; i++) skin(foot[i - 1], foot[i], white)
  const g: Vec2[] = [
    [x - 1.3, 0],
    [x - 0.92, 0.6],
    [x + 0.92, 0.6],
    [x + 1.3, 0],
  ]
  for (let i = 1; i < 4; i++)
    side(k, g[i - 1], g[i], (w) => {
      panes(k, 0, sill, w, head - sill, i === 2 ? 6 : 2, 6, { mid: i === 2, rail: 0.52, cill: false, z: -0.06 })
      k.box(0, sill + 0.03, 0.02, w + 0.1, 0.1, 0.12, white)
      k.box(0, head + 0.06, 0, w + 0.16, 0.16, 0.2, white)
      k.box(0, head + 0.17, 0.05, w + 0.26, 0.08, 0.34, white)
    })
  const flat = ring(1.4, 1, 0.74, head + 0.21)
  panel(k, flat, lead, [0, 1, 0])
  // Segmental head, closed back to the wall with lead.
  const line = Array.from({ length: 9 }, (_, i): Vec2 => {
    const t = i / 4 - 1
    return [x + t * 1.02, head + 0.2 + 0.42 * (1 - t * t)]
  })
  for (let i = 1; i < line.length; i++) {
    const [a, b] = line[i - 1],
      [c, d] = line[i]
    panel(
      k,
      [
        [a, head + 0.2, 0.66],
        [c, head + 0.2, 0.66],
        [c, d, 0.66],
        [a, b, 0.66],
      ],
      white,
      [0, 0, 1]
    )
    panel(
      k,
      [
        [a, b + 0.03, 0.78],
        [c, d + 0.03, 0.78],
        [c, d + 0.03, 0],
        [a, b + 0.03, 0],
      ],
      lead,
      [0, 1, 0]
    )
  }
  ribbon(k, line, 0.7, 0.09, 0.14, white)
}

// Half widths and heights of one gable, from the parapet to its neck.
const outlineOf: Vec2[] = [
  [2.24, 7.85],
  [2.3, 8.3],
  [2.24, 8.8],
  [2, 9.18],
  [1.62, 9.4],
  [1.4, 9.72],
  [1.24, 10.15],
  [1.18, 10.6],
]
function gable(k: Kit, x: number, outer: number) {
  k.at(x, 0, 0, 0, () => {
    shapedWall(k, outlineOf, 0, -0.36, red)
    // Lead on the shoulders. It is broad and pale, and shows from below. The
    // two gables meet in a short valley over a shared scroll.
    for (const s of sides) {
      const out = s === outer,
        line = outlineOf.slice(out ? 1 : 3).map(([u, y]): Vec2 => [s * (u + 0.03), y])
      ribbon(k, line, -0.12, 0.09, 0.62, lead)
      if (!out && x > 0) continue
      const at = out ? s * 1.88 : s * 2.275,
        y = 8.62
      if (!out) {
        k.box(at, 8.5, -0.18, 0.7, 1.32, 0.34, red)
        k.box(at, 9.19, -0.12, 0.66, 0.09, 0.62, lead)
      }
      k.cyl(at, y, 0.05, 0.36, 0.36, 0.16, dusky, 16, Math.PI / 2)
      k.cyl(at, y, 0.14, 0.25, 0.25, 0.06, rubbed, 14, Math.PI / 2)
      k.cyl(at, y, 0.17, 0.13, 0.13, 0.08, carved, 10, Math.PI / 2)
    }
    gridArch(k, 0, 7.88, 7.92, 2.3, 8, { posts: [3, 5], pitch: 0.36, surround: 0.24, z: 0.02, sill: false })
    k.box(0, 9.28, 0.05, 0.24, 0.5, 0.18, carved)
    // Swags under the pediment.
    for (const s of sides) {
      ribbon(k, arc(s * 0.62, 10.12, 0.4, 0.42, Math.PI, 2 * Math.PI, 5), 0.05, 0.14, 0.14, carved)
      k.ball(s * 1.02, 10.05, 0.06, 0.09, 0.2, 0.09, carved)
      k.ball(s * 0.2, 9.98, 0.08, 0.12, 0.22, 0.1, carved)
    }
    k.box(0, 10.42, 0.03, 2.3, 0.14, 0.14, rubbed)
    // Pediment.
    const y = 10.6,
      half = 1.42,
      peak = 11.42
    k.box(0, y + 0.02, -0.12, 2 * half + 0.06, 0.12, 0.6, dusky)
    panel(
      k,
      [
        [-half, y + 0.08, 0.1],
        [half, y + 0.08, 0.1],
        [0, peak, 0.1],
      ],
      rubbed,
      [0, 0, 1]
    )
    for (const s of sides)
      ribbon(
        k,
        [
          [s * (half + 0.08), y + 0.1],
          [0, peak + 0.06],
        ],
        0.12,
        0.12,
        0.2,
        rubbed
      )
  })
}

// Five metres of the front between the two wings, 0.8 m forward.
function gardenCentre(k: Kit, p: Vec2[], base: number) {
  const mid = (p[1][0] + p[2][0]) / 2,
    v = p[1][1],
    pitch = 2.275
  wall(k, p[1], p[2], base, 7.86, red, (w) => {
    for (const s of sides) {
      quoin(k, s * (w / 2 - 0.71), 1.56, base, level - 0.18)
      // Two flat pilasters on a field of rubbed brick.
      k.box(s * (w / 2 - 0.71), (level + 7.05) / 2, 0.02, 1.56, 7.05 - level, 0.1, rubbed)
      for (const u of [0.36, 1.06]) pilasterAt(k, s * (w / 2 - u))
      pilasterAt(k, s * 0.29)
      gridArch(k, s * pitch, 0.78, 2.12, 1.76, 6, { posts: [3], surround: 0.22 })
      oriel(k, s * pitch)
    }
    quoin(k, 0, 1.06, base, level - 0.18)
    k.box(0, (level + 7.05) / 2, 0.01, 1.14, 7.05 - level, 0.06, rubbed)
  })
  for (const i of [0, 2])
    wall(k, p[i], p[i + 1], base, 7.86, red, (w) => {
      quoin(k, 0, w - 0.02, base, level - 0.18)
      k.box(0, (level + 7.05) / 2, 0.02, w, 7.05 - level, 0.1, rubbed)
    })
  const line = p.slice(0, 4)
  girdle(k, line, level - 0.09, 0.14, 0.14, dusky)
  girdle(k, line, level + 0.05, 0.12, 0.3, dusky)
  girdle(k, line, level + 0.13, 0.04, 0.34, worn)
  girdle(k, line, 7.12, 0.14, 0.16, dusky)
  girdle(k, line, 7.24, 0.1, 0.28, dusky)
  girdle(k, line, 7.31, 0.04, 0.32, worn)
  girdle(k, line, 7.84, 0.09, 0.1, dusky)
  side(k, p[1], p[2], () => {
    gable(k, -pitch, -1)
    gable(k, pitch, 1)
  })
  // Lead behind the parapet, then a tiled saddle behind each pediment that
  // dies into the main roof.
  deck(k, p[1][0] + 0.05, p[2][0] - 0.05, -0.3, v - 0.1, 7.84)
  for (const s of sides) {
    const x = mid + s * pitch
    roof(
      k,
      'z',
      -3.4,
      v - 0.3,
      [
        [x - 2.27, 8.3],
        [x - 1.5, 9.35],
        [x - 1.3, 10.55],
      ],
      { finish: lead, floor: 7.8, caps: [undefined, red] }
    )
    roof(
      k,
      'z',
      -3.4,
      v - 0.3,
      [
        [x + 1.3, 10.55],
        [x + 1.5, 9.35],
        [x + 2.27, 8.3],
      ],
      { finish: lead, floor: 7.8, caps: [undefined, red] }
    )
    roof(
      k,
      'z',
      -3.4,
      v + 0.24,
      [
        [x - 1.52, 10.62],
        [x, 11.52],
        [x + 1.52, 10.62],
      ],
      { finish: lead, floor: 10.6, caps: [undefined, red] }
    )
    // The outer flank stands clear of the roof.
    const u = mid + s * (pitch + 2.27)
    panel(
      k,
      [
        [u, 7.8, v - 0.3],
        [u, 7.8, -1.6],
        [u, 8.3, -1.6],
        [u, 8.3, v - 0.3],
      ],
      lead,
      [s, 0, 0]
    )
  }
}
function pilasterAt(k: Kit, x: number) {
  k.box(x, (level + 0.2 + 6.72) / 2, 0.1, 0.44, 6.52 - level, 0.14, rubbed)
  k.box(x, level + 0.28, 0.11, 0.52, 0.16, 0.18, rubbed)
  k.box(x, 6.78, 0.12, 0.5, 0.18, 0.2, carved)
  for (const s of [-1, 1]) k.cyl(x + s * 0.2, 6.82, 0.17, 0.09, 0.09, 0.14, carved, 8, Math.PI / 2)
  k.box(x, 6.94, 0.13, 0.56, 0.1, 0.24, dusky)
}

// Three windows to each floor, one under every dormer.
function wing(k: Kit, a: Vec2, b: Vec2, base: number, at: number[], ends: number[], drains: number[]) {
  wall(k, a, b, base, eave, red, (w) => {
    k.box(0, level, 0.02, w, 0.22, 0.09, rubbed)
    k.box(0, 0.32, 0.02, w, 0.1, 0.09, dusky)
    corners(k, w, base, level - 0.12, ends)
    corners(k, w, level + 0.12, eave - 0.3, ends)
    for (const u of at) {
      const x = u - w / 2
      sash(k, x, 0.82, 1.24, 2.26, { rows: 6, rail: 0.5 })
      sash(k, x, 4.72, 1.24, 2.2, { rows: 6, rail: 0.5, flat: true })
      dormer(k, x)
    }
    for (const u of drains) pipe(k, u - w / 2, base, eave - 0.55)
  })
}

export function house(k: Kit, p: Vec2[], base: number) {
  const n = -11.5
  wing(k, p[13], p[0], base, [1.9, 4.37, 6.84], [-1], [0.98, 8.6])
  wing(k, p[3], p[4], base, [2.05, 4.52, 6.99], [1], [0.32, 8.3])
  wing(k, p[4], p[5], base, [2.8, 5.6], sides, [4.2])
  wing(k, p[12], p[13], base, [4.2, 7.5], sides, [5.85])
  gardenCentre(k, p, base)
  // Avenue side of the house. A covered walk hides the foot of its east part.
  wall(k, p[5], p[6], base, eave, red, (w) => pipe(k, 0.9, base, eave - 0.6), 0.3)
  wall(k, p[6], p[7], base, eave, red)
  wall(k, p[7], p[8], base, eave, red, (w) => {
    sash(k, w / 2 - 0.72, 4.75, 1.05, 1.25, { rows: 4, rail: 0, flat: true })
    k.box(w / 2 - 1.75, 5.6, 0.09, 0.26, 0.28, 0.18, '#777a78')
    k.cyl(w / 2 - 0.08, 4.4, 0.08, 0.05, 0.05, 5.2, '#8a8f8e', 7)
  })
  wall(k, p[11], p[12], base, eave, red, (w) => {
    gridArch(k, -w / 2 + 1.25, 3.75, 5.72, 1.62, 6, { posts: [2, 4], surround: 0.24 })
    pipe(k, 0.45, base, eave - 0.6)
    corners(k, w, base, eave - 0.3, [1])
  })
  // Wall of the house behind the flat roof of the avenue range.
  wall(k, p[8], p[11], 6.4, eave, red)
  const ne = p[6][0]
  cornice(k, p[13], p[0], [0.5, -0.12])
  cornice(k, p[3], p[4], [-0.12, 0.5])
  cornice(k, p[4], p[5])
  cornice(k, p[5], [ne, p[5][1]], [0.5, -0.5])
  cornice(k, [ne, p[5][1]], [ne, n], [-0.5, 0.5])
  cornice(k, [ne, n], [p[8][0], n], [0.5, 0])
  cornice(k, [p[11][0], n], [0, n], [0, 0.5])
  cornice(k, p[12], p[13])
  mansard(k, p)
  // Long casement dormers towards the avenue.
  side(k, [p[8][0], n], [p[11][0], n], (w) => k.at(-w / 2 - 1.75, 0, 0, 0, () => dormer(k, 0, 2)))
  side(k, [p[11][0], n], [0, n], (w) => k.at(-w / 2 + 0.95, 0, 0, 0, () => dormer(k, 0, 3)))
  // Stacks.
  chimney(k, 10.75, -2.9, 9.5, 15.1, 1.2, 1)
  chimney(k, 19.1, -2.75, 9.5, 15.1, 1.2, 1)
  chimney(k, 3.85, -10, 7.6, 15.4, 1.1, 2.3, brown, false)
  chimney(k, 23.9, -9.1, 7.6, 15.4, 1.05, 2, brown, false)
  chimney(k, 25.5, -7.2, 9.5, 15.5, 0.8, 1, rubbed)
  // Rooflights on the garden slope.
  for (const u of [15.2, 21.6]) {
    const d = 3.4
    k.box(u, top + (d - start) * slope + 0.05, -d, 0.75, 0.06, 1, lead, Math.atan(slope))
    k.box(u, top + (d - start) * slope + 0.08, -d, 0.6, 0.05, 0.84, pane, Math.atan(slope))
  }
}

// ---- Avenue range ----
const spring = 2.66,
  reveal = -0.36

function roundWindow(k: Kit, x: number, y: number) {
  const r = 0.52
  const at = (s: number) => arc(x, y, s, s, 0, 2 * Math.PI, 16)
  k.cyl(x, y, 0.02, r, r, 0.03, dim, 16, Math.PI / 2)
  ribbon(k, at(r - 0.02), 0.03, 0.13, 0.13, white)
  ribbon(k, arc(x, y, 0.13, 0.13, 0, 2 * Math.PI, 8), 0.045, 0.04, 0.05, white)
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4,
      m = (0.13 + r) / 2
    k.box(x + m * Math.cos(t), y + m * Math.sin(t), 0.045, r - 0.13, 0.035, 0.05, white, 0, 0, t)
  }
  for (let i = 0; i < 4; i++) {
    const t = (i * Math.PI) / 2
    k.box(x + (r + 0.03) * Math.cos(t), y + (r + 0.03) * Math.sin(t), 0.04, 0.14, 0.2, 0.15, white, 0, 0, t)
  }
  ribbon(k, at(r + 0.12), -0.03, 0.12, 0.06, rubbed)
}

function arch(k: Kit, x: number, pitch: number, base: number, door: boolean) {
  const r = pitch / 2 - 0.2,
    high = 3.8
  const line = arc(x, spring, r, r, Math.PI, 0, 12),
    brick = cut(red)
  for (let i = 1; i < line.length; i++) {
    const [a, b] = line[i - 1],
      [c, d] = line[i]
    k.tri([a, b, 0], [c, d, 0], [c, high, 0], brick)
    k.tri([a, b, 0], [c, high, 0], [a, high, 0], brick)
    panel(
      k,
      [
        [a, b, 0],
        [c, d, 0],
        [c, d, reveal],
        [a, b, reveal],
      ],
      stone,
      [x - (a + c) / 2, spring - (b + d) / 2, 0]
    )
  }
  for (const s of sides) {
    const u = x + s * (r + (pitch / 2 - r) / 2)
    k.box(u, (spring + high) / 2, reveal / 2, pitch / 2 - r, high - spring, -reveal, red)
  }
  ribbon(k, arc(x, spring, r + 0.09, r + 0.09, 0, Math.PI, 14), 0.02, 0.2, 0.1, stone)
  ribbon(k, arc(x, spring, r + 0.17, r + 0.17, 0, Math.PI, 14), 0.05, 0.05, 0.1, stone)
  k.box(x, spring + r + 0.16, 0.06, 0.2, 0.42, 0.16, stone)
  k.box(x, high - 0.02, 0.03, 0.16, 0.32, 0.1, rubbed)
  if (!door) {
    k.box(x, (base + 1.6) / 2, reveal - 0.1, pitch, 1.6 - base, 0.2, red)
    k.box(x, 1.62, reveal + 0.02, pitch - 0.2, 0.12, 0.16, stone)
    spokes(k, x, 1.7, spring, r, r, reveal - 0.02)
    k.box(x, 2.2, reveal - 0.16, pitch, 1.4, 0.2, 'glass:#26313c')
    return
  }
  // Oak double doors under a fanlight.
  k.box(x, 1.2, reveal - 0.1, pitch, 2.6, 0.12, '#241d18')
  spokes(k, x, 2.42, spring, r, r, reveal - 0.02)
  k.box(x, 2.38, reveal + 0.02, 2 * r, 0.12, 0.14, white)
  for (const s of sides) {
    k.box(x + s * (r - 0.06), 1.2, reveal, 0.12, 2.3, 0.12, white)
    k.box(x + (s * (r - 0.12)) / 2, 1.18, reveal - 0.01, r - 0.14, 2.24, 0.06, '#4b3a2b')
    for (const y of [0.55, 1.5])
      k.box(x + (s * (r - 0.12)) / 2, y, reveal + 0.025, r - 0.36, y > 1 ? 1 : 0.6, 0.02, '#5b4735')
  }
  k.ball(x + 0.07, 1.05, reveal + 0.06, 0.04, 0.04, 0.04, 'metal:#b39a62')
  k.box(x, 0.04, reveal + 0.12, 2 * r, 0.1, 0.4, stone)
}
function column(k: Kit, x: number, base: number) {
  const z = -0.18
  k.box(x, (base + 0.22) / 2, z, 0.5, 0.22 - base, 0.46, stone)
  k.cyl(x, 0.29, z, 0.2, 0.24, 0.14, stone, 12)
  k.cyl(x, 1.36, z, 0.165, 0.19, 2.06, stone, 12)
  k.cyl(x, 2.36, z, 0.19, 0.19, 0.05, stone, 12)
  k.cyl(x, 2.48, z, 0.235, 0.17, 0.12, stone, 12)
  k.box(x, spring - 0.05, z, 0.48, 0.12, 0.46, stone)
}

export function avenueRange(k: Kit, p: Vec2[], base: number) {
  const q = 0.72
  side(k, p[9], p[10], (w) => {
    const n = 7,
      pitch = (w - 2 * q) / n
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + q + (i + 0.5) * pitch
      arch(k, x, pitch, base, i === 3)
      // First floor: brown brick panels in frames of rubbed brick.
      if (i < 2 || i > 4) roundWindow(k, x, 5.36)
      else
        k.at(0, 0, -0.03, 0, () => {
          sash(k, x, 4.84, 0.92, 1.08, { cols: 4, rows: 3, rail: 0, flat: true, trim: false })
          k.box(x, 4.8, 0.05, 1.1, 0.08, 0.16, rubbed)
          k.box(x, 6.05, 0.02, 0.18, 0.24, 0.08, rubbed)
        })
      if (i) k.box(x - pitch / 2, 5.3, 0, 0.48, 2.1, 0.1, rubbed)
      if (i) column(k, x - pitch / 2, base)
    }
    k.box(0, 5.2, -0.19, w, 2.9, 0.3, field)
    k.box(0, 4.31, 0, w, 0.2, 0.1, rubbed)
    k.box(0, 6.28, 0, w, 0.26, 0.1, rubbed)
    for (const s of sides) {
      const x = s * (w / 2 - q / 2)
      k.box(x, (base + 3.9) / 2, -0.27, q, 3.9 - base, 0.54, red)
      quoin(k, s * (w / 2 - q / 2 + 0.035), q + 0.07, base, 3.76)
      quoin(k, s * (w / 2 - q / 2 + 0.035), q + 0.07, 4.2, 6.42)
      // Stone springer beside the last arch.
      k.box(s * (w / 2 - q + 0.02), spring - 0.05, -0.15, 0.14, 0.12, 0.48, stone)
    }
  })
  // Returns. The side to the east has a wide and a narrow window.
  wall(k, p[8], p[9], base, 7.62, red, (w) => {
    sash(k, -w / 2 + 0.72, 4.75, 0.98, 1.2, { rows: 4, rail: 0, flat: true })
    sash(k, w / 2 - 1.02, 4.75, 0.52, 1.2, { cols: 2, rows: 4, rail: 0, flat: true })
    quoin(k, w / 2 - 0.15, 0.44, base, 3.76)
    quoin(k, w / 2 - 0.15, 0.44, 4.2, 6.42)
    pipe(k, w / 2 - 0.52, base, 6)
  })
  wall(k, p[10], p[11], base, 7.62, red, (w) => {
    sash(k, w / 2 - 0.5, 4.75, 0.6, 1.2, { cols: 2, rows: 4, rail: 0, flat: true })
    sash(k, w / 2 - 1.45, 4.75, 0.6, 1.2, { cols: 2, rows: 4, rail: 0, flat: true })
    quoin(k, -w / 2 + 0.15, 0.44, base, 3.76)
    quoin(k, -w / 2 + 0.15, 0.44, 4.2, 6.42)
    pipe(k, -w / 2 + 0.62, base, 6)
  })
  const line = p.slice(8, 12)
  girdle(k, line, 3.86, 0.16, 0.09, rubbed)
  girdle(k, line, 4, 0.14, 0.2, rubbed)
  girdle(k, line, 4.09, 0.05, 0.25, worn)
  girdle(k, line, 6.5, 0.18, 0.12, rubbed)
  girdle(k, line, 6.64, 0.12, 0.23, rubbed)
  girdle(k, line, 6.73, 0.08, 0.34, worn)
  for (const [a, b] of [
    [p[8], p[9]],
    [p[10], p[11]],
  ])
    side(k, a, b, (w) => k.box(0, 7.66, -0.14, w, 0.1, 0.42, worn))
  // Stone balusters between brick piers, one bay to each arch.
  side(k, p[9], p[10], (w) => {
    const n = 7,
      pitch = (w - 2 * q) / n,
      z = -0.2
    k.box(0, 6.84, z, w, 0.18, 0.4, stone)
    k.box(0, 7.6, z, w, 0.12, 0.42, stone)
    for (let i = 0; i <= n; i++) {
      const x = -w / 2 + q + i * pitch,
        wide = i % n ? 0.42 : q + 0.1
      k.box(i % n ? x : x + (i ? 1 : -1) * (q / 2 - 0.05), 7.2, z, wide, 0.72, 0.42, rubbed)
      k.box(i % n ? x : x + (i ? 1 : -1) * (q / 2 - 0.05), 7.65, z, wide + 0.08, 0.12, 0.52, worn)
      if (i === n) break
      for (let j = 0; j < 5; j++) {
        const u = x + 0.21 + ((pitch - 0.42) * (j + 0.5)) / 5
        k.cyl(u, 7.1, z, 0.05, 0.085, 0.36, stone, 6)
        k.cyl(u, 7.41, z, 0.075, 0.045, 0.27, stone, 6)
      }
    }
  })
  const n = -11.5,
    [w, e] = [p[10][0], p[9][0]]
  deck(k, w + 0.1, e - 0.1, p[9][1] + 0.1, n + 0.1, 6.62)
  // Two small hipped dormers look out over the flat roof.
  for (const x of [11.1, 18.6]) {
    const half = 1.35,
      f = -13,
      y = 8.5
    k.box(x, (6.6 + y) / 2, (f + n) / 2 + 0.3, 2 * half, y - 6.6, n - f + 0.6, white)
    k.at(x, 0, f, Math.PI, () => {
      for (const s of sides) panes(k, s * 0.62, 7.3, 1.2, 1.05, 4, 3, { mid: true, cill: false })
    })
    k.box(x, y + 0.02, (f + n) / 2 + 0.2, 2 * half + 0.5, 0.09, n - f + 0.9, white)
    const o = half + 0.32,
      g = f - 0.32,
      z = n + 1.2,
      ridge = 9.75
    panel(
      k,
      [
        [x - o, y + 0.06, g],
        [x + o, y + 0.06, g],
        [x, ridge, g + o],
      ],
      tile,
      [0, 1, -1]
    )
    for (const s of sides)
      panel(
        k,
        [
          [x + s * o, y + 0.06, g],
          [x + s * o, y + 0.06, z],
          [x, ridge, z],
          [x, ridge, g + o],
        ],
        tile,
        [s, 1, 0]
      )
  }
  chimney(k, 14.6, -11.35, 6.6, 15.5, 1.35, 1.1)
  k.box(14.6, 8.4, -11.35, 1.75, 0.2, 1.5, dusky)
  k.box(14.6, 7.5, -11.35, 1.6, 1.8, 1.35, brown)
}
