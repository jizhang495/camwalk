import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { passage, toMap } from '../fisherPlan'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { brook, brookHalf, crossings, edging, gravel, roseBed, shrubs } from './plans/fisherCourt'
import { shift } from './plans/hauserPond'

// Ground round the Fisher Building of St John's College: the paved cloister, the
// gravel beside New Court with its rose bed, and Bin Brook.
// Gravel, roses and evergreens, 15 September 2018: https://www.geograph.org.uk/photo/5970125
// and 16 September 2018: https://www.geograph.org.uk/photo/5972183
// Paving, drain and brook, 2017: https://manchesterhistory.net/architecture/1980/fisherbuilding.html
// The course of the brook follows the Environment Agency 1 m survey. The coarse
// ground of the walk lies up to 0.8 m above the real water, so the water is drawn
// just over it. Its width, the timber edge and all planting are estimates.
const gold = 'aggregate:#c9ab76',
  flags = 'flags:#cdbfa3',
  soil = 'asphalt:#5c4936',
  mud = 'aggregate:#6a5f47',
  timber = 'wood:#5f5445',
  water = 'water:#3a4a40'

/** Points along a line at an even pitch, with both ends. */
function stations(line: Vec2[], step: number): Vec2[] {
  const out: Vec2[] = [line[0]]
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      n = Math.ceil(length(a, b) / step)
    for (let j = 1; j <= n; j++) out.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n])
  })
  return out
}
function strip(k: Kit, line: Vec2[], half: number, y: number, finish: string) {
  const [left, right] = [shift(line, -half), shift(line, half)]
  for (let i = 1; i < line.length; i++) pave(k, [left[i - 1], left[i], right[i], right[i - 1]], y, finish)
}

function* stream(k: Kit) {
  const line = stations(brook, 1.6),
    [left, right] = [shift(line, -brookHalf), shift(line, brookHalf)]
  strip(k, stations(brook, 3), brookHalf + 0.4, -0.02, mud)
  yield
  // Level from bank to bank and never below the ground.
  const y = line.map((p, i) => Math.max(...[left[i], p, right[i]].map(([x, z]) => k.ground(x, z))) + 0.02)
  absolute(k, () => {
    for (let i = 1; i < line.length; i++) {
      const at = ([x, z]: Vec2, j: number, drop = 0): [number, number, number] => [x, y[j] - drop, z]
      const [a, b, c, d] = [at(left[i - 1], i - 1), at(left[i], i), at(right[i], i), at(right[i - 1], i - 1)]
      k.tri(a, d, c, water)
      k.tri(a, c, b, water)
      for (const [side, turn] of [
        [left, false],
        [right, true],
      ] as const) {
        const [p, q, r, s] = [
          at(side[i - 1], i - 1),
          at(side[i], i),
          at(side[i], i, 0.3),
          at(side[i - 1], i - 1, 0.3),
        ]
        if (turn) {
          k.tri(p, r, q, mud)
          k.tri(p, s, r, mud)
        } else {
          k.tri(p, q, r, mud)
          k.tri(p, r, s, mud)
        }
      }
    }
  })
  yield
  // Boards and stakes hold the far bank beyond the footbridge.
  const bank = shift(brook.slice(9), -(brookHalf + 0.03))
  along(k, bank, 1.5, (size) => {
    k.box(0, 0.02, 0, size + 0.02, 0.34, 0.05, timber)
    k.box(0, 0.06, 0.07, 0.11, 0.5, 0.11, timber)
  })
  yield
  // Boards carry the dirt path. The map gives no bridge there, so their form is a guess.
  const [x, z] = crossings[0]
  terrain(k, () =>
    k.at(x, 0, z, yawOf(crossings[0], [x - 0.35, z - 4.5]), () => {
      for (let i = 0; i < 5; i++) k.box(0, 0.05, (i - 2) * 0.27, 2 * brookHalf + 1, 0.07, 0.25, 'wood:#6d614f')
    })
  )
  // Rough grass on the near bank.
  shift(line, brookHalf + 0.3).forEach(([x, z], i) => {
    if (i % 2) return
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, -0.03, z], 0.34 + 0.05 * (i % 5), 0.7, i % 3 ? '#8f9a5a' : '#77894c', { seed: i, cards: 6 })
    )
  })
}

function roses(k: Kit) {
  pave(k, roseBed, -0.012, soil)
  // Timber edging against the gravel.
  along(k, [roseBed[0], roseBed[1]], 3, (size) => k.box(0, 0.01, 0, size, 0.09, 0.05, timber))
  const green = [foliage('#54703a'), foliage('#647d42')]
  const inside = (d: number, t: number): Vec2 => {
    const [a, b] = roseBed
    return [a[0] + (b[0] - a[0]) * t + d * 0.965, a[1] + (b[1] - a[1]) * t + d * 0.263]
  }
  for (let i = 0; i < 34; i++) {
    const [x, z] = inside(0.5 + (i % 3) * 0.1, 0.02 + (i / 34) * 0.85),
      high = 0.6 + (i % 4) * 0.09
    rigid(k, k.ground(x, z), () => {
      leafyShrub(k, [x, -0.02, z], 0.8, high, green[i % 2], { seed: i, sides: 5, cards: 26 })
      for (let j = 0; j < 6; j++) {
        const a = i * 1.7 + j * 2.4,
          r = 0.12 + 0.05 * j,
          tint = (i + j) % 5 ? 'matte:#b3283f' : 'matte:#cf5870'
        // Two tilted blocks make a round bloom at little cost.
        for (const tilt of [0.2, 1])
          k.box(
            x + r * Math.cos(a),
            high * (0.96 - 0.09 * j),
            z + r * Math.sin(a),
            0.052,
            0.04,
            0.052,
            tint,
            tilt,
            a + tilt,
            0.3
          )
      }
    })
  }
}

const place: Place = {
  // The gravel is drawn in one piece with its bends in paint.
  ribbon() {},
  *paint(k) {
    for (const { line, half } of gravel) strip(k, stations(line, 6), half, -0.016, gold)
    yield
    // York stone below the cloister and the link, with a slotted drain beside the piers.
    const rect = (u: number, v: number, p: number, q: number) =>
      [
        [u, v],
        [p, v],
        [p, q],
        [u, q],
      ].map((c) => toMap(c as Vec2))
    for (let v = -4.9; v < 28; v += 5.5) pave(k, rect(-0.12, v, 5.4, Math.min(28.3, v + 5.5)), -0.011, flags)
    pave(k, rect(5.4, -5, 8, -1.9), -0.011, flags)
    pave(k, rect(passage.east - 0.3, passage.south - 0.3, passage.west + 0.3, passage.north), -0.011, flags)
    const [from, to] = [toMap([2.05, 2.6]), toMap([2.05, 27.6])]
    terrain(k, () =>
      k.at((from[0] + to[0]) / 2, 0, (from[1] + to[1]) / 2, yawOf(from, to), () => {
        const w = length(from, to)
        for (let i = 0; i < 10; i++)
          k.box(((i + 0.5) / 10 - 0.5) * w, -0.012, 0, w / 10, 0.012, 0.16, 'grate:#4d4740')
      })
    )
    yield
    yield* stream(k)
    yield
    roses(k)
    yield
    for (const [[x, z], size, tint] of shrubs) shrub(k, x, z, size, tint)
    along(k, edging, 2.2, (size) => k.box(0, 0.12, 0, size, 0.4, 0.09, 'matte:#2f2c2a'))
  },
}
export default place
