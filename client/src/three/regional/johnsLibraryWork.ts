import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { honey, ketton, mould, opening, spandrels, stained } from './johnsThirdWork'
import { headAt, sheet } from './magdaleneCourt'

// Stonework of the Old Library at St John's College: windows with the
// curvilinear tracery of 1624, mitred courses around the river bay, stepped
// buttresses, pinnacles, finials and letters. All of it is in wall space, with
// z = 0 at the face of the brickwork.
const both = [-1, 1]
const came = '#3b3d3b'

/** Offset an open line of wall faces outwards, with mitred corners. */
export function offset(points: Vec2[], out: number): Vec2[] {
  const normals = points.slice(1).map((q, i): Vec2 => {
    const p = points[i],
      w = Math.hypot(q[0] - p[0], q[1] - p[1])
    return [-(q[1] - p[1]) / w, (q[0] - p[0]) / w]
  })
  return points.map((p, i) => {
    const a = normals[Math.max(0, i - 1)],
      b = normals[Math.min(normals.length - 1, i)]
    const s = out / (1 + a[0] * b[0] + a[1] * b[1])
    return [p[0] + s * (a[0] + b[0]), p[1] + s * (a[1] + b[1])]
  })
}
/** Faces between two offset lines at two heights: a wall, a ledge or a slope. */
export function band(k: Kit, low: Vec2[], y: number, high: Vec2[], v: number, tint: string) {
  for (let i = 1; i < low.length; i++) {
    const [a, b, c, d] = [low[i - 1], low[i], high[i], high[i - 1]]
    sheet(k, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], v, c[1]], [d[0], v, d[1]], tint)
  }
}
/** A course of stone that follows the wall and turns every corner. */
export function courseAround(k: Kit, line: Vec2[], y: number, h: number, out: number, tint: string) {
  const outer = offset(line, out),
    inner = offset(line, -0.03)
  band(k, outer, y, outer, y + h, tint)
  band(k, outer, y + h, inner, y + h, tint)
  band(k, inner, y, outer, y, tint)
}

/** Flat bars of stone along a line, thick enough to overlap at each bend. */
export function bars(k: Kit, line: Vec2[], w: number, z: number, deep: number, tint: string) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    const run = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (run < 1e-3) continue
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      z,
      run + w * 0.55,
      w,
      deep,
      tint,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
}
/** A small knob of stone: a block turned on its corner. */
const knob = (k: Kit, x: number, y: number, z: number, a: number, b: number, d: number, tint: string) =>
  k.box(x, y, z, 1.5 * a, 1.5 * b, 1.7 * d, tint, 0, 0, Math.PI / 4)
const ringLine = (x: number, y: number, r: number, n = 12): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = (2 * Math.PI * i) / n
    return [x + r * Math.cos(t), y + r * Math.sin(t)]
  })

export type Traceried = {
  x: number
  sill: number
  /** Clear width and height of the glazing, and the rise of its arch. */
  w: number
  h: number
  rise: number
  lights: 2 | 3
  /** Width of the moulded surround. */
  jamb?: number
  /** Height of a transom with small arched heads below it. */
  transom?: number
  hood?: boolean
  tone?: string
  glass?: string
  /** Pale blinds behind the leaded lights. */
  blind?: string
  /** Level of the masonry above the arch, and the brick that fills the corners. */
  top: number
  brick: string
  z?: number
}
/** A two-centred window with ogee lights and flowing tracery. */
export function traceried(k: Kit, o: Traceried) {
  const { w, h, rise, lights, sill } = o
  const j = o.jamb ?? 0.33,
    tone = o.tone ?? ketton,
    r = w / 2,
    spring = h - rise,
    glass = o.glass ?? 'glass:#354153'
  k.at(o.x, sill, o.z ?? 0, 0, () => {
    const head = { rise, crown: 0.5 }
    // The jambs run down behind the sloping sill.
    const line = (grow: number) => opening(w, -0.12, h, grow, head, 7)
    mould(
      k,
      0,
      [line(j), line(j - 0.09), line(j - 0.13), line(0.08), line(0.05), line(0)],
      [0.02, 0.02, -0.03, -0.17, -0.17, -0.3],
      tone
    )
    spandrels(k, 0, line(j), o.top - sill, 0.0, o.brick)
    if (o.hood) {
      const label = (grow: number) => opening(w, spring - 0.12, h, grow, head, 7)
      mould(
        k,
        0,
        [label(j + 0.13), label(j + 0.13), label(j + 0.05), label(j - 0.02)],
        [0, 0.1, 0.12, 0.02],
        stained
      )
      for (const s of both) k.box(s * (r + j + 0.1), spring - 0.16, 0.05, 0.24, 0.1, 0.14, stained)
    }
    // The sill slopes out over the brick.
    const reach = r + j
    sheet(k, [-reach, -0.12, 0.08], [reach, -0.12, 0.08], [r, 0.06, -0.3], [-r, 0.06, -0.3], tone)
    k.box(0, -0.15, 0.02, 2 * reach + 0.08, 0.09, 0.16, stained)

    // Glass, dark in the tracery.
    const pane = -0.34
    k.box(0, h / 2, pane - 0.03, w, h, 0.03, glass)
    if (o.blind) k.box(0.02, spring / 2, pane - 0.008, w - 0.12, spring, 0.012, o.blind)

    const m = 0.1,
      z = -0.27,
      deep = 0.15,
      pitch = (w + m) / lights,
      q = (pitch - m) / 2
    const arch = (u: number) => rise * headAt(u / r, 0.5)
    const centres = Array.from({ length: lights }, (_, i) => (i - (lights - 1) / 2) * pitch)
    const mullions = centres.slice(1).map((c) => c - pitch / 2)
    for (const c of mullions) k.box(c, spring / 2, z, m, spring, deep, tone)
    const ogee = 0.58 * pitch * 0.92
    for (const c of centres) {
      // Ogee head with five cusps.
      const at = (t: number): Vec2 => [
        c + t * (q + 0.02),
        Math.min(spring + ogee * Math.pow(headAt(t, 0.5), 1.3), spring + arch(c + t * q) - 0.02),
      ]
      bars(k, [-1, -0.82, -0.5, -0.2, 0, 0.2, 0.5, 0.82, 1].map(at), 0.058, z, deep, tone)
      for (const t of [-0.66, 0.66, -0.3, 0.3]) {
        const [u, v] = at(t)
        knob(k, u - Math.sign(t) * 0.02, v - 0.04, z, 0.045, 0.045, 0.05, tone)
      }
      // A short stem forks towards the arch and the branch beside it.
      if (lights === 2) {
        const s = Math.sign(c),
          y = spring + ogee
        bars(k, [[c, y - 0.02], [c, y + 0.1]], 0.05, z, deep, tone) // prettier-ignore
        bars(k, [[c, y + 0.08], [c - s * 0.1, y + 0.23]], 0.045, z, deep, tone) // prettier-ignore
        bars(k, [[c, y + 0.08], [c + s * 0.13, y + 0.2]], 0.045, z, deep, tone) // prettier-ignore
      }
    }
    const steps = Array.from({ length: 7 }, (_, i) => i / 6)
    if (lights === 2) {
      for (const s of both)
        bars(
          k,
          steps.map(
            (t): Vec2 => [s * (0.01 + 0.52 * r * Math.pow(t, 1.65)), spring - 0.02 + t * arch(0.52 * r)]
          ),
          0.07,
          z,
          deep,
          tone
        )
      const y = spring + 0.72 * rise,
        size = 0.165 * rise
      bars(k, ringLine(0, y, size), 0.05, z, deep, tone)
      for (const u of both)
        for (const v of both) knob(k, u * size * 0.66, y + v * size * 0.66, z, 0.056, 0.056, 0.055, tone)
    } else {
      // The branches of both mullions cross and run on to the arch.
      for (const s of both) {
        const c = s * (pitch / 2)
        bars(
          k,
          steps.map(
            (t): Vec2 => [c - s * 1.62 * (pitch / 2) * Math.pow(t, 1.25), spring - 0.02 + t * 0.83 * rise]
          ),
          0.07,
          z,
          deep,
          tone
        )
        const far = 0.7 * r
        bars(
          k,
          steps.map((t): Vec2 => [c + s * (far - pitch / 2) * Math.pow(t, 1.5), spring - 0.02 + t * arch(far)]),
          0.07,
          z,
          deep,
          tone
        )
      }
      const y = spring + 0.78 * rise
      bars(k, ringLine(0, y, 0.15), 0.045, z, deep, tone)
      for (const u of both) for (const v of both) knob(k, u * 0.095, y + v * 0.095, z, 0.045, 0.045, 0.05, tone)
    }
    if (o.transom) {
      k.box(0, o.transom, z + 0.02, w, 0.1, deep + 0.05, tone)
      for (const c of centres) archedHead(k, c, q, o.transom - 0.04, 0.2, z, tone)
    }
    // Iron saddle bars and slim lead lattice.
    const rows = Math.round(spring / 0.27)
    for (const c of centres) {
      for (const t of [-0.34, 0, 0.34]) k.box(c + t * q, spring / 2, pane + 0.004, 0.012, spring, 0.014, came)
      for (let i = 1; i <= rows; i++)
        k.box(c, (spring * i) / rows - 0.02, pane + 0.006, 2 * q, i % 3 ? 0.012 : 0.02, 0.018, came)
    }
  })
}
/** Stone between a four-centred light and the bar above it. */
export function archedHead(k: Kit, x: number, q: number, top: number, lift: number, z: number, tone: string) {
  const n = 5
  for (let i = -n; i < n; i++) {
    const [a, b] = [i / n, (i + 1) / n]
    const y = (t: number) => top - lift + (lift - 0.02) * headAt(t, 0.28)
    sheet(k, [x + a * q, y(a), z + 0.05], [x + b * q, y(b), z + 0.05], [x + b * q, top, z + 0.05], [x + a * q, top, z + 0.05], tone) // prettier-ignore
  }
}

/** A stepped buttress. The profile runs from the foot to the head as [out, height]. */
export function buttress(
  k: Kit,
  half: number,
  profile: Vec2[],
  brick: string,
  { stone = ketton, slab = stained, foot = -Infinity }: { stone?: string; slab?: string; foot?: number } = {}
) {
  for (let i = 1; i < profile.length; i++) {
    const [z, y] = profile[i - 1],
      [v, h] = profile[i]
    const steep = Math.abs(v - z) < 0.02
    const solid = h <= foot + 1e-6
    const tint = steep ? (solid ? stone : brick) : slab
    sheet(k, [-half, y, z], [half, y, z], [half, h, v], [-half, h, v], tint)
    for (const s of both)
      k.at(s * half, 0, 0, (s * Math.PI) / 2, () => {
        const side = solid ? stone : brick
        // Outwards is to the left on the right-hand face.
        if (s > 0) sheet(k, [-z, y, 0], [0.5, y, 0], [0.5, h, 0], [-v, h, 0], side)
        else sheet(k, [-0.5, y, 0], [z, y, 0], [v, h, 0], [-0.5, h, 0], side)
      })
    if (!steep) {
      k.box(0, y + 0.01, z + 0.03, 2 * half + 0.1, 0.09, 0.12, slab)
      const run = Math.hypot(v - z, h - y)
      k.box(
        0,
        (y + h) / 2 + 0.02,
        (z + v) / 2,
        2 * half + 0.06,
        0.08,
        run + 0.05,
        slab,
        Math.atan2(h - y, z - v)
      )
      continue
    }
    if (solid) continue
    // Long and short stones up both edges.
    const n = Math.max(1, Math.round((h - y) / 0.33))
    for (let j = 0; j < n; j++) {
      const t = y + ((h - y) * (j + 0.5)) / n,
        tall = (h - y) / n - 0.014
      const w = j % 2 ? 0.16 : 0.3,
        deep = j % 2 ? 0.34 : 0.2
      for (const s of both)
        k.box(
          s * (half - w / 2 + 0.012),
          t,
          z - deep / 2 + 0.014,
          w,
          tall,
          deep,
          j % 3 ? stone : 'portland:#cbbda4'
        )
    }
  }
}

/** Crocketed pinnacle on a panelled shaft with a ball at its point. */
export function pinnacle(k: Kit, y: number, w: number, h: number, tone = 'portland:#cfc3aa') {
  const shaft = 0.27 * h,
    gablet = 0.17 * h
  k.box(0, y + 0.05, 0, w + 0.3, 0.1, w + 0.3, stained)
  k.box(0, y + 0.13, 0, w + 0.14, 0.08, w + 0.14, tone)
  k.box(0, y + 0.15 + shaft / 2, 0, w, shaft + 0.04, w, tone)
  const neck = y + 0.15 + shaft
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      const f = w / 2
      // Two narrow panels under an ogee gablet.
      for (const u of both)
        k.box(u * f * 0.36, neck - shaft * 0.46, f + 0.004, f * 0.42, shaft * 0.78, 0.01, 'portland:#a89b82')
      for (const u of [-0.8, 0, 0.8])
        k.box(u * f, neck - shaft * 0.46, f + 0.015, 0.05, shaft * 0.84, 0.04, tone)
      const ogee = [0, 0.3, 0.55, 0.78, 0.92, 1].map((t): Vec2 => [t, 1 - Math.pow(t, 0.62)])
      for (const s of both)
        bars(
          k,
          ogee.map(([t, v]): Vec2 => [s * t * (f + 0.05), neck - 0.12 + v * gablet]),
          0.075,
          f + 0.03,
          0.12,
          tone
        )
      k.tri([-f, neck - 0.1, f + 0.01], [f, neck - 0.1, f + 0.01], [0, neck + gablet * 0.7, f + 0.01], tone)
      k.ball(0, neck + gablet - 0.06, f + 0.04, 0.1, 0.09, 0.07, stained)
      for (const s of both) {
        knob(k, s * f * 0.55, neck + gablet * 0.24, f + 0.05, 0.075, 0.075, 0.06, stained)
        k.ball(s * (f + 0.04), neck + 0.02, f + 0.04, 0.085, 0.12, 0.085, stained)
      }
    })
  const point = y + 0.86 * h,
    r = w * 0.62
  k.cyl(0, (neck + point) / 2, 0, r * 0.28, r, point - neck, tone, 4, 0, Math.PI / 4)
  const n = 6
  for (let i = 1; i <= n; i++) {
    const t = 0.2 + (0.75 * i) / n,
      v = neck + (point - neck) * t,
      u = r * (1 - 0.72 * t) + 0.02
    for (let q = 0; q < 4; q++) {
      const a = Math.PI / 4 + (q * Math.PI) / 2
      k.box(u * Math.sin(a), v, u * Math.cos(a), 0.1, 0.07, 0.13, stained, -0.5, a)
    }
  }
  k.box(0, point, 0, r * 0.62, 0.05, r * 0.62, stained)
  k.cyl(0, point + 0.12, 0, 0.055, 0.11, 0.22, tone, 6)
  k.ball(0, point + 0.36, 0, 0.17, 0.17, 0.17, stained)
  k.cyl(0, point + 0.6, 0, 0.008, 0.03, 0.18, '#3c3f3d', 6)
}

/** A small ball on a pyramid. */
export function ballPoint(k: Kit, x: number, y: number, z: number, h: number) {
  k.box(x, y + 0.08 * h, z, 0.42 * h, 0.16 * h, 0.42 * h, stained)
  k.cyl(x, y + 0.42 * h, z, 0.06 * h, 0.19 * h, 0.54 * h, stained, 4, 0, Math.PI / 4)
  k.ball(x, y + 0.82 * h, z, 0.17 * h, 0.17 * h, 0.17 * h, stained)
}
/** An open ogee arch with a ball over it. */
export function openOgee(k: Kit, x: number, y: number, z: number, w = 0.66) {
  const inner = [0, 0.12, 0.3, 0.5, 0.72, 0.9, 1, 0.93, 0.8]
  const rise = [1, 0.8, 0.66, 0.58, 0.46, 0.28, 0.08, -0.04, -0.06]
  for (const s of both)
    bars(k, inner.map((t, i): Vec2 => [x + (s * t * w) / 2.4, y + 0.06 + 0.36 * rise[i]]), 0.09, z, 0.24, stained) // prettier-ignore
  k.box(x, y + 0.52, z, 0.2, 0.2, 0.22, stained)
  k.box(x, y + 0.63, z, 0.26, 0.05, 0.26, stained)
  k.cyl(x, y + 0.74, z, 0.045, 0.09, 0.18, stained, 6)
  k.ball(x, y + 0.88, z, 0.095, 0.095, 0.095, stained)
}

/** Rolled scrolls that climb the ramps, one behind the other. */
export function scrolls(k: Kit, line: Vec2[], z: number) {
  for (const [i, [x, y]] of line.entries()) {
    const next = line[Math.min(line.length - 1, i + 1)],
      last = line[Math.max(0, i - 1)]
    const lean = Math.atan2(next[1] - last[1], next[0] - last[0])
    const at = (r: number, t: number): Vec2 => [
      x - Math.sin(lean) * 0.17 + r * Math.cos(t + lean),
      y + Math.cos(lean) * 0.17 + r * Math.sin(t + lean),
    ]
    bars(
      k,
      Array.from({ length: 11 }, (_, n) => at(0.165 - 0.006 * n, -0.7 + (n * 2 * Math.PI) / 10)),
      0.072,
      z,
      0.2,
      stained
    )
  }
}

// Raised letters and figures from a few flat strokes, in a box of unit height.
const arc = (x: number, y: number, r: number, v: number, from: number, to: number, n = 9): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = ((from + ((to - from) * i) / n) * Math.PI) / 180
    return [x + r * Math.cos(t), y + v * Math.sin(t)]
  })
const line = (...p: number[]): Vec2[] =>
  Array.from({ length: p.length / 2 }, (_, i): Vec2 => [p[2 * i], p[2 * i + 1]])
const glyphs: Record<string, { w: number; strokes: Vec2[][] }> = {
  '1': { w: 0.4, strokes: [line(0.2, 0.04, 0.2, 0.96, 0.06, 0.86), line(0.04, 0.03, 0.36, 0.03)] },
  '2': { w: 0.66, strokes: [[...arc(0.31, 0.7, 0.25, 0.26, 165, -35), [0.05, 0.05], [0.62, 0.05]]] },
  '4': { w: 0.68, strokes: [line(0.64, 0.3, 0.04, 0.3, 0.46, 0.96, 0.46, 0.04), line(0.34, 0.03, 0.58, 0.03)] },
  '6': {
    w: 0.62,
    strokes: [[...arc(0.55, 0.32, 0.49, 0.64, 92, 180, 6)], arc(0.31, 0.3, 0.25, 0.26, 0, 360, 12)],
  },
  '7': { w: 0.58, strokes: [line(0.05, 0.84, 0.05, 0.95, 0.54, 0.95, 0.22, 0.03)] },
  I: {
    w: 0.32,
    strokes: [line(0.16, 0.04, 0.16, 0.96), line(0.02, 0.03, 0.3, 0.03), line(0.02, 0.97, 0.3, 0.97)],
  },
  L: { w: 0.58, strokes: [line(0.14, 0.97, 0.14, 0.04, 0.54, 0.04, 0.55, 0.2), line(0.02, 0.97, 0.27, 0.97)] },
  C: { w: 0.7, strokes: [arc(0.38, 0.5, 0.33, 0.47, 48, 312, 12)] },
  S: {
    w: 0.56,
    strokes: [[...arc(0.29, 0.73, 0.21, 0.23, 25, 235, 7), ...arc(0.27, 0.26, 0.23, 0.24, 80, -160, 8)]],
  },
}
/** Width of a word in units of its height. */
export const wordWidth = (text: string, gap = 0.16) =>
  [...text].reduce((sum, c) => sum + glyphs[c].w + gap, -gap)
/** Raised stone figures, centred on x. */
export function lettering(
  k: Kit,
  text: string,
  x: number,
  y: number,
  h: number,
  z: number,
  tint: string,
  gap = 0.16
) {
  let at = x - (wordWidth(text, gap) * h) / 2
  for (const c of text) {
    const { w, strokes } = glyphs[c]
    for (const s of strokes) bars(k, s.map(([u, v]): Vec2 => [at + u * h, y + v * h]), 0.115 * h, z, 0.07, tint) // prettier-ignore
    at += (w + gap) * h
  }
}

/** A curling stone frame around a shield, from a few rounded pieces. */
export function shield(k: Kit, x: number, y: number, z: number, h: number, mitre: boolean) {
  const face = 'portland:#cdbd9d'
  k.at(x, y, z, 0, () => {
    k.box(0, 0.1 * h, 0.03, 0.46 * h, 0.42 * h, 0.1, face)
    k.cyl(0, -0.1 * h, 0.03, 0.23 * h, 0.23 * h, 0.1, face, 14, Math.PI / 2)
    k.box(0, 0.02 * h, 0.085, 0.02, 0.56 * h, 0.012, stained)
    if (!mitre) k.box(0, 0.06 * h, 0.085, 0.42 * h, 0.02, 0.012, stained)
    for (const s of both) {
      k.rod(s * 0.27 * h, 0.36 * h, 0.03, s * 0.31 * h, -0.04 * h, 0.03, 0.05 * h, honey, 7)
      k.rod(s * 0.31 * h, -0.04 * h, 0.03, s * 0.1 * h, -0.42 * h, 0.03, 0.045 * h, honey, 7)
      k.ball(s * 0.34 * h, 0.38 * h, 0.05, 0.09 * h, 0.09 * h, 0.06, stained)
      k.ball(s * 0.34 * h, -0.08 * h, 0.05, 0.075 * h, 0.09 * h, 0.05, stained)
    }
    k.ball(0, -0.45 * h, 0.04, 0.08 * h, 0.07 * h, 0.05, stained)
    if (mitre) {
      for (const s of both) k.box(s * 0.07 * h, 0.46 * h, 0.05, 0.13 * h, 0.22 * h, 0.09, face, 0, 0, -s * 0.35)
      k.box(0, 0.36 * h, 0.06, 0.32 * h, 0.06 * h, 0.1, stained)
    } else k.ball(0, 0.4 * h, 0.04, 0.12 * h, 0.09 * h, 0.06, stained)
  })
}
