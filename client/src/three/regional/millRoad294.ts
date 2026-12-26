import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { alongEdge } from './homeRoof'
import { archHead, band, dentils, joinery, quoins, type Light } from './millRoadEastParts'
import { pitch } from './millRoadWork'

// 294 Mill Road is one house in two mapped halves with a shop in each. The street
// lies north of it, so U runs west from the party wall with 296. Both halves take
// their levels from ./millRoadEastPlan.ts.
// 30 August 2021, from the north-west:
// https://capturingcambridge.org/mill-road-area/mill-road/294-mill-road/
export const front = coat('gault:#ab9b76'),
  weathered = coat('gault:#a39574'),
  red = coat('brick:#8f5545')
export const brown = coat('brick:#85503f').tint,
  pale = coat('gault:#bcae8a').tint,
  green = '#3d5b45',
  iron = '#22262a',
  white = '#eeece6',
  lead = '#4a505a',
  slates = 'slate:#5c5d60'
export const steep = 0.58
/** The eastern half stands forward and is higher. */
export const high = { eaves: 5.7, ridge: 8.25, mid: 4.4, back: 8.8 }
export const less = { front: 1.45, eaves: 5.75, ridge: 7.7, mid: 4.8, back: 8.1 }
export const highFront = pitch(0, high.eaves, steep),
  highBack = pitch(high.mid, high.ridge, -steep),
  lowFront = pitch(less.front, less.eaves, steep),
  lowBack = pitch(less.mid, less.ridge, -steep)
/** Yard range behind both halves, with its ridge along V. */
export const rearRange = { ridge: 7.2, at: 4.8, steep: 0.6, eaves: 5.1 }

/** Upper wall of the front with red dressings under a green eaves board. */
export function dressUpper(k: Kit, w: number, wins: Light[], corners: (1 | -1)[], eaves: number) {
  for (const win of wins) {
    archHead(k, win, front, red, 0.26)
    joinery(k, win, white, 0.075)
    k.box(win.x, win.low - 0.05, 0.03, win.w + 0.12, 0.1, 0.2, 'stone:#a69c86')
  }
  for (const s of corners) quoins(k, s > 0 ? 0 : w, s, 3.55, eaves - 0.42, red)
  band(k, 0, w, eaves - 0.36, 0.09, brown, 0.03)
  dentils(k, 0, w, eaves - 0.25, 0.13, [brown, pale])
  band(k, 0, w, eaves - 0.15, 0.08, pale, 0.09)
  k.box(w / 2, eaves - 0.06, 0.08, w, 0.12, 0.1, green)
  k.box(w / 2, eaves + 0.0, 0.17, w + 0.06, 0.1, 0.12, iron)
}

/** Printed film on the glass of a shop window. */
export function film(k: Kit, x0: number, x1: number, rows: [low: number, top: number, tint: string][]) {
  for (const [low, top, tint] of rows) k.box((x0 + x1) / 2, (low + top) / 2, -0.012, x1 - x0, top - low, 0.012, tint)
}

/** Lead face between the two roofs, with its standing seams. */
export function leadCheek(k: Kit, u: number) {
  const top = (v: number) =>
    v < high.mid ? high.eaves + steep * v : high.ridge - steep * (v - high.mid)
  const line: Vec2[] = [-0.1, high.mid, high.back].map((v): Vec2 => [v, top(v)])
  alongEdge(k, [u, 0], [u, high.back], () => {
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]]
      k.tri([p[0], high.eaves - 0.12, 0.02], [q[0], high.eaves - 0.12, 0.02], [q[0], q[1], 0.02], lead)
      k.tri([p[0], high.eaves - 0.12, 0.02], [q[0], q[1], 0.02], [p[0], p[1], 0.02], lead)
    }
    for (let v = 0.35; v < high.back - 0.2; v += 0.62)
      k.box(v, (top(v) + high.eaves) / 2, 0.03, 0.035, top(v) - high.eaves, 0.03, '#5a616b')
    // Edge of the slates above.
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]]
      k.box(
        (p[0] + q[0]) / 2,
        (p[1] + q[1]) / 2 + 0.01,
        0.03,
        Math.hypot(q[0] - p[0], q[1] - p[1]),
        0.06,
        0.1,
        '#3b3f45',
        0,
        0,
        Math.atan2(q[1] - p[1], q[0] - p[0])
      )
    }
  })
}
