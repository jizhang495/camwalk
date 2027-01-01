import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// One eaves line from No. 177 to the kink in the new end house. Local Z
// increases towards the drive. The two present-day views show the division
// at the meter box, 0.56 m to the right of the mapped line on No. 78.
export const start: Vec2 = [1971, -2123.9]
export const yaw = Math.atan2(4.5, 4.9)
export const at = frameAt(start, yaw)
export const corner = 23.49
export const fold = Math.atan2(2.09, 5.26)
export const turn = frameAt(at(corner, 0), yaw + fold)
export const seam = 19.6
export const depth = 7.74

// The large openings face the drive, including the bay beyond the turn.
// Keep the front and both splays solid, with no path through a window.
export const frontBays = [4.738, 11.224, 15.365]
export const endBay = 3.583
export const bay = (x: number, wide: number, reach: number): Vec2[] => [
  [x - wide / 2, 0],
  [x - wide / 2 + 0.36, reach],
  [x + wide / 2 - 0.36, reach],
  [x + wide / 2, 0],
]
const rowBay = (i: number) => bay(frontBays[i], 2.36, 0.69).map(([u, v]) => at(u, v))
const ring = (corners: number, points: Vec2[]) => ({ corners, ring: points.flat() })
export const kendalCornerWalls = {
  w131105939: ring(4, [at(0, 0), ...rowBay(0), at(6.65, 0), at(6.65, -depth), at(0, -depth)]),
  w430102162: ring(6, [
    at(6.65, 0),
    ...rowBay(1),
    at(13.31, 0),
    at(13.31, -depth),
    at(10.28, -depth),
    at(10.28, -11.33),
    at(6.65, -11.33),
  ]),
  w430102629: ring(4, [
    at(13.31, 0),
    ...rowBay(2),
    at(seam, 0),
    at(seam, -depth),
    at(19.02, -depth),
    at(19.02, -10.06),
    at(13.31, -10.06),
  ]),
  w1546989162: ring(6, [
    at(seam, 0),
    at(corner, 0),
    ...bay(endBay, 2.16, 0.61).map(([u, v]) => turn(u, v)),
    turn(5.66, 0),
    turn(5.66, -depth),
    turn(depth * Math.tan(fold / 2), -depth),
    at(seam, -depth),
  ]),
}

// Two-tone herringbone apron and a narrow strip of planting below the old
// bay. The broad opening between the paling and the board fence stays clear.
export const yard: Yard = {
  paving: [
    {
      ring: [at(13.31, -0.03), turn(7.25, 0), turn(7.25, 5.24), at(21.3, 6.04), at(13.34, 10.51)],
      finish: 'herringbone:#dc9174',
      y: -0.017,
    },
    {
      ring: [turn(5.62, 0), turn(7.25, 0), turn(7.25, -7.81), turn(5.62, -7.81)],
      finish: 'herringbone:#d89578',
      y: -0.016,
    },
    {
      ring: [at(13.25, 0), at(17.54, 0), at(17.45, 1.941), at(13.245, 2.02)],
      finish: 'grass:#676339',
      y: -0.01,
    },
    { ring: [at(0, 0), at(3.16, 0), at(2.83, 4.44), at(0, 3.59)], finish: 'aggregate:#a69880', y: -0.014 },
    { ring: [at(6.67, 0), at(9.46, 0), at(9.27, 5.55), at(6.8, 5.29)], finish: 'aggregate:#9f9787', y: -0.013 },
  ],
  edges: [
    { kind: 'board', line: [at(13.32, 0.04), at(13.28, 5.16)], height: 1.323, tint: '#926342' },
    { kind: 'board', line: [turn(7.1, -7.3), turn(7.1, 3.86)], height: 1.25, tint: '#453b37' },
    { kind: 'palings', line: [turn(4.31, 3.86), turn(7.1, 3.86)], height: 0.92, tint: '#cda976' },
    {
      kind: 'privet',
      // Turn inside the back of the pavement at the tightest part of the bend.
      line: [at(13.05, 7.86), at(13.01, 10.34), at(9.81, 9)],
      height: 1.13,
      depth: 0.56,
      tint: '#668141',
    },
    {
      kind: 'privet',
      line: [at(3.34, 4.03), at(6.23, 4.43), at(6.34, 0.42)],
      height: 1.12,
      depth: 0.68,
      tint: '#607e39',
    },
    { kind: 'board', line: [at(13.31, -10.1), at(13.26, -15.78)], height: 1.72, tint: '#785c43' },
    { kind: 'board', line: [at(19.02, -10.09), at(18.93, -15.3)], height: 1.775, tint: '#6a5445' },
  ],
  shrubs: [
    [...at(12.94, 1.43), 1.83, '#647f2d'],
    [...at(13.09, 2.39), 2.69, '#61853a'],
    [...at(13.52, 1.85), 1.659, '#537626'],
    [...at(13.79, 1.25), 0.827, '#3e5824'],
    [...at(14.75, 1.556), 0.59, '#668143'],
    [...at(15.19, 1.36), 0.643, '#697344'],
    [...at(15.71, 1.523), 0.511, '#889850'],
    [...at(16.144, 1.687), 0.452, '#93915c'],
    [...at(16.39, 1.144), 0.714, '#50662a'],
    [...at(16.92, 1.63), 0.392, '#74894b'],
    [...at(17.157, 1.252), 0.51, '#667732'],
    [...at(4.27, 2.23), 0.81, '#597939'],
    [...at(10.57, 2.39), 1.17, '#7e8343'],
  ],
  bins: [[...at(12.73, 4.31), yaw, '#437c4c']],
}
export default {
  homes: Object.keys(kendalCornerWalls),
  bounds: [1969, -2150, 1997, -2121],
  ...guards(yard),
} satisfies PlacePlan
