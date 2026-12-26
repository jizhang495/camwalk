import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// Yellow lines at the corner of Ainsworth and Sleaford Street and before 1 and 3 Sleaford Street.
//
// Two lines run round the corner of The Geldart on photographs of July 2023
// (https://camra.org.uk/pubs/geldart-cambridge-131489) and of 2020 on
// https://capturingcambridge.org, and beside the pavement of 1 and 3 on one of 2022 there.
// Where each line ends is an estimate. The kerbs are those of ./narrowPetersfield.ts.
const ainsworth: Vec2[] = [
  [1690.3, 107.9],
  [1698.8, 24.1],
]
const sleaford: Vec2[] = [
  [1574.3, 60.2],
  [1632, 44.6],
  [1650.6, 39.3],
  [1698.8, 24.1],
]
/** The stops give metres along the street and to its right. More points between them follow the ground. */
const along = (line: Vec2[], stops: Vec2[]): Vec2[] =>
  stops.flatMap(([s, r], i) => {
    if (!i) return [offset(line, s, r)]
    const [from, side] = stops[i - 1],
      n = Math.ceil(Math.abs(s - from) / 3)
    return Array.from({ length: n }, (_, j) => {
      const t = (j + 1) / n
      return offset(line, from + (s - from) * t, side + (r - side) * t)
    })
  })

/** Kerbs with the road on the right of each line. */
export const lines: Vec2[][] = [
  // West side of Ainsworth Street towards the corner
  along(ainsworth, [[43.8, -2.5], [54.6, -2.5], [58.6, -2.5], [62.1, -2.2], [64.1, -1.86], [65.3, -1.74], [67.9, -1.5], [72.9, -1.05], [75.3, -0.98]]), // prettier-ignore
  // South side of Sleaford Street from the corner to the low link of 24
  along(sleaford, [
    [125, 2.7],
    [123.4, 2.7],
    [109.4, 2.5],
    [104.3, 2.5],
  ]),
  // North side before 1 and 3
  along(sleaford, [
    [35, -2.75],
    [43.5, -2.7],
    [55, -2.7],
  ]),
]
export default { bounds: [1606, 27, 1698, 65] } satisfies PlacePlan
