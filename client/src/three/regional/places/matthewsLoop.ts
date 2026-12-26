import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { noWaiting } from '../laidPavement'
import { part, stationsOf, stripe } from '../madingleyRoad'
import { castBollard } from '../matthewsGroundParts'
import { bikes, bins as wheeledBins } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { tiled } from '../stationRoadParts'
import { bins, bollards, cycles } from './plans/matthewsLoop'

// Paint on the loop road and the entrance of St Matthew's Gardens, with the things that stand
// beside them. Photographs are listed in the plan.
const road = (id: string) => region.roads.find((f) => f.id === id)!

/** One kerb of a street: 1 is right of its mapped direction. */
function kerb(id: string, side: number): Vec2[] {
  const f = road(id),
    last = f.points.length - 2
  return f.points.map((_, i): Vec2 => {
    const section = roadSection(f, Math.min(i, last)),
      [x, , z] = section.point(i > last ? 1 : 0, side * section.half, 0)
    return [x, z]
  })
}

/** Carriageway of the loop round one of its corners, with a straight piece of `lead` metres at each end. */
function corner(first: number, last: number, lead: number): Vec2[] {
  const f = road('w884149320'),
    n = f.points.length - 1
  const at = (i: number) => f.points[((i % n) + n) % n]
  const toward = (a: Vec2, b: Vec2): Vec2 => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [a[0] + ((b[0] - a[0]) * lead) / d, a[1] + ((b[1] - a[1]) * lead) / d]
  }
  const line = [toward(at(first), at(first - 1))]
  for (let i = first; i <= last; i++) line.push(at(i))
  line.push(toward(at(last), at(last + 1)))
  const half = roadSection(f, 0).half - 0.04
  const side = (r: number) =>
    line.map((p, i): Vec2 => {
      const a = line[Math.max(0, i - 1)],
        b = line[Math.min(line.length - 1, i + 1)]
      const [u, v] = [unit(a, p) ?? unit(p, b)!, unit(p, b) ?? unit(a, p)!]
      const [x, z] = [u[0] + v[0], u[1] + v[1]],
        d = (x * x + z * z) / 2
      return [p[0] - (z * r) / d, p[1] + (x * r) / d]
    })
  return [...side(half), ...side(-half).reverse()]
}
function unit(a: Vec2, b: Vec2): Vec2 | undefined {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  return d ? [(b[0] - a[0]) / d, (b[1] - a[1]) / d] : undefined
}

function* paint(k: Kit) {
  // The junction with the entrance is a table of buff blocks in a herringbone.
  const loop = road('w884149320'),
    section = roadSection(loop, 0)
  const at = (s: number, r: number): Vec2 => {
    const [x, , z] = section.point(s / section.d, r, 0)
    return [x, z]
  }
  const half = section.half - 0.04
  tiled(k, [at(56.6, half), at(83, half), at(83, -half), at(56.6, -half)], -0.003, 'herringbone:#eef4ea', 1.234)
  // So are the four corners, in a browner block: https://www.geograph.org.uk/photo/8287743 (3 April 2026)
  for (const [first, last] of [
    [2, 3],
    [4, 6],
    [7, 9],
    [10, 12],
  ])
    tiled(k, corner(first, last, 3), -0.003, 'herringbone:#e2e8df', 0.35)
  yield
  // Double yellow lines on the outer side, except across the mouth of the entrance.
  const outer = kerb('w884149320', 1),
    mouth = [63.4, 74.2]
  noWaiting(k, part(outer, 0, mouth[0]).reverse())
  noWaiting(k, part(outer, mouth[1]).reverse())
  // At the south-east corner on both sides: https://www.geograph.org.uk/photo/8287672 (3 April 2026)
  const inner = kerb('w884149320', -1),
    along = stationsOf(inner)
  noWaiting(k, part(inner, along[4] - 7, along[6] + 50))
  yield
  // Both sides of the entrance, short of the bends at its ends.
  noWaiting(k, part(kerb('w4678126', -1), 5.6, 36.6))
  noWaiting(k, part(kerb('w4678126', 1), 5.6, 36.6).reverse())
  // Worn middle line: https://www.geograph.org.uk/photo/4813578 (20 June 2015)
  const middle = part(road('w4678126').points, 4.6, 37)
  terrain(k, () => stripe(k, middle, 0, 0.08, 'marking:#8d8b85'))
  yield
  bikes(k, cycles)
  yield
  wheeledBins(k, bins)
  for (const post of bollards) castBollard(k, post)
}
export default { paint } satisfies Place
