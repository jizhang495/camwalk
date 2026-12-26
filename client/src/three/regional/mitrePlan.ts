import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { axes } from './quaysidePlan'
import { solidLine, type Solid } from './solidSpans'

// Plan of the covered way to Blackmoor Head Yard at the left end of the Mitre,
// and of the closed yard door beside 4 Portugal Place. The map draws the lane
// through the solid house. The photograph of 3 April 2023 shows the dark
// opening with its two lamps, and the 2022 lidar surface the open yard behind
// it. Nothing in this file draws anything, so that navigation can read it.
// https://www.geograph.org.uk/photo/7513190
export const mitreId = 'w191541100',
  rowId = 'w172399434'
const site = (id: string) => region.buildings.find((b) => b.id === id)
export const mitre = () => {
  const p = site(mitreId)?.points ?? []
  return axes(p[4], p[0])
}
/** The opening in metres along the front, and where the two side walls go. */
export const passage = { l: 0.35, r: 3.35, clear: 2.75, deep: 7.7 }
/** Left wall of the long rear range, where the yard opens beside it. */
export const yardWall: Vec2[] = [
  [1.7, 7.7],
  [1.5, 15.6],
  [0.2, 16],
]
/** Line of the right-hand wall inside the way, which bends towards the yard. */
export const wayWall: Vec2[] = [
  [passage.r, 0],
  [passage.r, 5.2],
  [1.7, 7.7],
]

export const mitreOpen = new Map<Feature, { solid: Vec2[][]; ceilings: Vec2[][]; walks: Vec2[][] }>()
const f = site(mitreId)
// A resurvey of the map leaves the building closed until this plan follows it.
if (f?.points.length === 5) {
  const p = f.points,
    { map } = mitre(),
    { l, r, deep } = passage
  mitreOpen.set(f, {
    solid: [
      [map([0, 0]), map([l, 0]), map([l, deep]), map([0, deep])],
      [map([r, 0]), p[0], p[1], p[2], p[3], ...[...yardWall].reverse().map(map), map(wayWall[1])],
    ],
    ceilings: [[map([l, 0]), map([r, 0]), map(wayWall[1]), map([1.7, deep]), map([l, deep])]],
    walks: [
      [map([1.85, -2]), map([1.75, 5])],
      [map([1.75, 5]), map([0.95, 8.4])],
      [map([0.95, 8.4]), map([-0.75, 11.5])],
      // On beside the rear range to the open yard, where the lane is under 3 m wide.
      [map([-0.75, 11.5]), [54.3, -552.1]],
      [
        [54.3, -552.1],
        [59.4, -555.2],
      ],
      [
        [59.4, -555.2],
        [65.6, -555.4],
      ],
    ],
  })
}

const q: Vec2[] =
  site(rowId)?.points ?? Array.from({ length: 10 }, (_, i): Vec2 => (i < 9 ? [58.8, -571.2] : [40.2, -557.9]))
/** Front of 1–3 Portugal Place, from the yard door at its left end. */
export const row = axes(q[8], q[9])
/** Joints in that front, in metres: the yard door, three houses and the corner house. */
export const joints = [1.95, 7.15, 12.3, 17.45, 23.85]
/** The map leaves a gap of a metre between the row and 20 Bridge Street, where the walls really meet. */
export const portugalSolids: Solid[] = solidLine(
  'portugal-gap',
  [row.map([22.87, 0.2]), row.map([23.85, 0.2])],
  0.4,
  9
)
