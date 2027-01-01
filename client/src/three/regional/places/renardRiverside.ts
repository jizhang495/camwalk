import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { renardGardens } from '../renardGardens'
import { pair } from '../renardHouses'
import { apartments } from '../renardVillas'
import { paintYard } from '../yardParts'
import { plot } from '../yardPlan'
import {
  bays,
  blocks,
  gardenRail,
  westRail,
  meadowRail,
  northRail,
  firstRail,
  westPlate,
  houses,
  island,
  lamps,
  nameplate,
  picnic,
  planting,
} from './plans/renardRiverside'

const homes: NonNullable<Place['homes']> = {}
blocks.forEach((b, i) => {
  homes[b.id] = (k, site) => apartments(k, site, b, i)
})
houses.forEach((id, i) => {
  homes[id] = (k, site) => pair(k, site, i)
})

const [first, east, west, corner, last, westEnd] = blocks
const a = east.at,
  b = west.at,
  c = corner.at,
  d = last.at,
  e = first.at
// Run under the mapped drive. Keep the separate footway and access
// spurs visible across both parking courts.
const courts = [
  [
    a(-6.72, 12.29),
    a(-6.72, 3.39),
    a(-1.967, -0.009),
    a(24.665, -0.009),
    a(28.223, -4.088),
    a(43.111, -4.576),
    e(-2.737, -0.024),
    e(23.398, -0.024),
    e(23.398, 14.68),
    a(39, 12.642),
  ],
  [
    b(25.744, 11.762),
    b(25.744, 1.363),
    b(23.687, -0.014),
    b(-0.434, -0.014),
    b(-7.752, -3.98),
    c(28.773, -3.063),
    c(23.943, -0.013),
    c(-5.017, -0.013),
    d(25.477, -0.019),
    d(-1.256, -0.019),
    d(-1.256, 10.097),
    c(11.742, 10.217),
    b(0.12, 11.328),
  ],
]
function apron(k: Kit, i: number) {
  const yaw = i === 0 ? east.yaw : corner.yaw
  const u = Math.cos(yaw),
    v = Math.sin(yaw)
  const uv = ([x, z]: Vec2): Vec2 => [x * u - z * v, z * u + x * v]
  pave(k, courts[i], -0.017, 'herringbone:#e3dfd7', uv)
  // The pale straight-laid border in the view from 46 meets the
  // approach from the green. Stop at the change to compacted gravel.
  if (i === 0)
    pave(k, [a(-9.62, 12.7), a(-9.62, -2.28), a(-6.72, 3.39), a(-6.72, 12.29)], -0.017, 'flags:#d5ccb9', uv)
  for (const block of i === 0 ? [first, east] : [west, corner, last]) {
    const { at, width: w } = block
    pave(
      k,
      [at(w * 0.425, 0), at(w * 0.608, 0), at(w * 0.608, 2.041), at(w * 0.425, 2.041)],
      -0.009,
      'herringbone:#cdc9bd',
      uv
    )
  }
}

function row(k: Kit, from: Vec2, to: Vec2, shade: string, height: number) {
  along(k, [from, to], 0.887, (span, i) => {
    // Leaf cards need a rigid origin on sloping ground.
    const width = span * 1.591
    const y = k.ground(0, 0)
    rigid(k, y, () =>
      leafyShrub(k, [0, 0, 0], width, height + 0.079 * (i % 3), foliage(shade), { seed: 19 * i, cards: 28 })
    )
  })
}

function lamp(k: Kit) {
  const metal = 'metal:#3c4041'
  k.cyl(0, 2.164, 0, 0.052, 0.069, 4.609, metal, 7)
  k.cyl(0, 0.263, 0, 0.086, 0.086, 0.788, metal, 8)
  for (const x of [-0.307, 0.307]) k.rod(0, 4.331, 0, x, 4.792, 0, 0.032, metal, 6)
  k.cyl(0, 4.824, 0, 0.34, 0.334, 0.083, metal, 12)
  k.cyl(0, 4.763, 0, 0.284, 0.222, 0.061, 'light:#f4e9ca', 9)
}

function table(k: Kit) {
  const oak = '#675444'
  for (const x of [-0.538, 0.538]) {
    k.box(x, 0.401, 0, 0.091, 0.084, 1.451, oak)
    for (const s of [-1, 1]) k.box(x, 0.323, s * 0.244, 0.09, 0.871, 0.119, oak, -s * 0.558)
  }
  for (const s of [-1, 1]) {
    k.box(0, 0.463, s * 0.614, 1.702, 0.068, 0.224, oak)
    k.box(0, 0.742, s * 0.148, 1.687, 0.077, 0.28, oak)
  }
}
export default {
  homes,
  *paint(k) {
    for (let i = 0; i < courts.length; i++) {
      apron(k, i)
      yield
    }
    yield* renardGardens(k)
    yield* paintYard(k, bays)
    for (const p of lamps) stand(k, p, east.yaw, () => lamp(k))
    stand(k, picnic, east.yaw, () => table(k))
    for (const [at, yaw, span, range] of [
      [nameplate, west.yaw, 1.654, '58 – 86'],
      [westPlate, westEnd.yaw, 1.387, '140 – 168'],
    ] as const)
      stand(k, at, yaw, () => {
        const finish = 'metal:#55534b'
        for (const x of [-span / 2 + 0.111, span / 2 - 0.111])
          k.box(x, 0.316, -0.03, 0.058, 0.898, 0.061, finish)
        k.box(0, 0.693, 0.018, span, 0.35, 0.046, finish)
        k.box(0, 0.693, 0.043, span - 0.027, 0.323, 0.013, '#eeeae0')
        k.sign(0, 0.769, 0.062, range.length > 7 ? 0.89 : 0.693, 0.136, range, 'transparent', '#30302f', 0, {
          weight: 700,
        })
        k.sign(0, 0.625, 0.062, span - 0.194, 0.157, 'RENARD WAY', 'transparent', '#30302f', 0, { weight: 700 })
      })
    // In the March 2026 view from No. 94 a sapling marks a break in the bays.
    pave(k, plot(island, corner.yaw, 1.743, 4.058), -0.008, 'aggregate:#846f57')
    row(k, c(16.11, 6.289), c(16.11, 9.127), '#7c8d38', 0.34)
    for (const line of [gardenRail, westRail, northRail, meadowRail, firstRail]) {
      along(k, line, 1.74, (w, _i, end) => {
        for (const y of [0.215, 0.524, 0.826]) k.box(0, y, 0, w + 0.014, 0.036, 0.036, 'metal:#484848')
        for (const x of end ? [-w / 2, w / 2] : [-w / 2])
          k.box(x, 0.362, 0, 0.067, 0.968, 0.067, 'metal:#484848')
      })
      yield
    }
    for (const [i, { at }] of planting.entries()) {
      stand(k, at, east.yaw, () => {
        for (const s of [-1, 1]) k.cyl(s * 0.319, 0.432, 0, 0.037, 0.042, 1.042, '#aa8458', 6)
        k.box(0, 0.888, 0.056, 0.723, 0.082, 0.074, '#ac865a')
        for (let j = 0; j < 6; j++) {
          const angle = (j * Math.PI) / 3
          clump(
            k,
            [Math.cos(angle) * 0.545, 0, Math.sin(angle) * 0.529],
            0.262,
            0.471,
            j % 2 ? '#798647' : '#90944e',
            { cards: 8, seed: 13 * i + j, spikes: j % 2 === 0 }
          )
        }
      })
    }
    yield
    row(k, a(2.072, 12.389), a(31.701, 12.623), '#8e9b46', 0.767)
    row(k, b(1.476, 11.207), b(17.52, 11.406), '#986848', 0.592)
    row(k, c(1.766, 10.213), c(22.26, 10.117), '#829438', 0.746)
    yield
    for (const block of blocks) {
      const { at, side, balconies } = block
      if (block !== last) row(k, at(0.184, 0.839), at(7.778, 0.839), '#829249', 0.426)
      row(k, at(-2.618, block === westEnd ? -3.682 : -0.526), at(-2.618, -side - 2.606), '#728341', 0.533)
      for (const { map, angle, reach } of balconies)
        pave(k, plot(map(0, reach / 2 + 0.012), angle, 3.858, reach + 0.061), -0.014, 'flags:#bdb7a6')
      yield
    }
    row(k, c(1.973, -27.672), c(20.078, -27.672), '#71823a', 0.698)
  },
} satisfies Place
