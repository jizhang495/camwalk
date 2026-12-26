import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'

// Sturton Street from Sleaford Street to Milford Street, between the plans
// sturtonWest.ts and sturtonNorth.ts. The kerbs follow the fronts as they do there.
// The walls of 5 and 6 Oswald Terrace stand 3.6 m from the mapped line, so the west
// kerb comes in to leave a metre of pavement before them.

/** Distance from Sleaford Street, then the kerb and the back of the pavement from the mapped line. */
export const west: Edge = [
  [0, 2.5, 3.6],
  [9.4, 2.45, 3.5],
  [11.2, 2.5, 4.26],
  [15, 2.8, 4.4],
  [20.6, 2.95, 4.62],
  [23, 2.85, 4.5],
  [23.2, 2.84, 3.98],
  [32.8, 2.95, 4.34],
  [33.2, 2.95, 4.43],
  [47.2, 2.95, 4.43],
  [47.4, 2.95, 5],
  [51.4, 2.95, 5.12],
  [51.6, 2.95, 4.43],
  [57.6, 2.95, 4.46],
  [67, 2.95, 4.92],
  [70.84, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.43],
  [3.4, 2.95, 5.8],
  [22.4, 2.95, 5],
  [34, 2.95, 4.56],
  [44.8, 2.95, 4.4],
  [46.2, 2.95, 5.12],
  [58, 2.95, 4.6],
  [66, 2.95, 4.22],
  [70.84, 2.95, 4.05],
]
/** Cars stand on the east side. See `parking` in the street file w1113762765.ts. */
export const bays: [side: -1 | 1, from: number, to: number][] = [[1, 14.2, 66]]
/** Double yellow lines on the west side and at the corner of Sleaford Street. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 0, 66],
  [1, 3.8, 12.8],
  [1, 66.4, 70.8],
]
/** Low kerbs at the drive between the flats and 111. */
export const drives: Vec2[] = [[20.8, 23]]

export default { bounds: [1554, -13, 1589, 65], ways: ['w1113762765'] } satisfies PlacePlan
