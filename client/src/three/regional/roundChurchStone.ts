import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

// Stonework for the Round Church. Faces carry their own texture coordinates,
// because the stones of the church are far smaller than those of the scans.
export type P3 = [x: number, y: number, z: number]
export const sides = [-1, 1]
const rad = Math.PI / 180

/** Anything that takes triangles: a kit, or a round wall unrolled in front of one. */
export type Faces = Pick<Kit, 'tri'>
/** A finish with the scale of its scan and its brightness. */
export type Stone = { tint: string; grain: number; light: number }
const stone = (tint: string, grain: number, light = 1): Stone => ({ tint, grain, light })
export const mortar = stone('portland:#e6dac2', 0.9),
  darkMortar = stone('portland:#cfc0a4', 0.9, 0.9),
  smallRubble = stone('rubble:#e8dcc6', 2.5, 2.2),
  buff = stone('portland:#e6cf9f', 1.6),
  ochre = stone('portland:#d0b17e', 1.6),
  jamb = stone('portland:#bda681', 1.6),
  pale = stone('portland:#efe3c8', 1.6),
  worn = stone('portland:#a08c6b', 1.6),
  sooty = stone('portland:#6f604d', 1.6),
  coping = stone('portland:#a59c88', 1.3)
export const glass = 'glass:#2b3135',
  came = '#5b6163',
  lead = 'matte:#54585b',
  iron = 'metal:#26292c',
  shade = '#1d1a17'

/** A steady pseudo-random number between 0 and 1. */
export const chance = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453
  return v - Math.floor(v)
}

export function quad(
  k: Faces,
  a: P3,
  b: P3,
  c: P3,
  d: P3,
  { tint, light }: Stone,
  uv: [Vec2, Vec2, Vec2, Vec2]
) {
  const l: P3 = [light, light, light]
  k.tri(a, b, c, tint, [uv[0], uv[1], uv[2]], l)
  k.tri(a, c, d, tint, [uv[0], uv[2], uv[3]], l)
}
/** An upright face in the plane of a wall. */
export function plane(k: Faces, a: P3, b: P3, c: P3, d: P3, s: Stone) {
  const uv = ([x, y]: P3): Vec2 => [x * s.grain, y * s.grain]
  quad(k, a, b, c, d, s, [uv(a), uv(b), uv(c), uv(d)])
}
/** A plain surface without a scan of its own. */
export function flat(k: Faces, a: P3, b: P3, c: P3, d: P3, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}
/** Block against a wall with its front, ends, top and underside. */
export function slab(k: Faces, x: number, y: number, z: number, w: number, h: number, d: number, s: Stone) {
  const [l, r, lo, hi, n, f] = [x - w / 2, x + w / 2, y - h / 2, y + h / 2, z + d / 2, z - d / 2]
  plane(k, [l, lo, n], [r, lo, n], [r, hi, n], [l, hi, n], s)
  const g = s.grain
  const end = (u: number, a: number, b: number) =>
    quad(k, [u, lo, a], [u, lo, b], [u, hi, b], [u, hi, a], s, [
      [a * g, lo * g],
      [b * g, lo * g],
      [b * g, hi * g],
      [a * g, hi * g],
    ])
  end(l, f, n)
  end(r, n, f)
  const bed = (v: number, a: number, b: number) =>
    quad(k, [l, v, a], [r, v, a], [r, v, b], [l, v, b], s, [
      [l * g, a * g],
      [r * g, a * g],
      [r * g, b * g],
      [l * g, b * g],
    ])
  bed(hi, n, f)
  bed(lo, f, n)
}

/**
 * Local frame on the outside of a round wall. Angles count from the west door,
 * and grow towards the north, which is the left as one faces the door.
 */
export function around(k: Kit, r: number, deg: number, paint: () => void) {
  const c = Math.cos(deg * rad),
    s = Math.sin(deg * rad)
  k.at(-r * c, 0, -r * s, Math.atan2(-c, -s), paint)
}
/**
 * A round wall laid out flat. X runs to the right from the middle of the west
 * door along the face of the stone, and Z stands out from it.
 */
export function bent(k: Kit, r: number): Faces {
  const wrap = ([x, y, z]: P3): P3 => [-(r + z) * Math.cos(x / r), y, (r + z) * Math.sin(x / r)]
  const own = ([x, y]: P3): Vec2 => [x, y]
  return {
    tri: (a, b, c, tint, uv, light) =>
      k.tri(wrap(a as P3), wrap(b as P3), wrap(c as P3), tint, uv ?? [a, b, c].map((p) => own(p as P3)), light),
  }
}
export const onCircle = (r: number, deg: number, y: number): P3 => [
  -r * Math.cos(deg * rad),
  y,
  -r * Math.sin(deg * rad),
]
/** Turn a profile of radius and height, given from the foot upwards, round the axis. */
export function lathe(k: Faces, profile: Vec2[], from: number, to: number, step: number, s: Stone) {
  const n = Math.max(1, Math.round((to - from) / step)),
    g = s.grain
  let run = 0
  for (let j = 1; j < profile.length; j++) {
    const [r, y] = profile[j - 1],
      [q, v] = profile[j],
      up = Math.hypot(q - r, v - y),
      size = Math.max(r, q) * rad * g
    // A wall takes its courses from its height, so that they pass every joint.
    const [low, high] = r === q ? [y * g, v * g] : [run * g, (run + up) * g]
    for (let i = 0; i < n; i++) {
      const right = from + ((to - from) * i) / n,
        left = from + ((to - from) * (i + 1)) / n
      quad(k, onCircle(r, left, y), onCircle(r, right, y), onCircle(q, right, v), onCircle(q, left, v), s, [
        [-left * size, low],
        [-right * size, low],
        [-right * size, high],
        [-left * size, high],
      ])
    }
    run += up
  }
}

/**
 * Round or pointed opening. The rise runs from the springing to the crown. A low
 * head is either half an oval or the four-centred arch of about 1500.
 */
export type Arch = {
  x: number
  half: number
  foot: number
  spring: number
  rise: number
  low?: 'oval' | 'four'
}
/** Height of the arch at one position, grown outwards by a constant width. */
export function crown({ x, half, spring, rise, low }: Arch, at: number, grow = 0) {
  const u = Math.min(half + grow, Math.abs(at - x))
  if (low) {
    const c = u / (half + grow),
      t = Math.sqrt(1 - c * c)
    return spring + (rise + grow) * (low === 'oval' ? t : 0.8 * t + 0.2 * (1 - c))
  }
  const r = (rise * rise + half * half) / (2 * half)
  return spring + Math.sqrt(Math.max(0, (r + grow) ** 2 - (u + r - half) ** 2))
}
/** Up the left jamb, over the head and down the right jamb. */
export function outline(o: Arch, grow = 0, n = 6, foot = o.foot): Vec2[] {
  const r = o.half + grow
  const head = Array.from({ length: 2 * n + 1 }, (_, i): Vec2 => {
    const x = o.x - r * Math.cos((Math.PI * i) / (2 * n))
    return [x, i % (2 * n) ? crown(o, x, grow) : o.spring]
  })
  return [[o.x - r, foot], ...head, [o.x + r, foot]]
}
/** A moulding between outlines of one arch, listed from the outside inwards, each at its own depth. */
export function mould(k: Faces, lines: Vec2[][], z: number[], s: Stone | Stone[]) {
  for (let j = 1; j < lines.length; j++) {
    const p = lines[j - 1],
      q = lines[j],
      stone = Array.isArray(s) ? s[j - 1] : s,
      g = stone.grain,
      deep = Math.hypot(q[1][0] - p[1][0], q[1][1] - p[1][1], z[j] - z[j - 1]) * g
    let run = 0
    for (let i = 1; i < p.length; i++) {
      const a = run,
        b = (run += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) * g)
      quad(k, [...p[i - 1], z[j - 1]], [...q[i - 1], z[j]], [...q[i], z[j]], [...p[i], z[j - 1]], stone, [
        [0, a],
        [deep, a],
        [deep, b],
        [0, b],
      ])
    }
  }
}
/** Fill the inside of an outline. */
export function fill(k: Faces, line: Vec2[], z: number, tint: string) {
  const foot = line[0][1]
  for (let i = 2; i < line.length - 1; i++) {
    const [a, y] = line[i - 1],
      [b, v] = line[i]
    flat(k, [a, foot, z], [b, foot, z], [b, v, z], [a, y, z], tint)
  }
}

export type Hole = { arch: Arch; grow: number }
type Line = (x: number) => number
/** Upright strips of a wall between two heights, with arched openings left out. */
export function strips(
  [from, to]: Vec2,
  low: number,
  top: Line,
  holes: Hole[],
  more: number[],
  paint: (a: P3, b: P3, c: P3, d: P3) => void,
  z = 0
) {
  const near = holes.filter(
    ({ arch, grow }) => arch.x + arch.half + grow > from && arch.x - arch.half - grow < to
  )
  const cuts = [from, to, ...more, ...near.flatMap(({ arch, grow }) => outline(arch, grow).map(([x]) => x))]
    .filter((x) => x >= from && x <= to)
    .sort((a, b) => a - b)
  const put = (a: number, b: number, l: number, r: number, L: number, R: number) => {
    if (L > l + 1e-3 || R > r + 1e-3)
      paint([a, l, z], [b, r, z], [b, Math.max(r, R), z], [a, Math.max(l, L), z])
  }
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i],
      [l, r] = [top(a), top(b)]
    if (b - a < 1e-4) continue
    // Openings can stand one above another.
    const inside = near
      .filter(({ arch, grow }) => Math.abs((a + b) / 2 - arch.x) < arch.half + grow)
      .sort((p, q) => p.arch.foot - q.arch.foot)
    let [y, Y] = [low, low]
    for (const { arch, grow } of inside) {
      put(a, b, y, Y, Math.min(l, arch.foot), Math.min(r, arch.foot))
      y = Math.max(y, crown(arch, a, grow))
      Y = Math.max(Y, crown(arch, b, grow))
    }
    put(a, b, y, Y, l, r)
  }
}
/** Plain wall face with openings. A round wall needs more cuts along its length. */
export function pierced(
  k: Faces,
  span: Vec2,
  low: number,
  top: number | Line,
  s: Stone,
  holes: Hole[] = [],
  { z = 0, more = [] as number[] } = {}
) {
  strips(
    span,
    low,
    typeof top === 'number' ? () => top : top,
    holes,
    more,
    (a, b, c, d) => plane(k, a, b, c, d, s),
    z
  )
}

/** The face of one large block in a scan: left, foot, width and height in metres. */
const block = { rubble: [0.93, 1.2, 0.89, 0.37], portland: [1.84, 0.06, 1.1, 0.48] } as const
export type Bed = {
  scan: keyof typeof block
  high: Vec2
  long: Vec2
  joint: number
  tones: [tint: string, light: number][]
}
const mix = ([a, b]: Vec2, t: number) => a + (b - a) * t
/**
 * Coursed stones laid one by one in front of a bed of mortar. Every stone has
 * its own tint, and shows part of one large block of the scan.
 */
export function stones(
  k: Faces,
  [l, r]: Vec2,
  [low, top]: Vec2,
  { scan, high, long, joint, tones }: Bed,
  seed: number,
  {
    holes = [] as Hole[],
    line = undefined as Line | undefined,
    grime = (() => 1) as (x: number, y: number) => number,
    hidden = (() => false) as (x: number, y: number) => boolean,
    z = 0,
  } = {}
) {
  const [bu, bv, bw, bh] = block[scan]
  for (let y = low, row = 0; y < top - 1e-3; row++) {
    let h = mix(high, chance(seed + row * 1.3))
    if (top - y - h < high[0] * 0.7) h = top - y
    for (let x = l, i = 0; x < r - 1e-3; i++) {
      let w = mix(long, chance(seed + row * 31.7 + i * 3.9)) * (i ? 1 : 0.4 + 0.6 * chance(seed + row * 7.7))
      if (r - x - w < long[0] * 0.6) w = r - x
      const n = seed + row * 17.1 + i * 5.3,
        [tint, light] = tones[Math.floor(chance(n) * tones.length)],
        s: Stone = {
          tint,
          grain: 1,
          light: light * (0.88 + 0.24 * chance(n + 0.7)) * grime(x + w / 2, y + h / 2),
        },
        size = Math.min(1, bw / w, bh / h),
        [u, v] = [bu + (bw - w * size) * chance(n + 0.3), bv + (bh - h * size) * chance(n + 0.5)],
        at = ([X, Y]: P3): Vec2 => [u + (X - x) * size, v + (Y - y) * size]
      if (hidden(x + w / 2, y + h)) {
        x += w
        continue
      }
      const [L, R, B, T] = [x + joint / 2, x + w - joint / 2, y + joint / 2, y + h - joint / 2]
      const more: number[] = []
      if (line) {
        // Cut a stone where the slope of a gable leaves it.
        const [e, f] = [line(L), line(R)]
        for (const v of [B, T]) if ((e - v) * (f - v) < 0) more.push(L + ((R - L) * (v - e)) / (f - e))
      }
      const cut = holes.filter(({ arch, grow }) => arch.foot < T && arch.spring + arch.rise + grow > B)
      strips(
        [L, R],
        B,
        (X) => (line ? Math.min(T, line(X)) : T),
        cut,
        more,
        (a, b, c, d) => quad(k, a, b, c, d, s, [at(a), at(b), at(c), at(d)]),
        z
      )
      x += w
    }
    y += h
  }
}

/** Leading in diamonds, across an opening up to its head. */
export function leads(k: Faces, o: Arch, z: number, [w, h]: Vec2, thick = 0.012) {
  const inside = (x: number, y: number) =>
    Math.abs(x - o.x) <= o.half + 1e-6 && y >= o.foot - 1e-6 && y <= crown(o, x) + 1e-6
  const across = Math.max(1, Math.round((2 * o.half) / w)),
    dx = (2 * o.half) / across / 2,
    dy = h / 2,
    up = Math.ceil((o.spring + o.rise - o.foot) / dy)
  for (let i = 0; i < 2 * across; i++)
    for (let j = 0; j < up; j++) {
      const rise = (i + j) % 2 === 0,
        [x, X] = [o.x - o.half + i * dx, o.x - o.half + (i + 1) * dx],
        [y, Y] = rise ? [o.foot + j * dy, o.foot + (j + 1) * dy] : [o.foot + (j + 1) * dy, o.foot + j * dy]
      if (inside(x, y) && inside(X, Y))
        ribbon(
          k,
          [
            [x, y],
            [X, Y],
          ],
          thick,
          z,
          came
        )
    }
}

/** Thin strip on the face of a wall along a line, joined at every bend. */
export function ribbon(k: Faces, line: Vec2[], width: number, z: number, tint: string) {
  const side = (i: number): Vec2 => {
    const [a, y] = line[i - 1],
      [b, v] = line[i],
      d = Math.hypot(b - a, v - y) || 1
    return [(y - v) / d, (b - a) / d]
  }
  const last = line.length - 1
  const edge = line.map(([x, y], i): Vec2 => {
    const [m, n] = [side(Math.max(1, i)), side(Math.min(last, i + 1))],
      reach = width / 2 / Math.max(0.5, 1 + m[0] * n[0] + m[1] * n[1])
    return [x + (m[0] + n[0]) * reach, y + (m[1] + n[1]) * reach]
  })
  const other = (i: number): Vec2 => [2 * line[i][0] - edge[i][0], 2 * line[i][1] - edge[i][1]]
  for (let i = 1; i <= last; i++)
    flat(k, [...other(i - 1), z], [...other(i), z], [...edge[i], z], [...edge[i - 1], z], tint)
}

// Roof of thick stone slates, uneven in width and colour. Each one is a small
// face, and every course stands on a riser. They use the plain middle of one large
// block in the rubble scan, 0.95 to 1.8 m from its left and 1.2 to 1.6 m up.
const slates: [tint: string, light: number][] = [
  ['rubble:#b4b0ae', 1.7],
  ['rubble:#aca9a8', 1.45],
  ['rubble:#b5b3b4', 1.9],
  ['rubble:#a8a39f', 1.55],
  ['rubble:#bfb9b2', 2.1],
  ['rubble:#b3aa9f', 1.6],
]
const riser: Stone = { tint: 'rubble:#8f8a86', grain: 1, light: 0.75 }
export type Cone = { foot: Vec2; head: Vec2; rows: number; size: number; span: (r: number) => number }
/** Conical roof laid in courses. The span is the reach on either side of the west, in degrees. */
export function slateCone(k: Faces, { foot, head, rows, size, span }: Cone, seed: number) {
  const run = Math.hypot(head[0] - foot[0], head[1] - foot[1]),
    out: Vec2 = [(head[1] - foot[1]) / run, (foot[0] - head[0]) / run]
  const at = (t: number, lift: number): Vec2 => [
    foot[0] + (head[0] - foot[0]) * t + out[0] * lift,
    foot[1] + (head[1] - foot[1]) * t + out[1] * lift,
  ]
  // The courses grow shorter towards the top.
  const level = (i: number) => (i / rows) * (1.12 - 0.12 * (i / rows))
  for (let i = 0; i < rows; i++) {
    const [r, y] = at(level(i), 0.033),
      [ri, yi] = at(level(i), 0),
      [q, v] = at(level(i + 1), 0.008),
      reach = span(r),
      n = Math.max(7, Math.round((2 * reach * rad * r) / (size * (1 - 0.3 * (i / rows))))),
      step = (2 * reach) / n,
      full = reach >= 180,
      shift = chance(seed + i * 3.7)
    const joint = (j: number) => {
      const loose = -reach + (j + shift + 0.34 * (chance(seed + i * 91 + (j % n) * 7.3) - 0.5)) * step
      return full ? loose : j <= 0 ? -reach : Math.min(reach, loose)
    }
    for (let j = 0; j < (full ? n : n + 1); j++) {
      const right = joint(j),
        left = full && j === n - 1 ? joint(0) + 360 : joint(j + 1)
      if (left - right < 0.02) continue
      const pick = chance(seed + i * 17.3 + j * 5.1),
        [tint, light] = slates[Math.min(slates.length - 1, Math.floor(pick * slates.length))],
        s: Stone = { tint, light: light * (0.9 + 0.2 * chance(j * 2.3 + i)), grain: 1 },
        u = 0.97 + 0.5 * chance(j * 3.1 + i * 1.7),
        w = Math.min(0.34, (left - right) * rad * r)
      quad(k, onCircle(r, left, y), onCircle(r, right, y), onCircle(q, right, v), onCircle(q, left, v), s, [
        [u, 1.22 + 0.1 * pick],
        [u + w, 1.22 + 0.1 * pick],
        [u + w, 1.44 + 0.1 * pick],
        [u, 1.44 + 0.1 * pick],
      ])
    }
    const edge: Vec2[] = [
      [ri, yi],
      [r, y],
    ]
    lathe(k, edge, -reach, reach, full ? 11.25 : 8, riser)
  }
}
