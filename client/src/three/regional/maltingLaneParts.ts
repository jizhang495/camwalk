import type { Feature, Vec2 } from '../../geo'
import { elevation, masonry, opening, type Opening, type Point } from '../blocks/botolphMasonry'
import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { leafCard } from '../plants'
import { strip } from './barnabasChurch'
import { face, panel, type Coat } from './homeFinish'
import { flat } from './maltingHouse'

// Parts shared by the small houses at the west end of Malting Lane and in Church Rate Walk.
export const painted = 'paintedStock:#f6f3ea',
  white = '#f2f0e8',
  glass = 'glass:#354153',
  lead = 'metal:#8d9497',
  iron = 'enamel:#1f2424',
  welsh = 'slate:#a3a8ae'

const forward: Point = [0, 0, 1]
export const at = ([x, z]: Vec2, y: number): Point => [x, y, z]
/** A wall line moved outwards. Its ends run from left to right as seen from outside. */
export function outwards([a, b]: [Vec2, Vec2], d: number): [Vec2, Vec2] {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n: Vec2 = [(-(b[1] - a[1]) * d) / l, ((b[0] - a[0]) * d) / l]
  return [
    [a[0] + n[0], a[1] + n[1]],
    [b[0] + n[0], b[1] + n[1]],
  ]
}

/**
 * Two slopes on one ridge. The first points of the three lines stand at the same end.
 * A hip closes an end, a gable leaves it to the wall.
 */
export function pitched(
  k: Kit,
  front: [Point, Point],
  back: [Point, Point],
  ridge: [Point, Point],
  tint: string,
  hips: [boolean, boolean] = [false, false],
  cap = tint
) {
  const up: Point = [0, 1, 0]
  for (const [a, b] of [front, back]) flat(k, [a, b, ridge[1], ridge[0]], tint, up)
  hips.forEach((hip, i) => {
    if (!hip) return
    flat(k, [front[i], back[i], ridge[i]], tint, up)
    for (const p of [front[i], back[i]]) k.rod(...p, ...ridge[i], 0.06, cap, 5)
  })
  k.rod(...ridge[0], ...ridge[1], 0.075, cap, 6)
}
/** Boards below an overhanging edge, and the gutter in front of it. */
export function eaves(k: Kit, wall: [Vec2, Vec2], y: number, over: number, gutter = iron) {
  const [c, d] = outwards(wall, over)
  flat(k, [at(wall[0], y), at(wall[1], y), at(d, y), at(c, y)], '#d9d5c7', [0, -1, 0])
  k.rod(...at(c, y + 0.03), ...at(d, y + 0.03), 0.055, gutter, 6)
}

/** Triangle of a gable above the eaves, with one opening if it has an attic light. */
export function gableHead(
  k: Kit,
  half: number,
  low: number,
  apex: number,
  tint: string,
  hole?: Opening,
  mid = 0
) {
  const top = (u: number) => apex - (Math.abs(u - mid) * (apex - low)) / half
  const piece = (ring: Vec2[]) =>
    flat(
      k,
      ring.map(([u, v]): Point => [u, v, 0]),
      tint,
      forward,
      ring[0][1]
    )
  const [a, b] = [mid - half, mid + half]
  if (!hole) return piece([[a, low], [b, low], [mid, apex]]) // prettier-ignore
  const l = hole.x - hole.w / 2,
    r = hole.x + hole.w / 2,
    { sill, head, depth } = hole
  piece([[a, low], [l, low], [l, top(l)]]) // prettier-ignore
  piece([[r, low], [b, low], [r, top(r)]]) // prettier-ignore
  piece([[l, low], [r, low], [r, sill], [l, sill]]) // prettier-ignore
  piece([[l, head], [r, head], [r, top(r)], [mid, apex], [l, top(l)]]) // prettier-ignore
  for (const [x, out] of [
    [l, 1],
    [r, -1],
  ])
    flat(k, [[x, sill, 0], [x, sill, -depth], [x, head, -depth], [x, head, 0]], tint, [out, 0, 0]) // prettier-ignore
  flat(k, [[l, sill, 0], [r, sill, 0], [r, sill, -depth], [l, sill, -depth]], tint, [0, 1, 0]) // prettier-ignore
}
/** Raised verge of a gable with its coping, over a wall 0.3 m thick. */
export function verge(k: Kit, half: number, low: number, apex: number, tint: string, coping: string) {
  flat(k, [[-half, low, -0.3], [half, low, -0.3], [0, apex, -0.3]], tint, [0, 0, -1]) // prettier-ignore
  const long = Math.hypot(half, apex - low),
    turn = Math.atan2(apex - low, half)
  for (const s of [-1, 1])
    k.box((s * half) / 2, (low + apex) / 2 + 0.02, -0.15, long + 0.12, 0.08, 0.4, coping, 0, 0, -s * turn)
}

/** Height of a low arch or of a pointed one over the middle of an opening. */
export const curve = (o: Opening, rise: number, pointed = false) => {
  const half = o.w / 2,
    r = (half * half + rise * rise) / (2 * half)
  return (u: number) =>
    pointed
      ? o.head - rise + Math.sqrt(Math.max(0, r * r - (Math.abs(u) + r - half) ** 2))
      : o.head - rise * (u / half) ** 2
}
/** Brickwork in the corners of a square hole above an arch, and the underside of the arch. */
export function arched(k: Kit, o: Opening, rise: number, tint: string, pointed = false, lining = tint) {
  const top = curve(o, rise, pointed),
    n = pointed ? 12 : 6
  for (let i = 0; i < n; i++) {
    const [u, v] = [(i / n - 0.5) * o.w, ((i + 1) / n - 0.5) * o.w],
      [a, b] = [top(u), top(v)],
      [l, r] = [o.x + u, o.x + v]
    // Beside the point of the arch only three corners are left.
    const lower = [[r, b, 0], [l, a, 0]].filter(([, y]) => y < o.head - 1e-4) as Point[] // prettier-ignore
    if (lower.length) flat(k, [[l, o.head, 0], [r, o.head, 0], ...lower], tint, forward)
    flat(k, [[l, a, 0], [r, b, 0], [r, b, -o.depth], [l, a, -o.depth]], lining, [-(u + v), -0.3, 0]) // prettier-ignore
  }
}
/** Line of an arch from left to right, `grow` metres outside its opening. */
export function archLine(o: Opening, rise: number, pointed: boolean, grow = 0): Vec2[] {
  const wide = { ...o, w: o.w + 2 * grow, head: o.head + grow },
    top = curve(wide, rise + grow, pointed),
    n = 12
  return Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const u = (i / n - 0.5) * wide.w
    return [o.x + u, top(u)]
  })
}

/** Gothic sash: a pointed head filled with crossing bars, in line with the panes below. */
export function gothicSash(k: Kit, o: Opening, rise: number, cols = 4, rows = 4) {
  const { x, w, sill, head, depth } = o,
    spring = head - rise,
    z = -depth,
    half = w / 2,
    r = (half * half + rise * rise) / (2 * half),
    top = curve(o, rise, true)
  k.box(x, (sill + head) / 2, z + 0.012, w, head - sill, 0.024, glass)
  for (const s of [-1, 1])
    k.box(x + s * (half - 0.04), (sill + spring) / 2, z + 0.055, 0.08, spring - sill, 0.11, white)
  k.box(x, sill + 0.045, z + 0.053, w - 0.16, 0.09, 0.106, white)
  strip(k, archLine(o, rise, true, -0.04), 0.045, z + 0.02, 0.09, white)
  const inner = w - 0.16,
    meet = sill + (spring - sill) * 0.62
  for (let j = 1; j < rows; j++) {
    const y = sill + ((spring - sill) * j) / (rows - 1)
    k.box(x, y, z + 0.036, inner, 0.022, 0.032, white)
  }
  k.box(x, meet, z + 0.045, inner, 0.05, 0.06, white)
  for (let i = 1; i < cols; i++) {
    const m = (i / cols - 0.5) * inner
    k.box(x + m, (sill + spring) / 2, z + 0.034, 0.022, spring - sill, 0.03, white)
    for (const s of [-1, 1]) {
      const bar: Vec2[] = [[x + m, spring]]
      const at = (a: number): Vec2 => [m + s * (r - r * Math.cos(a)), spring + r * Math.sin(a)]
      const within = ([u, y]: Vec2) => Math.abs(u) < half && y < top(u) - 0.03
      for (let j = 1; j < 12; j++) {
        let a = (j / 12) * 1.5
        const inside = within(at(a))
        // The last length runs on until it meets the frame.
        if (!inside) for (let step = 1.5 / 24; step > 0.001; step /= 2) a += within(at(a)) ? step : -step
        const [u, y] = at(a)
        bar.push([x + u, y])
        if (!inside) break
      }
      if (bar.length > 1) strip(k, bar, 0.011, z + 0.02, 0.03, white)
    }
  }
}

/** Boarded shutter with the shape of half an arch, folded back against the wall. */
export function shutter(k: Kit, o: Opening, rise: number, side: -1 | 1, tint: string, pointed = true) {
  const top = curve(o, rise, pointed),
    half = o.w / 2,
    n = pointed ? 6 : 2,
    front = 0.07
  // Folded open, the high edge that met its pair is on the far side.
  const line = Array.from({ length: n + 1 }, (_, i): Point => {
    const t = i / n
    return [o.x + side * (half + 0.02 + t * (half - 0.02)), top(half * (1 - t)), front]
  })
  const foot = o.sill + 0.02
  for (let i = 0; i < n; i++) {
    const [a, b] = [line[i], line[i + 1]]
    flat(k, [[a[0], foot, front], [b[0], foot, front], b, a], tint, forward) // prettier-ignore
    flat(k, [a, b, [b[0], b[1], 0.02], [a[0], a[1], 0.02]], tint, [0, 1, 0])
  }
  for (const [p, out] of [
    [line[0], -side],
    [line[n], side],
  ] as const)
    flat(k, [[p[0], foot, 0.02], [p[0], foot, front], p, [p[0], p[1], 0.02]], tint, [out, 0, 0]) // prettier-ignore
  const mid = o.x + side * (half * 1.5 + 0.01)
  for (const y of [foot + 0.12, foot + (o.head - rise - foot) * 0.62])
    k.box(mid, y, front + 0.008, half - 0.1, 0.1, 0.016, tint)
}

/** Boarded door of upright planks. */
export function boards(
  k: Kit,
  x: number,
  low: number,
  w: number,
  h: number,
  z: number,
  tint: string,
  seam: string,
  n = 6
) {
  k.box(x, low + h / 2, z, w, h, 0.05, tint)
  for (let i = 1; i < n; i++) k.box(x + (i / n - 0.5) * w, low + h / 2, z + 0.027, 0.012, h - 0.02, 0.008, seam)
}

/** Gault stack with two stepped courses and any row of pots: height and tint of each. */
export function stack(
  k: Kit,
  [x, z]: Vec2,
  [w, d]: Vec2,
  [low, top]: Vec2,
  tint: string,
  pots: [high: number, tint: string][] = []
) {
  k.box(x, (low + top) / 2, z, w, top - low, d, tint)
  k.box(x, top - 0.42, z, w + 0.07, 0.08, d + 0.07, tint)
  k.box(x, top - 0.02, z, w + 0.16, 0.16, d + 0.16, tint)
  k.box(x, top + 0.09, z, w + 0.04, 0.08, d + 0.04, 'stone:#a39a88')
  const across = w >= d
  pots.forEach(([h, clay], i) => {
    const t = ((i + 0.5) / pots.length - 0.5) * (Math.max(w, d) - 0.08),
      [px, pz] = across ? [x + t, z] : [x, z + t]
    k.cyl(px, top + 0.12 + h / 2, pz, 0.105, 0.14, h, clay, 8)
    k.cyl(px, top + 0.1 + h, pz, 0.135, 0.135, 0.07, clay, 8)
  })
}

/** A plain wall with openings, from the ground to `high`. */
export function plainWall(
  k: Kit,
  site: Feature,
  line: [Vec2, Vec2],
  high: number,
  tint: string,
  holes: Opening[] = [],
  paint?: (w: number, grade: (x: number) => number) => void,
  lining = '#e9e6dc'
) {
  elevation(k, site, ...line, (w, base, grade) => {
    masonry(k, w, base, high, tint, holes, lining)
    paint?.(w, grade)
  })
}
/** White sill under an opening. Its top lies just over the painted reveal. */
export const sillOf = (k: Kit, o: Opening, tint = white, out = 0.07) =>
  k.box(o.x, o.sill - 0.035, (out - o.depth) / 2, o.w + 0.12, 0.08, out + o.depth, tint)
export const pipe = (k: Kit, x: number, low: number, high: number, tint = iron) => {
  k.cyl(x, (low + high) / 2, 0.08, 0.042, 0.042, high - low, tint, 8)
  for (let y = low + 0.5; y < high; y += 1.7) k.box(x, y, 0.05, 0.14, 0.05, 0.1, tint)
}
/**
 * Brickwork with openings in a coat that is paler than the brick scan. Reveals are painted.
 * A pointed top closes a gable on the same wall.
 */
export function paleWall(
  k: Kit,
  w: number,
  base: number,
  high: number,
  brick: Coat,
  holes: Opening[] = [],
  lining = white,
  apex?: number
) {
  const rows = [...new Set([base, base + 0.6, high, ...holes.flatMap((o) => [o.sill, o.head])])].sort(
    (a, b) => a - b
  )
  for (let i = 1; i < rows.length; i++) {
    const [low, top] = [rows[i - 1], rows[i]],
      light = (y: number) => 0.7 + 0.3 * Math.min(1, (y - base) / 0.6)
    let left = -w / 2
    const cut = holes.filter((o) => o.sill < top && o.head > low).sort((a, b) => a.x - b.x)
    for (const [l, r] of [...cut.map((o) => [o.x - o.w / 2, o.x + o.w / 2]), [w / 2, w / 2]]) {
      if (l > left) panel(k, left, l, low, top, 0, brick, 0, light(low), light(top))
      left = r
    }
  }
  for (const { x, w: wide, sill, head, depth } of holes) {
    const [l, r] = [x - wide / 2, x + wide / 2]
    flat(k, [[l, sill, 0], [l, sill, -depth], [l, head, -depth], [l, head, 0]], lining, [1, 0, 0]) // prettier-ignore
    flat(k, [[r, sill, 0], [r, sill, -depth], [r, head, -depth], [r, head, 0]], lining, [-1, 0, 0]) // prettier-ignore
    flat(k, [[l, sill, 0], [r, sill, 0], [r, sill, -depth], [l, sill, -depth]], lining, [0, 1, 0]) // prettier-ignore
    flat(k, [[l, head, 0], [r, head, 0], [r, head, -depth], [l, head, -depth]], '#cfcbbf', [0, -1, 0]) // prettier-ignore
  }
  if (apex !== undefined) {
    const ring: [number, number][] = [
      [-w / 2, high],
      [w / 2, high],
      [0, apex],
    ]
    face(k, ring.map(([u, v]): Point => [u, v, 0]), brick, ring) // prettier-ignore
  }
}

/** Flowering plants in a pot or trough on a sill, `l` metres long. */
export function sillPots(k: Kit, x: number, y: number, l: number, pot = 'matte:#b8633f', seed = 1) {
  const rand = rng(seed * 613 + 5),
    n = Math.max(6, Math.round(l * 26))
  k.box(x, y + 0.085, 0.02, l, 0.17, 0.15, pot)
  for (let i = 0; i < n; i++) {
    const u = x + ((i + rand()) / n - 0.5) * l,
      turn = rand(2) - 1,
      reach = 0.13 + rand(0.08)
    leafCard(
      k,
      (a, b) => [
        u + (a * 0.32 + b * turn * 0.8) * reach,
        y + 0.15 + (b * 0.85 - a * 0.1 * turn) * reach,
        0.03 + b * (0.2 + 0.5 * (i % 2)) * reach,
      ],
      i % 3 ? '#a9bd8b' : '#cfdca0'
    )
    if (i % 2)
      k.ball(
        u + turn * 0.05,
        y + 0.23 + rand(0.07),
        0.08 + rand(0.05),
        0.03,
        0.026,
        0.03,
        i % 4 > 1 ? '#d1476a' : '#c5353b'
      )
  }
}

const greens = ['#a9bd8b', '#93ab76', '#bccb98', '#86a070']
/** Ivy on the current wall, with loose edges and no flat core. */
export function ivy(
  k: Kit,
  [l, r]: Vec2,
  [low, high]: Vec2,
  { seed = 1, per = 34, size = 0.36, tints = greens } = {}
) {
  const rand = rng(seed * 997 + 17),
    count = Math.round((r - l) * (high - low) * per)
  for (let i = 0; i < count; i++) {
    const t = rand(),
      // Thinner towards the top and at both sides.
      s = rand() ** 1.25,
      x = l + (r - l) * (0.5 + (t - 0.5) * (1 - 0.45 * s)),
      y = low + (high - low) * s,
      reach = size * (0.7 + rand(0.6)),
      lean = rand(1.8) - 0.9,
      z = 0.02 + rand(0.1),
      out = 0.1 + rand(0.32)
    leafCard(
      k,
      (u, v) => [
        x + (u * 0.24 + v * lean) * reach,
        y + (v * 0.8 - u * 0.14 * lean - 0.35) * reach,
        z + v * out * reach,
      ],
      tints[Math.floor(rand(tints.length))],
      [0.6, 1.05]
    )
  }
}
export { opening }
