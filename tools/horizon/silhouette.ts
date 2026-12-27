import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../client/src/geo'
import type { Kit } from '../../client/src/three/kit'
import { reduceBuilding } from './building'
import type { Point, RGB, TriangleSink } from './types'

// The principal station arcade, King's, St John's, Great St Mary's and
// the University Library have bespoke silhouettes even at the horizon.
const landmarks = new Set(['w5639400', 'w164848633', 'w158913949', 'w26344507', 'r1950099'])
const special =
  /^(?:chapel|church|cathedral|tower|bell_tower|water_tower|chimney|spire|minaret|mosque|synagogue)$/
function preserve({ id, tags }: Feature) {
  return (
    landmarks.has(id) ||
    /\b(?:chapel|church|spire|tower|cathedral)$/i.test(tags.name) ||
    [tags.building, tags['building:part'], tags.man_made, tags['roof:shape']].some((t) => special.test(t))
  )
}

type Surface = {
  a: Point
  b: Point
  c: Point
  colour: RGB
  area: number
  projection: number
  top: number
}

function mean(faces: Surface[], fallback: RGB): RGB {
  const rgb: RGB = [0, 0, 0]
  let total = 0
  for (const f of faces) {
    total += f.area
    for (let j = 0; j < 3; j++) rgb[j] += f.colour[j] * f.area
  }
  if (!total) return fallback
  for (let j = 0; j < 3; j++) rgb[j] /= total
  return rgb
}

// Remove minor bays and nearly collinear survey points. Leave the main
// corners in their surveyed positions, including on inner courts.
function contour(points: Vec2[], tolerance: number) {
  const ring = points.map((p) => new Vector2(...p))
  if (ring.length > 1 && ring[0].equals(ring[ring.length - 1])) ring.pop()
  while (ring.length > 3) {
    let found = -1,
      best = tolerance
    for (let i = 0; i < ring.length; i++) {
      const a = ring[(i + ring.length - 1) % ring.length],
        b = ring[i],
        c = ring[(i + 1) % ring.length]
      const dx = c.x - a.x,
        dz = c.y - a.y
      const t = Math.max(0, Math.min(1, ((b.x - a.x) * dx + (b.y - a.y) * dz) / (dx * dx + dz * dz || 1)))
      const d = Math.hypot(b.x - a.x - t * dx, b.y - a.y - t * dz)
      if (d < best) {
        found = i
        best = d
      }
    }
    if (found < 0) break
    ring.splice(found, 1)
  }
  return ring
}

// Query the upper envelope of the painted roof, in game coordinates.
// Tiny finials and coping stones do not set the pitch of a whole roof.
function sampler(roofs: Surface[], eave: number, fallback: RGB) {
  const cache = new Map<string, { point: Point; colour: RGB }>()
  return (x: number, z: number) => {
    const key = Math.round(x * 100) + ',' + Math.round(z * 100)
    const hit = cache.get(key)
    if (hit) return hit
    let height = -Infinity,
      colour = fallback
    for (const f of roofs) {
      const { a, b, c } = f
      const dx = x - a[0],
        dz = z - a[2]
      const u = (dx * (c[2] - a[2]) - dz * (c[0] - a[0])) / f.projection
      if (u < -0.0001 || u > 1.0001) continue
      const v = (dz * (b[0] - a[0]) - dx * (b[2] - a[2])) / f.projection
      if (v < -0.0001 || u + v > 1.0001) continue
      const y = a[1] + (b[1] - a[1]) * u + (c[1] - a[1]) * v
      if (y > height) {
        height = y
        colour = f.colour
      }
    }
    const point: Point = [x, height === -Infinity ? eave : height, z]
    const result = { point, colour }
    cache.set(key, result)
    return result
  }
}

// Split the worst edge first, on BOTH triangles that use it. A rectangular
// terrace then gains just one ridge and two gables. Triangular hips can
// also rise away from the boundary, so sample each triangle's centre.
function refine(points: Point[], faces: number[][], sample: ReturnType<typeof sampler>, error: number) {
  for (let cut = 0; cut < 9; cut++) {
    let difference = error * 0.52,
      edge = -1,
      target = -1,
      vertex: Point | undefined
    for (const [i, face] of faces.entries()) {
      const [a, b, c] = face.map((n) => points[n])
      function check(x: number, y: number, z: number, j: number) {
        const p = sample(x, z).point
        const d = Math.abs(p[1] - y)
        if (d > difference + 1e-5) {
          difference = d
          edge = j
          target = i
          vertex = p
        }
      }
      for (let j = 0; j < 3; j++) {
        const p = points[face[j]],
          q = points[face[(j + 1) % 3]]
        if (Math.hypot(p[0] - q[0], p[2] - q[2]) > error)
          check((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2, j)
      }
      if (Math.abs((b[0] - a[0]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[0] - a[0])) > 2 * error * error)
        check((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3, -1)
    }
    if (!vertex) return
    const n = points.push(vertex) - 1,
      t = faces[target]
    if (edge < 0) {
      faces.splice(target, 1, [t[0], t[1], n], [t[1], t[2], n], [t[2], t[0], n])
    } else {
      const a = t[edge],
        b = t[(edge + 1) % 3]
      for (let i = faces.length - 1; i >= 0; i--) {
        const f = faces[i]
        if (!f.includes(a) || !f.includes(b)) continue
        const j = f.findIndex((id) => id !== a && id !== b)
        faces.splice(i, 1, [f[j], f[(j + 1) % 3], n], [f[j], n, f[(j + 2) % 3]])
      }
    }
  }
}

// Each coarse wall integrates its own windows and brick in linear light.
// Match by both position and orientation to avoid mixing a return with
// the street face or picking up another wing across a courtyard.
function wallTint(walls: Surface[], a: Point, b: Point, fallback: RGB) {
  const length = Math.hypot(b[0] - a[0], b[2] - a[2])
  const dx = (b[0] - a[0]) / length,
    dz = (b[2] - a[2]) / length
  const nearby = walls.filter((f) => {
    const x = (f.a[0] + f.b[0] + f.c[0]) / 3 - a[0],
      z = (f.a[2] + f.b[2] + f.c[2]) / 3 - a[2]
    const u = x * dx + z * dz
    if (u < -0.3 || u > length + 0.3 || Math.abs(x * dz - z * dx) > 1.2) return false
    const aligned = (p: Point) => Math.abs((p[0] - a[0]) * dz - (p[2] - a[2]) * dx) < 1.2
    return aligned(f.a) && aligned(f.b) && aligned(f.c)
  })
  return mean(nearby, fallback)
}

/** Coarsest tier only. Reuse the painter's own surfaces and material
 * averages without requiring a second set of hand-authored models. */
export function reduceSilhouette(k: Kit, b: Feature, error: number, emit: TriangleSink) {
  if (preserve(b)) return reduceBuilding(k, b.id, error, emit)
  const source: Surface[] = []
  let base = Infinity,
    peak = -Infinity
  reduceBuilding(k, b.id, error, (a, b, c, colour) => {
    const x = b[0] - a[0],
      y = b[1] - a[1],
      z = b[2] - a[2]
    const dx = c[0] - a[0],
      dy = c[1] - a[1],
      dz = c[2] - a[2]
    const projection = x * dz - z * dx
    const area = Math.hypot(y * dz - z * dy, projection, x * dy - y * dx)
    const top = Math.max(a[1], b[1], c[1])
    base = Math.min(base, a[1], b[1], c[1])
    peak = Math.max(peak, top)
    source.push({ a, b, c, colour, projection, area, top })
  })
  const original = () => {
    for (const { a, b, c, colour } of source) emit(a, b, c, colour)
  }
  if (source.length <= 26 || b.points.length < 3) return original()
  const walls = source.filter((f) => Math.abs(f.projection) < f.area * 0.1)
  const roofs = source.filter((f) => f.top > base + 1 && Math.abs(f.projection) > Math.max(0.76, f.area * 0.24))
  if (!walls.length || !roofs.length) return original()
  const largest = walls.reduce((a, b) => (a.area > b.area ? a : b))
  const eave = largest.top
  // Some towers are modelled inside a more generally tagged footprint.
  // Leave both a tall narrow shaft and a spire on a wider hall intact.
  const height = peak - base
  if (
    height > 22 &&
    (peak - eave > 8 || b.points.every(([x, z]) => Math.hypot(x - b.points[0][0], z - b.points[0][1]) < height))
  )
    return original()
  const rings = [b.points, ...(b.holes ?? [])].map((loop) => contour(loop, Math.min(0.74, error * 0.4)))
  const triangles = ShapeUtils.triangulateShape(rings[0], rings.slice(1))
  if (!triangles.length) return original()
  const wall = mean(walls, largest.colour)
  const sample = sampler(roofs, eave, mean(roofs, wall))
  const points = rings.flat().map(({ x, y }) => sample(x, y).point)
  refine(points, triangles, sample, error)
  // The remaining unpaired edges bound the outer ring and all holes.
  const boundary = new Map<number, [Point, Point]>()
  for (const face of triangles) {
    for (let j = 0; j < 3; j++) {
      const u = face[j],
        v = face[(j + 1) % 3]
      const key = Math.min(u, v) * points.length + Math.max(u, v)
      if (!boundary.delete(key)) boundary.set(key, [points[u], points[v]])
    }
  }
  const cost = triangles.length + 2 * boundary.size
  if (cost >= source.length) return original()
  for (const face of triangles) {
    const [a, b, c] = face.map((i) => points[i])
    emit(a, c, b, sample((a[0] + b[0] + c[0]) / 3, (a[2] + b[2] + c[2]) / 3).colour)
  }
  for (const [a, b] of boundary.values()) {
    const c: Point = [b[0], base, b[2]],
      d: Point = [a[0], base, a[2]]
    const colour = wallTint(walls, a, b, wall)
    emit(a, b, c, colour)
    emit(a, c, d, colour)
  }
  // Keep the actual sides of one or two projecting chimney stacks rather
  // than lifting the whole ridge to their height.
  const rise = peak - Math.max(...points.map((p) => p[1]))
  if (rise > 0.45 && rise < 4) {
    const stack = walls.filter(({ a, b, c, top }) => {
      if (peak - top > 0.12 || top - Math.min(a[1], b[1], c[1]) > 4) return false
      return (
        Math.max(
          Math.hypot(a[0] - b[0], a[2] - b[2]),
          Math.hypot(b[0] - c[0], b[2] - c[2]),
          Math.hypot(c[0] - a[0], c[2] - a[2])
        ) < 2
      )
    })
    if (stack.length <= 16 && cost + stack.length < source.length)
      for (const f of stack) emit(f.a, f.b, f.c, f.colour)
  }
}
