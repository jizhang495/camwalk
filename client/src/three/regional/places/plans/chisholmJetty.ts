import type { Vec2 } from '../../../../geo'
import { region } from '../../../../geo/region'
import { length, roadWidth } from '../../../roadPlan'
import { boundarySpan } from '../../boundarySpan'
import type { PlacePlan } from '../../places'

// The public jetty runs west through both underpasses. Keep the
// centreline at ground level and the physical rails below the high path.
const east = region.roads.find((f) => f.id === 'w1003740771')!
const west = region.roads.find((f) => f.id === 'w38503098')!
const line = [...east.points, ...west.points.slice(1)]
type Row = [land: Vec2, river: Vec2]
const normal = (a: Vec2, b: Vec2): Vec2 => {
  const d = length(a, b)
  return [(a[1] - b[1]) / d, (b[0] - a[0]) / d]
}
// A shared mitre avoids a gap at the width change. Blend the 2.60 m
// section into the narrower 2 m outlet under the Chisholm Trail.
const normals = line.slice(1).map((p, i) => normal(line[i], p))
const bends = line.map(([x, z], i): Row => {
  const a = normals[i - 1] ?? normals[0]
  const b = normals[i] ?? a
  const half = roadWidth(i < east.points.length ? east : west) * 0.5 + 0.1
  const scale = half / (1 + a[0] * b[0] + a[1] * b[1])
  const u = (a[0] + b[0]) * scale,
    v = (a[1] + b[1]) * scale
  return [
    [x - u, z - v],
    [x + u, z + v],
  ]
})
const solids: NonNullable<PlacePlan['solids']> = []
export const rows: Row[] = [bends[0]]
for (let i = 1; i < line.length; i++) {
  const n = Math.ceil(length(line[i - 1], line[i]) / 1.72)
  let start = bends[i - 1]
  for (let j = 1; j <= n; j++) {
    const point = (side: 0 | 1): Vec2 => {
      const a = bends[i - 1][side],
        b = bends[i][side]
      return [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
    }
    const end: Row = [point(0), point(1)]
    rows.push(end)
    if (j % 3 && j !== n) continue
    for (let side = 0; side < 2; side++) {
      const [a, b, c, d] = boundarySpan(start[side], end[side], 0.082).points
      solids.push(['rail-' + i + '-' + j + '-' + side, [a, b, c, d], 1.18, 'ground'])
    }
    start = end
  }
}
export default {
  bounds: [2623, -1791, 2686, -1769],
  ways: [east.id, west.id],
  solids,
} satisfies PlacePlan
