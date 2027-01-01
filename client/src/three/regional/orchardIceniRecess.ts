import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// Each door sits at the end of a short open recess. Its side walls
// continue the brickwork of the street. The house beyond stays closed.
export const head = 2.286
export function plotAt(
  [a, b, c, d]: Vec2[],
  side: number,
  margin: number,
  face: 'blue' | 'white' | 'end' | 'stock',
  colour = 'enamel:#33415d'
) {
  const width = Math.hypot(d[0] - a[0], d[1] - a[1])
  const place = frameAt(d, Math.atan2(d[1] - a[1], a[0] - d[0]))
  const centre = side * (width / 2 - margin)
  const mouth = centre + width / 2
  const porch = [
    place(mouth - 0.659, 0),
    place(mouth + 0.659, 0),
    place(mouth + 0.659, -1.151),
    place(mouth - 0.659, -1.151),
  ]
  const ring = [a, b, c, d, porch[0], porch[3], porch[2], porch[1]]
  const cut = {
    corners: 4,
    ring: ring.flat(),
    above: [[head, face === 'end' ? 8.591 : 8.346, porch.flat()]] as [number, number, number[]][],
  }
  return { ring, porch, cut, centre, side, face, colour }
}

export type IceniPlot = ReturnType<typeof plotAt>
