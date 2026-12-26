import { region } from '../../geo/region'
import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { tiled } from './hillsRoadStreet'
import { part, strip } from './madingleyRoad'

// Mouth of Thompson's Lane at Bridge Street: worn granite setts across the
// carriageway, three white dashes in front of them and double yellow lines
// along both kerbs of the lane.
// https://www.geograph.org.uk/photo/6939654 (3 October 2020)
// https://www.geograph.org.uk/photo/7906678 (28 July 2023)
// The map gives the lines and widths of both streets. The length of the
// yellow lines and the width of the west footway are estimates.
const lane = region.roads.find((r) => r.id === 'w51791866')?.points ?? []
const half = 2.35
/** Edge of the carriageway of Bridge Street and depth of the setts, from its middle. */
const kerb = 2.95,
  sett = 2.7

/** Width of the footway in front of the houses, and where the yellow lines stop. */
const walk = 0.95,
  end = 62
const fronts = ['w191541526', 'w1229099909', 'w1229099908', 'w1229099906', 'w172412805'].flatMap((id) => {
  const ring = region.buildings.find((b) => b.id === id)?.points ?? []
  return ring.map((p, i): [Vec2, Vec2] => [p, ring[(i + 1) % ring.length]])
})

/** Place on the middle of the lane and its heading there. */
function station(s: number): [Vec2, Vec2] {
  const [p] = part(lane, s, s + 0.5),
    q = part(lane, Math.max(0, s - 0.5), s + 0.5),
    [a, b] = [q[0], q.at(-1)!],
    d = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [p, [(b[0] - a[0]) / d, (b[1] - a[1]) / d]]
}
/** Distance from the middle of the lane to the nearest wall on its west side. */
function wallBeside([x, z]: Vec2, [u, v]: Vec2) {
  let best = Infinity
  for (const [a, b] of fronts) {
    const [along0, along1] = [a, b].map((p) => (p[0] - x) * u + (p[1] - z) * v)
    if (along0 * along1 > 0 || along0 === along1) continue
    const t = along0 / (along0 - along1),
      r = (a[0] + (b[0] - a[0]) * t - x) * v - (a[1] + (b[1] - a[1]) * t - z) * u
    if (r > 0 && r < best) best = r
  }
  return best
}

export function laneMouth(k: Kit) {
  if (lane.length < 3) return
  const [a, b] = lane,
    d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    ahead: Vec2 = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  // Right of someone who walks into the lane.
  const at = (s: number, r: number): Vec2 => [
    a[0] + ahead[0] * s - ahead[1] * r,
    a[1] + ahead[1] * s + ahead[0] * r,
  ]
  // The setts widen towards Bridge Street, where the kerbs turn the corner.
  tiled(
    k,
    [
      at(kerb, -half - 0.9),
      at(kerb, half + 0.9),
      at(kerb + 0.9, half + 0.25),
      at(kerb + sett, half),
      at(kerb + sett, -half),
      at(kerb + 0.9, -half - 0.25),
    ],
    -0.004,
    'setts:#b6bcc2',
    [-ahead[1], ahead[0]]
  )
  for (const r of [-2.2, -1.05, 0.1])
    tiled(
      k,
      [at(kerb - 0.3, r - 0.45), at(kerb - 0.3, r + 0.45), at(kerb - 0.1, r + 0.45), at(kerb - 0.1, r - 0.45)],
      -0.002,
      'marking:#dcdacf'
    )
  // Double yellow lines on the east side follow the mapped kerb.
  const start = kerb + sett + 0.3
  const lines = (run: Vec2[], from: number) =>
    terrain(k, () => {
      for (const r of [from, from + Math.sign(from) * 0.14])
        strip(k, run, r - 0.03, r + 0.03, 0.001, 0.001, 'marking:#d7b653')
    })
  const stations = Array.from({ length: 28 }, (_, i) => start + 0.4 + i * 2)
  lines(part(lane, start, end, stations), half - 0.34)
  // On the west side the mapped carriageway runs under the walls. A footway of
  // flags takes its edge there, and its kerb carries the lines.
  const west = [start, ...stations.filter((s) => s < end - 0.5), end].map((s) => {
    const [p, u] = station(s),
      wall = Math.min(half + 2, wallBeside(p, u))
    const off = (r: number): Vec2 => [p[0] + u[1] * r, p[1] - u[0] * r]
    const edge = Math.min(half, wall - walk)
    return { wall: off(wall), edge: off(edge), narrow: edge < half }
  })
  const heading = station(20)[1]
  west.slice(1).forEach((q, i) => {
    const o = west[i]
    if (o.narrow || q.narrow) tiled(k, [o.wall, o.edge, q.edge, q.wall], -0.003, 'flags:#c4bdb0', heading)
  })
  const line = west.map((q) => q.edge)
  terrain(k, () => strip(k, line, -0.12, 0, -0.001, -0.001, 'stone:#a7a298'))
  lines(line, 0.2)
}
