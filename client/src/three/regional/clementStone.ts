import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { lining } from './bridgeLaneParts'
import { plate, type Point } from './magdaleneRiver'
import { arc } from './stGilesMasonry'

// Rubble walls, traceried windows and stonework of St Clement's Church. Every
// painter works in the frame of a wall: X from its left end as seen from
// outside, Y above the foundation and +Z facing outdoors. Colours are read from
// https://commons.wikimedia.org/wiki/File:St_Clement%27s_Church,_Cambridge_2024-03-14_(1).jpg
export const rubble = 'rubble:#e2dac9',
  ashlar = 'stone:#d5ccb9',
  pale = 'stone:#e2d9c4',
  render = 'plaster:#c3a27c',
  brick = 'stock:#a98d80',
  lead = 'matte:#8a9092',
  tile = 'slate:#8d7062',
  iron = 'enamel:#1f2120',
  leaded = 'leaded:#48525a',
  red = 'enamel:#b81d22',
  oak = 'matte:#6d6459'
const sides = [-1, 1]

export type Arch = {
  x: number
  sill: number
  w: number
  spring: number
  /** Height of the arch over its springing. */
  rise: number
  /** Two arcs that meet in a point. Other heads are flat curves. */
  pointed?: boolean
}
/** Points of the head from the right jamb over the top to the left one. */
export function head({ x, w, spring, rise, pointed }: Arch, grow = 0, n = 6): Vec2[] {
  const r = w / 2 + grow,
    up = rise + grow * (pointed ? 1.25 : 1)
  if (pointed)
    return arc(r, up, n)
      .map(([u, v]): Vec2 => [x + u, spring + v])
      .reverse()
  // A four-centred head is a flat curve with a slight peak.
  return Array.from({ length: 2 * n + 1 }, (_, i): Vec2 => {
    const a = (Math.PI * i) / (2 * n),
      u = Math.cos(a)
    return [x + r * u, spring + up * (0.88 * Math.sin(a) + 0.12 * (1 - Math.abs(u)))]
  })
}
/** The whole opening as a ring for `plate`, larger by GROW on both sides and the top. */
export const opening = (o: Arch, grow = 0, drop = 0): Vec2[] => [
  [o.x - o.w / 2 - grow, o.sill - drop],
  [o.x + o.w / 2 + grow, o.sill - drop],
  ...head(o, grow),
]
/** Height of the head above a place in the opening. */
function headAt(o: Arch, x: number) {
  const line = head(o)
  for (let i = 1; i < line.length; i++) {
    const [[a, h], [b, g]] = [line[i - 1], line[i]]
    if (x <= a + 1e-6 && x >= b - 1e-6) return h + ((g - h) * (a - x)) / Math.max(1e-6, a - b)
  }
  return o.spring
}

/** Wall of small rubble. The scan shows large blocks, so it repeats twice as often here. */
export function rough(k: Kit, outline: Vec2[], holes: Vec2[][], z = 0, tint = rubble) {
  const flat = [outline, ...holes].flat()
  const [edge, ...voids] = [outline, ...holes].map((ring) => ring.map((p) => new Vector2(...p)))
  for (const [i, j, l] of ShapeUtils.triangulateShape(edge, voids)) {
    const turn = ShapeUtils.area([i, j, l].map((n) => new Vector2(...flat[n]))) > 0
    const [a, b, c] = (turn ? [i, j, l] : [i, l, j]).map((n) => flat[n])
    k.tri(
      [...a, z],
      [...b, z],
      [...c, z],
      tint,
      [a, b, c].map(([x, y]): Vec2 => [x * 2.1, y * 2.1])
    )
  }
}

/** Quads between two rings of the same length, e.g. a splayed reveal. */
export function skin(k: Kit, a: Vec2[], za: number, b: Vec2[], zb: number, tint: string, closed = true) {
  for (let i = closed ? 0 : 1; i < a.length; i++) {
    const j = (i || a.length) - 1
    const [p, q, r, s]: Point[] = [
      [...a[j], za],
      [...a[i], za],
      [...b[i], zb],
      [...b[j], zb],
    ]
    k.tri(p, q, r, tint)
    k.tri(p, r, s, tint)
  }
}

/** A hood mould that follows the head and ends in two stops. */
export function hoodMould(k: Kit, o: Arch, near: number, wide: number, out: number, tint = ashlar) {
  const [a, b] = [head(o, near), head(o, near + wide)]
  skin(k, a, out, b, out * 0.75, tint, false)
  skin(k, b, out * 0.75, b, 0, tint, false)
  skin(k, a, 0, a, out, tint, false)
  for (const s of sides) {
    k.box(o.x + s * (o.w / 2 + near + wide / 2), o.spring - 0.09, out / 2, wide + 0.03, 0.2, out, tint)
    k.box(o.x + s * (o.w / 2 + near + wide * 0.8), o.spring - 0.18, out / 2, wide * 1.7, 0.08, out * 1.1, tint)
  }
}

/**
 * Stone window of several lights in an opening that the wall leaves free. The mullions
 * run up into the head and each light ends in a small arch.
 */
export function tracery(
  k: Kit,
  o: Arch,
  lights: number,
  { stone = ashlar, glass = leaded, hood = true, transom = 0, splay = 0.13, deep = 0.3, bars = 0.55 } = {}
) {
  const inner: Arch = {
    ...o,
    sill: o.sill + splay * 1.4,
    w: o.w - 2 * splay,
    rise: o.rise - splay * (o.pointed ? 1.1 : 0.8),
  }
  // Flush dressings round the opening, then the splay down to the glass.
  const [face, edge, back] = [opening(o, 0.17, 0.12), opening(o), opening(inner)]
  skin(k, face, 0.018, edge, 0.018, stone)
  skin(k, face, 0, face, 0.018, stone)
  skin(k, edge, 0.018, back, -deep, stone)
  plate(k, back, [], glass, -deep + 0.004)
  if (hood) hoodMould(k, o, 0.17, 0.13, 0.12, stone)
  k.box(o.x, o.sill - 0.07, 0.03, o.w + 0.42, 0.12, 0.22, stone)
  const each = inner.w / lights,
    left = inner.x - inner.w / 2,
    z = -deep + 0.1
  for (let i = 0; i < lights; i++) {
    const [l, r] = [left + i * each, left + (i + 1) * each],
      mid = (l + r) / 2
    if (i) k.box(l, (inner.sill + headAt(inner, l)) / 2, z, 0.11, headAt(inner, l) - inner.sill, 0.2, stone)
    const small = (sill: number, foot: number, top: (x: number) => number) => {
      const n = 8,
        apex = top(mid) - 0.09
      const curve = Array.from({ length: n + 1 }, (_, j): Vec2 => {
        const t = j / n
        return [r - t * each, foot + (apex - foot) * Math.sin(Math.PI * t) ** 0.72]
      })
      const over = curve.map(([x, y]): Vec2 => [x, Math.max(y + 0.005, top(x))])
      skin(k, over, z + 0.03, curve, z + 0.03, stone, false)
      skin(k, curve, z + 0.03, curve, -deep, stone, false)
      return sill
    }
    small(inner.sill, Math.min(headAt(inner, l), headAt(inner, r)) - (o.pointed ? 0.5 : 0.18), (x) =>
      headAt(inner, x)
    )
    if (transom) {
      small(inner.sill, transom - 0.42, () => transom)
      k.box(mid, transom + 0.05, z, each, 0.12, 0.2, stone)
    }
  }
  if (bars)
    for (let y = inner.sill + bars; y < inner.spring + inner.rise * 0.55; y += bars) {
      let w = inner.w
      if (y > inner.spring) {
        const across = head(inner).filter(([, h]) => h >= y)
        w = across.length ? 2 * Math.max(...across.map(([x]) => Math.abs(x - inner.x))) : 0
      }
      if (w > 0.2) k.box(inner.x, y, -deep + 0.03, w - 0.02, 0.025, 0.025, '#33393c')
    }
}

export type Stage = { out: number; top: number; slope?: number }
/** Stepped stone buttress. Each stage ends in a slope up to the thinner one above. */
export function buttress(k: Kit, x: number, w: number, base: number, stages: Stage[], tint = ashlar) {
  let low = base
  stages.forEach(({ out, top, slope = 0.55 }, i) => {
    const next = stages[i + 1]?.out ?? 0,
      wide = w + 0.08,
      f = out + 0.06
    k.box(x, (low + top) / 2, out / 2 - 0.02, w, top - low, out + 0.04, tint)
    k.box(x, top + 0.04, f / 2, wide, 0.08, f, pale)
    const [l, r] = [x - wide / 2, x + wide / 2]
    const [a, b, c, d]: Point[] = [
      [l, top + 0.08, f],
      [r, top + 0.08, f],
      [r, top + slope, next],
      [l, top + slope, next],
    ]
    k.tri(a, b, c, ashlar)
    k.tri(a, c, d, ashlar)
    k.tri(b, [r, top + 0.08, next], c, ashlar)
    k.tri([l, top + 0.08, next], a, d, ashlar)
    low = top
  })
  const { out } = stages[0]
  k.box(x, base / 2 + 0.55, out / 2 + 0.05, w + 0.2, 1.1 - base, out + 0.1, tint)
  k.box(x, 1.13, out / 2 + 0.03, w + 0.12, 0.08, out + 0.08, pale)
}

/** Long and short blocks up the edge of a wall. SIDE is -1 at its left end and 1 at its right. */
export function quoins(k: Kit, x: number, side: number, low: number, high: number, tint = ashlar) {
  for (let y = low, i = 0; y + 0.36 < high; y += 0.38, i++) {
    const w = i % 2 ? 0.52 : 0.3
    k.box(x - (side * w) / 2, y + 0.19, 0.004, w, 0.365, 0.03, tint)
  }
}

/** Battlements along one face, from their foot: gaps are given as [left, right]. */
export function battlement(
  k: Kit,
  w: number,
  foot: number,
  low: number,
  high: number,
  gaps: Vec2[],
  thick = 0.32
) {
  k.box(w / 2, (foot + low) / 2, 0.06 - thick / 2, w, low - foot, thick, pale)
  const stops = [0, ...gaps.flat(), w]
  for (let i = 0; i < stops.length; i += 2) {
    const [l, r] = [stops[i], stops[i + 1]]
    k.box((l + r) / 2, (low + high) / 2, 0.06 - thick / 2, r - l, high - low, thick, pale)
    k.box((l + r) / 2, high + 0.035, 0.06 - thick / 2, r - l + 0.07, 0.09, thick + 0.09, ashlar)
  }
  for (const [l, r] of gaps)
    k.box((l + r) / 2, low + 0.02, 0.06 - thick / 2, r - l - 0.075, 0.07, thick + 0.07, ashlar)
}

/** Table of small pointed arches on corbels under the parapet. */
export function corbelTable(k: Kit, w: number, low: number, high: number, n: number, out = 0.11) {
  const step = w / n,
    leg = 0.07
  const arches: Vec2[] = []
  for (let i = 0; i < n; i++) {
    const l = i * step,
      m = l + step / 2,
      r = l + step,
      top = low + (high - low) * 0.66
    arches.push(
      [l, low],
      [l + leg / 2, low],
      [l + leg / 2 + step * 0.06, low + (top - low) * 0.55],
      [m, top],
      [r - leg / 2 - step * 0.06, low + (top - low) * 0.55],
      [r - leg / 2, low]
    )
  }
  arches.push([w, low])
  plate(k, [...arches, [w, high], [0, high]], [], pale, out)
  skin(k, arches, out, arches, 0, pale, false)
  for (let i = 0; i <= n; i++) k.ball(i * step, low - 0.03, out * 0.5, 0.07, 0.08, 0.08, ashlar)
}

/** Slender spirelet with crockets on a square shaft. */
export function pinnacle(k: Kit, low: number, shaft: number, top: number, w = 0.4) {
  k.box(0, (low + shaft) / 2, 0, w, shaft - low, w, pale)
  k.box(0, shaft + 0.03, 0, w + 0.1, 0.08, w + 0.1, ashlar)
  const r = w * 0.62,
    tip = top - 0.22
  // Little gables at the foot of the spire.
  for (let i = 0; i < 4; i++)
    k.at(0, shaft + 0.07, 0, (i * Math.PI) / 2, () => {
      k.tri([-w / 2, 0, w / 2 + 0.02], [w / 2, 0, w / 2 + 0.02], [0, 0.4, w / 2 - 0.02], pale)
    })
  k.cyl(0, (shaft + tip) / 2, 0, 0.045, r, tip - shaft, ashlar, 4, 0, Math.PI / 4)
  const n = 5
  for (let i = 0; i < n; i++) {
    const t = (i + 0.7) / (n + 0.4),
      y = shaft + t * (tip - shaft),
      q = r * (1 - t) + 0.045 * t
    for (let j = 0; j < 4; j++) {
      const a = Math.PI / 4 + (j * Math.PI) / 2
      k.box(q * Math.cos(a) * 1.08, y, q * Math.sin(a) * 1.08, 0.085, 0.1, 0.085, pale, 0, a, 0.5)
    }
  }
  k.ball(0, tip + 0.02, 0, 0.09, 0.05, 0.09, pale)
  k.ball(0, tip + 0.14, 0, 0.06, 0.09, 0.06, pale)
}

/** Boarded door of two leaves in an arched opening. */
export function boards(k: Kit, o: Arch, z: number, tint: string, strap = '#34312d', n = 10) {
  plate(k, opening(o), [], tint, z)
  for (let i = 1; i < n; i++) {
    const x = o.x + (i / n - 0.5) * o.w,
      top = headAt(o, x) - 0.02
    k.box(x, (o.sill + top) / 2, z + 0.004, i * 2 === n ? 0.03 : 0.014, top - o.sill, 0.012, strap)
  }
}

export { lining, plate }
