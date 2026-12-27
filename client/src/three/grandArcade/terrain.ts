import { terrainGridAt } from '@camwalk/shared'
import { hallPoint } from '../arcadePlan'
import type { GroundPoint } from '../terrainDrape'
import { jlBounds } from './jlPlan'
import { jlStreetEntrances, jlStreetSections } from './jlStreetPlan'

// Set the cut 5 cm behind the four walls. The terrain crosses the store
// between LG and G, so changing just the height of its floor is insufficient.
const { left, right, near, far } = jlBounds
function corner(x: number, s: number): GroundPoint {
  const [u, v] = hallPoint(x, s)
  return [u, 0, v]
}
const basement = [
  corner(right + 0.05, far + 0.05),
  corner(left - 0.05, far + 0.05),
  corner(left - 0.05, near - 0.05),
  corner(right + 0.05, near - 0.05),
]
// The ramp and its level landing are separate convex cuts. Their last
// 5 cm overlap the basement so there is no lip at the sales floor.
const holes = [basement]
for (const entrance of jlStreetEntrances) {
  const rows = jlStreetSections(entrance)
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1],
      b = rows[i]
    holes.push([a.left, a.right, b.right, b.left].map((p) => corner(...p)))
  }
}
const corners = holes.flat()
const grid = terrainGridAt(basement[0][0], basement[0][2])
const { step } = grid
// Align to whole cells and continue to the edge of this heightfield.
// The two remaining strips fit above and below the store without a
// further field seam across the high street.
export const storeCut = {
  step,
  x: Math.floor(Math.min(...corners.map((p) => p[0])) / step) * step,
  z: Math.floor(Math.min(...corners.map((p) => p[2])) / step) * step,
  east: grid.east,
  south: Math.ceil(Math.max(...corners.map((p) => p[2])) / step) * step,
}

type Side = (point: GroundPoint) => number
const outlines = holes.map((hole) =>
  hole.map(([x, , z], i): Side => {
    const [u, , v] = hole[(i + 1) % hole.length]
    return (p) => {
      const cross = (p[2] - z) * (u - x) - (p[0] - x) * (v - z)
      return Math.abs(cross) < 1e-7 ? 0 : cross
    }
  })
)

// Each clockwise edge keeps one strip of the survey outside the cut.
// Only the part on the inside can still meet the next edge.
function surround(points: GroundPoint[], outline: Side[]) {
  const original = points
  const strips: GroundPoint[][] = []
  for (const side of outline) {
    const outer: GroundPoint[] = [],
      inner: GroundPoint[] = []
    let a = points.at(-1)!,
      da = side(a)
    for (const b of points) {
      const db = side(b)
      if (da * db < 0) {
        const t = da / (da - db)
        const cut: GroundPoint = [
          a[0] + (b[0] - a[0]) * t,
          a[1] + (b[1] - a[1]) * t,
          a[2] + (b[2] - a[2]) * t,
        ]
        inner.push(cut)
        outer.push(cut)
      }
      if (db >= 0) outer.push(b)
      if (db <= 0) inner.push(b)
      a = b
      da = db
    }
    if (outer.length >= 3) strips.push(outer)
    if (inner.length < 3) return [original]
    points = inner
  }
  return strips
}

type Face = (a: GroundPoint, b: GroundPoint, c: GroundPoint) => void

// Share the basement and both ramp openings with the distant ground.
// Its triangles already have heights, so preserve their planes at the cut.
export function clipStoreFace(a: GroundPoint, b: GroundPoint, c: GroundPoint, emit: Face) {
  if (
    Math.max(a[0], b[0], c[0]) <= storeCut.x ||
    Math.min(a[0], b[0], c[0]) >= storeCut.east ||
    Math.max(a[2], b[2], c[2]) <= storeCut.z ||
    Math.min(a[2], b[2], c[2]) >= storeCut.south
  )
    return emit(a, b, c)
  // Cut just the faces crossing a wall. Keeping the original faces
  // elsewhere also avoids thin slivers along the stone tile edge.
  let strips: GroundPoint[][] | undefined
  for (const outline of outlines) {
    if (outline.some((d) => d(a) >= 0 && d(b) >= 0 && d(c) >= 0)) continue
    if (outline.every((d) => d(a) <= 0 && d(b) <= 0 && d(c) <= 0)) return
    strips = strips ? strips.flatMap((p) => surround(p, outline)) : surround([a, b, c], outline)
  }
  if (!strips) return emit(a, b, c)
  for (const strip of strips) for (let i = 2; i < strip.length; i++) emit(strip[0], strip[i - 1], strip[i])
}

// Restore the original survey rows, columns and diagonals around all
// openings, for both the visible stone and the physics mesh.
export function storeSurround(emit: Face) {
  for (let z = storeCut.z; z < storeCut.south; z += step) {
    for (let x = storeCut.x; x < storeCut.east; x += step) {
      const a: GroundPoint = [x, 0, z],
        c: GroundPoint = [x + step, 0, z + step]
      clipStoreFace(a, [x, 0, z + step], c, emit)
      clipStoreFace(a, c, [x + step, 0, z], emit)
    }
  }
}
