import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { nearest, roadWidth } from '../../streetPlan'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { boardFence, hedge, pave, shrub } from '../placeParts'
import { bench } from '../wychfieldParts'
import { benches, boards, hedges, landing, posts, shrubs, strips } from './plans/leahManningClose'

// Leah Manning Close, the southern lanes of Timber Works, finished 2023: one
// surface of herringbone blocks from wall to wall without raised pavements,
// a flat channel of pale blocks along both sides and light grey paving beyond.
// Seen in the photograph of the entrance offered with 2 Leah Manning Close and
// in the images of the developer's brochure, 2021. Oak posts and low planting
// follow the image of 54 to 59. Estimated: exact widths, the planting of the
// green, its hedge and the two benches, the plants before 24 to 33 and the boards
// across the west end.
const blocks = 'herringbone:#e9f0ee',
  bay = 'herringbone:#b9c3c9',
  walk = 'flags:#dedad3',
  channel = 'flags:#e9e4d9',
  oak = 'matte:#a88a64'

const lanes = ['w860620811', 'w860620812', 'w1063542680']
type Strip = [from: number, to: number, left: number, right: number]
/**
 * Paving beyond the channels for each segment: shares of its length, then metres from the axis to
 * the walls and the green on its left and right. The planted strips of the homes lie on top.
 */
const reach: Record<string, Strip[][]> = {
  // The green and 24 to 28 to the left, 4 to 22 to the right
  w860620811: [[[0, 1, 3.3, 3.3]], [[0, 1, 3.3, 3.3]], [[0, 1, 5.2, 6.8]], [[0, 1.035, 4.55, 7.1]]],
  // 15 to 21 to the left, the end wall of 13 to the right
  w860620812: [
    [
      [-0.11, 0, 8, 2.95],
      [0, 1, 8, 4.25],
    ],
  ],
  w1063542680: [
    [
      // 1 to the left and 2 close to the right
      [0.1, 0.22, 5.4, 2.95],
      // The garden walls of 2 and 4 to the right
      [0.22, 0.335, 5.4, 5.8],
      // 3 to 13 to the left
      [0.335, 0.66, 7.1, 5.8],
      [0.66, 1, 7.1, 6.8],
    ],
    // 23 to 29 to the left, the green to the right
    [[0, 1.05, 7.9, 4.4]],
  ],
}
const streets = region.roads.filter((f) => lanes.includes(f.id))

const ribbon: Place['ribbon'] = (k, f, index, { point, d, half }) => {
  const grid = ([x, , z]: number[]): Vec2 => [x * 0.9729 + z * 0.2311, z * 0.9729 - x * 0.2311]
  /** Between two shares of the length and two offsets to the right, in pieces that follow the ground. */
  function band(t: number, u: number, l: number, r: number, y: number, finish: string) {
    const n = Math.max(1, Math.ceil(((u - t) * d) / 6))
    for (let i = 0; i < n; i++) {
      const a = t + ((u - t) * i) / n,
        b = t + ((u - t) * (i + 1)) / n
      const p = [point(a, l, y), point(a, r, y), point(b, r, y), point(b, l, y)],
        uv = p.map(grid)
      k.tri(p[0], p[1], p[2], finish, uv.slice(0, 3))
      k.tri(p[0], p[2], p[3], finish, [uv[0], uv[2], uv[3]])
    }
  }
  const order = lanes.indexOf(f.id)
  if (order < 0) {
    band(0, 1, -half, half, f.tags.highway === 'cycleway' ? -0.016 : -0.018 - index * 0.0004, walk)
    return
  }
  streetParking(k, f.id, index)
  // Where two lanes cross, only the upper one shows.
  const lift = order * 0.0015
  for (const [from, to, left, right] of reach[f.id][index]) {
    if (to <= 0) {
      band(from, to, -left, -right, -0.0165 + lift, bay)
      continue
    }
    if (left > half) band(from, to, -left, -half, -0.0165 + lift, bay)
    if (right > half) band(from, to, half, right, -0.0165 + lift, bay)
  }
  // The bays run on past the end of the lane, and the lane with them.
  const end = f.id === 'w860620811' && index === f.points.length - 2 ? 1.035 : 1
  band(0, end, -half, half, -0.01 + lift, blocks)
  // Leave the channel out where another lane runs in.
  const n = Math.max(1, Math.round(d / 0.5))
  for (const side of [-1, 1]) {
    let from = -1
    for (let i = 0; i <= n; i++) {
      const [x, , z] = point((i + 0.5) / n, side * half, 0)
      const open =
        i < n &&
        !streets.some(
          (road) =>
            road !== f &&
            road.points
              .slice(1)
              .some((p, j) => nearest(x, z, road.points[j], p) < (roadWidth(road) / 2 + 0.1) ** 2)
        )
      if (open && from < 0) from = i
      if (!open && from >= 0) {
        const [l, r] = side < 0 ? [-half - 0.15, -half + 0.15] : [half - 0.15, half + 0.15]
        band(from / n, i / n, l, r, -0.004, channel)
        from = -1
      }
    }
  }
}

const tints = ['#7b8f63', '#8b86a6', '#6f8a55']

export default {
  ribbon,
  *paint(k: Kit) {
    for (const [x, z] of posts)
      terrain(k, () => {
        k.box(x, 0.45, z, 0.16, 1.1, 0.16, oak)
        k.box(x, 1.01, z, 0.12, 0.03, 0.12, oak)
      })
    yield
    for (const [[x, z], size, shade] of shrubs) shrub(k, x, z, size, tints[shade])
    yield
    for (const [n, { ring, plants }] of strips.entries()) {
      pave(k, ring, 0.012, 'soil:#6a5a49')
      for (const [i, [x, z]] of plants.entries())
        shrub(k, x, z, 0.36 + ((i * 2 + n) % 3) * 0.05, tints[(i + n) % 3])
    }
    yield
    boardFence(k, boards, 1.8, '#a08b6c')
    pave(k, landing, -0.012, walk)
    for (const line of hedges) hedge(k, line, 0.9, 0.55, '#5c7f45')
    for (const [[x, z], yaw] of benches)
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => bench(k, 1.6, 'matte:#9a7d58')))
  },
} satisfies Place
