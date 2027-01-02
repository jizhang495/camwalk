import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Yard } from '../../yardPlan'

// Along segment 3 of w42222556 from Peterhouse Mews. Positive across
// points towards the terraces, on the south side of the road.
export const yaw = Math.atan2(-36.3, -60.3)
const road = frameAt([1931, -1670.6], yaw)
export const south = (along: number, across: number) => road(along, -across)
const firstRow = frameAt([1894, -1635.9], Math.atan2(-10.9, -17))
const trio = frameAt([1905.7, -1643.2], Math.atan2(-6.5, -10.4))
export const pairYaw = Math.atan2(-3.8, -7.6)
export const pair = frameAt([1926.6, -1654], pairYaw)
const yardYaw = Math.atan2(-2.7, -3.4)
const court = frameAt([1931.9, -1653.1], yardYaw)

// OSM n1490375659, 58.20 m from the start of the High Street way.
// The landing on the south is 6.31 m off the axis at the gutter.
export const crossing = 14.12
export const beacons = [south(crossing - 1.89, 6.656), south(crossing + 1.89, -3.296)]
export const lamp = south(35.58, 8.393)

// The passage beside No. 218 leads to a private yard. The short
// timber gate in the photograph is set well behind the pavement.
const gate = [south(20.819, 11.536), south(22.125, 11.536)]
export const yard: Yard = {
  // Parallel parking inside the measured kerb. Leave 27 m clear
  // between the end of the crossing and the first car.
  cars: [
    parked(south(45.26, 5.347), south(44, 5.347), 0, 0.854),
    parked(south(50.15, 5.322), south(51, 5.322), 2, 0.96),
  ],
  // The timber store and bins in the forecourt of 222 back up to
  // the blank return of 220. Keep the path on their left clear.
  sheds: [
    {
      at: court(3.333, 0.88),
      yaw: yardYaw,
      size: [1.074, 1.316, 1.312, 1.508],
      walls: 'matte:#594837',
      roof: 'slate:#504d45',
    },
  ],
  bins: [
    [...court(3.118, 2.082), yardYaw, '#405038'],
    [...court(3.079, 2.811), yardYaw, '#2f465a'],
  ],
  edges: [
    // The clipped divider runs between the adjoining paths of
    // 194 and 196. The other two hedges rise behind low walls.
    {
      kind: 'privet',
      line: [firstRow(16.16, 0.623), firstRow(16.16, 2.04)],
      height: 1.833,
      depth: 0.666,
      tint: '#8da369',
    },
    {
      kind: 'privet',
      line: [firstRow(9.586, 1.422), firstRow(11.967, 1.422)],
      height: 2.143,
      depth: 0.78,
      tint: '#83a05f',
    },
    {
      kind: 'privet',
      line: [trio(0.073, 1.228), trio(2.629, 1.228)],
      height: 1.937,
      depth: 0.665,
      tint: '#8caa65',
    },
    { kind: 'palings', line: [court(0, 4.158), court(1.805, 4.158)], height: 0.689, tint: '#6b4e3b' },
    { kind: 'board', line: gate, height: 1.845, tint: '#633631' },
    {
      kind: 'wall',
      line: [pair(5.752, 2.239), pair(8.453, 2.239)],
      height: 0.97,
      tint: 'gault:#ad9576',
      coping: 'stone:#bbab91',
    },
    {
      kind: 'leaves',
      line: [pair(6.417, 1.461), pair(7.987, 1.461)],
      height: 1.854,
      depth: 0.871,
      tint: '#809353',
    },
    {
      kind: 'wall',
      line: [pair(0.085, 2.305), pair(2.91, 2.305)],
      height: 0.697,
      tint: 'gault:#b6a07b',
      coping: 'gault:#b9a280',
    },
    {
      kind: 'leaves',
      line: [pair(0.359, 1.85), pair(2.481, 1.85)],
      height: 2.218,
      depth: 0.998,
      tint: '#66894d',
    },
  ],
}
const { walls, solids } = guards(yard)
export default {
  bounds: [1874, -1673, 1934, -1625],
  walls,
  solids: [
    ...solids,
    ['lamp', post(lamp, 0.17), 6.17],
    ['south', post(beacons[0]), 3.14],
    ['north', post(beacons[1]), 3.14],
  ],
} satisfies PlacePlan
