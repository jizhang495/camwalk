import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'
export const projection = 0.614
export const halfBay = 1.056
export function house(shell: Vec2[], hand: number, edge?: 'left' | 'right', annex?: Vec2[]) {
  const [a, b, c, d] = shell
  const w = Math.hypot(a[0] - b[0], a[1] - b[1])
  const f = frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
  const u = hand === 1 ? w - 2.22 : 2.22,
    l = u - halfBay,
    r = u + halfBay
  const ring = [a, f(l, 0), f(l, projection), f(r, projection), f(r, 0), b, c]
  if (annex) ring.push(annex[1], annex[2], annex[3], annex[0])
  ring.push(d)
  let addition: [number, number, number] | undefined
  if (annex) {
    const span = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
    const start = span(c, annex[1]) - span(c, d) / 2
    addition = [start, start + span(annex[0], annex[1]), span(annex[1], annex[2])]
  }
  return { shell, ring, hand, edge, addition, bay: u - w / 2 }
}
