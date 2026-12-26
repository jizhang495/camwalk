import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onEdge, ridge, slope, type Site } from './gwydirParts'
import { dim } from './homeFinish'
import {
  black,
  drain,
  fence,
  front,
  gableBoards,
  leadGrey,
  oldTile,
  outside,
  run,
  skylight,
  slates,
  windowAt,
  type Item,
  type Roof,
} from './sturtonYardParts'

// The single-storey part of the west range of The Courtyard: a tiled lean-to
// with two small gabled wings, and boarded stores beside them.
// Seen in the brochures named in sturtonYardParts.ts.
export const lean: Roof = { eaves: 2.78, rise: 0.4, span: 3.55 }
const wall = 9.05,
  end = 12.35

/** Lean-to between two values of V. The wings stand in front of its `gaps`. */
export function leanTo(
  k: Kit,
  s: Site,
  {
    from,
    to,
    gaps,
    lights,
    items,
    fittings,
  }: {
    from: number
    to: number
    gaps: { at: number; half: number }[]
    lights: number[]
    items: Item[]
    fittings?: (x: (at: number) => number, at: Vec2) => void
  }
) {
  const cuts = [from, ...gaps.flatMap((g) => [g.at - g.half, g.at + g.half]), to]
  for (let i = 1; i < cuts.length; i += 2) {
    const piece = run('east', wall, cuts[i - 1], cuts[i])
    const own = items.filter((o) => o.from > piece.from && o.to < piece.to)
    front(k, s, piece, { eaves: lean.eaves, items: own }, (x) => fittings?.(x, [piece.from, piece.to]))
  }
  // Closes the corners over the walls of the wings.
  for (const g of gaps)
    front(k, s, run('east', wall, g.at - g.half, g.at + g.half), { eaves: lean.eaves, base: 2.3 })
  const eaves = run('east', wall, from, to)
  slates(k, s, eaves, lean, oldTile, { gaps, ends: [from === 8.85 ? 0.1 : 0, to === 21.55 ? 0.1 : 0] })
  onEdge(k, eaves.p, eaves.q, () => {
    for (const v of lights) skylight(k, eaves.x(v), 1.85, lean, 1.15, 0.8)
  })
  // Lead where the tiles meet the wall of the range.
  k.box(5.53, lean.eaves + lean.rise * lean.span + 0.02, (from + to) / 2, 0.05, 0.14, to - from, '#c3c6c6')
}
/** End wall of the lean-to, with its slope as the top. */
export function leanEnd(k: Kit, s: Site, side: 'north' | 'south', items: Item[]) {
  const line = side === 'north' ? 8.85 : 21.55
  const high = lean.eaves + lean.rise * lean.span
  front(k, s, run(side, line, 5.5, wall), {
    eaves: high,
    items,
    tops: [
      [5.5, high],
      [wall, lean.eaves],
    ],
  })
  const out = side === 'north' ? -0.1 : 0.1
  k.box(
    (5.5 + wall) / 2,
    (high + lean.eaves) / 2 - 0.09,
    line + out,
    Math.hypot(lean.span, high - lean.eaves) + 0.1,
    0.17,
    0.05,
    black,
    0,
    0,
    -Math.atan(lean.rise)
  )
}

/** Small wing with a gable to the yard. */
export function wing(
  k: Kit,
  s: Site,
  { from, to, panes, vents, pipe }: { from: number; to: number; panes: Vec2[]; vents: number[]; pipe: number }
) {
  const eaves = 2.35,
    apex = 3.75,
    c = (from + to) / 2,
    half = (to - from) / 2,
    fall = (apex - eaves) / half
  const gable = run('east', end, from, to)
  front(
    k,
    s,
    gable,
    {
      eaves,
      items: panes.map(([a, b]) =>
        windowAt(a, b, 1.4, 1.99, { parts: 1, sill: 'white', deep: 0.06, pane: '#7d8b93' })
      ),
      tops: [
        [from, eaves],
        [c, apex],
        [to, eaves],
      ],
    },
    (x) => {
      for (const v of vents) k.box(x(v), 2.24, 0.01, 0.16, 0.14, 0.03, black)
      gableBoards(k, to - from, eaves, apex, 0.13, 0.15)
      drain(k, x(pipe), outside(s, gable, pipe), eaves - 0.12)
    }
  )
  front(k, s, run('north', from, wall, end), { eaves })
  front(k, s, run('south', to, wall, end), { eaves })
  const meet = (y: number) => wall - (y - lean.eaves) / lean.rise
  for (const t of [-1, 1]) {
    const at = (u: number, side: number): [number, number, number] => [u, apex - side * fall, c + t * side]
    const low = half + 0.13,
      valley = (apex - lean.eaves) / fall
    slope(
      k,
      s,
      [at(end + 0.16, low), at(wall, low), at(wall, valley), at(meet(apex), 0), at(end + 0.16, 0)],
      oldTile,
      eaves
    )
    k.box((wall + end + 0.16) / 2, eaves - 0.2, c + t * (half + 0.08), end + 0.16 - wall, 0.12, 0.14, black)
    const [a, b] = [at(wall, valley), at(meet(apex), 0)]
    k.rod(a[0], a[1] + 0.02, a[2], b[0], b[1] + 0.02, b[2], 0.05, leadGrey, 4)
  }
  ridge(k, [end + 0.14, apex, c], [meet(apex), apex, c], '#5d534b', 0.075)
}

/** Boards on both faces of a frame, so that nobody sees through. P is on the left, seen from outside. */
export function boardedFence(k: Kit, s: Site, p: Vec2, q: Vec2, high = 1.95) {
  const g = Math.min(s.grade(...p), s.grade(...q))
  onEdge(k, p, q, (w) => {
    const n = Math.max(2, Math.round(w / 0.2)),
      step = w / n
    for (let i = 0; i < n; i++)
      k.box(
        (i + 0.5) * step,
        g + 0.1 + high / 2,
        0.035,
        step * 0.74,
        high - 0.1,
        0.022,
        dim(fence, i % 3 ? 1 : 0.93)
      )
    for (let i = 1; i < n; i++)
      k.box(i * step, g + 0.1 + high / 2, -0.035, step * 0.74, high - 0.1, 0.022, dim(fence, 0.72))
    for (const y of [0.35, 1, 1.68]) k.box(w / 2, g + 0.06 + y, 0, w, 0.09, 0.045, dim(fence, 0.8))
    k.box(w / 2, g + 0.06, -0.01, w - 0.04, 0.16, 0.05, '#c9bfa6')
  })
}
