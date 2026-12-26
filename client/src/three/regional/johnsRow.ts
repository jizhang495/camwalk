import type { Feature, Vec2 } from '../../geo'
import { displayCase, type Display } from '../blocks/shopDisplays'
import { sashWindow, type SashLights } from '../blocks/sashWindow'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { diningRoom } from './bridgeLaneParts'
import { pitch, plate, rect, type Point } from './magdaleneRiver'
import { axes } from './quaysidePlan'
import { along } from './wallFrame'

// Joinery and shells shared by 66 and 67 Bridge Street and 12 to 17 St John's
// Street. Every painter works in the frame of a wall: X along it from its left
// end as seen from outside, +Z facing out.
export const lead = 'metal:#8d9298',
  white = 'enamel:#efede6',
  felt = 'matte:#54595c',
  gault = 'stock:#d9d3c2',
  iron = 'enamel:#24282a',
  pane = 'glass:#354153'
const sides = [-1, 1]
export type Case = Display

/** A flat moulding round an opening, in two steps. */
export function architrave(k: Kit, x: number, y: number, w: number, h: number, t = 0.15, paint = white) {
  for (const s of sides) {
    k.box(x + s * (w / 2 + t / 2 - 0.005), y, 0.03, t, h + 2 * t - 0.02, 0.08, paint)
    k.box(x + s * (w / 2 + t - 0.025), y, 0.045, 0.05, h + 2 * t, 0.09, paint)
    k.box(x, y + s * (h / 2 + t / 2 - 0.005), 0.03, w, t, 0.079, paint)
  }
  k.box(x, y + h / 2 + t - 0.025, 0.045, w + 2 * t - 0.1, 0.05, 0.088, paint)
}

export function sashIn(k: Kit, x: number, y: number, w: number, h: number, lights: SashLights = 3, t = 0.15) {
  sashWindow(k, x, y, 0.008, w, h, lights, white)
  architrave(k, x, y, w, h, t)
}

/** Two casements with small panes one above the other, and a thick post between them. */
export function casement(k: Kit, x: number, y: number, w: number, h: number, rows = 3) {
  k.box(x, y, 0.014, w, h, 0.024, pane)
  const leaf = (w - 0.12) / 2
  k.box(x, y, 0.05, 0.12, h, 0.08, white)
  k.box(x, y, 0.095, 0.05, h, 0.02, white)
  for (const s of sides) {
    const c = x + s * (0.06 + leaf / 2)
    for (const t of sides) {
      k.box(c + t * (leaf / 2 - 0.022), y, 0.04, 0.045, h, 0.05, white)
      k.box(c, y + t * (h / 2 - 0.025), 0.04, leaf - 0.08, 0.05, 0.05, white)
    }
    for (let i = 1; i < rows; i++) k.box(c, y + (i / rows - 0.5) * h, 0.036, leaf - 0.08, 0.02, 0.03, white)
  }
  architrave(k, x, y, w, h)
}

/** A scrolled console: a square block, a large volute, the shank and a small volute. */
export function scroll(k: Kit, x: number, top: number, drop: number, w: number, out: number, paint = white) {
  const r = Math.min(0.42 * out, drop * 0.2)
  k.box(x, top - 0.04, out / 2, w * 1.25, 0.08, out, paint)
  k.box(x, top - 0.08 - r, out * 0.3, w, 2 * r, out * 0.6, paint)
  k.cyl(x, top - 0.08 - r, out - r, r, r, w * 1.06, paint, 12, 0, 0, Math.PI / 2)
  k.cyl(x, top - 0.08 - r, out - r, r * 0.45, r * 0.45, w * 1.16, paint, 8, 0, 0, Math.PI / 2)
  k.box(x, top - 0.55 * drop, out * 0.24, w, drop * 0.7, out * 0.48, paint)
  k.box(x, top - 0.62 * drop, out * 0.5, w * 0.5, drop * 0.45, 0.03, paint)
  k.cyl(x, top - drop + r * 0.6, out * 0.3, r * 0.6, r * 0.6, w * 1.06, paint, 10, 0, 0, Math.PI / 2)
  k.box(x, top - drop - 0.03, 0.05, w * 0.6, 0.1, 0.08, paint)
}

/** Shelf over a window on two consoles. W is the distance between their middles. */
export function hood(k: Kit, x: number, y: number, w: number, high: number, paint = white) {
  k.box(x, y + high * 0.45, 0.03, w, high * 0.5, 0.06, paint)
  for (const s of sides) scroll(k, x + (s * w) / 2, y + high - 0.13, high * 1.35, 0.12, 0.26, paint)
  k.box(x, y + high - 0.1, 0.16, w + 0.22, 0.06, 0.32, paint)
  k.box(x, y + high - 0.045, 0.19, w + 0.3, 0.05, 0.38, paint)
  k.box(x, y + high - 0.005, 0.2, w + 0.34, 0.03, 0.41, lead)
}

/** Panelled post of a shopfront with its plinth and cap. */
export function post(
  k: Kit,
  x: number,
  w: number,
  low: number,
  ground: number,
  head: number,
  paint: string,
  fluted = false
) {
  k.box(x, (low + head) / 2, -0.12, w, head - low, 0.42, paint)
  k.box(x, (low + ground + 0.3) / 2, -0.09, w + 0.02, ground + 0.3 - low, 0.44, paint)
  k.box(x, head - 0.09, -0.09, w + 0.05, 0.1, 0.44, paint)
  k.box(x, head - 0.17, -0.1, w + 0.02, 0.03, 0.44, paint)
  const [l, h] = [ground + 0.42, head - 0.3]
  if (fluted) {
    for (let i = 0; i < 3; i++) k.box(x + (i - 1) * w * 0.24, (l + h) / 2, 0.095, w * 0.12, h - l, 0.022, paint)
    k.box(x, (l + h) / 2, 0.105, w * 0.8, 0.12, 0.03, paint)
    return
  }
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.045), (l + h) / 2, 0.095, 0.03, h - l, 0.02, paint)
    k.box(x, s > 0 ? h : l, 0.095, w - 0.06, 0.03, 0.02, paint)
  }
}

type Front = {
  low: number
  ground: number
  sill: number
  head: number
  paint: string
  frame?: string
  inside: Case | 'dining'
  seed?: number
  /** Quarter rounds in the upper corners of the lights. */
  round?: boolean
  bar?: number
}
/** Large panes between slender turned mullions over a panelled stall riser. */
export function streetWindow(k: Kit, x: number, w: number, n: number, f: Front) {
  const { low, ground, sill, head, paint, frame = paint } = f,
    y = (sill + head) / 2
  if (f.inside === 'dining') {
    diningRoom(k, x - w / 2 + 0.24, x + w / 2 - 0.24, sill, head)
    k.box(x, y, -0.06, w, head - sill, 0.008, 'plateGlass:#a1b7be')
    for (const s of sides) k.box(x + s * (w / 2 - 0.02), y, -0.24, 0.04, head - sill, 0.36, 'matte:#8b8378')
    k.box(x, head - 0.02, -0.24, w, 0.04, 0.36, 'matte:#8b8378')
    k.box(x, sill - 0.02, -0.24, w, 0.05, 0.36, '#8a6a4a')
  } else
    k.at(x, ground, -0.362, 0, () => displayCase(k, w, head - ground, frame, f.inside as Case, f.seed ?? 1))
  k.box(x, (low + sill) / 2, -0.1, w, sill - low, 0.24, paint)
  k.box(x, (low + ground + 0.16) / 2, -0.07, w, ground + 0.16 - low, 0.24, paint)
  k.box(x, sill - 0.02, 0.01, w + 0.01, 0.07, 0.16, frame)
  k.box(x, sill - 0.08, 0.01, w, 0.05, 0.08, frame)
  const m = Math.max(1, Math.round(w / 1.3))
  for (let i = 0; i < m; i++) {
    const c = x - w / 2 + (w * (i + 0.5)) / m,
      p = w / m - 0.18,
      [b, t] = [ground + 0.24, sill - 0.17]
    if (t - b < 0.1) continue
    for (const s of sides) {
      k.box(c, s > 0 ? t : b, 0.025, p, 0.025, 0.02, paint)
      k.box(c + (s * p) / 2, (b + t) / 2, 0.025, 0.025, t - b, 0.02, paint)
    }
  }
  k.box(x, head - 0.045, -0.02, w, 0.09, 0.1, frame)
  for (let i = 0; i <= n; i++) {
    const c = x - w / 2 + (w * i) / n + (i ? (i === n ? -0.025 : 0) : 0.025)
    k.cyl(c, y, 0, 0.022, 0.022, head - sill, frame, 7)
    k.box(c, sill + 0.09, 0, 0.065, 0.16, 0.065, frame)
    k.box(c, head - 0.13, 0, 0.065, 0.07, 0.065, frame)
  }
  if (f.bar) k.box(x, f.bar, -0.01, w, 0.035, 0.05, frame)
  if (f.round) {
    const each = w / n
    for (let i = 0; i < n; i++) corners(k, x - w / 2 + (i + 0.5) * each, each, head - 0.08, frame)
  }
}

/** Quarter rounds that turn the head of a light into a flat arch. */
export function corners(k: Kit, x: number, w: number, head: number, paint: string, z = 0.02) {
  const r = Math.min(0.24, w * 0.3)
  for (const s of sides) {
    const c: Vec2[] = Array.from({ length: 5 }, (_, i) => {
      const t = (i / 4) * (Math.PI / 2)
      return [x + s * (w / 2 - r + r * Math.cos(t)), head - r + r * Math.sin(t)]
    })
    const ring: Vec2[] = [...c, [x + s * (w / 2), head]]
    plate(k, s > 0 ? ring.reverse() : ring, [], paint, z)
  }
}

type Way = {
  low: number
  ground: number
  head: number
  paint: string
  leaf?: string
  /** A panelled house door in place of a glazed one. */
  solid?: boolean
  leaves?: number
  deep?: number
}
/** A doorway set back between the shop windows. */
export function recess(k: Kit, x: number, w: number, d: Way) {
  const { low, ground, head, paint, leaf = paint, deep = 0.42 } = d,
    n = d.leaves ?? 1,
    top = Math.min(head - 0.08, ground + 2.1),
    z = -deep
  k.box(x, (low + ground + 0.02) / 2, -0.17, w, ground + 0.02 - low, 0.52, 'stone:#a59c8c')
  k.box(x, (low + head) / 2, z - 0.1, w, head - low, 0.05, 'matte:#2d2a27')
  k.box(x, head - 0.02, -0.18, w, 0.06, 0.52, paint)
  for (const s of sides) k.box(x + s * (w / 2 - 0.03), (low + head) / 2, -0.18, 0.06, head - low, 0.5, paint)
  const inner = w - 0.12
  if (head - top > 0.16) {
    k.box(x, (top + head) / 2, z - 0.05, inner, head - top, 0.03, 'glass:#475259')
    k.box(x, top + 0.04, z, inner, 0.08, 0.1, leaf)
  }
  const each = inner / n
  for (let i = 0; i < n; i++) {
    const c = x + (i - (n - 1) / 2) * each,
      h = top - ground - 0.02,
      y = ground + 0.02 + h / 2
    if (d.solid) {
      k.box(c, y, z - 0.04, each - 0.01, h, 0.05, leaf)
      for (const s of sides)
        for (const [b, t] of [
          [0.14, 0.72],
          [0.86, 1.5],
          [1.62, 1.96],
        ]) {
          k.box(c + s * each * 0.21, ground + (b + t) / 2, z - 0.008, each * 0.3, t - b, 0.02, leaf)
          k.box(c + s * each * 0.21, ground + (b + t) / 2, z + 0.003, each * 0.2, t - b - 0.1, 0.02, leaf)
        }
      k.box(c, ground + 0.8, z, 0.26, 0.05, 0.02, 'metal:#b9945b')
    } else {
      k.box(c, y, z - 0.05, each - 0.02, h, 0.02, 'glass:#475259')
      for (const s of sides) k.box(c + s * (each / 2 - 0.055), y, z - 0.02, 0.09, h, 0.05, leaf)
      k.box(c, ground + 0.17, z - 0.02, each - 0.16, 0.3, 0.05, leaf)
      k.box(c, top - 0.06, z - 0.02, each - 0.16, 0.12, 0.05, leaf)
    }
    const s = n > 1 && i === 0 ? 1 : -1
    k.box(
      c + s * (each / 2 - 0.09),
      ground + 1.05,
      z + 0.03,
      0.03,
      d.solid ? 0.06 : 0.32,
      0.04,
      'metal:#b9945b'
    )
  }
}

/** Fascia board with its cornice over a straight shopfront. TOP is the lead edge. */
export function board(k: Kit, l: number, r: number, head: number, top: number, paint: string, face = paint) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, (head + top) / 2, -0.06, w, top - head, 0.24, face)
  k.box(x, head + 0.06, 0.05, w, 0.12, 0.12, paint)
  k.box(x, top - 0.23, 0.08, w, 0.06, 0.1, paint)
  k.box(x, top - 0.15, 0.12, w, 0.1, 0.18, paint)
  k.box(x, top - 0.06, 0.15, w, 0.09, 0.26, paint)
  k.box(x, top, 0.15, w, 0.03, 0.29, lead)
}

export type Shell = {
  a: Vec2
  b: Vec2
  w: number
  /** Mean height of the pavement in front, above the foundation. */
  street: number
  foot: (s: number) => number
  low: number
  frame: ReturnType<typeof axes>
}
/** Measures of a front in a terrace. Its model works in metres above the pavement. */
export function shell(k: Kit, site: Feature, i: number): Shell {
  const p = site.points,
    [a, b] = [p[i], p[(i + 1) % p.length]],
    frame = axes(a, b),
    { w, map } = frame,
    flat = k.scope === 'building',
    level = flat ? 0 : foundationLevel(site),
    at = (s: number) => (flat ? 0 : walkHeight(...map([s, -0.3])) - level),
    street = at(w / 2)
  return {
    a,
    b,
    w,
    street,
    foot: (s) => at(s) - street,
    low: (flat ? -0.12 : Math.min(-0.12, wallProfile(a, b, level, -0.12).base)) - street - 0.1,
    frame,
  }
}

/** Main roof and party walls of a house in a terrace, and flat roofs over its yard.
 * SECTION gives depth and height from the front eaves to the back wall. */
export function terraceShell(
  k: Kit,
  site: Feature,
  e: Shell,
  o: {
    section: Vec2[]
    roof: string
    gable: string
    back: string
    /** The last corner of the outline on the left and right side wall. */
    left: Vec2
    right: Vec2
    /** Height of the roofs behind and their edge. */
    yard: number
    rear?: [number, number]
  }
) {
  const { a, b, w, low, frame } = e,
    [l, r] = [o.left, o.right].map(frame.local),
    L = (d: number) => (l[0] * d) / l[1],
    R = (d: number) => w + ((r[0] - w) * d) / r[1],
    deep = o.section[o.section.length - 1][0]
  along(k, a, b, () => {
    for (let i = 1; i < o.section.length; i++) {
      const [[d, h], [f, g]] = [o.section[i - 1], o.section[i]]
      pitch(k, [at(L(d), h, d), at(R(d), h, d), at(R(f), g, f), at(L(f), g, f)], o.roof)
    }
  })
  const line = (run: number, end: number): Vec2[] => o.section.map(([d, h]) => [(d * run) / end, h - 0.02])
  along(k, o.left, a, (run) => {
    const s = line(run, l[1]).map(([d, h]): Vec2 => [run - d, h])
    plate(k, [[run - (deep * run) / l[1], low], [run, low], ...s], [], o.gable)
  })
  along(k, b, o.right, (run) => {
    const s = line(run, r[1])
    plate(k, [[0, low], [(deep * run) / r[1], low], ...s.reverse()], [], o.gable)
  })
  const [q, t] = [frame.map([R(deep), deep]), frame.map([L(deep), deep])]
  along(k, q, t, (run) => plate(k, rect(0, low, run, o.section[o.section.length - 1][1]), [], o.back))
  // The yard behind, roofed low.
  const p = site.points,
    i = p.indexOf(o.right),
    rest: Vec2[] = []
  for (let j = i; ; j++) {
    rest.push(p[j % p.length])
    if (p[j % p.length] === o.left) break
  }
  const cut = o.rear
  const block = (ring: Vec2[], high: number, shared: number) => {
    ring.forEach((c, j) => {
      if (j !== shared)
        along(k, c, ring[(j + 1) % ring.length], (run) => plate(k, rect(0, low, run, high), [], o.back))
    })
    pitch(
      k,
      ring.map(([x, z]): Point => [x, high, z]),
      felt
    )
    ring.forEach((c, j) => {
      if (j !== shared)
        along(k, c, ring[(j + 1) % ring.length], (run) =>
          k.box(run / 2, high + 0.03, -0.1, run, 0.1, 0.22, lead)
        )
    })
  }
  if (cut) {
    const [d, h] = cut,
      [m, n] = [frame.map([R(d), d]), frame.map([L(d), d])]
    block([q, m, n, t], h, 3)
    block([m, ...rest, n], o.yard, rest.length + 1)
  } else block([q, ...rest, t], o.yard, rest.length + 1)
}
const at = (s: number, h: number, d: number): Point => [s, h, -d]

/** Flags from a front out to the pavement of the map. */
export function flags(k: Kit, a: Vec2, b: Vec2, reach: number) {
  if (k.scope === 'building') return
  along(k, a, b, (w) =>
    terrain(k, () => {
      const n = Math.ceil(w / 1.5)
      for (let i = 0; i < n; i++) {
        const [l, r] = [(w * i) / n, (w * (i + 1)) / n]
        k.convexGround(
          [
            [l, 0],
            [l, reach],
            [r, reach],
            [r, 0],
          ],
          -0.034,
          'flags:#c9c5bb'
        )
      }
    })
  )
}

/** A cast rainwater pipe with its sockets. */
export function rainpipe(k: Kit, x: number, low: number, high: number, paint = iron, z = 0.1) {
  k.cyl(x, (low + high) / 2, z, 0.045, 0.045, high - low, paint, 7)
  for (let y = low + 1.3; y < high - 0.3; y += 1.9) k.cyl(x, y, z, 0.062, 0.062, 0.08, paint, 7)
}
