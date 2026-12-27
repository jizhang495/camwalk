import { terrainHeight } from '@camwalk/shared'
import { city, type Feature, type Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { regionalDeckHeight } from '../regional/bridgeDecks'
import { places } from '../regional/places'
import { footWidth, profiles, roadSection, streets } from '../regional/roadSection'
import { isStationSquare } from '../regional/stationSquare'
import { backAt, kerbAt } from '../regional/sturtonEdges'
import { verge, verges } from '../regional/vergePlan'
import { nearest, occupies, roadWidth } from '../streetPlan'

// A path, or a carriageway and the footways either side of it.
type Strip = { a: Vec2; b: Vec2; half: number; edge: number; road: boolean; way: Feature }
const cell = 24
let strips: Map<number, Strip[]> | undefined
const squares = region.roads.filter(isStationSquare)
const bounds = squares.flatMap((f) => f.points)
const left = Math.min(...bounds.map((p) => p[0])),
  right = Math.max(...bounds.map((p) => p[0]))
const back = Math.min(...bounds.map((p) => p[1])),
  front = Math.max(...bounds.map((p) => p[1]))
function inSquare(x: number, z: number) {
  return x >= left && x <= right && z >= back && z <= front && squares.some((f) => occupies(x, z, f))
}

type Line = { x: number; z: number; offset: number }
function line([x, z]: Vec2, [a, b]: Vec2): Line {
  const length = Math.hypot(a - x, b - z)
  const u = (z - b) / length,
    v = (a - x) / length
  return { x: u, z: v, offset: u * x + v * z }
}
export const distanceToEdge = (p: Line, x: number, z: number) => p.x * x + p.z * z - p.offset

// On a grass verge the street study gives the combined grass and path width.
// Keep the actual path, crossings and the narrow strip behind the kerb clear.
const grass = new Map<string, Line[][]>()
for (const { way, from, to, side, at, footway } of verges) {
  const { near, far } = verge(footway)
  const corners = [at(from, near), at(to, near), at(to, far), at(from, far)]
  if (side < 0) corners.reverse()
  const edges = corners.map((a, i) => line(a, corners[(i + 1) % 4]))
  if (!grass.has(way)) grass.set(way, [])
  grass.get(way)!.push(edges)
}
function onGrass(way: Feature, x: number, z: number, margin = 0) {
  return grass.get(way.id)?.find((edges) => edges.every((edge) => distanceToEdge(edge, x, z) > margin))
}

function lay() {
  const grid = new Map<number, Strip[]>()
  function add(way: Feature, road: boolean, a: Vec2, b: Vec2, lane: number, edge: number) {
    const strip = { a, b, half: lane, edge, road, way }
    const right = Math.floor((Math.max(a[0], b[0]) + edge + 1) / cell),
      front = Math.floor((Math.max(a[1], b[1]) + edge + 1) / cell)
    for (let x = Math.floor((Math.min(a[0], b[0]) - edge - 1) / cell); x <= right; x++)
      for (let z = Math.floor((Math.min(a[1], b[1]) - edge - 1) / cell); z <= front; z++) {
        const list = grid.get(x * 65536 + z)
        if (list) list.push(strip)
        else grid.set(x * 65536 + z, [strip])
      }
  }
  const drawn = new Map([...places.values()].flatMap(({ kerbs = {} }) => Object.entries(kerbs)))
  const paved = new Set([...city.roads, ...profiles.keys()])
  for (const way of [...city.roads, ...region.roads]) {
    if (way.tags.tunnel === 'yes') continue
    const road = streets.has(way.tags.highway)
    const half = roadWidth(way) / 2
    const width = road && paved.has(way) ? footWidth(way) : 0
    const kerbs = drawn.get(way.id)
    const fitted = profiles.get(way)?.kerbs
    let station = 0
    for (let i = 0; i + 1 < way.points.length; i++) {
      const a = way.points[i],
        b = way.points[i + 1]
      if (!kerbs && !fitted?.[i] && !fitted?.[i + 1]) {
        add(way, road, a, b, half, half + width)
        continue
      }
      // Follow displaced centrelines and intermediate kerb bends. At a
      // taper use the wider end so the clearance covers the entire span.
      const section = roadSection(way, i)
      const length = section.d
      if (!length) continue
      const dx = (a[1] - b[1]) / length,
        dz = (b[0] - a[0]) / length
      const row = (t: number) => {
        if (kerbs) {
          const s = station + t * length
          const l = kerbAt(kerbs[-1], s),
            r = kerbAt(kerbs[1], s)
          const shift = (r - l) / 2
          return {
            point: [a[0] + (b[0] - a[0]) * t + dx * shift, a[1] + (b[1] - a[1]) * t + dz * shift] as Vec2,
            lane: (l + r) / 2,
            edge: Math.max(backAt(kerbs[-1], s) + shift, backAt(kerbs[1], s) - shift),
          }
        }
        const [x, , z] = section.point(t, 0, 0)
        const [u, , v] = section.point(t, half, 0)
        const lane = (u - x) * dx + (v - z) * dz
        return { point: [x, z] as Vec2, lane, edge: lane + width }
      }
      const bends = kerbs
        ? [...kerbs[-1], ...kerbs[1]]
            .map(([s]) => (s - station) / length)
            .filter((t) => t > 0 && t < 1)
            .sort((a, b) => a - b)
        : (section.bends ?? [])
      let last = row(0)
      for (const t of [...bends, 1]) {
        const next = row(t)
        add(way, road, last.point, next.point, Math.max(last.lane, next.lane), Math.max(last.edge, next.edge))
        last = next
      }
      station += length
    }
  }
  return grid
}

/**
 * Height to keep free over a mapped way at this point, in metres, or zero away
 * from them. A walker and the camera behind need 3 m. Traffic needs more.
 */
export function clearHeight(x: number, z: number, margin = 0) {
  strips ??= lay()
  let height = 0
  for (const { a, b, half, edge, road, way } of strips.get(
    Math.floor(x / cell) * 65536 + Math.floor(z / cell)
  ) ?? []) {
    const d = nearest(x, z, a, b)
    if (road && d < (half + margin) ** 2) return 4.2
    if (d < (edge + margin) ** 2 && !onGrass(way, x, z, margin)) height = 3
  }
  return height || (inSquare(x, z) ? 3 : 0)
}

/** The tree faces one tangent per nearby edge. Over the far side of
 * that line all branches and leaves must clear the given world height. */
export type Limit = Line & { height: number }
export function canopyLimits(x: number, z: number, reach: number) {
  strips ??= lay()
  const nearby: Strip[] = []
  for (let i = Math.floor((x - reach) / cell); i <= Math.floor((x + reach) / cell); i++)
    for (let j = Math.floor((z - reach) / cell); j <= Math.floor((z + reach) / cell); j++)
      for (const strip of strips.get(i * 65536 + j) ?? [])
        if (nearest(x, z, strip.a, strip.b) < (strip.edge + reach) ** 2 && !nearby.includes(strip))
          nearby.push(strip)
  const limits: Limit[] = []
  const ground = terrainHeight(x, z)
  if (inSquare(x, z)) limits.push({ x: 0, z: 0, offset: 0, height: ground + 3.2 })
  for (const { a, b, half, edge, road, way } of nearby) {
    const dx = b[0] - a[0],
      dz = b[1] - a[1]
    const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1)))
    const u = a[0] + dx * t,
      v = a[1] + dz * t
    const d = Math.sqrt((x - u) ** 2 + (z - v) ** 2)
    const nx = (x - u) / (d || 1),
      nz = (z - v) / (d || 1)
    const centreDeck = regionalDeckHeight(u, v) ?? 0
    function protect(radius: number, clear: number) {
      if (d > radius + reach) return
      const r = Math.min(d, radius)
      const a = u + nx * r,
        b = v + nz * r
      const y = Math.max(ground, terrainHeight(a, b), regionalDeckHeight(a, b) ?? 0, centreDeck)
      const height = y + clear + 0.2
      const plot = clear === 3 && onGrass(way, x, z)
      if (plot) for (const line of plot) limits.push({ ...line, height })
      else limits.push({ x: nx, z: nz, offset: nx * u + nz * v + radius, height })
    }
    if (road) protect(half, 4.2)
    if (!road || edge > half) protect(edge, 3)
  }
  return limits
}

/** What a branch of this reach passes over: the height to keep free, and the distance to the first path. */
export function headroom(x: number, z: number, angle: number, reach: number) {
  let height = 0,
    free = reach
  for (let r = 0.4; r < reach; r += 0.5) {
    const h = clearHeight(x + Math.sin(angle) * r, z + Math.cos(angle) * r, Math.min(1, reach * 0.2))
    if (h) free = Math.min(free, r)
    height = Math.max(height, h)
  }
  return { height, free }
}
