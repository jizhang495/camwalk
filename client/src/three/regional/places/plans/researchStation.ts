import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// 301–307 Huntingdon Road, the former Research Station. Figure 3 on
// PDF p.106 names the two disused buildings and six timber sheds.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=106
// Edge 0 of B. U runs NE towards the road. V runs NW towards the drive.
export const origin: Vec2 = [-2677.3, -2829.6]
export const yaw = Math.atan2(6.2, 5.3)
const local = frameAt(origin, yaw)
export const point = (u: number, v: number) => local(u, -v)

// Fit parallel ridges and the gaps in the 2019 Environment Agency
// surface model at 1 m spacing. The footprint edges and overhangs are
// estimates. The doorway of A is about 1.6 m inside the mapped end.
export type Span = [
  left: number,
  right: number,
  south: number,
  north: number,
  eaves: number,
  ridge: number,
  peak?: number,
]
export const spans: Record<string, Span> = {
  w155194972: [10.58, 23.57, -8.72, 9.01, 3.57, 4.69, 17.21],
  w155194959: [0.29, 8.09, 0.89, 17.91, 3.95, 6.62, 4.13],
  w155194956: [-14.08, -9.97, 3.92, 17.31, 2.053, 2.968, -11.99],
  w155194946: [-14.72, -8.218, -12.94, 0.016, 2.67, 4.119, -11.195],
  w155194952: [-25.41, -19.74, -3.39, 23.24, 2.067, 3.074],
  w155194967: [-36.21, -30.21, -3.44, 22.76, 2.049, 3.166],
  w155194947: [-47.51, -41.39, -3.36, 22.62, 2.038, 3.16],
  w155194960: [-70.11, -64.14, -4.24, 22.38, 2.087, 3.257],
}

export const researchStationGround = new Map<string, OpenFloor>(
  Object.entries(spans).map(([id, [l, r, s, n]]) => [
    id,
    {
      solid: [[point(l, s), point(r, s), point(r, n), point(l, n)]],
      walks: [],
      ceilings: [],
    },
  ])
)

// The field gate beside Shed 2, the return by Shed 1 and short lengths
// of post-and-rail along the grass. Stay on the field side of the
// restricted service drive w103805134. No new access to the stores.
export const rails = [
  [point(-19.74, 0.016), point(-14.72, 0.016)],
  [point(-19.74, 17.31), point(-14.08, 17.31)],
  [point(-41.39, 22.62), point(-36.21, 22.76)],
  [point(-55.29, 22.44), point(-47.51, 22.62)],
]
const walls: NonNullable<PlacePlan['walls']> = rails.map((line, i) => ['field-' + i, line, 0.11, 1.285])
export default {
  homes: [...researchStationGround.keys()],
  bounds: [-2741, -2846, -2653, -2791],
  walls,
} satisfies PlacePlan
