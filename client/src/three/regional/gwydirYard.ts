import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet, type Point } from './homeFinish'
import { door, eavesBoard, lights, onEdge, sill, type Opening } from './gwydirParts'

// Parts shared by the workshops of the Gwydir Enterprise Centre. Seen on
// https://www.geograph.org.uk/photo/4825665 (29 November 2015) and
// https://www.geograph.org.uk/photo/6353800 (26 December 2019).
export const works = coat('brick:#8a7059'),
  concrete = '#b3a98f',
  paintBlue = '#8693a0',
  frameWhite = '#eef0ee',
  zinc = '#c9ccca'

/** Slope of corrugated sheets over the wall from P to Q, left to right from outside. */
export function corrugated(
  k: Kit,
  p: Vec2,
  q: Vec2,
  {
    eaves,
    run,
    rise,
    out = 0.18,
    ends = [0.1, 0.1],
    tint = '#8f8c84',
    gutter = true,
  }: { eaves: number; run: number; rise: number; out?: number; ends?: Vec2; tint?: string; gutter?: boolean }
) {
  onEdge(k, p, q, (w) => {
    const at = (x: number, back: number, lift = 0): Point => [x, eaves + (rise * back) / run + lift, -back]
    const quad = (l: number, r: number, a: number, b: number, tint: string, lift = 0) => {
      k.tri(at(l, a, lift), at(r, a, lift), at(r, b, lift), tint)
      k.tri(at(l, a, lift), at(r, b, lift), at(l, b, lift), tint)
    }
    const [l, r] = [-ends[0], w + ends[1]]
    quad(l, r, -out, run, tint)
    // Hollows between the waves, and moss along the laps.
    const n = Math.round((r - l) / 0.29)
    for (let i = 0; i < n; i++) {
      const x = l + ((i + 0.5) * (r - l)) / n
      quad(x - 0.055, x + 0.055, -out, run, dim(tint, i % 3 ? 0.78 : 0.72), 0.008)
    }
    for (let d = 1.7; d < run - 0.4; d += 1.75) quad(l, r, d, d + 0.05, dim(tint, 0.66), 0.012)
    quad(l, r, run - 0.22, run, '#77765f', 0.02)
  })
  if (gutter)
    eavesBoard(k, p, q, eaves, {
      trim: '#a9aaa4',
      gutter: zinc,
      out,
      drop: (rise * out) / run + 0.02,
      ends: [ends[0] - 0.04, ends[1] - 0.04],
    })
}

/** Low steel casement of the upper floor on a brick sill. */
export function upperLight(k: Kit, o: Opening) {
  lights(k, o, { frame: frameWhite, parts: 3, glass: 'glass:#4c5a60' })
  sill(k, o, '#54433a', 0.05, 0.08, 0.05)
}
/** Large window with small panes on the ground floor. */
export function workLight(k: Kit, o: Opening, columns = 4, rows = 4) {
  lights(k, o, { frame: frameWhite, parts: columns, bars: rows, glass: 'glass:#59676c' })
  sill(k, o, '#54433a', 0.05, 0.08, 0.05)
}
/** Course of bricks which stands a little out of the wall. */
export function course(
  k: Kit,
  from: number,
  to: number,
  y: number,
  high = 0.075,
  out = 0.035,
  tint = works.tint
) {
  k.box((from + to) / 2, y, out / 2, to - from, high, out, tint)
}
/** Grey door with a glazed top. */
export function workDoor(k: Kit, o: Opening, glazed = true) {
  door(k, o, { paint: paintBlue, frame: dim(paintBlue, 1.12), kind: 'plain', step: '#9a968d' })
  if (glazed)
    sheet(k, o.x - o.w * 0.3, o.x + o.w * 0.3, o.top - 0.8, o.top - 0.2, -o.deep + 0.046, 'glass:#c5d0cf')
  k.box(o.x, o.low + 1.05, -o.deep + 0.05, 0.34, 0.06, 0.012, '#d9dcdb')
}
/** Leaf of the yard gates, black bars between two rails. */
export function gateLeaf(k: Kit, a: Vec2, b: Vec2, ground: number, high = 1.72) {
  const black = '#17181a'
  onEdge(k, a, b, (w) => {
    for (const x of [0, w]) k.box(x, ground + high / 2 + 0.04, 0, 0.1, high + 0.08, 0.1, black)
    for (const y of [0.16, high - 0.05]) k.box(w / 2, ground + y, 0, w, 0.06, 0.045, black)
    const n = Math.max(2, Math.round(w / 0.145))
    for (let i = 1; i < n; i++) k.box((i * w) / n, ground + high / 2 + 0.05, 0, 0.022, high - 0.2, 0.022, black)
  })
}
