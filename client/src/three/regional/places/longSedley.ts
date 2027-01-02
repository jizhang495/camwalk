import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { across, parkBin, signal, zigzag } from '../coleridgeRoadParts'
import { guardRail } from '../graftonFittingsParts'
import { bollard, cycle } from '../madingleyFurniture'
import { blisters } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { lampColumn, pave, shrub } from '../placeParts'
import { strip, thicket } from '../ruralParts'
import study from '../streets/w690156445'
import { stripe } from '../yardParts'
import {
  arm,
  at,
  bin,
  east,
  gardens,
  guard,
  head,
  lamps,
  marker,
  road,
  south,
  west,
  yaw,
} from './plans/longSedley'

// Long Road, east over the Sedley Taylor Road mouth. Sebastian Ballard,
// 12 April 2008. https://www.geograph.org.uk/photo/766879
// The mapped crossing is still a two-stage puffin with an island.
// The December 2026 Sawston Greenway update describes future work.
// https://www.greatercambridge.org.uk/greenways-end-of-year-update-2026
const stone = 'stone:#b4ad9e'
const white = 'marking:#dcd8d1'
const path = 'asphalt:#a59083'
const ribbon: NonNullable<Place['ribbon']> = (k, _way, i, section) => {
  const { d } = section,
    start = [-west, -arm, 0][i],
    end = start + d
  const band = (a: number, b: number, l: number | Vec2, r: number | Vec2, finish: string, y: number) =>
    strip(k, section, l, r, finish, y, (a - start) / d, (b - start) / d)
  const changes = [-west + 3.71, -arm - 5.83, -arm + 5.83, -13, -1.96, 1.96, 13, arm, east - 17.3]
  const cuts = [start, ...changes.filter((p) => p > start + 0.01 && p < end - 0.01), end]
  const half = (s: number) => 4 + 0.31 * Math.min(1, Math.max(0, (arm - Math.abs(s)) / (arm - 13)))
  for (const [j, b] of cuts.slice(1).entries()) {
    const a = cuts[j],
      mid = (a + b) / 2
    // There is a shallow flare towards the island. Keep flush aprons at
    // the cycle crossing and both service lanes on the south side.
    band(
      a,
      b,
      [-half(a), -half(b)],
      [half(a), half(b)],
      study.surface,
      Math.abs(mid + arm) < 5.83 ? -0.006 : -0.009
    )
    for (const side of [-1, 1]) {
      const out = (r: number): Vec2 => [side * (half(a) + r), side * (half(b) + r)]
      if (side < 0 && Math.abs(mid + arm) < 5.83) {
        // Blend the side walk into the lowered corner.
        band(a, b, -7.59, out(0), path, -0.014)
        continue
      }
      if (side > 0 && (mid < -west + 3.71 || mid > east - 17.3)) continue
      band(a, b, out(0), side * 7.37, side < 0 ? path : 'asphalt:#7f746d', -0.013)
      if (Math.abs(mid) < 1.96) continue
      band(a, b, out(0), out(0.152), stone, 0.007)
      band(a, b, out(-0.159), out(0), 'asphalt:#777067', -0.006)
      if (Math.abs(mid) > 22 && side < 0)
        for (const r of [0.205, 0.358]) band(a, b, out(-r), out(-r - 0.07), 'marking:#c4ac61', 0.001)
    }
  }
}

function crossing(k: Kit) {
  for (const [i, p] of head.entries()) {
    const turn = i < 2 ? -1 : 1
    signal(
      k,
      p,
      i === 1 || i === 2
        ? [yaw + (turn * Math.PI) / 2, yaw - (turn * Math.PI) / 2]
        : [yaw + (turn * Math.PI) / 2],
      true
    )
  }
  for (const [i, p] of marker.entries()) {
    const side = i ? 1 : -1
    // Short pen on the two raised noses only, leaving a clear cut-through
    // across the mapped cycle link w1292067893 between them.
    const edge = (r: number) => [
      at(1.81 * side, -r),
      ...Array.from({ length: 9 }, (_, n) =>
        at((4.15 + Math.sin((n * Math.PI) / 8) * r) * side, -Math.cos((n * Math.PI) / 8) * r)
      ),
      at(1.81 * side, r),
    ]
    pave(k, edge(1.066), 0.014, stone)
    pave(k, edge(0.939), 0.018, 'asphalt:#a28f7d')
    guardRail(k, guard[i], 'metal:#918f88')
    terrain(k, () => {
      bollard(k, ...p, yaw - Math.PI / 2)
      blisters(k, at(-1.6, 4.38 * side), at(1.6, 4.38 * side), side * 0.8, 'tactile:#b6796b')
    })
    const span: Vec2 = i ? [west + 3.75, west + 21.84] : [west - 21.84, west - 3.75]
    zigzag(k, road, span, -3.69)
    zigzag(k, road, span, 3.69)
    across(k, road, west + 3.41 * side, i ? [1.21, 4.11] : [-4.11, -1.21])
    for (const sign of [-1, 1]) {
      stripe(k, [at(4.97 * side, sign * 1.18), at(17.6 * side, 0)], [0, 12.68], 0)
      stripe(k, [at(1.7 * side, sign * 1.16), at(1.7 * side, sign * 4.1)], [0, 2.94], 0, {
        dash: 0.104,
        gap: 0.411,
        wide: 0.104,
        finish: white,
      })
    }
  }
}

function* paint(k: Kit) {
  crossing(k)
  yield
  stripe(k, road, [2, west - 17.6], 0, { dash: 4.31, gap: 3.74 })
  stripe(k, road, [west + 17.6, west + east - 4.16], 0, { dash: 4.31, gap: 3.74 })
  // North side cycle track across the side road. Buff tactiles beside
  // the dropped mouth and short double broken lines on the give-way side.
  const sedley = west - arm
  for (const r of [-4.11, -4.49])
    stripe(k, road, [sedley + 0.05, sedley + 3.5], r, { wide: 0.181, dash: 0.59, gap: 0.31, y: 0.001 })
  stripe(k, road, [sedley - 3.5, sedley], -4.11, { dash: 0.79, gap: 0.78, y: 0.001 })
  terrain(k, () => {
    for (const side of [-1, 1]) {
      const s = -arm + 0.17 + side * 3
      blisters(k, at(s, -8.13), at(s, -6.14), -side * 0.8, 'tactile:#cab393')
    }
    cycle(k, ...at(-arm + 5.82, -6.56), yaw - Math.PI / 2)
  })
  for (const [i, p] of lamps.entries()) lampColumn(k, ...p, i === 2 ? yaw + Math.PI : yaw, 8.53)
  parkBin(k, bin, yaw + Math.PI)
  yield
  clippedHedge(k, south, 1.34, 1.21, '#44612f')
  for (const [s, r, t] of [
    [-23.64, -12.23, 4.53],
    [-18.24, -12.75, 4.31],
    [-13.42, -13.43, 4.61],
    [8.19, -12.34, 5.18],
    [14.21, -11.27, 4.49],
    [28.11, -12.13, 3.79],
    [38.2, -11.61, 4.61],
    [42.29, -13.24, 4.82],
  ])
    shrub(k, ...at(s, r), t, '#4b6435')
  for (const [i, line] of gardens.entries()) {
    if (!i || i === 3) clippedHedge(k, line, 1.76, 1.08, '#415b31')
    else thicket(k, line, 1.08, 1.76, { core: ['#3d5128', '#435d2e', '#496530'], rough: 0.12, size: 0.58 })
    yield
  }
}
export default { paint, ribbon } satisfies Place
