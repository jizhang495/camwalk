import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, glazing, rect } from '../regional/judgeParts'

// The rounded link on Whittle follows the older Fen Court detailing.
// The two foundations differ by 186 mm.
export const gault = 'stock:#ddcca9'
export const concrete = 'plaster:#ded6c4'
export const lead = 'metal:#666c6a'
const steel = 'enamel:#f0ede1'

/** Full-width bands on the lawn and individual heads elsewhere. */
export function fenLights(
  k: Kit,
  span: Vec2,
  y: number,
  h: number,
  bays: number[],
  width: number,
  lights: number,
  wall: string,
  bands = false
) {
  const [start, end] = span,
    top = y + h
  let edge = start
  for (const [i, x] of bays.entries()) {
    const a = x - width / 2,
      b = x + width / 2
    rect(k, edge, a, y, top, 0, wall)
    edge = b
    block(k, [a, b], [y, top], [-0.14, 0], wall, 'lrut')
    glazing(
      k,
      [a, b],
      [y, top],
      -0.14,
      steel,
      (i + Math.round(x + y)) % 3 ? 'glass:#384555' : 'glass:#52636e',
      {
        posts: Array.from({ length: lights - 1 }, (_, j) => (j + 1) / lights),
        edge: 0.057,
        bar: 0.049,
        rails: h > 1.25 ? [0.76] : [],
      }
    )
    if (!bands) {
      block(k, [a - 0.06, b + 0.06], [y - 0.09, y], [-0.01, 0.07], concrete, 'ftlr')
      rect(k, a - 0.04, b + 0.04, top, top + 0.09, 0.015, concrete)
    }
  }
  rect(k, edge, end, y, top, 0, wall)
  if (bands)
    for (const level of [y - 0.12, top])
      block(k, [start, end], [level, level + 0.12], [-0.01, 0.042], concrete, 'ftu')
}

/** A shallow shadow and ironwork mark the limit of the mapped solid.
 * Neither the service ramp nor the walk under the link is a game passage. */
export function screenedBay(k: Kit, [a, b]: Vec2, [base, head]: Vec2, finish: string) {
  const iron = 'enamel:#303434'
  block(k, [a, b], [base, head], [-0.22, 0], finish, 'lr')
  rect(k, a, b, base, head, -0.22, '#1a2024')
  const n = Math.round((b - a) / 0.21)
  for (let i = 1; i < n; i++) {
    const x = a + (i * (b - a)) / n
    rect(k, x - 0.017, x + 0.017, base, head, -0.1, iron)
  }
  for (const y of [base + 0.68, head - 0.25]) block(k, [a, b], [y, y + 0.07], [-0.1, -0.055], iron, 'ft')
}
