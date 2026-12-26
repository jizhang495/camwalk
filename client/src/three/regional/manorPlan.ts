import type { Vec2 } from '../../geo'
import { frameOf, solidBox, solidLine, type Solid } from './solidSpans'

// Low garden wall and side gate between Manor Place and Cromwell Court, in
// front of 89 King Street. The path to the court stays open beside the gable.
// https://www.geograph.org.uk/photo/3957391 (19 February 2014)
export const manorWall: [Vec2, Vec2] = [
  [509.75, -376.5],
  [514.25, -375.85],
]
export const manorGate: [Vec2, Vec2] = [
  [514.25, -375.85],
  [515.95, -375.62],
]
export const wallHigh = 1.75
/** Two service cabinets on the flank of the tower: distance from the corner, width, depth and height. */
export const cabinets = [
  { from: 4.6, w: 1.25, d: 0.46, h: 1.2 },
  { from: 3, w: 0.55, d: 0.42, h: 1.05 },
]
const tower: [Vec2, Vec2] = [
  [421, -392.9],
  [418.9, -383.9],
]
const side = Math.hypot(tower[0][0] - tower[1][0], tower[0][1] - tower[1][1]) / 2
export const manorSolids: Solid[] = [
  ...cabinets.map(({ from, w, d, h }, i) =>
    solidBox('manor-cabinet-' + i, frameOf(...tower), side - from, 0.03 + d / 2, w, d, h)
  ),
  ...solidLine('manor-wall', manorWall, 0.26, wallHigh),
  ...solidLine('manor-gate', manorGate, 0.1, wallHigh),
]

/** Cut a recess out of the side of an outline that starts at the given corner. */
function notch(ring: Vec2[], corner: number, from: number, to: number, deep: number) {
  const a = ring[corner],
    b = ring[(corner + 1) % ring.length],
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  const at = (u: number, d: number): Vec2 => [a[0] + x * u + z * d, a[1] + z * u - x * d]
  return [
    ...ring.slice(0, corner + 1),
    at(from, 0),
    at(from, deep),
    at(to, deep),
    at(to, 0),
    ...ring.slice(corner + 1),
  ]
}
/** Clear width and depth of the stairs in the garden front of the north block. */
export const stairWell = { half: 0.99, deep: 3.43 }
/** Units of the north block from the west. */
export const northUnits = ['w855161125', 'w855161124', 'w855161123', 'w855161122', 'w855161121', 'w855161120']
/** The stairs of the north block and the gates on King Street stand back behind their outlines. */
export const manorRings = (points: (id: string) => Vec2[]): [string, Vec2[]][] => {
  const cut = (
    id: string,
    corner: number,
    spans: (w: number) => [number, number, number]
  ): [string, Vec2[]] => {
    const ring = points(id),
      a = ring[corner],
      b = ring[(corner + 1) % ring.length]
    return [id, notch(ring, corner, ...spans(Math.hypot(b[0] - a[0], b[1] - a[1])))]
  }
  return [
    ...northUnits.map((id) =>
      cut(id, 3, (w) => [w / 2 - stairWell.half, w / 2 + stairWell.half, stairWell.deep])
    ),
    cut('w855161113', 4, (w) => [5.55, w - 0.12, 0.56]),
    cut('w855161116', 5, (w) => [w - 1.92, w - 0.08, 0.56]),
  ]
}
