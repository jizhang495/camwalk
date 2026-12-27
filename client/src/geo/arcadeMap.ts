import type { Vec2 } from './index'
import { ink, mapPoint, type View } from './atlas'
import { arcadeFloorHeight, arcadeFloors, arcadeStops, floorForHeight } from './arcadeStops'
import { arcadeFloor, hallLocal, hallPoint } from '../three/arcadePlan'
import { arcadeHeight, arcadeSolids } from '../three/grandArcade/collision'
import { arcadeDeck, escalators, cabins, cabinAt } from '../three/grandArcade/decks'
import { jlStreetEntrances } from '../three/grandArcade/jlStreetPlan'
import { inLibrary } from '../three/grandArcade/libraryPlan'
import { sameLevel } from '../three/motor'
import { streetClear } from '../three/streetPlan'
import type { WalkPlan, Waypoint } from './walkingRoute'

type Pen = CanvasRenderingContext2D

// The floor buttons only belong on the detailed paper map. Test points
// along the public passages. The full bounding rectangle covers several
// unrelated streets.
const passages = [
  ...jlStreetEntrances.map(({ x, s }) => [x, s]),
  [-57, 22],
  [-50, 39],
  [-49, 52],
  [-19, 63],
  [-13, 75],
  [0, 8],
  [0, 34],
  [0, 57],
  [-8, 95],
  [6, 72],
  [20, 87],
  [45, 94],
  [70, 102],
  [70, 119],
  [82, 132],
  [98, 57],
  [98, 78],
  [98, 99],
  [94, 122],
  [121, 107],
  [142, 107],
  [155, 107],
].map(([x, s]) => hallPoint(x, s))
const floorPins = arcadeFloors.map(({ level }) => arcadeStops.filter((p) => p.level === level && !p.searchOnly))
const lifts = cabins.map(({ lift, pos }) => ({
  lift,
  pos,
  levels: lift.stops.map((h) => floorForHeight(arcadeFloor + h, pos).level),
}))
const flights = escalators.map(({ x, s, base, rise }) => {
  const pos = hallPoint(x, s)
  return { pos, levels: [base, base + rise].map((h) => floorForHeight(arcadeFloor + h, pos).level) }
})
// Keep the lift arrows and the middle of each stair symbol free of text.
export const floorSymbols = arcadeFloors.map(({ level }) =>
  [...lifts, ...flights].filter((l) => l.levels.includes(level)).map((l) => l.pos)
)
const visible = (v: View, [x, z]: Vec2) =>
  Math.abs(x - v.x) * v.scale < v.width * 0.5 && Math.abs(z - v.z) * v.scale < v.height * 0.5
export function showsArcade(v: View) {
  if (v.scale < 2.6) return false
  if (inLibrary(...hallLocal(v.x, v.z))) return true
  if (arcadeHeight(v.x, v.z, arcadeFloors.at(-1)!.y) !== undefined) return true
  const near = ([x, z]: Vec2) =>
    Math.abs(x - v.x) < Math.min(42, (v.width * 0.42) / v.scale) &&
    Math.abs(z - v.z) < Math.min(42, (v.height * 0.42) / v.scale)
  return passages.some(near) || arcadeStops.some((p) => near(p.pos))
}

// An upstairs pin should stay on the chosen landing. The height query
// also finds surfaces far below a void, so check the return level.
export function droppedPin(pos: Vec2, level?: number): Waypoint | undefined {
  const pin: Waypoint = { name: 'Dropped pin', pos }
  if (level !== undefined) {
    const feet = arcadeFloorHeight(level, pos)
    if (cabinAt(...pos, feet)) return
    const y = arcadeHeight(...pos, feet)
    if (y !== undefined && sameLevel(y, feet) && floorForHeight(y, pos).level === level) {
      if (!streetClear(...pos, 0.36, false, y)) return
      pin.y = y
    } else if (level !== 0) {
      // The roof steps back over level two. A missing level-three floor
      // here is still inside the library, never a street destination.
      if (
        inLibrary(...hallLocal(...pos)) ||
        arcadeFloors.some((floor) => arcadeHeight(...pos, floor.y) !== undefined)
      )
        return
    }
  }
  return pin
}

export function arcadeLevel({ x, z, y }: { x: number; z: number; y: number }) {
  // A moving lift carries the marker but is never a fixed pin location.
  const car = cabinAt(x, z, y)
  if (car) {
    const level = floorForHeight(y, [x, z]).level
    if (car.stops.some((h) => floorForHeight(arcadeFloor + h, [x, z]).level === level)) return level
  }
  const feet = arcadeHeight(x, z, y)
  if (feet !== undefined && sameLevel(y, feet)) return floorForHeight(feet, [x, z]).level
}

// The upper galleries do not all extend into Lion Yard. When changing
// floors there, bring the nearest public landing into the current view.
export function viewFloor(v: View, level: number) {
  const pins = floorPins[level + 1]
  if (pins.some((p) => visible(v, p.pos)) || droppedPin([v.x, v.z], level)?.y !== undefined) return v
  const d = (p: Vec2) => Math.hypot(v.x - p[0], v.z - p[1])
  const [x, z] = pins.reduce((best, p) => (d(p.pos) < d(best.pos) ? p : best)).pos
  return { ...v, x, z }
}

// A single route may visit the same X,Z many times. Break it into
// runs on this floor, keeping the approach to each change of level.
export function routeRuns(path: Vec2[], heights?: (number | undefined)[], level?: number) {
  if (!heights || level === undefined) return [path]
  const runs: Vec2[][] = []
  let start = -1
  for (let i = 0; i < path.length; i++) {
    const y = heights[i]
    if (y === undefined || floorForHeight(y, path[i]).level === level) {
      if (start < 0) start = i
    } else if (start >= 0) {
      runs.push(path.slice(start, i))
      start = -1
    }
  }
  if (start >= 0) runs.push(path.slice(start))
  return runs
}

export function drawRoute(p: Pen, v: View, route: WalkPlan, level?: number, mini = false) {
  for (const run of routeRuns(route.path, route.heights, level)) ink(p, v, run, mini)
}

function polygon(path: Path2D, points: Vec2[]) {
  path.moveTo(...points[0])
  for (let i = 1; i < points.length; i++) path.lineTo(...points[i])
  path.closePath()
}

// Cache just the selected indoor geometry. The ground map already has
// the shop islands cut out. On other levels cover those openings before
// drawing the public slabs, including bridges and the store aisles.
function floorPaths(level: number) {
  const cover = new Path2D(),
    floor = new Path2D(),
    walls = new Path2D(),
    fixtures = new Path2D(),
    stairs = new Path2D()
  if (level !== 0) for (const building of arcadeSolids.keys()) polygon(cover, building.points)
  const world = (point: Vec2) => hallPoint(...point)
  // Pick the height band at each feature. One map view can contain the
  // library and the higher gallery beside it on the same numbered floor.
  const centre = (a: Vec2, b: Vec2) => hallPoint((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
  for (const { points, y, ceiling } of arcadeDeck.slabs) {
    if (ceiling) continue
    const pos = centre(points[0], points[2])
    const low = typeof y === 'number' ? y : Math.min(...y)
    const high = typeof y === 'number' ? y : Math.max(...y)
    if (
      floorForHeight(arcadeFloor + low, pos).level > level ||
      floorForHeight(arcadeFloor + high, pos).level < level
    )
      continue
    const ramp = high - low > 1.5
    const ring = points.map(world)
    polygon(ramp ? stairs : floor, ring)
    if (ramp) {
      // Across the library stairs the first edge points uphill.
      const [a, b, c, d] =
        typeof y !== 'number' && Math.abs(y[1] - y[0]) > Math.abs(y[3] - y[0])
          ? [ring[0], ring[3], ring[2], ring[1]]
          : ring
      const count = Math.ceil(Math.hypot(a[0] - d[0], a[1] - d[1]) / 0.68)
      for (let i = 1; i < count; i++) {
        const t = i / count
        walls.moveTo(a[0] + (d[0] - a[0]) * t, a[1] + (d[1] - a[1]) * t)
        walls.lineTo(b[0] + (c[0] - b[0]) * t, b[1] + (c[1] - b[1]) * t)
      }
    }
  }
  for (const { points, base, height } of arcadeDeck.fixtures) {
    const h = arcadeFloorHeight(level, centre(points[0], points[2])) - arcadeFloor
    if (base < h + 1 && base + height > h + 0.06) polygon(fixtures, points.map(world))
  }
  for (const { a, b, base, top, endBase = base, endTop = top } of arcadeDeck.walls) {
    const h = arcadeFloorHeight(level, centre(a, b)) - arcadeFloor
    if (Math.min(base, endBase) > h + 1 || Math.max(top, endTop) < h + 0.1) continue
    walls.moveTo(...world(a))
    walls.lineTo(...world(b))
  }
  return { cover, floor, walls, fixtures, stairs }
}
const layers = new Map<number, ReturnType<typeof floorPaths>>()
export function drawArcade(p: Pen, v: View, level: number) {
  if (!layers.has(level)) layers.set(level, floorPaths(level))
  const { cover, floor, walls, fixtures, stairs } = layers.get(level)!
  p.save()
  p.translate(...mapPoint(v, [0, 0]))
  p.scale(v.scale, v.scale)
  p.lineJoin = 'round'
  p.fillStyle = '#fae6c6'
  p.fill(cover)
  p.fillStyle = '#fbfdfb'
  p.fill(floor)
  p.fillStyle = '#dec59d'
  p.fill(fixtures)
  p.fillStyle = '#b4dcd9'
  p.fill(stairs)
  p.lineWidth = Math.max(0.12, 0.9 / v.scale)
  p.strokeStyle = '#658586'
  p.stroke(walls)
  p.restore()
  if (v.scale < 2.6) return
  p.save()
  p.font = 'bold 12px Arial,sans-serif'
  p.textAlign = 'center'
  p.textBaseline = 'middle'
  for (const { pos, levels } of lifts) {
    if (!levels.includes(level)) continue
    const [x, y] = mapPoint(v, pos)
    p.fillStyle = '#236864'
    p.fillRect(x - 9, y - 8, 18, 16)
    p.fillStyle = 'white'
    p.fillText('↑↓', x, y)
  }
  p.restore()
}
