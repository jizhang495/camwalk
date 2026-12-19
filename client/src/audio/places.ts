import type { Pose } from '@camwalk/shared'
import { city, type Feature, type Vec2 } from '../geo'
import { region } from '../geo/region'

type Ear = Pick<Pose, 'x' | 'z' | 'yaw'>
export type Focus = { level: number; pan: number }
type Edge = { a: Vec2; b: Vec2; kind: 'traffic' | 'water' | 'leaves' | 'wood' | 'grit' }

// East and south are positive. The camera faces north at zero yaw. Ease
// through the centre of a source instead of flipping ears as we pass it.
export function direction(p: Ear, x: number, z: number, radius: number): Focus {
  const dx = x - p.x,
    dz = z - p.z
  const distance = Math.hypot(dx, dz)
  const t = Math.max(0, 1 - distance / radius)
  return {
    level: t * t * (3 - 2 * t),
    pan: (dx * Math.cos(p.yaw) - dz * Math.sin(p.yaw)) / (4 + distance),
  }
}

// Read the game's credited OSM ways once, on first use. At most nine local
// squares are searched, even on a teleport across the whole playable area.
const size = 96
const cell = (x: number) => Math.floor(x / size)
function buildIndex() {
  const grid = new Map<number, Edge[]>()
  function add(kind: Edge['kind'], a: Vec2, b = a) {
    const edge = { kind, a, b }
    for (let x = cell(Math.min(a[0], b[0])); x <= cell(Math.max(a[0], b[0])); x++) {
      for (let z = cell(Math.min(a[1], b[1])); z <= cell(Math.max(a[1], b[1])); z++) {
        const key = x * 1024 + z
        const bin = grid.get(key)
        if (bin) bin.push(edge)
        else grid.set(key, [edge])
      }
    }
  }
  function way(kind: Edge['kind'], { points }: Feature) {
    for (let i = 1; i < points.length; i++) add(kind, points[i - 1], points[i])
    if (kind === 'water') add(kind, points[points.length - 1], points[0])
  }
  for (const layer of [city, region]) {
    for (const f of layer.water) {
      if (
        f.tags.water === 'river' ||
        f.tags.name === 'River Cam' ||
        f.tags.name === 'Mill Pond' ||
        f.tags.water === 'lake'
      )
        way('water', f)
    }
    for (const f of layer.roads) {
      if (/^(primary|secondary|trunk|tertiary|motorway)$/.test(f.tags.highway)) way('traffic', f)
      if (/^(gravel|fine_gravel|compacted|unpaved|ground|dirt|grass)$/.test(f.tags.surface)) way('grit', f)
      if (f.tags.surface === 'wood') way('wood', f)
    }
  }
  for (const f of city.bridges) if (f.tags.name === 'Mathematical Bridge' && f.tags.highway) way('wood', f)
  for (const { point } of city.trees) add('leaves', point)
  for (const point of region.trees) add('leaves', point)
  return grid
}
let index: ReturnType<typeof buildIndex> | undefined
const ranges = { leaves: 38, water: 37, traffic: 94, wood: 1.8, grit: 1.65 }

// Great St Mary's west tower, Trinity's Great Court and the three flocks in
// RiverBirds. Positions of the towers and the audible ranges are estimates.
// https://www.trin.cam.ac.uk/about/great-court-run/
// https://www.cambridgeppf.org/wp-content/uploads/2025/04/cambridgeppfresponsemarketsquarejuly2021cfb6.pdf
const ducks = [
  [-135, 249],
  [-150, 220],
  [-230, 13],
]
export function surroundings(p: Ear) {
  const grid = (index ??= buildIndex())
  const fields = {
    leaves: { level: 0, pan: 0 },
    water: { level: 0, pan: 0 },
    traffic: { level: 0, pan: 0 },
    wood: { level: 0, pan: 0 },
    grit: { level: 0, pan: 0 },
    // Daytime clusters at shop windows and stalls, with a quieter perimeter.
    // https://www.youtube.com/watch?v=2SQKrPpGNkY&t=1242s (10 Aug 2025)
    // https://www.youtube.com/watch?v=lllz4SRNiTw&t=1672s (rain)
    market: direction(p, 96, -149, 60),
    parade: direction(p, 12, -36, 44),
    square: direction(p, 1334, 1076, 70),
    mary: direction(p, 39, -148, 245),
    trinity: direction(p, -49, -382, 190),
    ducks: { level: 0, pan: 0 },
  }
  for (const [x, z] of ducks) {
    const f = direction(p, x, z, 38)
    if (f.level > fields.ducks.level) fields.ducks = f
  }
  const cx = cell(p.x),
    cz = cell(p.z)
  for (let x = cx - 1; x <= cx + 1; x++) {
    for (let z = cz - 1; z <= cz + 1; z++) {
      const bin = grid.get(x * 1024 + z)
      if (!bin) continue
      for (const { a, b, kind } of bin) {
        const dx = b[0] - a[0],
          dz = b[1] - a[1]
        const len2 = dx * dx + dz * dz
        const t = len2 ? Math.max(0, Math.min(1, ((p.x - a[0]) * dx + (p.z - a[1]) * dz) / len2)) : 0
        const sx = a[0] + dx * t,
          sz = a[1] + dz * t
        if ((p.x - sx) ** 2 + (p.z - sz) ** 2 >= ranges[kind] ** 2) continue
        const f = direction(p, sx, sz, ranges[kind])
        if (f.level > fields[kind].level) fields[kind] = f
      }
    }
  }
  return fields
}

// The local pose comes from the walking controller after collision resolution.
// Reject seats, jumps, long gaps and position discontinuities. A slow frame
// must never cause a queue of missed steps to play on the next frame.
export function strides() {
  let last: Pose | undefined,
    then = 0,
    distance = 0,
    next = 0
  return (p: Pose, now: number) => {
    const before = last,
      elapsed = now - then
    last = p
    then = now
    const travel = before ? Math.hypot(p.x - before.x, p.z - before.z) : 0
    // The maximum 8 m/s walk can sprint at 1.6×, with Pilot emitting
    // poses at most every 45 ms. Allow one extra interval at tick boundaries.
    if (!before || p.seated || before.seated || elapsed > 0.45 || travel > (elapsed + 0.05) * 12.8) {
      distance = 0
      return false
    }
    const lift = p.y - before.y
    if (lift > 0.14 && lift > travel * 0.38) next = now + 0.4
    if (Math.abs(lift) > Math.max(0.115, travel * 0.4)) return false
    if (travel < 0.01) return false
    distance += travel
    if (distance < 0.69 || now < next) return false
    distance %= 0.69
    next = now + 0.17
    return true
  }
}
