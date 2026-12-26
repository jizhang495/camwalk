import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, face, panel, type Point } from '../regional/homeFinish'
import { length, yawOf } from '../roadPlan'
import { courtWall, gardens, type CourtWall } from './pymCourtJoinery'
import type { BuildingDetail } from './types'

// North end of the railway range. eb7's aerial (image 9) and the three
// October 2023 window maps show a lower fourth-storey hip against the
// five-storey stair wing, narrow white panels and through drives.
// https://www.greatercambridgeplanning.org/media/1lql15qj/cd231-daylight-and-sunlight-report.pdf#page=24
// https://www.greatercambridgeplanning.org/media/1lql15qj/cd231-daylight-and-sunlight-report.pdf#page=95
const eaves = 14.66,
  ridge = 17.8,
  north = 11.71
const gutter = 'enamel:#3e3d39'
const tile = coat('concrete:#66584e')
const crest = '#5b4d44'
const upper = [2.99, 5.91, 8.83, 11.75]
const below = upper.slice(0, 3)

function hips(k: Kit, { points: p }: Feature, q: Vec2) {
  // Along the straight back wall, then in towards the projecting stair.
  const yaw = yawOf(p[6], p[7])
  const point = (u: number, d: number): Vec2 => [
    p[6][0] + u * Math.cos(yaw) - d * Math.sin(yaw),
    p[6][1] - u * Math.sin(yaw) - d * Math.cos(yaw),
  ]
  const elbow = point(15.58, 5.3),
    end = point(27.41, 5.57),
    stair = point(15.54, 11.26)
  const cap = point(5.13, 5.19)
  function slope(a: Vec2, b: Vec2, l: Vec2, r: Vec2, low = eaves, high = ridge) {
    const yaw = yawOf(a, b)
    const uv = ([x, z]: Vec2): Vec2 => [
      (x - a[0]) * Math.cos(yaw) - (z - a[1]) * Math.sin(yaw),
      Math.hypot(high - low, (x - a[0]) * Math.sin(yaw) + (z - a[1]) * Math.cos(yaw)),
    ]
    const corners: Point[] = [
      [a[0], low, a[1]],
      [b[0], low, b[1]],
      [r[0], high, r[1]],
    ]
    const coords: Vec2[] = [[0, 0], [length(a, b), 0], uv(r)]
    if (l !== r) {
      corners.push([l[0], high, l[1]])
      coords.push(uv(l))
    }
    face(k, corners, tile, coords)
    k.rod(a[0], low, a[1], l[0], high, l[1], 0.072, crest, 5)
  }
  slope(p[0], p[1], end, elbow)
  slope(p[1], p[2], elbow, stair)
  slope(p[2], p[3], stair, stair)
  slope(p[3], p[4], stair, elbow)
  slope(p[4], q, elbow, elbow)
  slope(q, p[7], elbow, end)
  slope(p[7], p[0], end, end)
  for (const r of [stair, end]) k.rod(elbow[0], ridge, elbow[1], r[0], ridge, r[1], 0.099, crest, 6)
  const short = [p[4], p[5], p[6], q]
  short.forEach((a, i) => slope(a, short[(i + 1) % 4], cap, cap, north, 14.07))
  k.at(p[4][0], 0, p[4][1], yawOf(p[4], q), () => panel(k, 0, length(p[4], q), north, eaves, 0, gardens.wall))
  k.at(stair[0], ridge, stair[1], yaw, () => {
    k.box(0, 0, -0.14, 1.9, 1.68, 1.75, '#c5c3b7')
    k.box(0, 0.86, -0.14, 2.12, 0.12, 1.93, 'metal:#696d6b')
  })
}

function street({ light, door, render, shutter, w, grade }: CourtWall, i: number) {
  if (i === 0) {
    // Both faces of w1391849874 share the drive axis. The collision
    // footprint is solid, so keep a visible closure on each side.
    shutter(7.596, 3.87, 2.59, true)
    render(2.26, 5.24, 3.03)
    light(1.32, 0.86, 1.32, 1.53, 2)
    light(3.84, 0.86, 1.63, 1.53, 2)
    light(10.57, 0.81, 1.22, 1.58, 2)
    for (const y of upper) {
      light(1.32, y + 0.8, 1.28, 1.53, 2)
      light(3.84, y + 0.24, 1.71, 2.08, 2, 'rail')
      light(8.17, y + 0.39, 1.68, 1.97, 2)
      light(10.57, y + 0.89, 0.9, 1.41)
    }
  }
  if (i === 1 || i === 3) {
    const x = i === 1 ? 1.22 : w - 1.36
    const y = i === 1 ? w - 1.56 : 1.58
    render(y - 1.34, y + 1.34)
    light(x, 0.94, 0.84, 1.37)
    light(y, 0.81, 1.54, 1.54, 2)
    for (const floor of upper) {
      light(x, floor + 0.91, 0.86, 1.39)
      light(y, floor + 0.21, 1.57, 2.13, 2, 'rail')
    }
  }
  if (i === 2) {
    render(3.74, 7.34, 2.74)
    door(w / 2, 1.93)
    for (const x of [1.95, w - 1.95]) {
      light(x, grade(x) + 0.82, 1.91, 1.54, 3)
      for (const y of upper) light(x, y + 0.21, 1.78, 2.11, 2, 'rail')
    }
    for (const y of upper) light(w / 2, y + 0.47, 1.97, 1.8, 3)
  }
  if (i === 4) {
    render(3.29, 6.39)
    light(1.59, 0.93, 1.14, 1.38, 2)
    light(4.85, 0.76, 1.92, 1.57, 3)
    light(8.23, 0.81, 1.45, 1.52, 2)
    for (const y of below) {
      light(1.59, y + 0.94, 1.06, 1.34)
      light(4.85, y + 0.17, 1.83, 2.14, 2, 'rail')
      light(8.23, y + 0.76, 1.59, 1.54, 2)
    }
  }
}

// The lower and taller parts have different numbers of lights at the
// back. A single-storey course continues through the stepped corner.
function back({ light, door, render, shutter }: CourtWall, low: boolean, offset: number) {
  if (low) {
    render(7.48, 9.94, 2.96)
    light(1.85, 0.98, 0.95, 1.36)
    door(5.72, 1.23, true)
    door(8.63, 1.34, true)
    for (const y of below) {
      light(1.85, y + 0.93, 0.98, 1.33)
      light(8.63, y + 0.93, 0.91, 1.33)
    }
  } else {
    render(3.39, 5.73, 2.96)
    light(4.51, 1.13, 0.84, 1.2)
    door(7.15, 1.19, true)
    light(11.62, 1.12, 0.95, 1.23)
    shutter(25.869 - offset, 3.87, 2.57, true)
    light(19.72, 1.27, 1.02, 1.18)
    for (const y of upper) {
      light(4.51, y + 0.89, 0.91, 1.36)
      light(9.44, y + 0.93, 0.88, 1.32)
      light(13.01, y + 0.93, 0.88, 1.32)
      light(19.72, y + 0.87, 1, 1.39)
    }
  }
}

export default {
  id: 'w129783975',
  name: 'Hampden Gardens railway wing',
  view: [2037.8, -149.2, 2017.55, -144.52, 7.52],
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const offset = 10.19,
      t = offset / length(p[6], p[7])
    const q: Vec2 = [p[6][0] + (p[7][0] - p[6][0]) * t, p[6][1] + (p[7][1] - p[6][1]) * t]
    hips(k, site, q)
    function wall(a: Vec2, b: Vec2, edge: number, low = false) {
      const h = low ? north : eaves
      courtWall(k, site, a, b, h, gardens, (side) => {
        if (edge === 7) return // party wall to w129783972
        if (edge === 6) back(side, low, offset)
        else if (edge !== 5) street(side, edge)
        const { w, grade } = side
        k.box(w / 2, h - 0.053, 0.103, w + 0.056, 0.145, 0.41, '#e1dcd2')
        k.box(w / 2, h - 0.023, 0.318, w + 0.12, 0.097, 0.114, gutter)
        // The service yard rises above the green. Leave the higher gate head clear.
        if (edge !== 6 || low) k.box(w / 2, 2.898, 0.016, w, 0.105, 0.074, 'stock:#f0e4c6')
        if (edge !== 1 && edge !== 3) {
          const u = edge === 6 ? w - 0.26 : 0.25
          const bottom = grade(u) - 0.07
          k.cyl(u, (bottom + h) / 2 - 0.06, 0.069, 0.048, 0.048, h - bottom - 0.12, gutter, 6)
        }
      })
    }
    for (let i = 0; i < 6; i++) wall(p[i], p[i + 1], i, i === 4 || i === 5)
    wall(p[6], q, 6, true)
    wall(q, p[7], 6)
    wall(p[7], p[0], 7)
    return true
  },
} satisfies BuildingDetail
