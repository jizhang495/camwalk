import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { sheet, wall as brickwork, type Hole, type Point } from './magdaleneCourt'

// Medieval and Victorian stonework of Jesus College Chapel: lancets, traceried
// windows, buttresses, the arcaded corbel table and the battlements.
export { sheet, type Hole, type Point }
export const both = [-1, 1]
export const rag = 'rubble:#f4f6ee',
  belfryRag = 'rubble:#ebe6d4',
  ashlar = 'portland:#e6dfd0',
  dressed = 'portland:#d9d0bb',
  weatherStone = 'portland:#a79c86',
  patch = 'stock:#fbeab4',
  tile = 'slate:#8f8783',
  lead = '#666b6f',
  pipeTint = '#4e565c',
  leaded = 'glass:#2f363a',
  came = '#565c5e'

export const flat = (w: number, y: number): Vec2[] => [
  [0, y],
  [w, y],
]

/** Paint one wall in metres from its left end, as seen from outdoors. */
export function side(k: Kit, site: Feature, a: Vec2, b: Vec2, paint: (w: number, base: number) => void) {
  const base = k.scope === 'building' ? -0.12 : wallProfile(a, b, foundationLevel(site), -0.12).base
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(length(a, b), base))
}

// The rubble of the priory is laid in thin courses of small stones, much
// smaller than those of the scan, and pale with lime.
const grain = 1.75,
  bright = 1.95
/** An upright face in the plane of the wall, with the courses of its finish. */
export function face(k: Kit, a: Point, b: Point, c: Point, tint: string) {
  if (!tint.startsWith('rubble')) return k.tri(a, b, c, tint)
  const uv = [a, b, c].map(([x, y]): Vec2 => [x * grain, y * grain])
  k.tri(a, b, c, tint, uv, [bright, bright, bright])
}
/** Wall with its openings, in strips between the jambs. */
export function wall(k: Kit, w: number, base: number, top: Vec2[], tint: string, holes: Hole[] = []) {
  if (!tint.startsWith('rubble')) return brickwork(k, w, base, top, tint, holes)
  // Only the faces matter here. The leaf behind them is painted as usual.
  const masons = Object.create(k) as Kit
  masons.tri = (a, b, c) => face(k, a as Point, b as Point, c as Point, tint)
  masons.box = (x, y, z, l, h, d) => k.box(x, y, z, l, h, d, tint)
  brickwork(masons, w, base, top, tint, holes)
}

/** A roof surface, wound to face the sky, with its slates along the slope. */
export function slope(k: Kit, ring: Point[], tint: string) {
  const [p, q, r] = ring,
    u: Point = [q[0] - p[0], q[1] - p[1], q[2] - p[2]],
    v: Point = [r[0] - p[0], r[1] - p[1], r[2] - p[2]]
  let n: Point = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const turned = n[1] < 0,
    m = Math.hypot(...n) * (turned ? -1 : 1)
  n = [n[0] / m, n[1] / m, n[2] / m]
  const run = Math.hypot(n[0], n[2]) || 1,
    across: Vec2 = run < 1e-6 ? [1, 0] : [n[2] / run, -n[0] / run]
  const uv = ([x, y, z]: Point): Vec2 => [x * across[0] + z * across[1], y / Math.max(run, 0.05)]
  const line = turned ? [...ring].reverse() : ring
  for (let i = 2; i < line.length; i++)
    k.tri(line[0], line[i - 1], line[i], tint, [uv(line[0]), uv(line[i - 1]), uv(line[i])])
}

export type Head = { half: number; spring: number; rise: number; round?: 'four' }
const bend = (t: number) => 0.8 * Math.sin(t) + 0.2 * (1 - Math.cos(t))
/** Height of an arch over its springing, so many metres from the middle. */
export function archAt({ half, rise, round }: Head, x: number, grow = 0) {
  const u = Math.min(half + grow, Math.abs(x))
  if (round) return (rise + grow) * bend(Math.acos(u / (half + grow)))
  const r = (rise * rise + half * half) / (2 * half)
  return Math.sqrt(Math.max(0, (r + grow) ** 2 - (u + r - half) ** 2))
}
/** Left to right up one jamb, over the head and down the other. */
export function outline(o: Head, foot: number, grow = 0, n = 5): Vec2[] {
  const r = o.half + grow,
    p: Vec2[] = [[-r, foot]]
  for (let i = 0; i <= 2 * n; i++) {
    // Close steps at the haunches, where the curve is tightest.
    const u = -Math.cos((Math.PI * i) / (2 * n)),
      x = o.round ? r * u : r * (i / n - 1)
    p.push([x, o.spring + archAt(o, x, grow)])
  }
  p.push([r, foot])
  return p
}
/** A moulding between lines with the same number of points, each at its own depth. */
export function mould(k: Kit, lines: Vec2[][], z: number[], tint: string, radial = false) {
  for (let j = 1; j < lines.length; j++) {
    const p = lines[j - 1],
      q = lines[j],
      deep = Math.hypot(q[1][0] - p[1][0], q[1][1] - p[1][1], z[j] - z[j - 1])
    let run = 0
    for (let i = 1; i < p.length; i++) {
      const a = run,
        b = (run += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
      const uv: Vec2[] = [
        [0, a],
        [deep, a],
        [deep, b],
        [0, b],
      ]
      sheet(
        k,
        [...p[i - 1], z[j - 1]],
        [...q[i - 1], z[j]],
        [...q[i], z[j]],
        [...p[i], z[j - 1]],
        tint,
        radial ? uv : uv.map(([u, v]): Vec2 => [v, u])
      )
    }
  }
}
/** Wall between an arch and the square opening that was cut for it. */
export function corners(k: Kit, x: number, line: Vec2[], top: number, tint: string, z = 0) {
  const r = line[line.length - 1][0]
  for (let i = 2; i < line.length - 1; i++) {
    const a = line[i - 1],
      b = line[i]
    face(k, [x + (a[0] + b[0] < -1e-6 ? -r : r), top, z], [x + a[0], a[1], z], [x + b[0], b[1], z], tint)
  }
  const crown = line[line.length >> 1]
  if (top > crown[1] + 1e-4) face(k, [x - r, top, z], [x + crown[0], crown[1], z], [x + r, top, z], tint)
}
/** A strip on the face of a wall along a line, as wide as `t` to its left. */
export function ribbon(k: Kit, line: Vec2[], t: number, z: number, tint: string) {
  for (let i = 1; i < line.length; i++) {
    const [a, y] = line[i - 1],
      [b, v] = line[i],
      d = Math.hypot(b - a, v - y) || 1,
      [p, q] = [((v - y) / d) * (t / 2), ((b - a) / d) * (t / 2)]
    sheet(k, [a + p, y - q, z], [b + p, v - q, z], [b - p, v + q, z], [a - p, y + q, z], tint)
  }
}

export type Lancet = {
  x: number
  sill: number
  /** Height of the glass to its point. */
  h: number
  w: number
  jamb?: number
  /** Painted glass in a wavy armature. */
  figured?: boolean
}
export const lancetHole = ({ x, sill, h, w, jamb = 0.24 }: Lancet): Hole => ({
  x,
  w: w + 2 * jamb,
  low: sill - 0.1,
  high: sill + h + jamb * 1.5,
})
/** Tall pointed light in a deep splay. */
export function lancet(k: Kit, o: Lancet, brick: string) {
  const { x, sill, h, w, jamb = 0.24 } = o,
    rise = w * 0.98,
    head: Head = { half: w / 2, spring: h - rise, rise },
    line = (g: number) => outline(head, 0, g, 4),
    z = -0.34
  k.at(x, sill, 0, 0, () => {
    const outer = line(jamb)
    mould(k, [outer, line(jamb - 0.07), line(0.03), line(0)], [0.012, 0.012, z + 0.04, z], dressed)
    k.at(-x, -sill, 0, 0, () =>
      corners(
        k,
        x,
        outer.map(([u, v]) => [u, v + sill]),
        lancetHole(o).high,
        brick
      )
    )
    sheet(k, [-w / 2, 0, z], [w / 2, 0, z], [w / 2, h, z], [-w / 2, h, z], leaded)
    // Sloping sill.
    const r = w / 2 + jamb
    sheet(k, [-r, -0.1, 0.03], [r, -0.1, 0.03], [w / 2, 0.02, z], [-w / 2, 0.02, z], dressed)
    k.box(0, -0.13, 0, 2 * r, 0.07, 0.08, dressed)
    // Label over the head, cut from single stones.
    mould(
      k,
      [outline(head, head.spring, jamb + 0.1, 4), outline(head, head.spring, jamb, 4)],
      [0.03, 0.045],
      dressed,
      true
    )
    const bars = Math.round((h - rise * 0.4) / 0.58)
    for (let i = 1; i <= bars; i++) k.box(0, (i * (h - rise * 0.4)) / bars, z + 0.02, w, 0.022, 0.025, came)
    if (o.figured) {
      const waves = Math.round((h - rise) / 0.72),
        n = waves * 8
      for (const s of both) {
        const p: Vec2[] = Array.from({ length: n + 1 }, (_, i) => [
          s * (w / 2) * (0.5 + 0.42 * Math.cos((i / 8) * Math.PI * 2)),
          0.03 + ((h - rise * 0.75) * i) / n,
        ])
        ribbon(k, p, 0.035, z + 0.036, '#79808a')
      }
    } else
      for (const s of both) k.box(s * w * 0.17, h / 2 - 0.04, z + 0.012, 0.014, h - rise * 0.3, 0.014, came)
  })
}

export type Traceried = {
  x: number
  sill: number
  h: number
  w: number
  lights: number
  rise: number
  /** Two-centred and louvred, as in the belfry. */
  belfry?: boolean
  /** Height of the transom above the sill. */
  transom?: number
  jamb?: number
  tone?: string
}
export const traceriedHole = ({ x, sill, h, w, belfry, jamb = 0.26 }: Traceried): Hole => ({
  x,
  w: w + 2 * jamb,
  low: sill - 0.12,
  high: sill + h + jamb * (belfry ? 1.4 : 1),
})
/** Window of about 1500: cinquefoiled lights, with two small ones over each. */
export function traceried(k: Kit, o: Traceried, brick: string) {
  const { x, sill, h, w, lights, rise, belfry, jamb = 0.26, tone = dressed } = o,
    head: Head = { half: w / 2, spring: h - rise, rise, ...(belfry ? {} : { round: 'four' as const }) },
    n = belfry ? 5 : 6,
    line = (g: number) => outline(head, 0, g, n),
    back = -0.36,
    front = back + 0.13,
    bar = 0.1,
    clear = (w - (lights - 1) * bar) / lights,
    roof = (u: number) => head.spring + archAt(head, u)
  k.at(x, sill, 0, 0, () => {
    const outer = line(jamb)
    mould(k, [outer, line(jamb - 0.07), line(0.04), line(0)], [0.012, 0.012, back + 0.1, back], tone)
    k.at(-x, -sill, 0, 0, () =>
      corners(
        k,
        x,
        outer.map(([u, v]) => [u, v + sill]),
        traceriedHole(o).high,
        brick
      )
    )
    sheet(
      k,
      [-w / 2, 0, back],
      [w / 2, 0, back],
      [w / 2, h, back],
      [-w / 2, h, back],
      belfry ? '#2b2c2b' : leaded
    )
    const r = w / 2 + jamb
    sheet(k, [-r, -0.12, 0.035], [r, -0.12, 0.035], [w / 2, 0.02, back], [-w / 2, 0.02, back], tone)
    k.box(0, -0.15, 0, 2 * r + 0.1, 0.07, 0.12, weatherStone)
    // Label with its stops.
    const label = (g: number) => outline(head, head.spring - 0.12, g, n)
    mould(k, [label(jamb + 0.11), label(jamb + 0.09), label(jamb)], [0, 0.085, 0.04], tone)
    for (const s of both) k.box(s * (w / 2 + jamb + 0.11), head.spring - 0.16, 0.04, 0.2, 0.1, 0.12, tone)

    const tiers: [low: number, spring: number, top: boolean][] = o.transom
      ? [
          [0, o.transom - 0.05 - clear * 0.72, false],
          [o.transom + 0.05, 0, true],
        ]
      : [[0, 0, true]]
    if (o.transom) k.box(0, o.transom, front - 0.06, w, 0.1, 0.12, tone)
    for (let i = 1; i < lights; i++) {
      const u = -w / 2 + i * (clear + bar) - bar / 2
      k.box(u, roof(u) / 2, front - 0.065, bar, roof(u), 0.13, tone)
    }
    for (let i = 0; i < lights; i++) {
      const u = -w / 2 + clear / 2 + i * (clear + bar)
      for (const [low, given, top] of tiers) {
        // The heads of all lights spring from one level, a little below the main arch.
        const spring = top ? head.spring - clear * (belfry ? 0.12 : 0.3) : given,
          arch: Head = { half: clear / 2, spring, rise: clear * 0.62 },
          p = outline(arch, spring, 0, 3).slice(1, -1),
          q = outline(arch, spring, 0.065, 3).slice(1, -1)
        if (top)
          for (let j = 1; j < p.length; j++)
            sheet(
              k,
              [u + p[j - 1][0], p[j - 1][1], front],
              [u + p[j][0], p[j][1], front],
              [u + q[j][0], q[j][1], front],
              [u + q[j - 1][0], q[j - 1][1], front],
              tone
            )
        else
          for (let j = 1; j < p.length; j++)
            sheet(
              k,
              [u + p[j - 1][0], p[j - 1][1], front],
              [u + p[j][0], p[j][1], front],
              [u + p[j][0], o.transom! - 0.04, front],
              [u + p[j - 1][0], o.transom! - 0.04, front],
              tone
            )
        // Cusps.
        for (const s of both) {
          k.tri(
            [u + s * clear * 0.5, spring + clear * (s > 0 ? 0.02 : 0.3), front - 0.01],
            [u + s * clear * 0.5, spring + clear * (s > 0 ? 0.3 : 0.02), front - 0.01],
            [u + s * clear * 0.27, spring + clear * 0.2, front - 0.01],
            tone
          )
        }
        const crown = roof(u) + 0.01,
          foot = spring + arch.rise
        if (top) {
          k.box(u, (foot + crown) / 2, front - 0.05, 0.06, crown - foot, 0.1, tone)
          // Small heads tucked under the main arch on either side.
          for (const s of both) {
            const m = u + s * (clear / 4 + 0.02),
              c = clear / 4,
              y = Math.min(roof(m - c), roof(m + c)) - 0.03
            if (y - 0.2 < spring + clear * 0.5) continue
            for (const t of both)
              k.tri(
                [m + t * c, y - 0.2, front - 0.01],
                t > 0 ? [m + t * c, roof(m + t * c) + 0.01, front - 0.01] : [m, y, front - 0.01],
                t > 0 ? [m, y, front - 0.01] : [m + t * c, roof(m + t * c) + 0.01, front - 0.01],
                tone
              )
          }
        }
        const high = top ? foot : spring + arch.rise
        if (belfry)
          for (let j = 0; j < 9; j++)
            k.box(u, low + 0.12 + ((high - low) * j) / 9.4, back + 0.055, clear, 0.03, 0.15, '#6a6a62', 0.75)
        else {
          const rows = Math.round((high - low) / 0.24)
          for (let j = 1; j <= rows; j++) {
            const y = low + ((high - low - 0.05) * j) / rows
            const strong = j % 3 === 0 ? 0.026 : 0.013
            sheet(
              k,
              [u - clear / 2, y - strong / 2, back + 0.012],
              [u + clear / 2, y - strong / 2, back + 0.012],
              [u + clear / 2, y + strong / 2, back + 0.012],
              [u - clear / 2, y + strong / 2, back + 0.012],
              came
            )
          }
          for (const v of [-0.25, 0, 0.25])
            sheet(
              k,
              [u + v * clear - 0.006, low, back + 0.012],
              [u + v * clear + 0.006, low, back + 0.012],
              [u + v * clear + 0.006, crown - 0.02, back + 0.012],
              [u + v * clear - 0.006, crown - 0.02, back + 0.012],
              came
            )
        }
      }
    }
  })
}

/** Round light with five foils, 1.3 m across the glass. */
export function rose(k: Kit, x: number, y: number, r: number, brick: string) {
  const n = 40,
    ring = (g: number): Vec2[] =>
      Array.from({ length: n + 1 }, (_, i) => {
        const t = Math.PI - (2 * Math.PI * i) / n
        return [(r + g) * Math.cos(t), (r + g) * Math.sin(t)]
      }),
    half = r + 0.34,
    z = -0.3
  k.at(x, y, 0, 0, () => {
    const outer = ring(0.32)
    mould(k, [outer, ring(0.2), ring(0.12), ring(0)], [0.02, 0.05, -0.02, z + 0.06], dressed, true)
    // Square corners of the opening in the wall.
    for (let i = 1; i <= n; i++) {
      const [a, b] = [outer[i - 1], outer[i]],
        [u, v] = [a[0] + b[0] < 0 ? -half : half, a[1] + b[1] < 0 ? -half : half]
      face(k, [u, v, 0], [a[0], a[1], 0], [b[0], b[1], 0], brick)
    }
    for (const [u, v, s] of [
      [0, half, 1],
      [half, 0, 1],
      [0, -half, -1],
      [-half, 0, -1],
    ]) {
      const tip: Point = [u ? (u > 0 ? r + 0.32 : -r - 0.32) : 0, v ? (v > 0 ? r + 0.32 : -r - 0.32) : 0, 0]
      const ends: [Point, Point] = u
        ? [
            [u, half * s, 0],
            [u, -half * s, 0],
          ]
        : [
            [-half * s, v, 0],
            [half * s, v, 0],
          ]
      face(k, tip, ends[1], ends[0], brick)
    }
    k.cyl(0, 0, z - 0.02, r, r, 0.04, leaded, 20, Math.PI / 2)
    // Five foils cut out of a stone plate.
    const c = r * 0.5,
      f = r * 0.4,
      cusp = (t: number) => {
        const a = (t + Math.PI * 4.5) % ((2 * Math.PI) / 5),
          d = Math.min(a, (2 * Math.PI) / 5 - a)
        return c * Math.cos(d) + Math.sqrt(Math.max(0, f * f - (c * Math.sin(d)) ** 2))
      }
    const at = (t: number, q: number): Point => [q * Math.cos(t), q * Math.sin(t), z + 0.07]
    for (let i = 0; i < n; i++) {
      const [a, b] = [(2 * Math.PI * i) / n, (2 * Math.PI * (i + 1)) / n]
      sheet(k, at(a, cusp(a)), at(a, r), at(b, r), at(b, cusp(b)), dressed)
    }
  })
}

/** Stepped buttress. Each stage gives its top, its projection and the drop of its slope. */
export function buttress(
  k: Kit,
  x: number,
  w: number,
  base: number,
  stages: [top: number, out: number, slope: number][],
  tint = dressed
) {
  let low = base
  stages.forEach(([top, out, fall], i) => {
    const next = stages[i + 1]?.[1] ?? 0,
      [l, r] = [x - w / 2, x + w / 2]
    k.box(x, (low + top) / 2, out / 2 - 0.05, w, top - low, out + 0.1, tint)
    // A plain slope over each stage, standing a little proud.
    const [a, b] = [l - 0.04, r + 0.04],
      f = out + 0.05,
      y = top - 0.02
    sheet(k, [a, y, f], [b, y, f], [b, top + fall, next], [a, top + fall, next], weatherStone, [
      [0, 0],
      [w, 0],
      [w, Math.hypot(fall, f - next)],
      [0, Math.hypot(fall, f - next)],
    ])
    for (const u of [a, b]) {
      const tri: [Point, Point, Point] = [
        [u, y, next],
        [u, y, f],
        [u, top + fall, next],
      ]
      k.tri(...(u === a ? tri : ([tri[1], tri[0], tri[2]] as [Point, Point, Point])), tint, [
        [0, 0],
        [f - next, 0],
        [0, fall],
      ])
    }
    k.box(x, top - 0.04, out / 2, w + 0.08, 0.07, out + 0.1, weatherStone)
    low = top
  })
}

/** Square pier with a saddleback cap of stepped stones. The gable faces local Z. */
export function capPier(
  k: Kit,
  x: number,
  z: number,
  w: number,
  d: number,
  low: number,
  eave: number,
  rise: number,
  yaw = 0
) {
  k.at(x, 0, z, yaw, () => {
    k.box(0, (low + eave) / 2, 0, w, eave - low, d, dressed)
    const f = d / 2 - 0.02
    for (const s of both)
      k.tri([-s * (w / 2), eave, s * f], [s * (w / 2), eave, s * f], [0, eave + rise, s * f], dressed)
    const n = 4,
      pitch = Math.atan2(rise, w / 2),
      run = Math.hypot(rise, w / 2) + 0.1
    for (const s of both)
      for (let i = 0; i < n; i++) {
        const t = 1 - (i + 0.5) / n,
          q = run * t - 0.03
        k.box(
          s * (q * Math.cos(pitch)),
          eave + rise - q * Math.sin(pitch) + 0.075,
          0,
          run / n + 0.05,
          0.075,
          d + 0.1,
          weatherStone,
          0,
          0,
          -s * (pitch - 0.16)
        )
      }
  })
}

/** Small pointed arches on corbels under a parapet. */
export function corbelTable(k: Kit, from: number, to: number, y: number) {
  const n = Math.round((to - from) / 0.47),
    step = (to - from) / n,
    out = 0.2
  k.box((from + to) / 2, y + 0.4, out / 2, to - from, 0.14, out, dressed)
  for (let i = 0; i < n; i++) {
    const x = from + (i + 0.5) * step,
      c = step * 0.36,
      top = y + 0.36
    const arch: Head = { half: c, spring: y + 0.02, rise: c * 1.5 },
      p = outline(arch, y + 0.02, 0, 2).slice(1, -1)
    for (let j = 1; j < p.length; j++)
      sheet(
        k,
        [x + p[j - 1][0], p[j - 1][1], out],
        [x + p[j][0], p[j][1], out],
        [x + p[j][0], top, out],
        [x + p[j - 1][0], top, out],
        dressed
      )
    // Dark hollow behind the arch.
    k.box(x, y + 0.18, 0.02, c * 2, 0.36, 0.05, '#6d634f')
  }
  for (let i = 0; i <= n; i++) {
    const x = Math.min(to - 0.06, Math.max(from + 0.06, from + i * step)),
      g = step * 0.14
    k.box(x, y + 0.19, out / 2, g * 2, 0.36, out, dressed)
    k.box(x, y - 0.06, out / 2 - 0.03, g * 1.8, 0.16, out - 0.06, dressed)
    k.box(x, y - 0.17, 0.05, g * 1.2, 0.1, 0.1, dressed)
  }
}

/** Moulded string with a weathered upper edge. */
export function string(k: Kit, from: number, to: number, y: number, out = 0.09, tint = dressed) {
  k.box((from + to) / 2, y, out / 2 - 0.05, to - from, 0.13, out + 0.1, tint)
  k.box((from + to) / 2, y + 0.075, out / 2 - 0.055, to - from, 0.04, out + 0.06, weatherStone)
}

/** Lead pipe with a square cistern head. */
export function pipe(k: Kit, x: number, low: number, top: number) {
  k.cyl(x, (low + top) / 2, 0.11, 0.055, 0.055, top - low, pipeTint, 8)
  k.box(x, top + 0.08, 0.14, 0.3, 0.26, 0.26, pipeTint)
  k.box(x, top + 0.22, 0.145, 0.37, 0.05, 0.31, pipeTint)
  for (let y = low + 1.3; y < top - 0.6; y += 2.3) k.box(x, y, 0.08, 0.2, 0.09, 0.15, pipeTint)
}

/** Long and short stones on a corner. */
export function quoins(k: Kit, x: number, sideways: number, low: number, high: number, tint = dressed) {
  const n = Math.max(2, Math.round((high - low) / 0.33)),
    h = (high - low) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? 0.24 : 0.42
    k.box(x + (sideways * w) / 2, low + h * (i + 0.5), -0.05, w, h - 0.012, 0.13, tint)
  }
}

/** Parapet with its lead behind it. The line gives the top of the coping. */
export function parapet(k: Kit, from: number, line: Vec2[], tint: string, low = from) {
  for (let i = 1; i < line.length; i++) {
    const [a, y] = line[i - 1],
      [b, v] = line[i],
      turn = Math.atan2(v - y, b - a),
      run = Math.hypot(b - a, v - y)
    face(k, [a, from, 0], [b, from, 0], [b, v - 0.1, 0], tint)
    face(k, [a, from, 0], [b, v - 0.1, 0], [a, y - 0.1, 0], tint)
    sheet(k, [b, low, -0.34], [a, low, -0.34], [a, y - 0.1, -0.34], [b, v - 0.1, -0.34], tint)
    k.box((a + b) / 2, (y + v) / 2 - 0.05, -0.17, run + 0.03, 0.11, 0.48, weatherStone, 0, 0, turn)
  }
}
