import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { collegeGlazing } from './collegeGlazing'
import { collegeWall, fired, iron, stone } from './garretWindows'
import type { BuildingDetail } from './types'

// John Sutton, Garret Hostel Bridge, 23 April 2020. The projecting
// window is at the gatehouse end, beyond the two rainwater pipes.
// https://www.geograph.org.uk/photo/6451161
// https://www.geograph.org.uk/photo/7360795
// https://www.greatercambridgeplanning.org/media/k14fr2v5/garret-hostel-lane.pdf#page=1
const brick = 'brick:#b9b0be:#878181:0.93'
const dress = 'portland:#d7d8d0'
const sill = 'honedStone:#9b9c97'
const tile = 'agedClay:#685251'
const timber = '#574b46'

// Square-leaded casements. The stonework stands forward of the
// glass, with a transom across the tall lights on the first floor.
function lights(k: Kit, x: number, bottom: number, h: number, n: number, pitch: number, seed: number) {
  const w = n * pitch
  const y = bottom + h / 2
  const upper = h > 2
  for (let j = 0; j < n; j++) {
    const u = x - w / 2 + (j + 0.5) * pitch
    collegeGlazing(k, u, y, 0.032, pitch, h, {
      style: 'leaded',
      seed: seed + j,
      cols: 3,
      rows: upper ? 8 : 6,
      // The single light on each cheek looks along the open lane.
      // Sky reflection continues below the transom on the bridge side.
      skyRows: n === 1 ? 8 : upper ? 2 : 0,
    })
  }
  for (let j = 0; j <= n; j++) {
    const post = j === 0 || j === n
    k.box(x - w / 2 + j * pitch, y, 0.069, post ? 0.135 : 0.081, h + 0.06, 0.155, dress)
  }
  if (upper) k.box(x, y, 0.092, w, 0.086, 0.135, n === 1 ? 'enamel:#46494a' : dress)
  k.box(x, bottom + h + 0.049, 0.074, w + 0.161, 0.112, 0.166, dress)
  k.box(x, bottom - 0.053, 0.089, w + 0.194, 0.119, 0.226, sill, 0.137)
}

function oriel(k: Kit) {
  // A single shallow bay with glazed cheeks and a weathered stone foot.
  const x = 1.82
  k.box(x, 6.174, 0.292, 2.637, 2.525, 0.624, 'stone:#a49888')
  k.at(x, 0, 0.599, 0, () => lights(k, 0, 5.006, 2.334, 4, 0.658, 43))
  for (const side of [-1, 1]) {
    k.at(x + side * 1.316, 0, 0.312, (side * Math.PI) / 2, () => lights(k, 0, 5.006, 2.334, 1, 0.61, 53 + side))
    k.box(x + side * 1.322, 6.173, 0.609, 0.231, 2.557, 0.23, dress)
    k.box(x + side * 1.081, 4.665, 0.297, 0.248, 0.228, 0.773, dress, -0.468)
  }
  k.box(x, 4.849, 0.353, 2.968, 0.135, 0.847, sill)
  k.box(x, 7.483, 0.348, 2.978, 0.137, 0.856, dress)
  k.box(x, 7.579, 0.346, 3.012, 0.068, 0.872, 'metal:#666664', 0.086)
}

type Point = [number, number, number]

function dormer(k: Kit, x: number) {
  // Small hipped tile roofs, light-coloured cheeks and two narrow
  // casements. The back of each hip dies into the surveyed roof.
  const oak = '#837c71'
  k.box(x, 9.547, -0.887, 1.363, 1.305, 1.257, 'render:#999c9e')
  collegeGlazing(k, x, 9.682, -0.246, 1.224, 0.936, {
    style: 'leaded',
    seed: Math.round(x * 11),
    cols: 4,
    rows: 4,
    skyRows: 4,
  })
  for (const s of [-1, 0, 1]) k.box(x + s * 0.612, 9.682, -0.216, 0.081, 1.01, 0.105, oak)
  for (const y of [9.205, 10.161]) k.box(x, y, -0.218, 1.372, 0.101, 0.144, oak)
  const peak: Point = [x, 10.981, -0.965]
  const back: Point = [x, 10.551, -2.119]
  const a: Point = [x - 0.903, 10.254, 0.042]
  const b: Point = [x + 0.903, 10.254, 0.042]
  function hip(p: Point, q: Point, r: Point, front = false) {
    const uv = ([u, y, z]: Point): [number, number] => [front ? u - x : -z, (y - 10.254) * 1.61]
    k.tri(p, q, r, tile, [uv(p), uv(q), uv(r)])
  }
  hip(a, b, peak, true)
  hip(a, peak, back)
  hip(b, back, peak)
  for (const side of [-1, 1]) {
    const u = x + side * 0.903
    const edge: Point = [u, 10.254, -1.693]
    if (side < 0) hip(a, back, edge)
    else hip(b, edge, back)
    k.box(u, 10.206, -0.824, 0.076, 0.106, 1.754, timber)
    k.rod(u, 10.259, 0.042, ...peak, 0.036, '#69524a', 5)
    k.box(x + side * 0.686, 9.665, -0.787, 0.051, 0.108, 1.491, 'metal:#666462', 0.682)
  }
  k.box(x, 10.212, -0.792, 1.813, 0.067, 1.629, timber)
  k.box(x, 10.201, 0.032, 1.892, 0.113, 0.113, timber)
}

// The party wall at Jerwood and the short gatehouse return meet the
// raised shell at slightly different angles. Close both under the tiles.
function endWall(k: Kit, x: number, offset: number, h: number) {
  const a: Point = [x, -0.624, 0]
  const b: Point = [x + offset, -0.624, -2.013]
  const c: Point = [x + offset, h, -2.013]
  const d: Point = [x, 8.85, 0]
  const uv = ([, y, z]: Point): [number, number] => [-z, y]
  const [p, q] = offset < 0 ? [d, b] : [b, d]
  k.tri(a, p, c, brick, [uv(a), uv(p), uv(c)])
  k.tri(a, c, q, brick, [uv(a), uv(c), uv(q)])
}

function eaves(k: Kit, w: number, h: number) {
  // TL4055 returns climb from about 9 m at the edge to 10.5 m near
  // the shell and 13 m on the ridge. The stock mesh clips at 10.5 m.
  k.box(w / 2 + 0.054, 9.563, -0.853, w + 0.188, 0.14, 3.31, tile, 0.682)
  endWall(k, 0, -0.018, h)
  endWall(k, w, 0.134, h)
  k.box(w / 2, 8.464, 0.394, w + 0.094, 0.134, 0.132, timber)
  const pipes = [4.01, 11.34]
  // The exposed knees are visible from the bridge below the gutter.
  for (let i = 0; i < 26; i++) {
    const x = ((i + 0.5) * w) / 26
    k.box(x, 8.545, 0.191, 0.098, 0.121, 0.665, timber, 0.68)
    if (pipes.some((pipe) => Math.abs(pipe - x) < 0.15)) continue
    k.box(x, 8.172, 0.168, 0.051, 0.073, 0.563, timber, -0.805)
  }
  k.rod(0, 8.49, 0.456, w, 8.49, 0.456, 0.073, iron)
  for (const x of pipes) {
    k.rod(x, 0, 0.214, x, 8.126, 0.214, 0.057, iron)
    k.rod(x, 8.123, 0.214, x, 8.473, 0.454, 0.061, iron)
    for (const y of [1.512, 3.92, 6.318, 8.153]) {
      k.box(x, y, 0.101, 0.087, 0.047, 0.236, iron)
      k.cyl(x, y, 0.214, 0.071, 0.072, 0.084, iron)
    }
  }
  for (const x of [1.68, 5.535, 9.827]) dormer(k, x)
}

function lane(k: Kit, w: number, h: number) {
  k.box(w / 2, 4.113, -0.116, w + 0.018, 9.474, 0.232, brick)
  k.box(w / 2, 0.354, 0.025, w, 1.767, 0.081, 'brick:#a09aa1:#7a7372:0.89')
  k.box(w / 2, 1.31, 0.061, w, 0.163, 0.173, 'tooledStone:#777b79', 0.254)
  k.box(w / 2, 4.031, 0.048, w, 0.116, 0.133, dress)
  k.box(w / 2, 4.11, 0.089, w, 0.055, 0.175, 'metal:#696965')
  k.box(w / 2, 7.502, 0.054, w, 0.117, 0.167, dress)
  for (const [i, x] of [1.81, 5.409, 8.153, 10.252, 13.529, 16.784].entries()) {
    const n = i === 0 || i >= 4 ? 3 : 2
    lights(k, x, 1.949, 1.774, n, 0.586, i * 5)
    if (i) lights(k, x, 5.006, 2.334, n, 0.631, 61 + i * 7)
  }
  oriel(k)
  eaves(k, w, h)
}

export default {
  id: 'w165737342',
  name: 'Trinity Hall · Thornton Building',
  view: [-224.193, -217.152, -213.183, -219.631, 3.42],
  wall: fired,
  roof: 'slate:#a5806b',
  shell(building) {
    // Leave a two-metre strip for the lower eaves. Keep the high
    // surveyed range, the gatehouse return and the mapped wall line.
    const p = building.points
    return { ...building, points: [[-224.418, -209.217], [-208.864, -220.165], ...p.slice(2)] }
  },
  extra(k, { points: [west, east] }, h) {
    k.at(east[0], 0, east[1], yawOf(east, west), () => lane(k, length(east, west), h))
  },
  facade(k, { w, h, z, x }) {
    if (z > -214 || x > -198 || w < 10) return false
    if (w > 16) return true
    collegeWall(k, w, h, 3, false, 2)
    for (const y of [0.636, 3.049, 6.293]) k.box(0, y, 0.125, w, 0.101, 0.281, stone)
    return true
  },
} satisfies BuildingDetail
