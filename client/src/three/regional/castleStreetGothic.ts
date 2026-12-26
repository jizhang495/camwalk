import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { slope, strip } from './barnabasChurch'
import { coat } from './homeFinish'

// Cast faience and red brick of the Methodist church in Castle Street. The
// windows have low pointed heads with a hood on small stops, long and short
// blocks down each jamb and flowing tracery over cusped lights, as in
// https://www.geograph.org.uk/photo/7906716 (28 July 2023).
export const brick = coat('brick:#9b5a46').tint,
  plinth = coat('brick:#7c4334').tint,
  faience = 'portland:#e6d8b8',
  worn = 'portland:#c6b899',
  leads = 'leaded:#434a55'

export type Gothic = {
  x: number
  sill: number
  /** Height of the point of the glass. */
  apex: number
  /** Clear width, and the splayed stone on each side of it. */
  w: number
  splay: number
  lights?: number
  /** Boards or plate glass in place of leaded lights. */
  door?: string
}
const steep = 1.12
const springOf = (o: Gothic) => o.apex - (o.w / 2) * steep

/** Low pointed head from right to left over a span of `half` each way. */
function head(x: number, spring: number, half: number, rise = half * steep, n = 5): Vec2[] {
  const r = (half * half + rise * rise) / (2 * half),
    end = Math.asin(Math.min(1, rise / r))
  const arc = Array.from({ length: n }, (_, i): Vec2 => {
    const a = (i / n) * end
    return [half - r + r * Math.cos(a), r * Math.sin(a)]
  })
  return [
    ...arc.map(([u, v]): Vec2 => [x + u, spring + v]),
    [x, spring + rise],
    ...arc.reverse().map(([u, v]): Vec2 => [x - u, spring + v]),
  ]
}
const outline = (o: Gothic, grow = 0): Vec2[] => [
  [o.x - o.w / 2 - grow, o.sill],
  [o.x + o.w / 2 + grow, o.sill],
  ...head(o.x, springOf(o), o.w / 2 + grow),
]
/** The opening to leave in the brickwork. */
export const gap = (o: Gothic) => outline(o, o.splay)

/** Long and short blocks along one upright edge. `side` points into the brick. */
export function quoins(k: Kit, x: number, low: number, high: number, side: number, z = 0) {
  const n = Math.max(1, Math.round((high - low) / 0.3)),
    h = (high - low) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? 0.13 : 0.25
    k.box(x + (side * w) / 2, low + (i + 0.5) * h, z + 0.006, w, h - 0.012, 0.045, i % 5 ? faience : worn)
  }
}

export function gothic(k: Kit, o: Gothic) {
  const { x, sill, w, splay, lights = 1, door } = o
  const outer = gap(o),
    inner = outline(o),
    back = -0.1 - splay * 0.55,
    spring = springOf(o)
  let run = 0
  outer.forEach((p, i) => {
    const j = (i + 1) % outer.length,
      q = outer[j],
      d = Math.hypot(q[0] - p[0], q[1] - p[1])
    const finish = i ? faience : worn
    k.tri([...p, 0], [...q, 0], [...inner[j], back], finish, [
      [run, 0],
      [run + d, 0],
      [run + d, splay],
    ])
    k.tri([...p, 0], [...inner[j], back], [...inner[i], back], finish, [
      [run, 0],
      [run + d, splay],
      [run, splay],
    ])
    run += d
  })
  for (let i = 2; i < inner.length; i++)
    k.tri([...inner[0], back], [...inner[i - 1], back], [...inner[i], back], door ?? leads)
  const half = w / 2 + splay
  for (const s of [-1, 1]) {
    quoins(k, x + s * half, sill, spring - 0.1, s)
    k.box(x + s * (half + 0.1), spring - 0.12, 0.07, 0.2, 0.18, 0.15, worn)
  }
  // The arch stones, then the hood in front of them.
  strip(k, head(x, spring, half + 0.06), 0.07, 0, 0.03, faience)
  strip(k, head(x, spring, half + 0.17), 0.055, 0, 0.11, worn)
  if (door) return
  k.box(x, sill - 0.08, 0.05, 2 * half + 0.2, 0.18, 0.18, faience)
  if (lights < 2) return
  const bay = w / lights,
    z = back + 0.01,
    r = ((w / 2) * (1 + steep * steep)) / 2
  const inside = ([u, v]: Vec2) => {
    // Distance from the centre of the opposite arc.
    const c = w / 2 - r
    return v < spring || Math.hypot(Math.abs(u - x) - c, v - spring) < r - 0.02
  }
  for (let i = 1; i < lights; i++)
    k.box(x + (i - lights / 2) * bay, (sill + spring) / 2, z + 0.05, 0.075, spring - sill, 0.1, faience)
  // Cusped heads of the single lights, below the spring of the arch.
  for (let i = 0; i < lights; i++) {
    const m = x + (i + 0.5 - lights / 2) * bay,
      foot = spring - bay * 0.42
    strip(k, head(m, foot, bay / 2 - 0.03, bay * 0.7, 4), 0.038, z, 0.07, faience)
    for (const t of [-1, 1]) k.box(m + t * bay * 0.3, foot + bay * 0.26, z + 0.035, bay * 0.16, 0.05, 0.07, faience, 0, 0, t * 0.7)
  }
  // Flowing tracery: pointed eyes over each upright, then a second row between them.
  const eye = (m: number, low: number, high: number) => {
    const n = 7
    if (!inside([m, low + (high - low) * 0.62])) return
    for (const t of [-1, 1]) {
      const bar: Vec2[] = []
      for (let j = 0; j <= n; j++) {
        const u: Vec2 = [m + t * bay * 0.36 * Math.sin((Math.PI * j) / n) ** 0.8, low + ((high - low) * j) / n]
        if (!inside(u)) break
        bar.push(u)
      }
      if (bar.length > 1) strip(k, bar, 0.034, z, 0.075, faience)
      const at: Vec2 = [m + t * bay * 0.2, (low + high) / 2]
      if (inside(at)) k.box(at[0], at[1], z + 0.032, bay * 0.18, 0.05, 0.064, faience)
    }
  }
  for (let i = 1; i < lights; i++) eye(x + (i - lights / 2) * bay, spring - bay * 0.12, spring + bay * 0.98)
  for (let i = 0; i < lights; i++) eye(x + (i + 0.5 - lights / 2) * bay, spring + bay * 0.5, spring + bay * 1.5)
}

/** Buttress in brick between toothed edges of faience, set back at each height in `steps`. */
export function pier(k: Kit, x: number, w: number, steps: [top: number, depth: number][], base: number) {
  let low = base
  steps.forEach(([top, d], i) => {
    const next = steps[i + 1]?.[1] ?? 0
    k.box(x, (low + top) / 2, d / 2, w, top - low, d, brick)
    const from = i ? low + 0.3 : 0.62
    for (const s of [-1, 1]) quoins(k, x + (s * w) / 2, from, top - 0.02, -s, d)
    for (const s of [-1, 1])
      k.box(x + (s * w) / 2, (from + top) / 2, d / 2, 0.02, top - from, d + 0.02, faience)
    // Sloping cap back to the next stage.
    const l = x - w / 2 - 0.04,
      r = x + w / 2 + 0.04,
      rise = Math.max(0.28, (d - next) * 1.3)
    k.box(x, top + 0.03, d / 2, w + 0.1, 0.09, d + 0.08, worn)
    slope(k, [[l, top + 0.06, d + 0.03], [r, top + 0.06, d + 0.03], [r, top + rise, next], [l, top + rise, next]], faience) // prettier-ignore
    for (const u of [l, r])
      k.tri([u, top + 0.06, d + 0.03], [u, top + 0.06, next], [u, top + rise, next], faience),
        k.tri([u, top + 0.06, next], [u, top + 0.06, d + 0.03], [u, top + rise, next], faience)
    low = top
  })
  k.box(x, base / 2 + 0.3, steps[0][1] / 2, w + 0.12, 0.6 - base, steps[0][1] + 0.12, worn)
}
