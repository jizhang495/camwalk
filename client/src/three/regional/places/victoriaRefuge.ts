import { terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { raisedFootway } from '../footways'
import { signalPost } from '../coleridgeRoadParts'
import { pedestrianControl } from '../crossingSignals'
import { bollard, cycle } from '../madingleyFurniture'
import { blisters, crossing } from '../madingleyRoad'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { strip } from '../ruralParts'
import { at, keepLeft, posts, yaw } from './plans/victoriaRefuge'

// Victoria Road between the Histon Road fork and the Huntingdon Road
// signals. The two right-hand footways overlap, with pieces of two more
// crossing their ends. Make one refuge around the three mapped paths.
// The September 2011 Transport Assessment proposed widening the island.
// https://eddington-cambridge.co.uk/wp-content/uploads/o1_8_1_assessment_and_figures.pdf#page=171
// Dark surface, pink blister paving, pale nose, yellow-backed bollard,
// three island signals and red cycle box seen from 52.2140787, 0.1108504 facing
// south-west in October 2024. Positions and dimensions are estimates.
const asphalt = 'asphalt:#c6c1b7'
const road = -0.009
const edge = 'portland:#bdb9af'
const tactile = 'tactile:#cb8175'

// Along the crossing, then the inner edges of the two mapped carriageways.
// The last three numbers give heights at the kerbs and the crown in mm.
// Fit the walking surface over both ramps and round the two noses at grade.
type Row = [s: number, left: number, right: number, west: number, top: number, east: number]
const rows: Row[] = [
  [-2.15, 0.58, 1.04, 18, 18, 18],
  [-2.0, 0.16, 1.5, 18, 18, 18],
  [-1.55, -0.23, 1.92, 18, 18, 18],
  [-1.02, -0.46, 2.14, 18, 18, 18],
  [-0.55, -0.536, 2.195, 18, 18, 18],
  [-0.3, -0.54, 2.213, 7, 7, 7],
  [0.45, -0.561, 2.27, 7, 7, 7],
  [0.95, -0.574, 2.308, 12, 26, 7],
  [1.55, -0.591, 2.354, 31, 58, 14],
  [2.17, -0.608, 2.401, 31, 62, 31],
  [4.998, -0.685, 2.064, 31, 62, 31],
  [6.526, -0.727, 1.675, 31, 64, 31],
  [7, -0.709, 1.554, 29, 58, 28],
  [7.5, -0.69, 1.427, 15, 27, 12],
  [8, -0.671, 1.3, 7, 7, 7],
  [8.5, -0.652, 1.172, 14, 14, 14],
  [8.94, -0.54, 1.02, 16, 16, 16],
  [9.26, -0.27, 0.73, 16, 16, 16],
  [9.4, 0.01, 0.45, 16, 16, 16],
]
type Point = [number, number, number]
function point(s: number, r: number, y: number): Point {
  const [x, z] = at(s, r)
  return [x, y, z]
}
function refuge(k: Kit) {
  // The lane edges converge beyond the rounded north end. Tuck this
  // narrow triangle just under the adjoining asphalt.
  k.tri(point(8.5, -0.652, -0.012), point(8.5, 1.172, -0.012), point(14.542, -0.365, -0.012), asphalt)
  k.tri(point(8.5, -0.652, -0.012), point(14.542, -0.365, -0.012), point(14.81, -0.415, -0.012), asphalt)
  const wall = (a: Point, b: Point) =>
    k.groundWall(a, [a[0], -0.04, a[2]], [b[0], -0.04, b[2]], b, 'stone:#8d887c')
  // Last 70 cm of each crossing are tactile. Split the surface along the
  // crown so that neither walk carries a second layer of paving.
  function course([s, l, r, w, h, e]: Row, west: boolean, east: boolean) {
    const mid = (l + r) / 2
    const rim = (a: number, b: number, y: number) => point(s, a + b, (y + ((h - y) * b) / (mid - a)) * 0.001)
    return [
      point(s, l, w * 0.001),
      rim(l, 0.14, w),
      rim(l, west ? 0.84 : 0.18, w),
      point(s, mid, h * 0.001),
      rim(r, east ? -0.84 : -0.18, e),
      rim(r, -0.14, e),
      point(s, r, e * 0.001),
    ]
  }
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i - 1],
      next = rows[i],
      s = row[0]
    const west = s >= 4.998 && s < 7.5,
      east = s >= -0.3 && s < 2.17
    const a = course(row, west, east),
      b = course(next, west, east)
    const finish = s < -0.55 ? 'pavers:#c1baae' : 'asphalt:#8d8a86'
    const materials = [edge, west ? tactile : finish, finish, finish, east ? tactile : finish, edge]
    for (const [j, tint] of materials.entries()) {
      k.tri(a[j], a[j + 1], b[j + 1], tint)
      k.tri(a[j], b[j + 1], b[j], tint)
    }
    wall(b[0], a[0])
    wall(a[6], b[6])
    if (i === 1) wall(a[0], a[6])
    if (i === rows.length - 1) wall(b[6], b[0])
  }
}

// The two outer lips face different directions. The pavement on the
// north corner turns away just beyond the signal. Both lines of studs
// carry on to the tactile pads moulded into the island above.
// https://www.youtube.com/watch?v=cHiWlnAOqF8&t=76s
function approaches(k: Kit) {
  crossing(k, at(0.84, 2.32), at(3.65, 10.27))
  crossing(k, at(6.1, -0.74), at(7.04, -8.74))
  blisters(k, at(2.43, 10.96), at(4.87, 10.1), 0.89)
  blisters(k, at(5.82, -8.89), at(8.26, -8.93), -0.89)
}

export default {
  ribbon(k, f, i, section) {
    streetParking(k, f.id, i)
    const { half, d, point } = section
    const inbound = f.id === 'w136023194'
    if (inbound && i === 2) {
      // Stop lines before the staggered crossing of the southbound lanes.
      const a = 1 - 5 / d,
        b = 1 - 0.45 / d
      strip(k, section, -half, half, asphalt, road, 0, a)
      strip(k, section, -half, half, 'asphalt:#ae7c72', road, a, b)
      strip(k, section, -half, half, asphalt, road, b)
      for (const t of [a, b])
        strip(k, section, 0.16 - half, half - 0.16, 'marking:#dfddd3', -0.003, t - 0.11 / d, t + 0.11 / d)
      const [x, , z] = point((a + b) / 2, 0, 0)
      cycle(k, x, z, yawOf(f.points[i], f.points[i + 1]) - Math.PI / 2)
    } else strip(k, section, -half, half, asphalt, road)
    // The central sides end at the refuge. Keep the outer walks and the
    // ordinary inner paving beyond the fork.
    if (f.id !== 'w36885222') raisedFootway(f, i, -1, section, k)
    if (f.id === 'w36885222' || (f.id === 'w136023185' && i === 1) || (inbound && i < 2))
      raisedFootway(f, i, 1, section, k)
  },
  *paint(k) {
    terrain(k, () => {
      refuge(k)
      approaches(k)
    })
    yield
    terrain(k, () => {
      bollard(k, ...keepLeft[0], yaw - Math.PI / 2, true)
      bollard(k, ...keepLeft[1], yaw + Math.PI / 2, true)
    })
    const inbound = yaw + Math.PI / 2
    const outbound = yaw - Math.PI / 2
    signalPost(k, posts[0], [outbound], 'left', 'stop')
    for (const i of [1, 3]) signalPost(k, posts[i], [inbound], 'stop')
    for (const i of [2, 4]) signalPost(k, posts[i], [outbound], 'go')
    yield
    pedestrianControl(k, posts[0], inbound)
    pedestrianControl(k, posts[1], outbound)
    pedestrianControl(k, posts[3], outbound)
    pedestrianControl(k, posts[2], outbound)
    pedestrianControl(k, posts[4], outbound)
    yield
  },
} satisfies Place
