import type { Vec2 } from '../../geo'
import { arcadeFloorHeight, floorForHeight, shopApproach } from '../../geo/arcadeStops'
import { arcadeFloor, arcadePoint, hallLocal, hallPoint, lobbyDepth } from '../arcadePlan'
import { radius, sameLevel } from '../motor'
import { length as distance, nearest, streetClear } from '../streetPlan'
import { arcadeHeight, arcadeLevelClear } from './collision'
import { costaAisle } from './courtFixtures'
import { arcadeDeck, escalators } from './decks'
import { escalatorBelt, escalatorHeight, escalatorLocal, escalatorPoint, type Escalator } from './escalators'
import { jlDeck } from './jlDeck'
import { jlBounds, jlHeights } from './jlPlan'
import { jlStreetEntrances, jlStreetPoint } from './jlStreetPlan'
import { first, second } from './levels'
import { libraryDeck } from './libraryDeck'
import { fitPoint } from './libraryFit'
import { libraryFittings } from './libraryLayout'
import {
  inLibrary,
  libraryBase,
  libraryDoor,
  libraryEscalators,
  libraryFloor,
  libraryLevels,
  libraryLift,
  libraryStair,
} from './libraryPlan'
import { libraryStairDeck } from './libraryStairDeck'
import { liftPoint } from './liftPlan'
import { shopSlabs } from './retailCollision'
import { shopFixtures } from './retailLayout'
import { shopAt } from './retailPlan'
import { shopPoint, type Shop } from './retailTypes'

// Public positions and heights use the same world coordinates as walkingRoute.
// The floor number is the map selection, even where two floors share a pin.
export type ArcadePoint = { pos: Vec2; level: number; room?: string; y?: number }
export type ArcadeRoute = { path: Vec2[]; heights: (number | undefined)[] }
type Route = (start: Vec2, end: Vec2, fromY?: number, toY?: number) => Vec2[]
type Belt = { pair: Escalator; direction: number }
type Leg = { to: Stop; length: number; clear?: boolean }
type Stop = { pos: Vec2; y: number; belt?: Belt; next?: Leg[] }
type Room = Shop | 'library'

const cost = (a: Stop, b: Stop) => Math.hypot(a.pos[0] - b.pos[0], a.pos[1] - b.pos[1], a.y - b.y)
const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

// Check both the footprint and the height. An escalator can cross a corridor
// or another flight, so the map coordinates alone do not identify a belt.
function beltAt(pos: Vec2, y: number): Belt | undefined {
  const [x, s] = hallLocal(...pos)
  for (const pair of escalators) {
    const [u, z] = escalatorLocal(pair, x, s)
    const direction = Math.sign(escalatorBelt(pair, u, z))
    if (direction && Math.abs(y - arcadeFloor - escalatorHeight(pair, z)) < 0.2) return { pair, direction }
  }
}

function stop(pos: Vec2, feet = arcadeFloor): Stop | undefined {
  const y = arcadeHeight(...pos, feet)
  if (y === undefined || !sameLevel(y, feet)) return
  return { pos, y, belt: beltAt(pos, y) }
}

function clear(x: number, z: number, y: number, r: number) {
  return streetClear(x, z, r, false, y)
}

// Sweep each candidate turn at capsule width. Following the expected grade
// prevents crossing a void in a gallery or changing floor through a ceiling.
function visible(a: Stop, b: Stop) {
  const dx = b.pos[0] - a.pos[0],
    dz = b.pos[1] - a.pos[1]
  // Split flights at the middle. Never bypass the directional nodes with
  // a direct link between two level landings of a steep escalator.
  if (Math.abs(a.y - b.y) > 3) return false
  const belt = a.belt ?? b.belt
  if (belt) {
    if (a.belt && b.belt && (a.belt.pair !== b.belt.pair || a.belt.direction !== b.belt.direction)) return false
    const [ax, as] = hallLocal(...a.pos),
      [bx, bs] = hallLocal(...b.pos)
    const { pair, direction } = belt
    if (((bx - ax) * pair.sin - (bs - as) * pair.cos) * direction < -0.001) return false
  }
  const n = Math.ceil(Math.hypot(dx, dz) / 0.23)
  if (n < 2) return Math.abs(a.y - b.y) < 0.25
  for (let i = 1; i < n; i++) {
    const t = i / n
    const x = a.pos[0] + dx * t,
      z = a.pos[1] + dz * t
    const expected = a.y + (b.y - a.y) * t
    const y = arcadeHeight(x, z, expected)
    if (y === undefined || Math.abs(expected - y) > 0.23 || !clear(x, z, y, radius + 0.05)) return false
  }
  return true
}

// Put a waypoint just inside each turn of a narrow gallery. On a broad
// department floor keep several aisles, including both sides of the shaft.
function stations(length: number) {
  if (length < 3.5) return [0.5]
  const n = Math.ceil((length - 1.8) / 4.5)
  return Array.from({ length: n + 1 }, (_, i) => (0.9 + ((length - 1.8) * i) / n) / length)
}

function waypoints() {
  const points: Stop[] = []
  function add(pos: Vec2, feet = arcadeFloor) {
    const p = stop(pos, feet)
    if (!p || !clear(...pos, p.y, radius + 0.06)) return
    points.push(p)
    return p
  }
  function aisleAt(height: number, ...turns: Vec2[]) {
    for (let i = 1; i < turns.length; i++) {
      const a = turns[i - 1],
        b = turns[i]
      const n = Math.ceil(distance(a, b) / 5)
      for (let j = i === 1 ? 0 : 1; j <= n; j++) add(hallPoint(...mix(a, b, j / n)), arcadeFloor + height)
    }
  }
  function lanes(pair: Escalator, exitOffset = 0) {
    const run = pair.run / 2,
      end = pair.depth / 2
    for (const u of pair.lanes) {
      for (const z of [-end - 0.8, -end + 0.24, -run, 0, run, end - 0.24, end + 0.8]) {
        const lane = z > end ? u + exitOffset : u
        add(hallPoint(...escalatorPoint(pair, lane, z)), arcadeFloor + escalatorHeight(pair, z))
      }
    }
  }
  return { points, add, aisleAt, lanes }
}

function buildGraph() {
  const { points, add, aisleAt, lanes } = waypoints()
  // Join the city grid outside each doorway. Keep the turn through the
  // glass in the deep entrance recess on St Andrew's Street.
  const mouths: { street: Vec2; inside: Vec2; margin?: number }[] = [
    { street: arcadePoint(0, 0.8), inside: arcadePoint(0, -lobbyDepth - 1) },
    { street: hallPoint(87.5, 131.7), inside: hallPoint(85, 131.7) },
    { street: hallPoint(91.5, 130), inside: hallPoint(91.5, 127.5) },
    { street: hallPoint(98.6, 49.5), inside: hallPoint(98.6, 52) },
    { street: hallPoint(160, 107.5), inside: hallPoint(157, 107.5) },
    ...jlStreetEntrances.map((door) => ({
      street: hallPoint(...jlStreetPoint(door, 0, 1.25)),
      inside: hallPoint(...jlStreetPoint(door, 0, -1.25)),
      // The leaves open towards the pavement between two projecting guards.
      margin: door.half - radius - 0.15,
    })),
  ]
  const doors = mouths.flatMap(({ street, inside, margin = 0.9 }) => {
    const entry = add(inside)
    return entry ? [{ street, entry, margin }] : []
  })

  const aisle = (...turns: Vec2[]) => aisleAt(0, ...turns)
  aisle([0, 12], [0, 82], [12, 87], [70, 99.725], [98.6, 99.725])
  aisle([0, 82], [-8.5, 85], [-9.3, 98])
  aisle([70, 99.725], [70.7, 118], [71.3, 131.7], [81, 131.7])
  aisle([98.6, 55], [98.6, 107.5], [98.6, 125], [91.5, 125])
  aisle([98.6, 107.5], [153, 107.5])
  // Keep access behind the bench and directory and around the two kiosks.
  aisle([2.8, 14], [2.8, 32])
  aisle([2, 80], [11, 81])
  aisle(...costaAisle)
  aisle([99, 96], [110, 95.5])
  aisle([99, 102], [106, 102], [106, 107.5])

  // The ground entrance turns behind the south lifts. Levels 1 and 2
  // meet the bridge over the St Andrew’s arm at the same map coordinates.
  aisle([-8, 79.125], [-10.55, 79.125], [-15.6, 77], [-15.6, 68], [-19.25, 60], [-19.25, 55.3])
  for (const h of [first, second]) aisleAt(h, [-4.1, 62.2], [-19.25, 62.2], [-19.25, 55.3])
  for (const h of jlHeights) {
    for (const x of [-60, -41.5, -30]) aisleAt(h, [x, 17], [x, 56])
    for (const s of [18.9, 28.2, 38.4, 47.6, 55.3]) aisleAt(h, [-60, s], [-19.25, s])
    aisleAt(h, [-41.5, 33], [-19.25, 33])
  }

  // Follow the actual department aisles above instead of sampling a grid
  // through shelving. Each escalator also needs separate lane centres.
  // Return stairs already have one slab per flight and a half-landing.
  const flights = new Set(escalators.flatMap(({ id }) => [id + '-lower', id + '-ramp', id + '-upper']))
  const interiors = new Set([...jlDeck.slabs, ...libraryDeck.slabs, ...libraryStairDeck.slabs])
  for (const slab of arcadeDeck.slabs) {
    if (slab.ceiling || flights.has(slab.id) || interiors.has(slab) || shopSlabs.has(slab)) continue
    const {
      points: [a, b, c, d],
      y,
    } = slab
    const across = stations(Math.max(distance(a, b), distance(c, d)))
    const along = stations(Math.max(distance(a, d), distance(b, c)))
    if (typeof y !== 'number') along.push(0, 1)
    for (const u of across)
      for (const v of along) {
        const pos = mix(mix(a, b, u), mix(d, c, u), v)
        const h =
          typeof y === 'number' ? y : (y[0] * (1 - u) + y[1] * u) * (1 - v) + (y[3] * (1 - u) + y[2] * u) * v
        add(hallPoint(...pos), arcadeFloor + h)
      }
  }
  for (const pair of escalators) if (!libraryEscalators.includes(pair)) lanes(pair)

  return { points, doors }
}

// The library and each shop have a single entrance. Keep their shelves
// and intermediate landings out of routes through the public galleries.
function roomAt({ pos, y }: Stop): Room | undefined {
  if (y >= arcadeFloor + libraryFloor - 0.001 && inLibrary(...hallLocal(...pos), 1, 0.001)) return 'library'
  return shopAt(...pos, y)
}

function libraryPoints() {
  const { points, add, aisleAt, lanes } = waypoints()
  const { x, s } = libraryDoor
  aisleAt(libraryFloor, [x, s + 0.9], [x, 117.3], [x, 120])
  for (const level of libraryLevels) {
    const h = libraryBase(level)
    const left = level === 3 ? 77.1 : x
    const right = level === 3 ? 125 : 154.5
    aisleAt(h, [left, 117.3], [right, 117.3])
    add(hallPoint(...liftPoint(libraryLift, 0, 1.2)), arcadeFloor + h)
    for (const u of [libraryStair.left - 0.7, libraryStair.right + 0.7])
      aisleAt(h, [u, 117.3], [u, 120.05], [u, 121.75])
  }
  // Each sloping slab meets a flat half-landing. Keep the two lanes
  // apart all the way across it, either side of the centre handrail.
  for (const {
    points: [a, b, c, d],
    y,
  } of libraryStairDeck.slabs) {
    if (typeof y === 'number') continue
    for (const t of [0.25, 0.75]) {
      add(hallPoint(...mix(a, d, t)), arcadeFloor + y[0])
      add(hallPoint(...mix(b, c, t)), arcadeFloor + y[1])
    }
  }
  // The third floor steps back beside the comb. Turn into the aisle
  // beyond the handrail, clear of the projecting wall at x = 93.
  for (const pair of libraryEscalators) lanes(pair, pair === libraryEscalators.at(-1) ? 0.4 : 0)
  // Put turns beyond the ends of bookcases and desks, leaving the
  // through-aisle free even where perpendicular shelving meets it.
  for (const f of libraryFittings) {
    for (const u of [-1, 1])
      for (const v of [-1, 1]) {
        const p = fitPoint(f, u * (f.width / 2 + 0.48), v * (f.depth / 2 + 0.48))
        if (inLibrary(...p, f.level)) add(hallPoint(...p), arcadeFloor + libraryBase(f.level))
      }
  }
  return points
}

let library: Stop[] | undefined
const aisles = new WeakMap<Shop, Stop[]>()
function roomPoints(room: Room) {
  if (room === 'library') return (library ??= libraryPoints())
  const shop = room
  const known = aisles.get(shop)
  if (known) return known
  const points: Stop[] = []
  function add(u: number, d: number) {
    if (Math.abs(u) >= shop.width / 2 || d <= 0 || d >= shop.depth) return
    const p = stop(hallPoint(...shopPoint(shop, u, d)), arcadeFloor + shop.base)
    if (p && clear(...p.pos, p.y, radius + 0.06)) points.push(p)
  }
  add(shop.door, Math.min(1.85, shop.depth / 2))
  if (shop.depth > 7.5) add(shop.door, shop.depth / 2)
  for (const f of shopFixtures(shop)) {
    if (f.kind !== 'island' && f.kind !== 'counter') continue
    for (const side of [-1, 1])
      for (const end of [-1, 1]) add(f.u + side * (f.width / 2 + 0.48), f.d + end * (f.depth / 2 + 0.48))
  }
  aisles.set(shop, points)
  return points
}

// Check a leg against the fixed barriers only when it can improve the
// route. Keep that result for subsequent map updates.
function neighbours(p: Stop, points: Stop[]) {
  if (p.next) return p.next
  const next: Leg[] = []
  for (const q of points) {
    if (q === p || Math.abs(q.y - p.y) > 3 || Math.abs(q.pos[0] - p.pos[0]) > 7.5) continue
    if (Math.abs(q.pos[1] - p.pos[1]) > 7.5) continue
    const length = cost(p, q)
    if (length < 7.5) next.push({ to: q, length })
  }
  p.next = next
  return next
}

let network: ReturnType<typeof buildGraph> | undefined
function search(start: Stop, end: Stop, room?: Room) {
  if (!clear(...end.pos, end.y, radius)) return []
  if (Math.abs(start.y - end.y) < 0.8 && visible(start, end)) return [start, end]
  const points = room ? roomPoints(room) : (network ??= buildGraph()).points
  const open = new Map([[start, cost(start, end)]])
  const best = new Map([[start, 0]])
  const via = new Map<Stop, Stop>()
  while (open.size) {
    let at = start,
      min = Infinity
    for (const [p, score] of open)
      if (score < min) {
        at = p
        min = score
      }
    if (cost(at, end) < 7.5 && visible(at, end)) {
      const result = [end]
      if (at !== end) result.push(at)
      while (at !== start) {
        at = via.get(at)!
        result.push(at)
      }
      return result.reverse()
    }
    open.delete(at)
    for (const leg of neighbours(at, points)) {
      const { to: p, length } = leg
      const d = best.get(at)! + length
      if (d >= (best.get(p) ?? Infinity)) continue
      if (!(leg.clear ??= visible(at, p))) continue
      via.set(p, at)
      best.set(p, d)
      open.set(p, d + cost(p, end))
    }
  }
  return []
}

function path(start: Stop, end: Stop) {
  const from = roomAt(start)
  const to = roomAt(end)
  if (from === to) return search(start, end, from)
  const approach = (room: Room) =>
    room === 'library'
      ? stop(hallPoint(libraryDoor.x, libraryDoor.s), arcadeFloor + libraryFloor)
      : stop(hallPoint(...shopApproach(room)), arcadeFloor + room.base)
  const exit = from ? approach(from) : start
  const entry = to ? approach(to) : end
  if (!exit || !entry) return []
  // When already on the mat, don't back up to the pin before entering.
  if ((!from || !to) && cost(exit, entry) < 1.25 && visible(start, end))
    return clear(...end.pos, end.y, radius) ? [start, end] : []
  const out = from ? search(start, exit, from) : [start]
  const into = to ? search(entry, end, to) : [end]
  if (!out.length || !into.length) return []
  const passage = cost(exit, entry) < 0.01 ? [exit] : search(exit, entry)
  return passage.length ? [...out.slice(0, -1), ...passage, ...into.slice(1)] : []
}

export function arcadePath(from: ArcadePoint, to: ArcadePoint): (ArcadePoint & { y: number })[] {
  const locate = (p: ArcadePoint) => {
    const y = p.y ?? arcadeFloorHeight(p.level, p.pos)
    return y === undefined ? undefined : stop(p.pos, y)
  }
  const a = locate(from),
    b = locate(to)
  if (!a || !b) return []
  return path(a, b).map(({ pos, y }, i, all) => {
    const { level } = floorForHeight(y, pos)
    const [x, s] = hallLocal(...pos)
    const { left, right, near, far } = jlBounds
    const department = x >= left && x <= right && s >= near && s <= far
    const tag = i === 0 ? from.room : i === all.length - 1 ? to.room : undefined
    const interior = roomAt({ pos, y })
    const room = tag ?? (department ? 'john-lewis' : interior === 'library' ? interior : interior?.id)
    return { pos, y, level, room }
  })
}

// Let the ordinary street planner handle both outdoor endpoints. With a
// single indoor endpoint, preserve the exact last metre through the door.
export function arcadeRoute(
  route: Route,
  start: Vec2,
  end: Vec2,
  fromY?: number,
  toY?: number
): ArcadeRoute | undefined {
  const a = stop(start, fromY),
    b = stop(end, toY)
  const result = (stops: Stop[]) => ({ path: stops.map((p) => p.pos), heights: stops.map((p) => p.y) })
  // The shorter third floor and the open shafts have no slab at all.
  // Keep a pin over a void off the street grid directly below it.
  if (
    !b &&
    toY !== undefined &&
    (arcadeHeight(...end, toY) !== undefined || arcadeLevelClear(...end, radius, toY) === false)
  )
    return result([])
  if (!a && !b) return
  if (a && b) return result(path(a, b))
  const { doors } = (network ??= buildGraph())
  const outside = a ? end : start
  const feet = a ? toY : fromY
  // A fresh plan while walking through the recess must not send the
  // walker back to the pavement. Stay in the clear centre of the door.
  const choices = doors.map(({ street, entry, margin }) => {
    const level = feet === undefined || sameLevel(feet, entry.y)
    const crossing = level && nearest(...outside, street, entry.pos) < margin ** 2
    // Beside the narrow John Lewis doors, line up on the mat before
    // crossing the guards. A grid cell here could be behind the walker.
    const gap = distance(street, outside)
    const beside =
      level &&
      gap < 1 &&
      !crossing &&
      [0, 0.2, 0.4, 0.6, 0.8, 1].every((t) => streetClear(...mix(outside, street, t), radius + 0.05))
    const score = crossing || beside ? 0 : cost(a ?? b!, entry) + gap
    return { street, entry, crossing, beside, score }
  })
  for (const { street, entry, crossing, beside } of choices.sort((x, y) => x.score - y.score)) {
    const inside = a ? path(a, entry) : path(entry, b!)
    if (!inside.length) continue
    let pavement: Vec2[]
    if (crossing) pavement = [outside]
    else if (beside) pavement = a ? [street, outside] : [outside, street]
    else {
      const city = a ? route(street, end, undefined, toY) : route(start, street, fromY)
      if (!city.length) continue
      pavement = !a && distance(city.at(-1)!, street) > 0.01 ? [...city, street] : city
    }
    const part = result(inside),
      heights = pavement.map(() => undefined)
    return a
      ? { path: [...part.path, ...pavement], heights: [...part.heights, ...heights] }
      : { path: [...pavement, ...part.path], heights: [...heights, ...part.heights] }
  }
  return result([])
}
