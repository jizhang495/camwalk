import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { panel as sheet, windowGlass } from '../wallPanel'
import { jerwoodLaneGable } from './jerwoodLaneGable'
import type { BuildingDetail } from './types'

// Trinity Hall, Jerwood Library. The 2016 appraisal shows the stepped river
// bays on p. 4, their lower lights on p. 2 and names brick, limed oak and tile
// on p. 5. Pitches, depths and the court return are estimates.
// https://www.greatercambridgeplanning.org/media/k14fr2v5/garret-hostel-lane.pdf#page=4
// https://www.cambridge2000.com/cambridge2000/html/0007/P7211825.html
const brick = 'brick:#ecb995'
const tiles = 'slate:#b4977a'
const oak = '#bdb3a1'
const panel = '#8d8578'
const glass = 'glass:#536d70'
const lead = 'metal:#454440'
const spring = 6.38
type Point = [number, number, number]

function lights(k: Kit, x: number, y: number, z: number, w: number, h: number, count: number) {
  k.box(x, y, z, w, h, 0.09, 'glass:#435156')
  for (let i = 0; i <= count; i++) k.box(x + w * (i / count - 0.5), y, z + 0.052, 0.092, h, 0.092, oak)
  for (const side of [-1, 1]) k.box(x, y + (side * h) / 2, z + 0.03, w + 0.11, 0.092, 0.153, oak)
}

// Six lights across each oriel. Carry the posts from the boarded apron
// into the triangular head, clipping both transoms to the unequal pitches.
function bay(k: Kit, left: Point, peak: Point, right: Point) {
  const [a, , z] = left
  const [ridge, top] = peak
  const b = right[0]
  const w = b - a
  const mid = (a + b) / 2
  const rise = top - spring
  const cut = (x: number, y: number) => x + ((ridge - x) * (y - spring)) / rise
  lights(k, mid, 1.78, 0.028, w - 1.05, 1.26, 5)
  k.box(mid, 4.82, z / 2 - 0.042, w, 3.13, z + 0.054, panel)
  k.box(mid, 3.237, z / 2, w + 0.036, 0.11, z + 0.164, lead)
  k.box(mid, 5.19, z, w - 0.04, 2.19, 0.068, glass)
  const l: Point = [cut(a, 7.8), 7.8, z]
  const r: Point = [cut(b, 7.8), 7.8, z]
  k.tri(left, right, r, panel)
  k.tri(left, r, l, panel)
  k.tri(l, r, peak, glass)
  for (let i = 0; i <= 6; i++) {
    const x = a + (w * i) / 6
    const y = top - (rise * Math.abs(x - ridge)) / (x < ridge ? ridge - a : b - ridge)
    k.box(x, (3.3 + y) / 2, z + 0.047, 0.112, y - 3.3, 0.145, oak)
  }
  k.box(ridge, (9.24 + top) / 2, z + 0.047, 0.103, top - 9.24, 0.145, oak)
  for (const y of [4.09, 4.72, spring, 7.8, 9.24]) {
    const l = y <= spring ? a : cut(a, y)
    const r = y <= spring ? b : cut(b, y)
    k.box((l + r) / 2, y, z + 0.058, r - l + 0.054, 0.108, 0.14, oak)
  }
  for (const end of [a, b]) {
    const x = (end + ridge) / 2
    const y = (spring + top) / 2
    const run = ridge - end
    const slope = Math.atan2(rise, run)
    const span = Math.hypot(run, rise)
    k.box(x, y, z + 0.052, span + 0.15, 0.208, 0.324, oak, 0, 0, slope)
    k.box(x, y + 0.147, z + 0.074, span + 0.21, 0.141, 0.432, lead, 0, 0, slope)
  }
}

// A boarded band crosses the lights and turns onto the short glazed
// cheek. The two groups meet under the small lean-to on the river side.
function lowerLights(k: Kit, w: number, panes: number) {
  const frame = '#c9c4b9'
  windowGlass(k, w / 2, 3.493, 0, w, 3.646, 6, true, 'glass:#35576a')
  const step = (3.687 - 2.591) / 4
  for (let i = 0; i < 4; i++)
    sheet(k, w / 2, 2.591 + (i + 0.5) * step, 0.026, w, step - 0.011, i % 2 ? '#aca9a2' : '#bdb9b0')
  for (let i = 0; i <= panes; i++) k.box((i * w) / panes, 3.493, 0.063, 0.071, 3.646, 0.122, frame)
  for (const y of [1.695, 2.591, 3.687, 4.115, 5.316]) k.box(w / 2, y, 0.065, w, 0.076, 0.127, frame)
}

// Sutton's bridge view resolves three narrow lights before the projecting
// return. The span and the obscured uprights beyond it are estimates.
// https://www.geograph.org.uk/photo/6451161
function bridgeBay(k: Kit, left: Point, peak: Point, right: Point, projection: number) {
  const [a, foot, z] = left,
    [ridge, top] = peak,
    [b, far] = right
  const start = a + 0.389,
    joint = start + 0.882,
    depth = projection - z
  const grey = '#ccc6ba',
    darkGlass = 'glass:#315369'
  k.box((a + start) / 2, 2.65, z / 2, start - a, 5.57, z + 0.065, brick)
  for (const x of [1.273, 1.908]) {
    k.box(x, 0.474, 0.037, 0.366, 0.922, 0.112, '#282924')
    windowGlass(k, x, 0.478, 0.102, 0.288, 0.854, 5, true, darkGlass)
  }

  for (const [l, r, d] of [
    [start, joint, z],
    [joint, b, projection],
  ]) {
    const mid = (l + r) / 2
    k.box(mid, 3.493, d / 2 - 0.038, r - l, 3.646, d + 0.049, '#444341')
    k.box(mid, 1.626, d / 2, r - l, 0.125, d + 0.18, lead)
    k.at(l, 0, d, 0, () => lowerLights(k, r - l, 3))
  }
  k.at(joint - 0.012, 0, z, -Math.PI / 2, () => lowerLights(k, depth, 2))
  const run = b - joint
  const rise = 6.257 - 5.316
  k.box(
    (b + joint) / 2,
    5.316 + rise / 2,
    z + depth / 2,
    run + 0.13,
    0.105,
    Math.hypot(depth, rise) + 0.18,
    tiles,
    Math.atan2(rise, depth)
  )
  k.tri([joint, 5.316, z], [joint, 5.316, projection], [joint, 6.257, z], panel)
  k.tri([b, 5.316, z], [b, 6.257, z], [b, 5.316, projection], panel)
  k.box((b + joint) / 2, 5.264, projection + 0.07, run + 0.175, 0.092, 0.15, lead)

  const cut = (end: number, sill: number, y: number) =>
    end + ((ridge - end) * Math.max(0, y - sill)) / (top - sill)
  const extent = (y: number) => [Math.max(start, cut(a, foot, y)), cut(b, far, y)]
  sheet(k, (start + b) / 2, (foot + 5.316) / 2, z, b - start, foot - 5.316, panel)
  const base: Point = [b, foot, z]
  k.tri(left, base, peak, darkGlass)
  k.tri(base, right, peak, darkGlass)
  const step = rise / 4
  for (let i = 0; i < 4; i++) {
    const y = 5.316 + i * step
    const l = extent(y + step)[0]
    const board = i % 2 ? '#aca9a2' : '#bdb9b0'
    sheet(k, (l + joint) / 2, y + step / 2, z + 0.026, joint - l, step - 0.011, board)
  }
  for (const x of [start, start + 0.294, start + 0.588, joint, joint + run / 3, joint + (2 * run) / 3, b]) {
    const y =
      x < ridge ? foot + ((x - a) * (top - foot)) / (ridge - a) : far + ((b - x) * (top - far)) / (b - ridge)
    const sill = x > joint ? 6.257 : 5.316
    k.box(x, (sill + y) / 2, z + 0.064, 0.074, y - sill, 0.132, grey)
  }
  for (const y of [6.257, 7.991, 9.287]) {
    const [l, r] = extent(y)
    k.box((l + r) / 2, y, z + 0.066, r - l, 0.084, 0.127, grey)
  }
  for (const [x, y] of [left, right]) {
    const slope = Math.atan2(top - y, ridge - x)
    const length = Math.hypot(ridge - x, top - y)
    k.box((x + ridge) / 2, (y + top) / 2, z + 0.041, length + 0.134, 0.199, 0.209, grey, 0, 0, slope)
    k.box((x + ridge) / 2, (y + top) / 2 + 0.14, z + 0.073, length + 0.17, 0.123, 0.35, lead, 0, 0, slope)
  }
}

export default {
  id: 'w165737327',
  name: 'Trinity Hall · Jerwood Library',
  view: [-239.82, -207.33, -228.5, -210.91, 5.1],
  wall: brick,
  roof: tiles,
  // Let the ordinary five walls keep their terrain footings. Close them
  // at the valleys and carry the roof up to the surveyed 13.3 m ridge.
  eaves: spring,
  roofRise: 0,
  facade: () => true,
  extra(k, { points: [court, south, north, lane, step] }) {
    const yaw = yawOf(north, south)
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw)
    // X runs down the river wall from the bridge. Positive Z is over the Cam.
    function corner([x, z]: Vec2, h: number): Point {
      const u = x - north[0],
        v = z - north[1]
      return [u * cos - v * sin, h, u * sin + v * cos]
    }
    k.at(north[0], 0, north[1], yaw, () => {
      // a through e follow the original ring, starting at the court.
      const a = corner(court, 10.38),
        b = corner(south, spring)
      const c = corner(north, spring),
        d = corner(lane, 10.38),
        e = corner(step, 10.38)
      function along(p: Point, q: Point, t: number, y: number): Point {
        return [p[0] + (q[0] - p[0]) * t, y, p[2] + (q[2] - p[2]) * t]
      }
      const laneRidge = along(d, c, 0.46, 13.3),
        laneEave = along(d, c, 0.83, d[1])
      const courtRidge = along(b, a, 0.72, 13.3),
        courtEave = along(b, a, 0.36, a[1])
      const near: Point = [0.75, 5.43, 0.54],
        far: Point = [b[0], spring, 1.17]
      const first: Point = [3.94, 10.89, near[2]],
        second: Point = [8.68, 11.37, far[2]]
      const inner: Point = [4.81, spring, near[2]],
        outer: Point = [4.81, spring, far[2]]
      const firstBack: Point = [3.18, 11.25, -3.51],
        secondBack: Point = [6.71, 11.37, -3.32]
      const valley: Point = [4.81, 8.32, -3.12]
      // Fold the two roof planes into a valley at the end of the lane
      // clerestory. A straight span to the river peak conceals the flue.
      const bridgeValley: Point = [1.91, 8.77, -1.07]
      const heel: Point = [0.102, near[1], 0.016]
      bridgeBay(k, near, first, inner, outer[2])
      // The slate returns to a level gutter, with a pipe in the shadow
      // between the oriel's brick cheek and the bridge-facing pier.
      const dx = near[0] - heel[0],
        dz = near[2] - heel[2]
      const run = Math.hypot(dx, dz)
      k.at(heel[0], 0, heel[2], Math.atan2(-dz, dx), () => {
        k.box(run / 2, 2.65, -0.13, run, 5.56, 0.26, brick)
        k.box(run / 2, near[1] - 0.044, 0.024, run + 0.066, 0.108, 0.142, lead)
        k.cyl(0.36, 2.672, 0.062, 0.044, 0.044, 5.361, 'metal:#39332f', 8)
        for (const y of [1.155, 2.861, 4.564]) k.box(0.36, y, 0.05, 0.138, 0.045, 0.145, lead)
      })
      bay(k, outer, second, far)

      // The right-hand bay turns the corner above the brickwork.
      k.at(b[0], 0, 0, Math.PI / 2, () => {
        lights(k, -0.56, 5.19, 0.036, 1.05, 2.19, 2)
        k.box(-0.56, 4.72, 0.09, 1.09, 0.108, 0.122, oak)
      })

      // The tiled courses follow each ridge. Use local coordinates for
      // continuous UVs over adjoining triangles, even on near-vertical faces.
      function pitch(u: (point: Point) => number, faces: [Point, Point, Point][]) {
        for (const face of faces)
          k.tri(
            ...face,
            tiles,
            face.map((point) => [u(point), point[1]])
          )
      }
      pitch(
        ([x, , z]) => 0.89 * x - 0.46 * z,
        [
          [d, laneRidge, e],
          [e, laneRidge, courtRidge],
          [e, courtRidge, a],
          [laneEave, firstBack, laneRidge],
          [laneRidge, firstBack, courtRidge],
          [firstBack, valley, courtRidge],
          [valley, secondBack, courtRidge],
          [secondBack, courtEave, courtRidge],
        ]
      )
      pitch(
        (point) => point[2],
        [
          [near, first, bridgeValley],
          [first, firstBack, bridgeValley],
          [firstBack, laneEave, bridgeValley],
          [laneEave, c, bridgeValley],
          [first, inner, firstBack],
          [inner, valley, firstBack],
          [inner, outer, valley],
          [outer, second, valley],
          [second, secondBack, valley],
          [second, far, b],
          [second, b, secondBack],
          [secondBack, b, courtEave],
        ]
      )
      // This return faces across the river, so measure the courses along
      // the eave. Keep the slate phase at the valley shared with the slope.
      pitch(
        ([x]) => x - bridgeValley[0] + bridgeValley[2],
        [
          [c, heel, bridgeValley],
          [heel, near, bridgeValley],
        ]
      )

      // The short masonry step turns onto Thornton's party wall. Complete
      // the upper walls to the same vertices as the roof above them.
      for (const line of [
        [d, laneRidge, laneEave, c],
        [b, courtEave, courtRidge, a],
        [a, e, d],
      ]) {
        let u = 0
        for (let i = 1; i < line.length; i++) {
          const x = line[i - 1],
            y = line[i]
          const lo: Point = [x[0], spring, x[2]],
            hi: Point = [y[0], spring, y[2]]
          const end = u + Math.hypot(y[0] - x[0], y[2] - x[2])
          if (x[1] > spring)
            k.tri(lo, y, x, brick, [
              [u, spring],
              [end, y[1]],
              [u, x[1]],
            ])
          if (y[1] > spring)
            k.tri(lo, hi, y, brick, [
              [u, spring],
              [end, spring],
              [end, y[1]],
            ])
          u = end
        }
      }
      // The flue stands behind the river gables. Sutton's bridge view
      // picks out its four raised corners and stepped head against the sky.
      k.at(2.85, 0, -5.54, 0, () => {
        const stack = 'brick:#f7d6ae',
          corners = 'brick:#ffe3be'
        k.box(0, 13.16, 0, 1.29, 3.95, 1.04, stack)
        for (const sign of [-1, 1]) {
          k.box(0.489 * sign, 13.56, 0, 0.151, 3.19, 1.253, corners)
          k.box(0, 13.56, 0.363 * sign, 1.482, 3.19, 0.151, corners)
        }
        for (const y of [14.147, 14.35, 14.61])
          k.box(0, y, 0, 1.527, 0.076, 1.298, y === 14.147 ? brick : corners)
        k.box(0, 14.858, 0, 1.39, 0.37, 1.134, stack)
        k.box(0, 15.11, 0, 1.47, 0.17, 1.19, 'stone:#ac9474')
      })
    })
    k.at(lane[0], 0, lane[1], yawOf(lane, north), () => {
      // The low lights sit behind the bridge rail.
      lights(k, 1.96, 1.78, 0.03, 3.33, 1.26, 5)
      jerwoodLaneGable(k, Math.hypot(north[0] - lane[0], north[1] - lane[1]), brick, tiles)
    })
    k.at(south[0], 0, south[1], yawOf(south, court), () => {
      for (const x of [2.22, 7.85]) {
        lights(k, x, 1.78, 0.033, 3.45, 1.26, 4)
        lights(k, x, 5.19, 0.033, 3.45, 2.19, 4)
      }
      lights(k, 7.85, 8.52, 0.033, 3.45, 1.44, 4)
    })
  },
} satisfies BuildingDetail
