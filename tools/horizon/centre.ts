import { terrainGridAt, terrainHeight } from '@camwalk/shared'
import { Color, ShapeUtils, Vector2 } from 'three'
import { city, type Vec2 } from '../../client/src/geo'
import { coreLawns } from '../../client/src/three/coreLawns'
import { clipStoreFace } from '../../client/src/three/grandArcade/terrain'
import { roadSection, streets } from '../../client/src/three/regional/roadSection'
import { streetAxes } from '../../client/src/three/streetPlan'
import { clipTerrainTriangle } from '../../client/src/three/terrainDrape'
import { camCutCells } from '../../client/src/three/terrainMesh'
import { representative } from '../materials/representative'
import type { Point, RGB, TriangleSink } from './types'

const lawn = representative('grass', new Color('#70a34e'))
const paving = representative('pavement', new Color('#e6dcc9'))
const market = representative('setts', new Color('#b7a39e'))
const road = representative('asphalt', new Color('#c8c3b7'))
const parade = representative('asphalt', new Color('#b8aea2').multiplyScalar(1.22))

function area(points: Vec2[]) {
  return Math.abs(ShapeUtils.area(points.map(([x, z]) => new Vector2(x, z))))
}

// Near Streets.ground is cut off with the static tiles. Bake just the broad
// surfaces into the continuous land layer, well under the near infill at
// -85 to -100 mm and above the distant support mesh at -360 mm.
export function reduceCentre(emit: TriangleSink) {
  const key = (x: number, z: number) => x * 8192 + z
  const cuts = new Set(Array.from(camCutCells(), ([x, z]) => key(x, z)))
  const lift = ([x, z]: Vec2): Point => [x, terrainHeight(x, z), z]

  // Check the planes we would actually emit against every DTM triangle
  // they intersect. Their height difference is linear on each intersection,
  // so its extrema occur at these corners. Keep whole patches on gentle
  // grades rather than transmitting all the one- and four-metre survey cuts.
  function patch(ring: Point[], colour: RGB, depth: number) {
    let high = 0,
      low = 0,
      wet = false
    for (let i = 2; i < ring.length; i++) {
      clipTerrainTriangle(ring[0], ring[i - 1], ring[i], (a, b, c) => {
        const x = (a[0] + b[0] + c[0]) / 3,
          z = (a[2] + b[2] + c[2]) / 3
        const { step } = terrainGridAt(x, z)
        if (cuts.has(key(Math.floor(x / step) * step, Math.floor(z / step) * step))) wet = true
        for (const [u, y, v] of [a, b, c]) {
          const d = y - terrainHeight(u, v)
          high = Math.max(high, d)
          low = Math.min(low, d)
        }
      })
    }
    if (wet || high - low > 0.2) {
      const xs = ring.map((p) => p[0]),
        zs = ring.map((p) => p[2])
      const dx = Math.max(...xs) - Math.min(...xs),
        dz = Math.max(...zs) - Math.min(...zs)
      // Split the whole convex outline before triangulating, so a diagonal
      // through a meadow doesn't turn into a succession of narrow slivers.
      if (Math.max(dx, dz) > (wet ? 8 : 24)) {
        const axis = dx > dz ? 0 : 2
        const middle = dx > dz ? Math.min(...xs) + dx / 2 : Math.min(...zs) + dz / 2
        const left: Point[] = [],
          right: Point[] = []
        let a = ring[ring.length - 1]
        for (const b of ring) {
          const u = a[axis] - middle,
            v = b[axis] - middle
          if (u * v < 0) {
            const t = u / (u - v)
            const p = lift([a[0] + t * (b[0] - a[0]), a[2] + t * (b[2] - a[2])])
            left.push(p)
            right.push(p)
          }
          if (v <= 0) left.push(b)
          if (v >= 0) right.push(b)
          a = b
        }
        patch(left, colour, depth)
        patch(right, colour, depth)
        return
      }
      if (wet) return
    }
    // Always remove the remaining overshoot, even on tiny steep faces.
    const drop = depth + Math.max(0, high - 0.04)
    const flat = ring.map(([x, y, z]): Point => [x, y - drop, z])
    const ground = (a: Point, b: Point, c: Point) => emit(a, b, c, colour)
    for (let i = 2; i < flat.length; i++) clipStoreFace(flat[0], flat[i - 1], flat[i], ground)
  }

  coreLawns({
    convexGround(points) {
      if (area(points) >= 100) patch(points.map(lift), lawn, 0.26)
    },
  })
  for (const f of city.plazas) {
    if (area(f.points) < 500) continue
    const rings = [f.points, ...(f.holes ?? [])].map((ps) => ps.map((p) => new Vector2(...p)))
    const triangles = ShapeUtils.triangulateShape(rings[0], rings.slice(1))
    const points = rings.flat().map((p) => lift([p.x, p.y]))
    const colour = f.id === 'r8117433' ? market : paving
    for (const [a, b, c] of triangles) patch([points[a], points[c], points[b]], colour, 0.23)
  }
  for (const f of streetAxes) {
    if (!streets.has(f.tags.highway) || f.tags.bridge || f.tags.tunnel) continue
    const colour = f.id === 'w3993048' ? parade : road
    for (let i = 0; i < f.points.length - 1; i++) {
      const { point, half, d } = roadSection(f, i)
      if (half < 2 || d < 0.02) continue
      const corner = (t: number, side: number) => {
        const [x, , z] = point(t, side * half, 0)
        return lift([x, z])
      }
      const a = corner(0, -1),
        b = corner(0, 1),
        c = corner(1, 1),
        e = corner(1, -1)
      patch([a, b, c], colour, 0.2)
      patch([a, c, e], colour, 0.2)
    }
  }
}
