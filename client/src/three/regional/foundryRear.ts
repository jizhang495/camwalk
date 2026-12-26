import * as T from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { brick, brickwork, capping, metal, pane, zinc, type Gap, type Pane } from './camFoundry'
import { panel, shaded, sheet } from './homeFinish'
import { alongEdge } from './homeRoof'
import { framed, opening, type Plot } from './millRoadWork'

// The two rear blocks of the Cam Foundry stand round a green court north of the
// mosque. They use the brick and the windows of the blocks beside Mill Road, with
// perforated side panels, deep porches and a set-back storey of grey metal.
// Court and garden, both pictures from the page of the student hall, February 2026:
// https://www.accommodationforstudents.com/student-hall/3131
// Planning report 14/1496/FUL, March 2015:
// https://democracy.cambridge.gov.uk/documents/s28148/141496FUL%20-%20Report.pdf
export const timber = '#73503f',
  louvre = '#3f3632'
const membrane = 'metal:#777b7d',
  screen = '#55595c'

/** Outline of a site in the frame of its plot. */
export const outlineOf = ({ frame }: Plot, points: Vec2[]) =>
  points.map(([x, z]): Vec2 => {
    const [a, b] = [x - frame.x, z - frame.z]
    return [a * frame.dx + b * frame.dz, a * frame.dz - b * frame.dx]
  })

/** Window of one storey. The perforated panel covers one of its lights. */
export type Bay = Gap & { side?: 'left' | 'right'; joined?: boolean; door?: boolean; seed?: number }
const first = { low: 3.35, top: 5.35 },
  second = { low: 5.95, top: 7.95 }
/** Windows of the two upper storeys above each other, or one tall window with a timber panel. */
export function column(x: number, w: number, n: number, joined = false): Bay[] {
  const side = n % 2 ? ('left' as const) : ('right' as const)
  return joined
    ? [{ x, w, low: first.low, top: second.top, side, joined, seed: n }]
    : [
        { x, w, ...first, side, seed: n },
        { x, w, ...second, side: n % 3 ? side : side === 'left' ? 'right' : 'left', seed: n + 2 },
      ]
}
export const lower = (x: number, w: number, n: number): Bay => ({ x, w, low: 0.75, top: 2.45, side: n % 2 ? 'left' : 'right', seed: n })

/** Cut into the wall, with its middle at so many metres along it. */
export type Porch = { at: number; w: number; deep: number; high: number }
export type Face = {
  bays?: Bay[]
  porch?: Porch
  /** Glazed doors down to the paving, with a timber panel beside them or none. */
  doors?: { x: number; w: number; leaves?: number; timber?: number; fixed?: boolean }[]
  lamps?: number[]
}

function drawBay(k: Kit, b: Bay) {
  const share = b.w > 1.2 ? 0.42 : b.side ? 0.4 : 0
  const left = b.side === 'left'
  const p: Pane = {
    ...b,
    lights: b.w > 0.7 ? (left ? [share, 1 - share] : [1 - share, share]) : [1],
    bars: b.joined ? [0.55, 3.15] : b.top - b.low > 1.8 ? [0.5] : [],
    solid: b.joined ? [{ from: 2.02, to: 2.62, tint: metal, inset: timber }] : undefined,
    seed: b.seed,
  }
  pane(k, p)
  if (b.w <= 0.7) return
  // Perforated metal before the opening light.
  const w = b.w * share - 0.05,
    x = b.x + (left ? -1 : 1) * (b.w / 2 - 0.05 - w / 2)
  const parts: Vec2[] = b.joined
    ? [
        [b.low + 0.05, b.low + 1.98],
        [b.low + 2.66, b.top - 0.05],
      ]
    : [[b.low + 0.05, b.top - 0.05]]
  for (const [low, top] of parts) {
    k.box(x, (low + top) / 2, -0.05, w, top - low, 0.03, screen)
    for (let i = 1; i < 4; i++) k.box(x - w / 2 + (i * w) / 4, (low + top) / 2, -0.034, 0.045, top - low - 0.08, 0.006, '#6c7073')
  }
}

/** One brick wall from P to Q, with everything in it. */
export function faceWall(plot: Plot, p: Vec2, q: Vec2, top: number, { bays = [], porch, doors = [], lamps = [] }: Face, from?: number) {
  const { k } = plot
  alongEdge(k, p, q, (w) => {
    const base = from ?? plot.foot(p, q)
    const at = (x: number): Vec2 => [p[0] + ((q[0] - p[0]) * x) / w, p[1] + ((q[1] - p[1]) * x) / w]
    const out: Vec2 = [((q[1] - p[1]) / w) * 0.35, (-(q[0] - p[0]) / w) * 0.35]
    const step = (x: number) => {
      const [u, v] = at(x)
      return plot.floor(u + out[0], v + out[1]) + 0.015
    }
    const gaps: Gap[] = [...bays]
    if (porch) gaps.push({ x: porch.at, w: porch.w, low: base, top: porch.high })
    for (const d of doors) gaps.push({ x: d.x, w: d.w, low: base, top: 2.5 })
    brickwork(k, w, base, top, gaps)
    for (const b of bays) drawBay(k, b)
    for (const d of doors) {
      const low = step(d.x),
        side = d.timber ?? 0
      k.box(d.x, (base + low) / 2 - 0.01, -0.08, d.w, low - base, 0.2, 'stone:#a7a196')
      const x = d.x + side / 2,
        wide = d.w - side
      framed(k, opening(x, wide, low, 2.5, 0.13), {
        paint: metal,
        lights: Array.from({ length: d.leaves ?? 2 }, () => 1),
        bars: [2.05],
        // The fixed windows of the garden rooms end in a metal panel.
        solid: d.fixed ? [{ from: 2.05, to: 2.5 - low - 0.09, tint: '#4d5053' }] : [],
        bar: 0.09,
        seed: Math.round(d.x * 3),
      })
      if (!d.fixed) for (const s of [-1, 1]) k.box(x + s * 0.09, low + 1, -0.05, 0.025, 0.16, 0.05, 'metal:#c2c4c3')
      if (side) {
        const c = d.x - d.w / 2 + side / 2
        k.box(c, (low + 2.5) / 2, -0.09, side, 2.5 - low, 0.06, timber)
        for (let i = 1; i < side / 0.16; i++) k.box(c - side / 2 + i * 0.16, (low + 2.5) / 2, -0.057, 0.014, 2.5 - low, 0.008, '#4b3429')
      }
    }
    if (porch) {
      const { at: x, deep, high } = porch,
        low = step(x)
      const [l, r] = [x - porch.w / 2, x + porch.w / 2]
      k.at(x, 0, -deep, 0, () => {
        panel(k, -porch.w / 2, porch.w / 2, low - 0.1, high, 0, shaded(brick, 0.62))
        k.box(0, low + 1.05, 0.02, 0.98, 2.1, 0.06, metal)
        k.box(0.18, low + 1.15, 0.056, 0.28, 1.5, 0.02, 'glass:#56636a')
        k.box(-0.36, low + 1.02, 0.09, 0.03, 0.4, 0.05, 'metal:#c2c4c3')
      })
      k.at(l, 0, 0, Math.PI / 2, () => panel(k, 0, deep, low - 0.1, high, 0, shaded(brick, 0.7)))
      k.at(r, 0, -deep, -Math.PI / 2, () => panel(k, 0, deep, low - 0.1, high, 0, shaded(brick, 0.82)))
      k.box(x, high + 0.01, -deep / 2, porch.w, 0.03, deep, timber)
      for (let i = 1; i < 8; i++) k.box(l + (i * porch.w) / 8, high - 0.009, -deep / 2, 0.012, 0.006, deep, '#4b3429')
      k.box(x, high + 0.02, 0.012, porch.w + 0.04, 0.07, 0.05, metal)
      k.box(x, low - 0.03, -deep / 2 + 0.02, porch.w, 0.06, deep, 'stone:#a7a196')
      k.cyl(x, high - 0.05, -0.5, 0.11, 0.13, 0.07, '#5f6366', 10)
    }
    for (const x of lamps) k.ball(x, 2.92, 0.08, 0.15, 0.07, 0.11, '#5f6366')
    k.box(w / 2, top + 0.03, -0.12, w + 0.04, 0.09, 0.34, capping)
  })
  // Inside of the parapet.
  alongEdge(k, q, p, (d) => sheet(k, 0, d, top - 0.3, top, 0.28, capping))
}

/** Level roof inside any outline. */
export function flatRoof(k: Kit, ring: Vec2[], y: number, tint = membrane) {
  for (const t of T.ShapeUtils.triangulateShape(
    ring.map(([u, v]) => new T.Vector2(u, v)),
    []
  )) {
    const [p, q, r] = t.map((i): [number, number, number] => [ring[i][0], y, -ring[i][1]])
    k.tri(p, q, r, tint)
  }
}

export type Top = { windows: number[]; louvres?: Vec2[] }
/** Set-back storey of seamed metal. Every side has its windows and dark timber louvres. */
export function metalStorey(plot: Plot, ring: Vec2[], low: number, high: number, side: (i: number, w: number) => Top) {
  const { k } = plot
  ring.forEach((p, i) =>
    alongEdge(k, p, ring[(i + 1) % ring.length], (w) => {
      sheet(k, 0, w, low - 0.1, high, 0, zinc)
      const { windows, louvres = [] } = side(i, w)
      const free = (x: number) => windows.every((c) => Math.abs(x - c) > 0.62) && louvres.every(([a, b]) => x < a || x > b)
      for (let x = 0.42; x < w - 0.1; x += 0.85) if (free(x)) k.box(x, (low + high) / 2, 0.01, 0.026, high - low, 0.03, '#83888a')
      for (const x of windows)
        framed(k, opening(x, 1.05, low + 0.55, high - 0.75, -0.03), { paint: metal, bar: 0.075, seed: Math.round(x) + i })
      for (const [a, b] of louvres) {
        k.box((a + b) / 2, (low + high) / 2 + 0.12, 0.03, b - a, high - low - 0.5, 0.07, louvre)
        for (let x = a + 0.12; x < b - 0.06; x += 0.22)
          k.box(x, (low + high) / 2 + 0.12, 0.08, 0.09, high - low - 0.5, 0.05, '#554740')
      }
      k.box(w / 2, high + 0.02, -0.05, w + 0.1, 0.16, 0.42, zinc)
      k.box(w / 2, high + 0.105, -0.07, w + 0.06, 0.03, 0.36, capping)
    })
  )
  flatRoof(k, ring, high + 0.04)
}

/** One storey of brick beside the higher walls. */
export function annexe(plot: Plot, ring: Vec2[], open: number, high: number, faces: Record<number, Face>) {
  ring.forEach((p, i) => {
    if (i !== open) faceWall(plot, p, ring[(i + 1) % ring.length], high, faces[i] ?? {})
  })
  flatRoof(plot.k, ring, high - 0.06, 'metal:#6b6f71')
}
