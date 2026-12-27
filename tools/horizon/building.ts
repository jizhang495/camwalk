import type { Color, CylinderGeometry, Matrix4 } from 'three'
import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../client/src/three/kit'
import type { Pointing } from '../../client/src/three/masonry'
import { representative, weathers } from '../materials/representative'
import { stationArcade } from './station'
import type { Point, RGB, TriangleSink } from './types'
import { walls } from './walls'

// Building painters can also supply tree cards, gardens, driveway paving,
// lights and lettering. Other passes own the ground and the canopy.
const omit =
  /^(?:light|blades|xuLeaves|foliage|grass|litter|flags|pavers|asphalt|pavement|aggregate|herringbone|marking|setts|water|fence)$/
const panes = /^(?:glass|plateGlass|leaded|lamplitGlass|sash|lattice|\w+Window)$/
const same = (a: Point, b: Point) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2]
const average = (a: RGB, b: RGB): RGB => [(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5]

// On instanced walls the game darkens only the first metre above the
// street. Integrate that smoothstep with two samples over the affected
// part, then weight by the fraction of the wall above the local terrain.
function wallColour(matrix: Matrix4, finish: string, tint: Color, pointing?: Pointing) {
  const clean = representative(finish, tint, pointing, true)
  if (!weathers(finish)) return clean
  const m = matrix.elements
  const y = m[13] - terrainHeight(m[12], m[14])
  const half = (Math.abs(m[1]) + Math.abs(m[5]) + Math.abs(m[9])) / 2
  const lo = Math.max(0, y - half),
    hi = y + half
  if (lo >= 1 || hi <= lo) return clean
  const stained = Math.min(1, hi) - lo
  const mid = lo + stained / 2,
    offset = stained / Math.sqrt(12)
  const colourAt = (height: number) => representative(finish, tint, pointing, true, height)
  const foot = average(colourAt(mid - offset), colourAt(mid + offset))
  for (let i = 0; i < 3; i++) clean[i] += ((foot[i] - clean[i]) * stained) / (hi - lo)
  return clean
}

function local(matrix: Matrix4) {
  const m = matrix.elements
  return (x: number, y: number, z: number): Point => [
    m[12] + m[0] * x + m[4] * y + m[8] * z,
    m[13] + m[1] * x + m[5] * y + m[9] * z,
    m[14] + m[2] * x + m[6] * y + m[10] * z,
  ]
}

type Face = {
  a: Point
  b: Point
  c: Point
  colour: RGB
  finish: string
  fan?: { first: boolean; edge: Point[] }
}

// A fan can approximate an arch with a few chords. Split at the point
// farthest from the chord so the crown and shoulders stay symmetrical.
function deviation(a: Point, b: Point, c: Point) {
  const x = c[0] - a[0],
    y = c[1] - a[1],
    z = c[2] - a[2]
  const u = b[0] - a[0],
    v = b[1] - a[1],
    w = b[2] - a[2]
  const t = Math.max(0, Math.min(1, (x * u + y * v + z * w) / (x * x + y * y + z * z || 1)))
  return Math.hypot(u - t * x, v - t * y, w - t * z)
}

// Inspect the painter's already placed geometry before it becomes a draw
// batch. No view-dependent assumptions about which side faces the player.
// The output shader shades both sides of a single sheet.
export function reduceBuilding(k: Kit, id: string, error: number, emit: TriangleSink) {
  if (!Number.isFinite(error) || error <= 0) throw new Error('Invalid horizon error at ' + id)
  const facade = walls(error, emit)
  const station = id === 'w5639400' ? stationArcade(error, emit) : undefined
  // A fine band of slate can span the full slope, even if its altitude
  // would eliminate a small separate detail. Use projected area here.
  const minCross = error * Math.max(0.56, error * 0.34)
  function face(a: Point, b: Point, c: Point, colour: RGB) {
    const x = b[0] - a[0],
      y = b[1] - a[1],
      z = b[2] - a[2]
    const u = c[0] - a[0],
      v = c[1] - a[1],
      w = c[2] - a[2]
    const cross = (y * w - z * v) ** 2 + (z * u - x * w) ** 2 + (x * v - y * u) ** 2
    if (cross > minCross * minCross) emit(a, b, c, colour)
  }
  let pending: Face | undefined
  function flush() {
    if (!pending) return
    const { a, b, c, colour, fan } = pending
    if (fan) {
      const { first, edge } = fan
      function split(start: number, end: number) {
        let worst = error * 0.18,
          mid = -1
        for (let i = start + 1; i < end; i++) {
          const d = deviation(edge[start], edge[i], edge[end])
          if (d > worst) {
            worst = d
            mid = i
          }
        }
        if (mid < 0) face(first ? a : edge[start], first ? edge[start] : b, edge[end], colour)
        else {
          split(start, mid)
          split(mid, end)
        }
      }
      split(0, edge.length - 1)
    } else face(a, b, c, colour)
    pending = undefined
  }
  k.visitGeometry({
    triangle(a, b, c, finish, tint, pointing) {
      if (omit.test(finish) && !(finish === 'light' && station?.daylight(a, b, c))) return
      const colour = representative(finish, tint, pointing)
      if (station && finish === 'matte' && station.roundel(a, b, c, colour)) return
      // A Kit panel is two triangles with a common diagonal. Preserve
      // other triangles, including gable ends, roof hips and arch heads.
      if (pending && pending.finish === finish) {
        const common = same(pending.a, a) && same(pending.c, b)
        if (
          !pending.fan &&
          common &&
          facade.panel(a, pending.b, b, c, average(pending.colour, colour), panes.test(finish))
        ) {
          pending = undefined
          return
        }
        if (
          (common || (same(pending.b, b) && same(pending.c, a))) &&
          (!pending.fan || pending.fan.first === common) &&
          same(pending.colour, colour)
        ) {
          pending.fan ??= { first: common, edge: [common ? pending.b : pending.a, pending.c] }
          pending.fan.edge.push(c)
          pending.c = c
          return
        }
      }
      flush()
      pending = { a, b, c, finish, colour }
    },
    instance(shape, matrix, finish, tint, pointing) {
      if (omit.test(finish)) return
      const m = matrix.elements
      const size = (i: number) => Math.hypot(m[i], m[i + 1], m[i + 2])
      const x = size(0),
        y = size(4),
        z = size(8)
      if (shape.userData.inlay) {
        const p = local(matrix)
        const inserted = facade.panel(
          p(-0.5, -0.5, 0),
          p(0.5, -0.5, 0),
          p(0.5, 0.5, 0),
          p(-0.5, 0.5, 0),
          [tint.r, tint.g, tint.b],
          false,
          shape.userData.inlay(error < 1)
        )
        if (!inserted) throw new Error('Expected vertical landmark panel at ' + id)
        return
      }
      if (station && !shape.userData.shared && station.trim(shape.type, finish, tint, x, y, z, local(matrix)))
        return
      // Node tools can load Kit and the reducer through different Three
      // entry points. The geometry's type survives across those modules.
      if (!shape.userData.shared && shape.type === 'BoxGeometry') {
        // Keep the outer broad face of a shallow wall. For deeper volumes
        // keep all exposed sides, including the top of a flat roof.
        // Preserve end piers in a long arcade and the plinth across the
        // bay even at the coarse level. Lose small projecting brackets.
        const width = Math.min(error, Math.abs(m[5]) > 1.5 ? 0.34 : Math.max(x, z) > 2 ? 0.6 : Infinity)
        if (Math.max(x, y, z) < Math.min(2.25 * error, 0.7) && Math.min(x, y, z) < width && !panes.test(finish))
          return
        if ((x >= width ? 1 : 0) + (y >= width ? 1 : 0) + (z >= width ? 1 : 0) < 2) return
        const colour = wallColour(matrix, finish, tint, pointing)
        const world = local(matrix)
        const sizes = [x, y, z]
        for (let i = 0; i < 3; i++) {
          const j = (i + 1) % 3,
            l = (i + 2) % 3
          if (sizes[j] < width || sizes[l] < width) continue
          const corner = (u: number, v: number, s: number) =>
            i === 0 ? world(s, u, v) : i === 1 ? world(v, s, u) : world(u, v, s)
          for (const s of [0.5, -0.5]) {
            const up = m[4 * i + 1] * 2 * s
            if (up < -0.98 * sizes[i]) continue
            if (sizes[i] < width && (Math.abs(up) < 1e-6 ? s < 0 : up < 0)) continue
            const a = corner(-0.5, -0.5, s),
              b = corner(0.5, -0.5, s),
              c = corner(0.5, 0.5, s),
              d = corner(-0.5, 0.5, s)
            if (!facade.panel(a, b, c, d, colour, panes.test(finish))) {
              face(a, b, c, colour)
              face(a, c, d, colour)
            }
          }
        }
        return
      }
      if (
        !shape.userData.shared &&
        (shape.type === 'CylinderGeometry' || shape.type === 'IcosahedronGeometry')
      ) {
        const round = shape.type === 'IcosahedronGeometry'
        const radius = Math.max(x, z)
        const taper = round ? undefined : (shape as CylinderGeometry).parameters
        // A substantial upright stone drum and its short collars carry the
        // taper above them, as on St John's. Keep their vertical faces even
        // when one dimension falls below the normal simplification limit.
        // Wren's lantern has six much thinner shafts and a lead cap.
        const lantern = id === 'w136601302' && m[13] - terrainHeight(m[12], m[14]) > 14
        const support =
          taper &&
          Math.abs(m[5]) >= Math.max(0.15, 0.99 * y) &&
          (lantern ||
            ((finish === 'portland' || finish === 'stone') &&
              radius * Math.min(taper.radiusTop, taper.radiusBottom) >= 0.75))
        // A tall taper remains a spire at the coarse level. Its apex and
        // base stay at the original heights, even when its width is tiny.
        if (!support && radius < error * 0.5 && (Math.abs(m[5]) < Math.max(2, 2 * error) || radius < 0.1))
          return
        const colour = representative(finish, tint, pointing, true)
        const world = local(matrix)
        const sides = Math.min(
          taper?.radialSegments ?? Infinity,
          Math.max(4, Math.ceil(Math.PI / Math.acos(1 - Math.min(0.99, error / radius))))
        )
        const ring = (i: number, r: number, h: number) => {
          const angle = (2 * Math.PI * i) / sides
          return world(r * Math.sin(angle), h, r * Math.cos(angle))
        }
        const top = world(0, round ? 1 : 0.5, 0),
          bottom = world(0, round ? -1 : -0.5, 0)
        const high = taper?.radiusTop ?? 0,
          low = taper?.radiusBottom ?? 1
        // Flat decorative plaques read as a single disc.
        if (!round && !support && y < error) {
          const start = ring(0, 1, 0)
          for (let i = 2; i < sides; i++) face(start, ring(i - 1, 1, 0), ring(i, 1, 0), colour)
          return
        }
        for (let i = 0; i < sides; i++) {
          const a = ring(i, low, round ? 0 : -0.5),
            b = ring(i + 1, low, round ? 0 : -0.5)
          const c = ring(i + 1, high, 0.5),
            d = ring(i, high, 0.5)
          if (round) emit(b, a, bottom, colour)
          if (low > 0.001) emit(a, b, high > 0.001 ? c : top, colour)
          if (high > 0.001) emit(low > 0.001 ? a : bottom, c, d, colour)
          if (radius * high > error) emit(d, c, top, colour)
        }
        return
      }
      // Stamps may use non-unit dimensions and baked vertex tints, even
      // on a Three primitive. Read the original indexed vertices here.
      const p = shape.getAttribute('position')
      if (!p) return
      const world = local(matrix)
      const index = (i: number) => (shape.index ? shape.index.getX(i) : i)
      const vertex = (i: number) => world(p.getX(i), p.getY(i), p.getZ(i))
      const paint = shape.getAttribute('color')
      const colour = representative(finish, tint, pointing, true)
      const count = shape.index?.count ?? p.count
      for (let i = 0; i + 2 < count; i += 3) {
        const a = index(i),
          b = index(i + 1),
          c = index(i + 2)
        const rgb: RGB = [...colour]
        if (paint)
          for (let j = 0; j < 3; j++)
            rgb[j] *= (paint.getComponent(a, j) + paint.getComponent(b, j) + paint.getComponent(c, j)) / 3
        face(vertex(a), vertex(b), vertex(c), rgb)
      }
    },
  })
  flush()
  facade.finish()
}
