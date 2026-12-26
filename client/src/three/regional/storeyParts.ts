import type { Kit } from '../kit'
import { along, both, depthAt, tiled, type Hole, type P2, type Section, type V3 } from './castleEndTimber'

// Joinery and roof parts of 21 to 30 Northampton Street, drawn in wall space:
// x runs left to right, y up and z towards the viewer, in metres.
export const lead = 'metal:#868d92',
  tar = 'enamel:#1d1f20',
  boardBlack = 'matte:#26231f'
const pane = 'glass:#4d5a60'

/** Dormer under a small hipped roof of plain tiles that runs back into the slope. */
export function hippedDormer(
  k: Kit,
  section: Section,
  o: {
    x: number
    w: number
    sill: number
    head: number
    peak: number
    cheek: string
    tint: string
    paint: (z: number) => void
  }
) {
  const { x, w, sill, head, peak, cheek, tint } = o
  const z = depthAt(section, sill),
    back = depthAt(section, head)
  k.box(x, (sill + head) / 2, z - 0.02, w, head - sill, 0.04, cheek)
  for (const s of both) {
    const u = x + (s * w) / 2
    const [p, q, r]: V3[] = [
      [u, sill - 0.1, z],
      [u, head, z],
      [u, head, back - 0.05],
    ]
    if (s > 0) k.tri(p, r, q, cheek)
    else k.tri(p, q, r, cheek)
  }
  k.box(x, sill - 0.03, z + 0.09, w + 0.1, 0.03, 0.26, lead, 0.6)
  o.paint(z)
  // The eaves stand out on three sides. Their underside is boarded.
  const lip = 0.15,
    l = x - w / 2 - lip,
    r = x + w / 2 + lip,
    f = z + 0.24,
    low = head + 0.01,
    half = w / 2 + lip,
    rear = depthAt(section, low) - 0.05,
    crest = depthAt(section, peak) - 0.05
  const apex: V3 = [x, peak, f - half * 0.95]
  tiled(
    k,
    [
      [l, low, f],
      [r, low, f],
      apex,
    ],
    tint,
    { open: [0] }
  )
  for (const s of both) {
    const u = s < 0 ? l : r
    tiled(
      k,
      [
        [u, low, f],
        apex,
        [x, peak, crest],
        [u, low, rear],
      ],
      tint,
      { open: [3] }
    )
    k.rod(u, low + 0.02, f, ...apex, 0.045, tint, 6)
  }
  k.rod(...apex, x, peak, crest, 0.05, tint, 6)
  k.box(x, low - 0.03, (f + z) / 2, 2 * half - 0.02, 0.03, f - z, boardBlack)
}

/** Fills the corners of an opening, so that its head becomes a shallow arch. */
export function segmentHead(k: Kit, { x, y, w, h }: Hole, rise: number, tint: string, z = 0) {
  const top = y + h,
    n = 6
  const at = (i: number): P2 => {
    const t = (2 * i) / n - 1
    return [x + (t * w) / 2, top - rise * t * t]
  }
  for (let i = 0; i < n; i++) {
    const [a, u] = at(i),
      [b, v] = at(i + 1)
    k.tri([a, u, z], [b, v, z], [b, top, z], tint)
    k.tri([a, u, z], [b, top, z], [a, top, z], tint)
    k.tri([a, u, z - 0.12], [b, v, z - 0.12], [b, v, z], tint)
    k.tri([a, u, z - 0.12], [b, v, z], [a, u, z], tint)
  }
}

/** Voussoirs of a brick arch over an opening, a shade away from the wall. */
export function gauged(k: Kit, x: number, y: number, w: number, tint: string, deep = 0.24, bow = 0) {
  const n = Math.round((w + 0.2) / 0.085)
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) / n) * 2 - 1
    k.box(
      x + t * (w / 2 + 0.06),
      y + deep / 2 - bow * t * t,
      0.002,
      0.066,
      deep,
      0.012,
      tint,
      0,
      0,
      -t * 0.26
    )
  }
}

/** Metal window of the 1930s: a black outer frame, white leaves and small lights above a transom. */
export function metalWindow(k: Kit, { x, y, w, h }: Hole, lights: number, back = 0.1, panes = 2) {
  const f = 0.06,
    top = y + h,
    transom = y + h * 0.66,
    z = -back
  for (const s of both) {
    k.box(x + s * (w / 2 - f / 2), y + h / 2, z + 0.03, f, h, 0.1, tar)
    k.box(x + s * (w / 2 + 0.005), y + h / 2, -back / 2, 0.012, h, back, '#a98a4e')
  }
  for (const v of [y + f / 2, top - f / 2]) k.box(x, v, z + 0.03, w, f, 0.1, tar)
  k.box(x, y - 0.02, -0.01, w + 0.02, 0.05, back * 2 + 0.06, tar)
  k.box(x, y + h / 2, z - 0.02, w - 0.06, h - 0.06, 0.012, pane)
  const inner = w - 2 * f,
    pitch = inner / lights
  k.box(x, transom, z + 0.03, inner, 0.05, 0.08, tar)
  for (let i = 0; i < lights; i++) {
    const c = x - inner / 2 + (i + 0.5) * pitch
    if (i) k.box(c - pitch / 2, y + h / 2, z + 0.03, 0.045, h - 2 * f, 0.08, tar)
    for (const [a, b] of [
      [y + f, transom - 0.025],
      [transom + 0.025, top - f],
    ]) {
      const v = (a + b) / 2,
        lw = pitch - 0.05
      for (const s of both) {
        k.box(c + s * (lw / 2 - 0.016), v, z + 0.012, 0.032, b - a, 0.03, '#ecebe4')
        k.box(c, v + s * ((b - a) / 2 - 0.016), z + 0.012, lw, 0.032, 0.03, '#ecebe4')
      }
    }
    // Lead lines across the tall lights, and a pale blind behind them.
    const tall = transom - y - f - 0.05
    for (let j = 1; j < panes + 1; j++)
      k.box(c, y + f + (tall * j) / (panes + 1), z - 0.008, pitch - 0.1, 0.01, 0.01, '#8d9498')
    k.box(c, y + f + tall * 0.5, z - 0.0125, pitch - 0.1, tall * 0.96, 0.004, i % 2 ? '#a7aba5' : '#989d99')
  }
}

export type Bow = { x0: number; x1: number; sill: number; head: number; foot: number; bulge: number; panes: number }
/** Shallow bowed shop window on a curved brick foot. Each pane is one facet of the curve. */
export function bowWindow(k: Kit, o: Bow, brick: string, paint: string) {
  const { x0, x1, sill, head, foot, bulge, panes } = o
  const at = (i: number): P2 => {
    const t = (2 * i) / panes - 1
    return [x0 + ((x1 - x0) * i) / panes, 0.05 + bulge * (1 - t * t)]
  }
  const tall = head - sill
  for (let i = 0; i < panes; i++)
    along(k, at(i), at(i + 1), (v) => {
      const m = v / 2
      k.box(m, (foot + sill) / 2 - 0.03, -0.09, v + 0.015, sill - foot - 0.06, 0.18, brick)
      k.box(m, sill - 0.03, -0.02, v + 0.02, 0.06, 0.14, paint)
      k.box(m, head - 0.04, -0.04, v + 0.01, 0.08, 0.08, paint)
      k.box(m, sill + tall / 2, -0.07, v, tall, 0.014, 'plateGlass:#8fa2a6')
      // Frosted lower row, as in the views of 2016 and 2018.
      k.box(m, sill + tall / 6, -0.058, v - 0.02, tall / 3, 0.006, '#aeb8b6')
      for (const j of [1, 2]) k.box(m, sill + (tall * j) / 3, -0.045, v, 0.026, 0.04, paint)
      k.box(0, sill + tall / 2, -0.04, i ? 0.03 : 0.08, tall, 0.06, paint)
      if (i === panes - 1) k.box(v, sill + tall / 2, -0.04, 0.08, tall, 0.06, paint)
    })
}
