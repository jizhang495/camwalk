import type { Vec2 } from '../../geo'
import { xStaircaseFront } from '../EastFrontages'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { face, slope } from '../regional/barnabasChurch'
import { sheet, type P3 } from '../regional/placeParts'
import { yawOf } from '../roadPlan'
import type { BuildingDetail } from './types'

// Christ's College X staircase, 32 Hobson Street. South gable and drive,
// John Sutton, 3 July 2023. https://www.geograph.org.uk/photo/7530116
// The EA 1 m returns distinguish the high street range, a second ridge
// across the back and a low single-storey wing along the service court.
// Preserve all seven corners. Widths of steps in the roof are estimates.
const wall = 'render:#d6d2cb',
  brick = 'brick:#cee8fa:#a59484:0.93',
  tiles = 'agedClay:#584f49',
  lead = 'metal:#777476',
  white = 'enamel:#d4ccbc',
  iron = 'enamel:#363435'
const eaves = 7.08,
  ridge = 9.67,
  peak = 1.76,
  gable = 5.12,
  back = 6.4,
  step = 6.26,
  shoulder = 4.32,
  low = 2.71,
  high = 3.84

const at = ([x, z]: Vec2, y: number): P3 => [x, y, z]
const mid = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => [(x + u) / 2, (z + v) / 2]

function side(k: Kit, a: Vec2, b: Vec2, bottom: number, top: number, finish = wall, end = top) {
  sheet(k, [at(a, bottom), at(b, bottom), at(b, end), at(a, top)], finish)
}

// At the corner the soffit returns along the south wall. A short length
// of dark gutter runs down the rake to a pale pipe with two offsets.
function eavesReturn(k: Kit) {
  const pale = 'render:#bcb5a6'
  const a: P3 = [-0.207, eaves - 0.041, 0.064],
    b: P3 = [0.239, eaves - 0.105, 0.08],
    c: P3 = [0.764, eaves - 0.513, 0.08]
  for (const [l, r] of [
    [a, b],
    [b, c],
  ]) {
    k.rod(...l, ...r, 0.065, iron, 9)
    k.rod(l[0], l[1] - 0.095, 0.025, r[0], r[1] - 0.095, 0.025, 0.072, pale, 6)
  }
  k.box(0.682, 6.462, 0.109, 0.136, 0.121, 0.126, white)
  k.rod(0.681, 6.426, 0.109, 0.368, 6.351, 0.094, 0.041, white, 8)
  k.cyl(0.368, 6.318, 0.094, 0.075, 0.052, 0.104, white, 9)
}

// The rendered end has thin incised lines, a cable descending from the
// high lamp and a small convex mirror viewed almost edge on from Hobson St.
function gableFace(k: Kit, base: number) {
  sheet(
    k,
    [
      [0, base, 0],
      [gable, base, 0],
      [gable, back, 0],
      [peak, ridge, 0],
      [0, eaves, 0],
    ],
    wall
  )
  side(k, [gable, 0], [step, 0], base, shoulder)
  for (let y = 0.38; y < ridge; y += 0.373) {
    const a = y <= eaves ? 0 : (peak * (y - eaves)) / (ridge - eaves)
    const b = y <= shoulder ? step : y <= back ? gable : gable - ((gable - peak) * (y - back)) / (ridge - back)
    if (b > a) k.box((a + b) / 2, y, 0.001, b - a, 0.012, 0.007, '#aea89c')
  }
  k.box(step / 2, 0.112, 0.009, step, 0.201, 0.023, 'render:#958a79')
  eavesReturn(k)
  for (const [x, y, u, v] of [
    [0.368, 6.351, 0.368, 2.54],
    [0.368, 2.54, 1.01, 2.425],
    [1.01, 2.425, 1.01, -0.036],
  ])
    k.rod(x, y, 0.094, u, v, 0.094, 0.049, white, 9)
  for (const y of [0.44, 1.88, 2.354, 2.617, 3.34, 4.29, 5.82, 6.203]) {
    const x = y < 2.4 ? 1.01 : 0.368
    k.cyl(x, y, 0.094, 0.062, 0.062, 0.047, '#b6ac99', 8)
    k.box(x, y, 0.039, 0.032, 0.054, 0.094, white)
  }
  k.box(0.39, 2.95, 0.155, 0.058, 0.09, 0.24, iron)
  k.at(0.39, 2.97, 0.282, 0.31, () => {
    k.cyl(0, 0, 0, 0.234, 0.234, 0.045, white, 18, 1.3)
    k.cyl(0, 0.009, 0.032, 0.206, 0.206, 0.029, 'metal:#727277', 18, 1.3)
  })
  k.rod(0.42, 3.062, 0.032, step, 2.919, 0.032, 0.017, '#666159', 6)
  k.rod(2.87, 3.002, 0.025, 2.87, 7.26, 0.025, 0.011, '#7d766a', 5)
  k.box(2.87, 7.23, 0.044, 0.105, 0.212, 0.082, lead)
  k.box(2.87, 7.28, 0.369, 0.224, 0.108, 0.617, 'metal:#9e9c96', 0.063)
  k.box(2.87, 7.202, 0.458, 0.19, 0.054, 0.408, '#d1cdc1', 0.063)
  for (const [x, h, u, H] of [
    [0, eaves, peak, ridge],
    [peak, ridge, gable, back],
  ])
    k.rod(x, h, 0.024, u, H, 0.024, 0.039, '#635042', 6)
  k.box(gable, back, 0.008, 0.139, 0.09, 0.122, iron)
  k.box((gable + step) / 2, shoulder, 0.01, step - gable + 0.072, 0.059, 0.124, lead)
}

// Only the brick above the roof is exposed. Inset the stack behind the
// rendered verge so the rake covers its base right up to the leadwork.
function chimney(k: Kit) {
  const facing = 'brick:#c0d1ea:#c4b199:0.93'
  k.box(peak, 9.7, -0.59, 0.76, 1.804, 1.1, facing)
  k.box(peak, 10.747, -0.59, 0.827, 0.106, 1.152, 'honedStone:#978c7d')
  k.box(peak, 10.649, -0.59, 0.778, 0.093, 1.118, 'brick:#899189:#998b76:0.9')
  k.box(peak - 0.388, 9.345, -0.59, 0.038, 0.291, 1.145, 'metal:#868b91')
  k.box(peak, 9.605, -0.027, 0.783, 0.156, 0.051, 'metal:#898e95')
}

/** The back ridge runs across the site to the party line with Todd. */
function rear(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, base: number) {
  const l = mid(a, d),
    r = mid(b, c)
  const eave = 7.7,
    ridge = 9.55
  side(k, a, b, high, eave, brick)
  side(k, b, c, base, eave, brick)
  side(k, c, d, base, eave, brick)
  side(k, d, a, back, eave, brick)
  sheet(k, [at(b, eave), at(c, eave), at(r, ridge)], brick)
  sheet(k, [at(d, eave), at(a, eave), at(l, ridge)], brick)
  slope(k, [at(a, eave), at(b, eave), at(r, ridge), at(l, ridge)], tiles)
  slope(k, [at(c, eave), at(d, eave), at(l, ridge), at(r, ridge)], tiles)
  k.rod(...at(l, ridge), ...at(r, ridge), 0.074, '#715442', 8)
  // Retain restrained upper lights on the estimated inner court return.
  face(k, a, b, (w) => {
    for (let i = 0; i < 4; i++) {
      const x = (w * (i + 0.5)) / 4
      k.box(x, 5.93, 0.021, 1.129, 1.812, 0.054, white)
      k.box(x, 5.93, 0.058, 1.011, 1.693, 0.023, 'glass:#66716e')
      k.box(x, 5.93, 0.08, 0.031, 1.698, 0.037, white)
      k.box(x, 5.93, 0.085, 1.043, 0.051, 0.043, white)
      k.box(x, 4.991, 0.075, 1.304, 0.082, 0.186, 'honedStone:#cbbfa8')
    }
  })
}

function serviceWing(k: Kit, elbow: Vec2, end: Vec2, corner: Vec2, returnEnd: Vec2, base: number) {
  const start: Vec2 = [step, 0],
    join: Vec2 = [step, returnEnd[1]]
  side(k, start, elbow, base, low)
  side(k, elbow, end, base, low)
  side(k, end, corner, base, low, wall, high)
  side(k, corner, returnEnd, base, high)
  // Two folds join the shallow roof to the change of bearing in the wall.
  slope(k, [at(start, low), at(elbow, low), at(returnEnd, high), at(join, high)], 'slate:#acacab')
  slope(k, [at(elbow, low), at(end, low), at(returnEnd, high)], 'slate:#acacab')
  slope(k, [at(corner, high), at(returnEnd, high), at(end, low)], 'slate:#acacab')
  for (const [a, b] of [
    [start, elbow],
    [elbow, end],
  ]) {
    face(k, a, b, (w) => k.box(w / 2, low, 0.043, w + 0.032, 0.092, 0.116, iron))
  }
  // Pale service doors and small high-level lights in the visible return.
  face(k, start, elbow, (w) => {
    k.box(w / 2, 1.147, 0.014, 2.197, 2.329, 0.055, '#726e69')
    for (const s of [-1, 1]) {
      const x = w / 2 + s * 0.531
      k.box(x, 1.123, 0.051, 1.046, 2.261, 0.044, 'enamel:#adaeab')
      for (let i = 0; i < 7; i++) k.box(x - 0.42 + 0.14 * i, 1.123, 0.075, 0.012, 2.261, 0.006, '#777875')
    }
  })
  face(k, elbow, end, () => {
    for (const x of [0.897, 2.528]) {
      k.box(x, 1.918, 0.024, 1.158, 0.724, 0.056, '#655c57')
      k.box(x, 1.918, 0.061, 1.064, 0.613, 0.023, 'glass:#606769')
      for (const s of [-1, 1]) k.box(x + s * 0.18, 1.918, 0.08, 0.035, 0.612, 0.035, white)
    }
  })
}

export default {
  id: 'w1047162156',
  name: 'Christ’s College · X staircase, 32 Hobson Street',
  view: [269.34, -291.42, 279.92, -299.55, 4.11],
  mass(k, building) {
    const { points } = building
    const [x, z] = points[2],
      yaw = yawOf(points[2], points[3])
    const cos = Math.cos(yaw),
      sin = Math.sin(yaw)
    const [ne, nw, sw, elbow, end, corner, returnEnd] = points.map(
      ([u, v]): Vec2 => [(u - x) * cos - (v - z) * sin, (u - x) * sin + (v - z) * cos]
    )
    const level = foundationLevel(building)
    const base =
      k.scope === 'building'
        ? -0.15
        : Math.min(...points.map((p, i) => wallFooting(p, points[(i + 1) % points.length], level, -0.15)))
    k.at(x, 0, z, yaw, () => {
      // Translate the ridge parallel to the west face, ending exactly on
      // the surveyed party line even though the plan is slightly skew.
      const dx = nw[0] / nw[1]
      const onNorth = (u: number): Vec2 => {
        const t = u / (ne[0] - nw[0] - dx * (ne[1] - nw[1]))
        return [nw[0] + t * (ne[0] - nw[0]), nw[1] + t * (ne[1] - nw[1])]
      }
      const south: Vec2 = [gable, 0],
        north = onNorth(gable)
      const top: Vec2 = [peak, 0],
        tip = onNorth(peak)
      const inner: Vec2 = [gable + dx * returnEnd[1], returnEnd[1]]
      const lip: Vec2 = [step, 0],
        turn: Vec2 = [step, returnEnd[1]]
      face(k, nw, sw, (w) => {
        k.at(w / 2, 0, 0, 0, () => xStaircaseFront(k, w, eaves, base, brick))
        k.cyl(w - 0.108, 2.922, 0.104, 0.042, 0.042, 5.933, iron, 8)
        k.box(w - 0.715, 6.663, 0.036, 0.239, 0.169, 0.071, white)
        for (let j = 0; j < 4; j++) k.box(w - 0.715, 6.618 + j * 0.03, 0.073, 0.175, 0.012, 0.009, iron)
      })
      gableFace(k, base)
      sheet(k, [at(north, base), at(nw, base), at(nw, eaves), at(tip, ridge), at(north, back)], brick)
      side(k, south, inner, shoulder, back)
      side(k, lip, turn, low, shoulder)
      slope(k, [at(lip, shoulder), at(south, shoulder), at(inner, shoulder), at(turn, shoulder)], lead)
      slope(k, [at(nw, eaves), at(sw, eaves), at(top, ridge), at(tip, ridge)], tiles)
      slope(k, [at(south, back), at(north, back), at(tip, ridge), at(top, ridge)], tiles)
      k.rod(...at(top, ridge), ...at(tip, ridge), 0.077, '#795844', 8)
      chimney(k)
      rear(k, inner, returnEnd, ne, north, base)
      serviceWing(k, elbow, end, corner, returnEnd, base)
    })
    return true
  },
} satisfies BuildingDetail
