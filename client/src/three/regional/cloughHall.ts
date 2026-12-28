import type { Vec2 } from '../../geo'
import { collegeGlazing, type Curtain } from '../blocks/collegeGlazing'
import type { Kit } from '../kit'
import { panel as glassPanel } from '../wallPanel'
import {
  arc,
  carved,
  cut,
  fanlight,
  iron,
  lead,
  pane,
  panes,
  plane,
  red,
  ribbon,
  rubbed,
  shapedWall,
  side,
  sides,
  tile,
  volute,
  white,
  type Point,
} from './newnhamLibrary'

// Parts shared by the ranges of Clough Hall, in Champneys' manner of
// 1886-88. Everything is drawn in the straight frame of the building or in
// the plane of one wall. See blocks/w125079761.ts for the sources.
export const dusky = 'brick:#a87463',
  // Clean rubbed brick of the hall, more orange than the strings.
  bright = 'brick:#ecb08e',
  // The rubbed heads and stair surround are close in tone to the court wall.
  courtRubbed = 'brick:#ffe5d2:#ac7151:0.46',
  // Weathered sheet on level roofs and on the backs of the copings. Clean
  // metal or paint there turns as pale as the sky.
  flatLead = 'felt:#66686a',
  dullLead = 'matte:#666c6e'

// A flat panel that faces a given way, whichever way its corners run.
export function panel(k: Kit, points: Point[], finish: string, toward: Point) {
  const ring = points.filter((p, i) => {
    const q = points[(i + points.length - 1) % points.length]
    return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) > 1e-4
  })
  if (ring.length < 3) return
  const [a, b] = ring,
    c = ring[ring.length - 1]
  const p = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
    q = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]
  const out = n[0] * toward[0] + n[1] * toward[1] + n[2] * toward[2]
  plane(k, out < 0 ? ring.reverse() : ring, finish)
}

type Roof = { floor?: number; caps?: [string | undefined, string | undefined]; finish?: string }
// A roof with one cross section from end to end. Along 'z' the section gives
// x and height, along 'x' it gives z and height. Each end can be closed down
// to `floor` in its own finish.
export function roof(
  k: Kit,
  along: 'x' | 'z',
  from: number,
  to: number,
  section: Vec2[],
  { floor = 0, caps = [undefined, undefined], finish = tile }: Roof = {}
) {
  const at = ([u, y]: Vec2, t: number): Point => (along === 'z' ? [u, y, t] : [t, y, u])
  for (let i = 1; i < section.length; i++) {
    const a = section[i - 1],
      b = section[i]
    const level = Math.abs(a[1] - b[1]) < 0.02
    panel(k, [at(a, from), at(b, from), at(b, to), at(a, to)], level ? flatLead : finish, [0, 1, 0])
    for (const n of [0, 1]) {
      const end = caps[n],
        t = n ? to : from,
        s = n ? 1 : -1
      if (end)
        panel(k, [at([a[0], floor], t), at([b[0], floor], t), at(b, t), at(a, t)], end, [
          along === 'x' ? s : 0,
          0,
          along === 'z' ? s : 0,
        ])
    }
  }
}
export function deck(k: Kit, x0: number, x1: number, z0: number, z1: number, y: number, finish = flatLead) {
  panel(
    k,
    [
      [x0, y, z0],
      [x1, y, z0],
      [x1, y, z1],
      [x0, y, z1],
    ],
    finish,
    [0, 1, 0]
  )
}

// A moulding that runs along several faces, given left to right.
export function girdle(k: Kit, line: Vec2[], y: number, h: number, out: number, finish: string) {
  for (let i = 1; i < line.length; i++)
    side(k, line[i - 1], line[i], (w) => k.box(0, y, out / 2 - 0.06, w + 2 * out, h, out + 0.12, finish))
}
// Dark moulded string of two courses.
export function string(k: Kit, line: Vec2[], y: number) {
  girdle(k, line, y, 0.13, 0.15, dusky)
  girdle(k, line, y - 0.12, 0.11, 0.08, rubbed)
}
// Brick cornice under a parapet.
export function crown(k: Kit, line: Vec2[], y: number) {
  girdle(k, line, y - 0.24, 0.14, 0.09, rubbed)
  girdle(k, line, y - 0.1, 0.14, 0.2, dusky)
  girdle(k, line, y + 0.02, 0.1, 0.3, dusky)
}

// White timber cornice on small blocks, under the eaves of the lower ranges.
export function modillions(k: Kit, a: Vec2, b: Vec2, y: number) {
  side(k, a, b, (w) => {
    k.box(0, y - 0.05, 0.22, w, 0.1, 0.56, white)
    k.box(0, y - 0.32, 0.05, w, 0.12, 0.14, white)
    k.box(0, y + 0.05, 0.31, w, 0.1, 0.42, white)
    const n = Math.round(w / 0.42)
    for (let i = 0; i < n; i++) k.box(w * ((i + 0.5) / n - 0.5), y - 0.17, 0.2, 0.13, 0.15, 0.34, white)
  })
}

type CourtRoom = { seed: number; curtain: Curtain }
type Sash = {
  cols?: number
  rows?: number
  mid?: boolean
  flat?: boolean
  rail?: number
  trim?: boolean
  court?: CourtRoom
}
// White timber light with small panes, almost flush with the brick.
function casement(
  k: Kit,
  x: number,
  low: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  mid: boolean,
  rail: number,
  court?: CourtRoom
) {
  const f = 0.09,
    y = low + h / 2,
    iw = w - 2 * f,
    ih = h - 2 * f
  if (court) collegeGlazing(k, x, y, 0.035, iw, ih, { style: 'sash', rail, ...court })
  else glassPanel(k, x, y, 0.035, w - 0.08, h - 0.08, pane)
  for (const s of sides) {
    k.box(x + (s * (w - f)) / 2, y, 0.04, f, h, 0.12, white)
    k.box(x, y + (s * (h - f)) / 2, 0.038, iw, f, 0.112, white)
  }
  for (let i = 1; i < cols; i++) {
    const post = mid && i * 2 === cols
    k.box(x + iw * (i / cols - 0.5), y, 0.044, post ? 0.1 : 0.03, ih, post ? 0.076 : 0.034, white)
  }
  for (let j = 1; j < rows; j++) {
    const main = rail > 0 && Math.abs(j / rows - rail) < 0.26 / rows
    k.box(
      x,
      y + ih * (j / rows - 0.5),
      main ? 0.048 : 0.043,
      iw,
      main ? 0.056 : 0.03,
      main ? 0.058 : 0.03,
      white
    )
  }
  if (rail > 0 && Math.abs(rail * rows - Math.round(rail * rows)) > 0.26)
    k.box(x, y + ih * (rail - 0.5), 0.048, iw, 0.056, 0.058, white)
}
// White casement under a rubbed segmental head with a small keyblock.
export function sash(
  k: Kit,
  x: number,
  low: number,
  w: number,
  h: number,
  { cols = 4, rows = 4, mid = cols === 4, flat = false, rail = 0.5, trim = true, court }: Sash = {}
) {
  casement(k, x, low, w, h, cols, rows, mid, rows > 2 ? rail : 0, court)
  if (trim) k.box(x, low - 0.05, 0.05, w + 0.18, 0.1, 0.16, court ? dullLead : dusky)
  const top = low + h,
    rise = flat ? 0 : Math.min(court ? 0.09 : 0.13, w * 0.1)
  if (!flat) {
    // The frame follows the curve of the brick head.
    const line = arcHead(x, top - 0.01, w, rise)
    for (let i = 1; i < line.length; i++)
      k.tri([x, top - 0.01, 0.1], [...line[i], 0.1], [...line[i - 1], 0.1], white)
  }
  if (!trim) return
  // Only the face of the brick head can be seen, so it is drawn flat.
  const foot = arcHead(x, top + 0.01, w + 0.12, rise, court ? 20 : 4),
    brick = court ? courtRubbed : cut(rubbed)
  for (let i = 1; i < foot.length; i++) {
    const [a, b] = foot[i - 1],
      [c, d] = foot[i]
    const spread = (u: number) => x + (u - x) * 1.12
    // Fan each stretcher from the opening to the outer arch. The shared
    // 3 m brick repeat has 13 stretchers and 40 staggered courses.
    const length = 3 / 13,
      u = (Math.round(x + top) + (i % 2 ? 0 : 0.5)) * length,
      v = (1 - i) * 0.075
    k.tri(
      [a, b, 0.02],
      [c, d, 0.02],
      [spread(c), d + 0.24, 0.02],
      brick,
      court
        ? [
            [u, v],
            [u, v - 0.075],
            [u + length, v - 0.075],
          ]
        : undefined
    )
    k.tri(
      [a, b, 0.02],
      [spread(c), d + 0.24, 0.02],
      [spread(a), b + 0.24, 0.02],
      brick,
      court
        ? [
            [u, v],
            [u + length, v - 0.075],
            [u + length, v],
          ]
        : undefined
    )
  }
  if (h > 1.4) {
    k.box(x, top + rise + 0.15, 0.015, 0.17, 0.3, 0.12, court ? bright : carved)
    // The head of each key on the court side is wider and weathered dark.
    if (court) k.box(x, top + rise + 0.3, 0.043, 0.27, 0.055, 0.15, dusky)
  }
}
// Left to right over an opening. Four short chords are enough for a flat curve.
function arcHead(x: number, y: number, w: number, rise: number, steps = 4): Vec2[] {
  if (rise < 0.01)
    return [
      [x - w / 2, y],
      [x + w / 2, y],
    ]
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps - 0.5
    return [x + t * w, y + rise * (1 - 4 * t * t)] as Vec2
  })
}

// Painted downpipe with a projecting rainwater head.
export function pipe(k: Kit, x: number, base: number, top: number, finish = iron) {
  k.cyl(x, (base + top) / 2, 0.09, 0.055, 0.055, top - base, finish, 7)
  k.box(x, top + 0.08, 0.13, 0.3, 0.22, 0.22, finish)
  k.box(x, top + 0.21, 0.13, 0.42, 0.07, 0.3, finish)
  k.box(x, (base + top) / 2, 0.07, 0.2, 0.07, 0.12, finish)
}
// Rubbed pilaster strip with a base and cap at each storey.
export function pilaster(k: Kit, x: number, w: number, stages: Vec2[], out = 0.13, brick = rubbed) {
  for (const [low, high] of stages) {
    k.box(x, (low + high) / 2, out / 2 - 0.02, w, high - low, out + 0.04, brick)
    k.box(x, high - 0.32, out / 2, w + 0.08, 0.09, out + 0.08, carved)
  }
}

// Terracotta spike on a parapet: a ringed foot, a bulb and a point.
export function spike(k: Kit, x: number, y: number, z: number, h: number) {
  const tint = 'brick:#cc7c66'
  k.cyl(x, y + h * 0.08, z, 0.09, 0.18, h * 0.16, tint, 6)
  k.cyl(x, y + h * 0.3, z, 0.17, 0.1, h * 0.28, tint, 6)
  k.cyl(x, y + h * 0.72, z, 0.012, 0.15, h * 0.56, tint, 6)
}
export const globe = (k: Kit, x: number, y: number, z: number) => {
  k.cyl(x, y + 0.13, z, 0.07, 0.15, 0.3, 'brick:#c98673', 8)
  k.ball(x, y + 0.42, z, 0.19, 0.19, 0.19, 'brick:#cc7c66')
}

// The wavy gable of the court fronts. Half widths and heights above the
// valley, measured on the 2018 view for a bay of 4.86 m.
const wave: Vec2[] = [
  [2.43, 0],
  [1.95, 0.11],
  [1.48, 0.4],
  [1.24, 0.62],
  [1.04, 0.98],
  [0.89, 1.33],
  [0.72, 1.54],
  [0.5, 1.77],
  [0.32, 2],
  [0.13, 2.4],
]
// The broad gables at the ends of the hall and the wings stay above the
// roof behind them, with a full shoulder. For a wall of 7.5 m.
const broadWave: Vec2[] = [
  [3.75, 0],
  [3.36, 0.22],
  [3.1, 0.68],
  [2.94, 1.5],
  [2.55, 2.15],
  [2.12, 2.52],
  [1.76, 2.8],
  [1.5, 3.15],
  [1.14, 3.55],
  [0.7, 3.86],
  [0.2, 4.35],
]
type Gable = {
  broad?: boolean
  half: number
  rise: number
  depth?: number
  plaque?: boolean
  ball?: boolean
  brick?: string
}
/** A shaped gable that stands on the wall at height y, drawn in the plane of that wall. */
export function wavy(
  k: Kit,
  x: number,
  y: number,
  { half, rise, depth = 0.34, plaque = true, ball = true, brick = red, broad = false }: Gable
) {
  const shape = broad ? broadWave : wave,
    [foot] = shape[0],
    tall = shape[shape.length - 1][1]
  const profile = shape.map(([u, v]): Vec2 => [(u * half) / foot, (v * rise) / tall])
  k.at(x, 0, 0, 0, () => {
    shapedWall(
      k,
      profile.map(([u, v]): Vec2 => [u, v + y]),
      0,
      -depth,
      brick
    )
    // Moulded brick edge in front, and the lead that covers it. Three faces
    // of every length are enough, because the wall closes the back.
    for (const s of sides) {
      const line = profile.map(([u, v]): Vec2 => [s * u, v + y])
      for (let i = 1; i < line.length; i++) {
        const [a, b] = line[i - 1],
          [c, d] = line[i],
          run = Math.hypot(c - a, d - b)
        // Outward normal in the plane of the wall.
        const nx = (s * (d - b)) / run,
          ny = (-s * (c - a)) / run
        const at = (u: number, v: number, out: number, z: number): Point => [u + nx * out, v + ny * out, z]
        const front: Point[] = [
          at(a, b, -0.07, 0.08),
          at(c, d, -0.07, 0.08),
          at(c, d, 0.08, 0.08),
          at(a, b, 0.08, 0.08),
        ]
        const under: Point[] = [
          at(a, b, -0.07, 0),
          at(c, d, -0.07, 0),
          at(c, d, -0.07, 0.08),
          at(a, b, -0.07, 0.08),
        ]
        const over: Point[] = [
          at(a, b, 0.08, 0.1),
          at(c, d, 0.08, 0.1),
          at(c, d, 0.08, -depth - 0.08),
          at(a, b, 0.08, -depth - 0.08),
        ]
        panel(k, front, dusky, [0, 0, 1])
        panel(k, under, dusky, [-nx, -ny, 0])
        panel(k, over, dullLead, [nx, ny + 0.01, 0])
      }
    }
    const top = y + rise
    k.box(0, top + 0.06, -depth / 2, 0.42, 0.12, depth + 0.1, dusky)
    if (ball) globe(k, 0, top + 0.1, -depth / 2)
    if (plaque) {
      // Carved square of brick, with a small raised frame.
      const c = y + rise * 0.53,
        q = Math.min(0.62, half * 0.3)
      k.box(0, c, 0.015, q, q, 0.07, carved)
      for (const s of sides) {
        k.box(0, c + s * q * 0.5, 0.03, q + 0.08, 0.07, 0.1, dusky)
        k.box(s * q * 0.5, c, 0.03, 0.07, q, 0.1, dusky)
      }
    }
  })
}

// Classical gable of the garden pavilions: a carved stage with a cornice,
// an upper stage between scrolls, then a pediment or a small lead vault.
export function aedicule(k: Kit, x: number, y: number, w: number, tall: number, round: boolean) {
  const z = -0.05,
    d = 0.5,
    low = tall * 0.44
  k.at(x, 0, z, 0, () => {
    const mid = y + low
    k.box(0, y + low / 2, -d / 2, w, low, d, rubbed)
    for (const s of sides) {
      k.box(s * (w / 2 - 0.16), y + low / 2, 0.02, 0.28, low, 0.12, rubbed)
      k.box(s * (w / 2 - 0.16), y + low - 0.18, 0.03, 0.34, 0.1, 0.16, carved)
    }
    // Swags hang from a carved head in the middle.
    const c = y + low * 0.5,
      r = w * 0.27
    k.ball(0, c, 0.05, r * 0.36, low * 0.23, 0.13, carved)
    for (const s of sides) {
      ribbon(
        k,
        arc(s * r * 0.95, y + low * 0.8, r * 0.62, low * 0.24, Math.PI, Math.PI * 2, 5),
        0.04,
        0.11,
        0.12,
        carved
      )
      ribbon(
        k,
        [
          [s * r * 0.25, c - 0.05],
          [s * r * 1.35, y + 0.12],
        ],
        0.03,
        0.12,
        0.09,
        dusky
      )
    }
    k.box(0, mid + 0.04, -d / 2 + 0.03, w + 0.3, 0.12, d + 0.3, dusky)
    k.box(0, mid - 0.06, -d / 2 + 0.02, w + 0.14, 0.1, d + 0.16, rubbed)
    // Upper stage.
    const u = w * 0.52,
      foot = mid + 0.1,
      head = y + tall - (round ? 0.55 : u * 0.42)
    k.box(0, (foot + head) / 2, -d / 2, u, head - foot, d, red)
    for (const s of sides) {
      k.box(s * (u / 2 - 0.1), (foot + head) / 2, 0.02, 0.2, head - foot, 0.1, rubbed)
      volute(k, s * (u / 2 + 0.2), foot + 0.24, -d / 2, Math.min(0.26, w * 0.08))
      k.box(s * (u / 2 + 0.16), foot + 0.56, -d / 2, 0.16, 0.36, 0.26, carved, 0, 0, s * 0.35)
    }
    k.box(0, head + 0.04, -d / 2 + 0.03, u + 0.24, 0.1, d + 0.24, dusky)
    if (round) {
      const r2 = u / 2 + 0.06,
        line = arc(0, head + 0.08, r2, 0.5, 0, Math.PI, 8)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = line[i - 1],
          [p, q] = line[i]
        k.tri([0, head + 0.08, 0], [a, b, 0], [p, q, 0], rubbed)
        k.tri([0, head + 0.08, -d], [p, q, -d], [a, b, -d], rubbed)
        panel(
          k,
          [
            [a, b, 0.1],
            [a, b, -d - 0.05],
            [p, q, -d - 0.05],
            [p, q, 0.1],
          ],
          lead,
          [0, 1, 0]
        )
      }
      ribbon(k, arc(0, head + 0.08, r2 - 0.06, 0.44, 0, Math.PI, 8), 0.02, 0.11, 0.14, dusky)
      spike(k, 0, head + 0.56, -d / 2, 0.75)
    } else {
      const h = u * 0.4,
        half = u / 2 + 0.12
      for (const [t, s] of [
        [0, 1],
        [-d, -1],
      ])
        panel(
          k,
          [
            [-half, head + 0.09, t],
            [half, head + 0.09, t],
            [0, head + 0.09 + h, t],
          ],
          rubbed,
          [0, 0, s]
        )
      for (const s of sides) {
        ribbon(
          k,
          [
            [s * (half + 0.04), head + 0.1],
            [0, head + 0.13 + h],
          ],
          -d / 2 + 0.04,
          0.11,
          d + 0.24,
          dusky
        )
        ribbon(
          k,
          [
            [s * (half + 0.06), head + 0.17],
            [0, head + 0.21 + h],
          ],
          -d / 2 + 0.03,
          0.04,
          d + 0.26,
          lead
        )
      }
    }
  })
}

// Brick parapet with a dark coping and, if wanted, terracotta spikes.
export function parapet(k: Kit, a: Vec2, b: Vec2, low: number, high: number, spikes: number[] = []) {
  side(k, a, b, (w) => {
    k.box(0, (low + high) / 2, -0.15, w, high - low, 0.3, rubbed)
    k.box(0, high + 0.04, -0.14, w + 0.08, 0.1, 0.42, dusky)
    for (const x of spikes) {
      k.box(x, (low + high) / 2 + 0.08, -0.1, 0.42, high - low + 0.16, 0.44, rubbed)
      k.box(x, high + 0.18, -0.1, 0.52, 0.09, 0.52, dusky)
      spike(k, x, high + 0.22, -0.1, 0.85)
    }
  })
}

type Stage = { foot: number; sill: number; head: number; top: number }
// White canted bay of timber on the given faces, left to right. `front` is
// the number of the face that carries the pediment.
export function oriel(k: Kit, line: Vec2[], stages: Stage[], front: number, cols: number[]) {
  const centre: Vec2 = [
    line.reduce((s, p) => s + p[0], 0) / line.length,
    line.reduce((s, p) => s + p[1], 0) / line.length,
  ]
  const grown = (t: number) =>
    line.map(([x, z]): Vec2 => [centre[0] + (x - centre[0]) * t, centre[1] + (z - centre[1]) * t])
  stages.forEach(({ foot, sill, head, top }) => {
    for (let i = 1; i < line.length; i++)
      side(k, line[i - 1], line[i], (w) => {
        k.box(0, (foot + sill) / 2, -0.09, w, sill - foot, 0.18, white)
        k.box(0, (head + top) / 2, -0.09, w, top - head, 0.18, white)
        k.box(0, (foot + sill) / 2, 0.01, w - 0.3, (sill - foot) * 0.6, 0.04, white)
        const n = cols[i - 1]
        panes(k, 0, sill, w, head - sill, n, 4, { mid: n === 4, rail: 0.5, cill: false, frame: 0.1 })
      })
    girdle(k, line, sill - 0.04, 0.08, 0.09, white)
    girdle(k, line, foot + 0.05, 0.1, 0.1, white)
    girdle(k, line, top - 0.06, 0.12, 0.13, white)
  })
  const top = stages[stages.length - 1].top,
    foot = stages[0].foot
  // Moulded corbel under the bay, stepping back to the wall.
  for (const [t, y] of [
    [0.98, foot - 0.1],
    [0.86, foot - 0.26],
    [0.68, foot - 0.4],
  ]) {
    const ring = grown(t)
    girdle(k, ring, y, 0.16, 0.05, white)
    cover(k, ring, y - 0.08, white, -1)
  }
  girdle(k, line, top + 0.05, 0.12, 0.2, white)
  // Lead top that falls to all faces, and a small pediment in front of it.
  const lip = grown(1.12),
    [a, b] = [line[front], line[front + 1]]
  const back: Point = [
    (line[0][0] + line[line.length - 1][0]) / 2,
    top + 0.75,
    (line[0][1] + line[line.length - 1][1]) / 2,
  ]
  for (let i = 1; i < lip.length; i++)
    panel(
      k,
      [[lip[i - 1][0], top + 0.1, lip[i - 1][1]], [lip[i][0], top + 0.1, lip[i][1]], back],
      lead,
      [0, 1, 0]
    )
  pediment(k, a, b, top + 0.1, 0.24)
}
/** A white triangular head with its lead roof running back. */
export function pediment(k: Kit, a: Vec2, b: Vec2, y: number, share: number, back = 0.9) {
  side(k, a, b, (w) => {
    const half = w / 2 + 0.14,
      h = w * share + 0.12
    k.box(0, y + 0.03, 0.02, 2 * half, 0.08, 0.34, white)
    panel(
      k,
      [
        [-half, y + 0.05, 0.1],
        [half, y + 0.05, 0.1],
        [0, y + 0.05 + h, 0.1],
      ],
      white,
      [0, 0, 1]
    )
    for (const s of sides) {
      ribbon(
        k,
        [
          [s * half, y + 0.07],
          [0, y + 0.07 + h],
        ],
        0.1,
        0.09,
        0.26,
        white
      )
      panel(
        k,
        [
          [s * (half + 0.05), y + 0.1, 0.24],
          [0, y + 0.14 + h, 0.24],
          [0, y + 0.14 + h, -back],
          [s * (half + 0.05), y + 0.1, -back],
        ],
        lead,
        [0, 1, 0]
      )
    }
    k.ball(0, y + 0.05 + h * 0.4, 0.12, h * 0.3, h * 0.28, 0.05, white)
  })
}
/** Close a ring at one level. `up` is 1 for a top and -1 for a soffit. */
export function cover(k: Kit, ring: Vec2[], y: number, finish: string, up = 1) {
  const p = ring.map(([x, z]): Point => [x, y, z])
  if (up < 0) {
    // Roof panels always face up, so a soffit is drawn as plain triangles.
    const area = ring.reduce((s, [x, z], i) => {
      const [u, v] = ring[(i + 1) % ring.length]
      return s + x * v - u * z
    }, 0)
    if (area < 0) p.reverse()
    for (let i = 2; i < p.length; i++) k.tri(p[0], p[i - 1], p[i], finish)
  } else panel(k, p, finish, [0, 1, 0])
}

// Three storeys of three-part windows on a garden pavilion.
export function tripartite(k: Kit, x: number, wide: number, narrow: number, floors: Vec2[]) {
  const gap = (wide + narrow) / 2 + 0.24
  floors.forEach(([low, h], i) => {
    sash(k, x, low, wide, h, { flat: true, trim: false })
    for (const s of sides) sash(k, x + s * gap, low, narrow, h, { cols: 2, flat: true, trim: false })
    const w = wide + 2 * narrow + 0.72
    k.box(x, low - 0.07, 0.07, w, 0.12, 0.2, dusky)
    k.box(x, low + h + 0.11, 0.01, w - 0.1, 0.2, 0.08, rubbed)
    if (!i) return
    // Carved apron under the upper windows.
    k.box(x, low - 0.24, 0.02, w - 0.5, 0.2, 0.1, rubbed)
    for (const s of sides)
      ribbon(k, arc(x + s * 0.36, low - 0.2, 0.34, 0.19, Math.PI, Math.PI * 2, 4), 0.04, 0.09, 0.1, carved)
  })
}

// Round-headed light between two narrow ones, on the axis of the court front.
export function venetian(
  k: Kit,
  x: number,
  low: number,
  w: number,
  spring: number,
  reach: number,
  slim: number
) {
  panes(k, x, low, w, spring - low + 0.04, 4, 3, { mid: true, cill: false, frame: 0.08 })
  fanlight(k, x, spring, w, 5, 0.08)
  for (const s of sides)
    panes(k, x + s * reach, low + 0.06, slim, spring - low + 0.12, 1, 5, { cill: false, frame: 0.07 })
}

/** Dark glass with lead cames between two heights on one face. */
export function cames(
  k: Kit,
  x: number,
  low: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  z: number
) {
  k.box(x, low + h / 2, z, w, h, 0.03, pane)
  for (let i = 1; i < cols; i++)
    k.box(x + w * (i / cols - 0.5), low + h / 2, z + 0.02, 0.014, h, 0.012, '#5c6468')
  for (let j = 1; j < rows; j++) k.box(x, low + (h * j) / rows, z + 0.02, w, 0.014, 0.012, '#5c6468')
}
