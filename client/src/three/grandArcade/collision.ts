import { terrainHeight } from '@camwalk/shared'
import { city, type Feature, type Vec2 } from '../../geo'
import {
  arcadeEntrance,
  arcadeFloor,
  arcadeFrontLevel,
  arcadeLip,
  arcadeLobbyDeck,
  arcadePoint,
  arcadeSoffit,
  bridgeStart,
  doorHalfDepth,
  doorHead,
  doorSide,
  hallHalf,
  hallLocal,
  hallPoint,
  hallStart,
  lobbyDepth,
  lobbyWidth,
} from '../arcadePlan'
import { signedArea, surfaceBuilder, surfaceHeight } from '../surfaceIndex'
import { arcadeDeck, cabinAt } from './decks'
import { inside, jlEntrance, jlPassage, outside } from './jlApproach'
import { jlBounds } from './jlPlan'
import { jlStreetEntrances, jlStreetSections } from './jlStreetPlan'
import { first, emptyDeck, type Deck, type Slab, type Wall } from './levels'
import { inLibrary, libraryFloor } from './libraryPlan'
import { liftDepth, liftPoint, liftWidth } from './liftPlan'
import { belowShop, shopRecesses } from './retailCollision'
import { andrewsFascia, andrewsHead } from './upperGalleries'
import { southLift, southStairCut } from './upperSouth'
import {
  church,
  court,
  fisher,
  link,
  lion,
  lionWalls,
  mallNear,
  north,
  northApron,
  northBend,
  northLiftEdge,
  northLobbyEdge,
  northTurn,
  petty,
  rise,
  south,
} from './plan'

const grandBuilding = city.buildings.find((f) => f.id === 'w273015950')!
const yardBuilding = city.buildings.find((f) => f.id === 'w40937938')!
const storeBuilding = city.buildings.find((f) => f.id === 'w40937939')!
const annexBuilding = city.buildings.find((f) => f.id === 'w1212210958')!
const parking = city.buildings.find((f) => f.id === 'w163574957')!
const grand = grandBuilding.points
const yard = yardBuilding.points
const store = storeBuilding.points
const annex = annexBuilding.points
const world = ([x, s]: Vec2) => hallPoint(x, s)

// Both the main link and the north lift passage cut the same party wall.
// Intersect its surveyed edges once so both buildings stop at the same point.
function join(edge: number, s: number) {
  const [x0, s0] = hallLocal(...grand[edge])
  const [x1, s1] = hallLocal(...grand[edge + 1])
  return hallPoint(x0 + ((x1 - x0) * (s - s0)) / (s1 - s0), s)
}
const linkNear = join(49, link[0][1])
const linkFar = join(49, link[1][1])
const liftNear = join(45, north[4][1])
const liftFar = join(43, north[3][1])
const mallEnd: Vec2 = [link[0][0], mallNear(link[0][0])]

// The atrium entrance turns before reaching the surveyed party wall.
const [westJamb, eastJamb] = jlPassage.map(([x]) => {
  const [a, s] = hallLocal(...grand[23])
  const [b, t] = hallLocal(...grand[24])
  return hallPoint(x, s + ((x - a) * (t - s)) / (b - a))
})
const [downing, andrews] = jlStreetEntrances.map(jlStreetSections)
// The second door is through the retained house at 25 St Andrew's.
// Share both ends of its party wall with the store behind.
function backEdge(side: 'left' | 'right') {
  const [x, s] = hallLocal(...annex[2])
  const [u, v] = hallLocal(...annex[3])
  const [a, b] = andrews[1][side]
  const [c, d] = andrews[2][side]
  const t = ((a - x) * (v - s) - (b - s) * (u - x)) / ((d - b) * (u - x) - (c - a) * (v - s))
  return world(between(andrews[1][side], andrews[2][side], t))
}
const backLeft = backEdge('left'),
  backRight = backEdge('right')
const shaft = (u: number, v = 0) => liftPoint(southLift, u / 2, v)
const southEdge = [
  south[3],
  ...southStairCut,
  south[2],
  south[1],
  shaft(liftWidth),
  shaft(liftWidth, -liftDepth),
  shaft(-liftWidth, -liftDepth),
  shaft(-liftWidth),
  south[0],
]
const churchEdge: Vec2[] = [
  [96, 67.56],
  [92.05, 67.56],
  [92.05, 65.48],
  [96, 65.48],
  [96, 63.4],
  [93.8, 63.4],
  [93.8, 64.7],
  [88, 64.7],
  [88, 61.2],
  [96, 61.2],
]

// Keep each shop island as a simple ring. The original vertices on the
// outside are shared with adjoining buildings and the indoor edges follow
// the same plan as the shopfronts. Street queries and Rapier share these rings.
export const arcadeSolids = new Map<Feature, Vec2[][]>([
  // The parking outline spans the south stairs, the gallery and the
  // north escalator. Keep its exterior and meet the mall at the party wall.
  [parking, [[...parking.points.slice(0, 9), ...grand.slice(35, 42), ...parking.points.slice(13)]]],
  [
    grandBuilding,
    [
      // St Andrew's Street to the bridge, on the UNIQLO side.
      [
        ...grand.slice(50),
        ...grand.slice(0, 2),
        ...entrance(1),
        ...court.slice(7, 10).reverse().map(world),
        world(mallEnd),
        world(link[0]),
        linkNear,
      ],
      // Opposite bank, split by the entrance to John Lewis.
      [
        ...grand.slice(3, 24),
        eastJamb,
        world(inside),
        world(jlEntrance[0]),
        world(court[2]),
        world(court[1]),
        ...entrance(-1).reverse(),
      ],
      [
        westJamb,
        ...grand.slice(24, 44),
        liftFar,
        ...northLobbyEdge.slice().reverse().map(world),
        ...court.slice(4, 7).reverse().map(world),
        ...southEdge.map(world),
        world(court[3]),
        world(jlEntrance[1]),
        world(outside),
      ],
      // The pier between the two passages.
      [liftNear, ...grand.slice(46, 50), linkFar, world(link[1]), ...northLiftEdge.map(world)],
    ],
  ],
  [
    yardBuilding,
    [
      // North lift passage and the neighbouring Fisher Square exit.
      [liftFar, ...yard.slice(0, 4), world(north[3])],
      [
        linkFar,
        ...yard.slice(63, 67),
        liftNear,
        world(north[4]),
        ...yard.slice(5, 7),
        ...lionWalls[0].map(world),
      ],
      // Fisher Square to Petty Cury, then Petty Cury to Church Walk.
      // One entrance straddles the start of Petty Cury. Keep that
      // straight shopfront continuous across the intermediate vertex.
      [...yard.slice(8, 26), world(petty[2]), ...lionWalls[1].slice(2).map(world)],
      [...yard.slice(27, 37), ...lionWalls[2].map(world)],
      // Church Walk back to the link under the gallery.
      [
        ...yard.slice(39, 63),
        linkNear,
        ...lionWalls[3].slice(0, -1).map(world),
        ...churchEdge.map(world),
        world(church[3]),
      ],
    ],
  ],
  [
    storeBuilding,
    [
      // The two street approaches meet the store on opposite sides of
      // the corner. Leave both shopfronts open across their full reveals.
      [
        ...store.slice(31),
        ...store.slice(0, 4),
        westJamb,
        world(jlPassage[0]),
        hallPoint(-22.5, jlBounds.far),
        hallPoint(jlBounds.left, jlBounds.far),
        ...downing
          .slice()
          .reverse()
          .map(({ left }) => world(left)),
      ],
      [
        eastJamb,
        ...store.slice(4, 26),
        backRight,
        world(andrews[2].right),
        hallPoint(jlBounds.right, jlBounds.near),
        hallPoint(jlBounds.right, jlBounds.far),
        world(jlPassage[1]),
      ],
      [
        ...store.slice(26, 31),
        ...downing.map(({ right }) => world(right)),
        hallPoint(jlBounds.left, jlBounds.near),
        world(andrews[2].left),
        backLeft,
      ],
    ],
  ],
  [
    annexBuilding,
    [
      [annex[0], world(andrews[0].left), world(andrews[1].left), backLeft, annex[3]],
      [annex[1], annex[2], backRight, world(andrews[1].right), world(andrews[0].right)],
    ],
  ],
])

function entrance(side: number) {
  const edge = arcadeEntrance(side)
  edge.splice(-1, 0, hallPoint(side * hallHalf, bridgeStart))
  return edge
}

type Vertex = [number, number, number]
type Triangle = [Vertex, Vertex, Vertex]
const floor: Triangle[] = []
const index = surfaceBuilder()
function triangle(a: Vertex, b: Vertex, c: Vertex) {
  const face: Triangle = signedArea(a, b, c) > 0 ? [a, b, c] : [a, c, b]
  floor.push(face)
  index.add(...face)
}
const at = ([x, z]: Vec2, height = 0): Vertex => [x, arcadeFloor + height, z]
const deckPoint = (p: Vec2) => at(world(p), rise(...p))

function quad(a: Vertex, b: Vertex, c: Vertex, d: Vertex) {
  triangle(a, b, c)
  triangle(a, c, d)
}

for (const building of [grandBuilding, yardBuilding]) {
  const rings = arcadeSolids.get(building)!
  for (const [i, ring] of rings.entries())
    rings[i] = shopRecesses(ring, ([a, b, c, d], base) => {
      quad(at(world(a), base), at(world(b), base), at(world(c), base), at(world(d), base))
    })
}

function panel(a: Vec2, b: Vec2, c: Vec2, d: Vec2) {
  quad(deckPoint(a), deckPoint(b), deckPoint(c), deckPoint(d))
}

// Share the exact corners of each doorway. A single long edge opposite
// several shorter ones can leave a gap when Rapier rounds the vertices.
function fan(centre: Vec2, rim: Vec2[]) {
  const pivot = deckPoint(centre)
  const edge = rim.map(deckPoint)
  edge.forEach((p, i) => triangle(pivot, p, edge[(i + 1) % edge.length]))
}

function between(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}

// Keep the triangles close to square. A long, thin diagonal can catch a
// running capsule or miss a sweep. Always end a run at a change of grade.
function strip(a: Vec2, b: Vec2, c: Vec2, d: Vec2, count: number) {
  let l = a,
    r = b
  for (let i = 1; i <= count; i++) {
    const nextL = between(a, d, i / count)
    const nextR = between(b, c, i / count)
    panel(l, r, nextR, nextL)
    l = nextL
    r = nextR
  }
}
const [startR, turnR, innerR, innerL, turnL, startL] = arcadeLobbyDeck
quad(at(startL), at(startR), at(turnR), at(turnL))
quad(at(turnL), at(turnR), at(innerR), at(innerL))
strip([-hallHalf, hallStart], [hallHalf, hallStart], court[10], court[0], 7)

// The court turns the walk through a right angle. Its centre sees all
// edges, including the short returns and the threshold of the south lifts.
fan([0, 78], [...court.slice(0, 4), south[0], south[3], ...court.slice(4)])
strip(south[0], south[3], south[2], south[1], 3)
strip(court[7], court[6], north[0], [68, mallNear(68)], 5)
fan([70, 99], [[68, mallNear(68)], north[0], north[6], link[1], link[0], mallEnd])

// North passage to Fisher Square. Split the turn before the rising flags.
const slopeFoot: Vec2 = [68.95, 108.4]
const slopeTop: Vec2 = [68.95, 119.6]
const stairFoot: Vec2 = [68.95, 122]
const stairEnd: Vec2 = [68.95, 129.5]
const rightEnd = between(northLiftEdge[7], north[5], (129.5 - 127) / (north[5][1] - 127))
fan(
  [70, 106.7],
  [north[0], north[6], northLiftEdge[1], slopeFoot, [65.75, 108.4], northLobbyEdge[2], northLobbyEdge[1]]
)
strip(slopeFoot, northLiftEdge[1], northLiftEdge[2], [68.95, 117], 3)
panel([68.95, 117], northLiftEdge[2], [71.75, 119.6], slopeTop)
panel([65.75, 119.6], slopeTop, stairFoot, [65.75, 122])
panel(slopeTop, [71.75, 119.6], [71.75, 122], stairFoot)
strip(stairFoot, [71.75, 122], northLiftEdge[7], [68.95, 127], 2)
panel([68.95, 127], northLiftEdge[7], rightEnd, stairEnd)
panel(northLobbyEdge[4], rightEnd, north[5], northTurn)
panel(northTurn, north[5], northBend, north[2])
const across = (x: number, a: number, b: number, end: number, count = 1) =>
  strip([x, a], [x, b], [end, b], [end, a], count)
const near = north[5][1],
  far = northBend[1]
across(northBend[0], near, far, 76)
across(76, near, far, 81, 2)
// The street falls across the entrance. Match the nine paving slabs and
// their diagonals. One flat quad would cut through them by 5 cm.
const slab = (i: number, j: number) => northApron(i / 3, j / 3)
fan([82.5, (near + far) / 2], [[81, near], [81, far], slab(0, 3), slab(0, 2), slab(0, 1), slab(0, 0)])
for (let j = 0; j < 3; j++)
  for (let i = 0; i < 3; i++) panel(slab(i, j), slab(i + 1, j), slab(i + 1, j + 1), slab(i, j + 1))

// The deck rises through the link, then levels out at the Lion Yard court.
across(link[0][0], link[0][1], link[1][1], 73)
across(73, link[0][1], link[1][1], link[3][0])
fan([78, 99.75], [lion[0], link[3], link[2], lion[1], [82, lion[1][1]], [82, lion[0][1]]])
across(82, lion[0][1], lion[1][1], 91)
across(91, lion[0][1], lion[1][1], lion[2][0])
panel(lion[12], lion[11], lion[10], lion[9])
fan([102, 102], [...lion.slice(2, 10), lion[12], [lion[2][0], lion[12][1]]])

// The three Lion Yard branches each have a separate slope to the street.
const down = (a: number, b: number, s: number, end: number, count = 1) =>
  strip([a, s], [b, s], [b, end], [a, end], count)
down(church[0][0], church[1][0], church[0][1], 63, 6)
down(church[0][0], church[1][0], 63, church[2][1], 3)
across(petty[0][0], petty[0][1], petty[1][1], 132, 4)
strip([132, petty[0][1]], [132, petty[1][1]], petty[2], petty[3], 5)
down(fisher[0][0], fisher[7][0], fisher[0][1], fisher[1][1], 2)
panel(fisher[2], fisher[1], [fisher[5][0], 125], [fisher[2][0], 125])
panel(fisher[1], [fisher[7][0], fisher[1][1]], [fisher[7][0], 125], [fisher[5][0], 125])
down(fisher[5][0], fisher[7][0], 125, fisher[5][1], 2)
panel([fisher[2][0], 125], [fisher[5][0], 125], fisher[4], fisher[3])

// One set of triangles for the walking query and the physical deck. The
// outdoor ends run just under the surveyed flags for a flush crossing.
const deck = index.finish()
// Stack the gallery, stair and store surfaces in small plan cells. Floor
// queries can follow a known level without selecting the roof above it.
const cells = new Map<number, Deck>()
const cell = (x: number) => Math.floor(x / 8)
const key = (x: number, s: number) => x * 4096 + s
function insert(points: Vec2[], margin: number, add: (entry: Deck) => void) {
  const xs = points.map((p) => p[0]),
    ss = points.map((p) => p[1])
  const left = cell(Math.min(...xs) - margin),
    right = cell(Math.max(...xs) + margin)
  const near = cell(Math.min(...ss) - margin),
    far = cell(Math.max(...ss) + margin)
  for (let x = left; x <= right; x++)
    for (let s = near; s <= far; s++) {
      const id = key(x, s)
      let entry = cells.get(id)
      if (!entry) cells.set(id, (entry = emptyDeck()))
      add(entry)
    }
}
for (const slab of arcadeDeck.slabs)
  if (!slab.ceiling) insert(slab.points, 0.001, (entry) => entry.slabs.push(slab))
for (const wall of arcadeDeck.walls) insert([wall.a, wall.b], 1, (entry) => entry.walls.push(wall))
for (const fixture of arcadeDeck.fixtures) insert(fixture.points, 1, (entry) => entry.fixtures.push(fixture))

// The library is a step down from the galleries. Its first slab also
// spans the backs of several shops and the entrance to Fisher Square.
const librarySoffit = libraryFloor - 0.07
function belowLibrary(a: Vec2, b: Vec2) {
  return inLibrary(...a) || inLibrary(...b) || inLibrary((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
}

// A lift recess or a stair landing can be on a new slab but still abut
// one of the original ground-floor shop walls. Index those sides too.
const partitions: Wall[] = []
for (const [building, rings] of arcadeSolids)
  for (const ring of rings) {
    const local = ring.map((p) => hallLocal(...p))
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      const a = local[i],
        b = local[j]
      const [x, s] = between(a, b, 0.5)
      // The main hall and the long, uncovered shopfronts have no gallery
      // above them. A chase camera can rise seven metres in a held jump.
      const full =
        building === parking ||
        (s < bridgeStart && Math.abs(x) < 5) ||
        (x > 116 && !belowShop(a, b)) ||
        (x > 77 && s > 110) ||
        // A long Church Walk window crosses under the street bridge.
        // Both ends must be clear of the gallery to rise above it.
        (x > 82 && Math.max(a[1], b[1]) < 60)
      const top = building === yardBuilding && belowLibrary(a, b) ? librarySoffit : full ? 12 : first
      const side = { a, b, base: -0.25, top }
      partitions.push(side)
      // Leave the upper stair nosing clear when checking a walker whose
      // feet are still a fraction of a step below the first floor.
      const stop = top === first ? { ...side, top: first - 0.25 } : side
      insert([a, b], 1, (entry) => entry.walls.push(stop))
    }
  }

// The two triangles of a ramp use exactly the same diagonal as Rapier.
function slabHeight({ points, y }: Slab, x: number, s: number) {
  const [u, v] = points[0]
  for (let i = 1; i < 3; i++) {
    const bx = points[i][0] - u,
      bs = points[i][1] - v
    const cx = points[i + 1][0] - u,
      cs = points[i + 1][1] - v
    const area = bx * cs - bs * cx
    if (Math.abs(area) < 1e-8) continue
    const a = ((x - u) * cs - (s - v) * cx) / area
    if (a < -1e-6) continue
    const b = ((s - v) * bx - (x - u) * bs) / area
    if (b >= -1e-6 && a + b <= 1 + 1e-6)
      return typeof y === 'number' ? y : y[0] + a * (y[i] - y[0]) + b * (y[i + 1] - y[0])
  }
}
const standingHeight = 1.73
function storey(entry: Deck, x: number, s: number, feet?: number) {
  const limit = (feet ?? arcadeFloor) - arcadeFloor + standingHeight
  let height: number | undefined
  for (const slab of entry.slabs) {
    const y = slabHeight(slab, x, s)
    if (
      y !== undefined &&
      y <= limit &&
      (feet !== undefined || y >= -standingHeight) &&
      (height === undefined || y > height)
    )
      height = y
  }
  return height
}

// Looking for a library landing must not select the shop or Fisher
// Square beneath an open shaft, the stairs or the shorter top floor.
// Ground-floor and unqualified searches still see the original streets.
function libraryGap(u: number, s: number, feet?: number, y?: number) {
  if (feet === undefined || feet < arcadeFloor + libraryFloor - standingHeight) return false
  return (y === undefined || y < feet - arcadeFloor - standingHeight) && inLibrary(u, s)
}

const extension = arcadeDeck.slabs.flatMap((s) => s.points.map(world))
function bounds(axis: 0 | 2) {
  const values = floor.flatMap((face) => face.map((p) => p[axis]))
  for (const p of extension) values.push(p[axis / 2])
  return [Math.min(...values), Math.max(...values)]
}
const [west, east] = bounds(0),
  [northBound, southBound] = bounds(2)
export function arcadeHeight(x: number, z: number, feet?: number) {
  if (x < west || x > east || z < northBound || z > southBound) return
  const [u, s] = hallLocal(x, z)
  const entry = cells.get(key(cell(u), cell(s)))
  const y = entry && storey(entry, u, s, feet)
  if (libraryGap(u, s, feet, y)) return
  if (y !== undefined) return arcadeFloor + y
  const h = surfaceHeight(deck, x, z, 0)
  if (h) return Math.max(h, terrainHeight(x, z))
}

function parameter(x: number, s: number, a: Vec2, b: Vec2, r: number) {
  const dx = b[0] - a[0],
    ds = b[1] - a[1]
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (s - a[1]) * ds) / (dx * dx + ds * ds || 1)))
  if ((x - a[0] - t * dx) ** 2 + (s - a[1] - t * ds) ** 2 < r * r) return t
}

// A clear upper walkway can pass over a solid ground-floor shop. Use only
// the walls and fixtures that intersect a standing walker on this deck.
// Return undefined to let the city check its usual ground-floor polygons.
export function arcadeLevelClear(x: number, z: number, r: number, feet?: number) {
  if (x < west || x > east || z < northBound || z > southBound) return
  const [u, s] = hallLocal(x, z)
  const entry = cells.get(key(cell(u), cell(s)))
  if (!entry) return
  const y = storey(entry, u, s, feet)
  if (libraryGap(u, s, feet, y)) return false
  if (y === undefined) return cabinAt(x, z, feet ?? arcadeFloor) ? false : undefined
  for (const { a, b, base, top, endBase = base, endTop = top } of entry.walls) {
    const t = parameter(u, s, a, b, r)
    if (
      t !== undefined &&
      y + standingHeight > base + t * (endBase - base) &&
      y + 0.02 < top + t * (endTop - top)
    )
      return false
  }
  for (const { points, base, height } of entry.fixtures) {
    if (y >= base + height - 0.02 || y + standingHeight <= base) continue
    let inside = false
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const a = points[i],
        b = points[j]
      if (parameter(u, s, a, b, r) !== undefined) return false
      if (a[1] > s !== b[1] > s && u < a[0] + ((s - a[1]) * (b[0] - a[0])) / (b[1] - a[1])) inside = !inside
    }
    if (inside) return false
  }
  return true
}

// Give the camera both faces of every low crossing. A camera swinging in
// from a high gallery or the street must meet the fascia before the ceiling.
export function arcadeSurfaces(
  level: (ring: Vec2[], y: number) => void,
  wall: (a: Vec2, b: Vec2, high: number, low: number, endHigh?: number, endLow?: number) => void,
  face: (...points: Triangle) => void,
  guard: (a: Vec2, b: Vec2, high: number, low: number, end: number) => void
) {
  for (const f of floor) face(...f)
  // Emit the shop walls only as high as the next deck. The first-floor
  // bridges pass through several of the original party walls.
  const footing = (p: Vec2) => Math.min(arcadeFloor, terrainHeight(...p)) - 0.25
  for (const { a, b, top } of partitions) {
    const high = arcadeFloor + top
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 8)
    let prev = world(a)
    for (let j = 1; j <= n; j++) {
      const next = world(j === n ? b : between(a, b, j / n))
      wall(prev, next, high, footing(prev), high, footing(next))
      prev = next
    }
  }
  const left = arcadePoint(-lobbyWidth, arcadeLip)
  const right = arcadePoint(lobbyWidth, arcadeLip)
  const ceiling = arcadeFrontLevel() + arcadeSoffit
  level([right, left, turnL, turnR], ceiling)
  level([turnR, turnL, innerL, innerR], ceiling)
  wall(left, right, ceiling + 6, ceiling)
  wall(innerR, innerL, ceiling + 6, ceiling)

  const head = arcadeFloor + doorHead
  const front = -lobbyDepth + doorHalfDepth
  const back = -lobbyDepth - doorHalfDepth
  const a = arcadePoint(doorSide, front)
  const b = arcadePoint(-doorSide, front)
  const c = arcadePoint(-doorSide, back)
  const d = arcadePoint(doorSide, back)
  level([a, b, c, d], head)
  wall(b, a, ceiling, head)
  wall(d, c, ceiling, head)

  function rect(l: number, r: number, near: number, far: number): Vec2[] {
    return [
      [l, near],
      [r, near],
      [r, far],
      [l, far],
    ]
  }
  function cover(corners: Vec2[], height: number, graded = false, top = first) {
    const pts = corners.map(world)
    const roof = pts.map((p, i) => at(p, height + (graded ? rise(...corners[i]) : 0)))
    face(roof[0], roof[1], roof[2])
    face(roof[0], roof[2], roof[3])
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      const high = arcadeFloor + (belowLibrary(corners[i], corners[j]) ? librarySoffit : top)
      wall(pts[i], pts[j], high, roof[i][1], high, roof[j][1])
    }
  }
  // The low lobbies have independent suspended ceilings. Leave the two
  // vertical openings beside the North lift bank completely unobstructed.
  cover(south, 4.3)
  cover([north[0], north[6], northLiftEdge[1], [68, 108.4]], 3.67)
  cover(rect(65.75, 68, 106.1, 108.4), 3.67)
  cover([slopeFoot, northLiftEdge[1], northLiftEdge[2], [68.95, 117]], 3.67)
  cover(rect(68.95, 71.75, 117, 127), 3.67)
  cover(rect(65.75, 68.95, 119.6, 122), 3.67)
  cover([[68.95, 127], northLiftEdge[7], rightEnd, stairEnd], 3.67)
  cover([northLobbyEdge[4], rightEnd, north[5], northTurn], 3.67)
  cover([northTurn, north[5], northBend, north[2]], 3.67)
  cover([northBend, north[3], north[4], north[5]], 3.67)
  cover(rect(68.95, 71.75, 122.085, 122.315), 3.319)
  cover(rect(75.895, 76.105, near, far), 3.44)

  cover(link, 3.7)
  cover(rect(90.338, 90.462, 96.26, 103.24), 4.398, false, 5.042) // Hanging sign.
  const leftChurch = church[0][0],
    rightChurch = church[1][0]
  cover(rect(leftChurch, rightChurch, church[2][1], 63), 3.6, true)
  cover(rect(leftChurch, rightChurch, 63, 63.45), 3.6, true)
  cover([[152, petty[0][1]], [152, petty[1][1]], petty[2], petty[3]], 3.6, true)
  cover(rect(fisher[0][0], fisher[7][0], fisher[0][1], 125), 3.6, true)
  cover(rect(fisher[2][0], fisher[1][0], fisher[2][1], 125), 3.6, true)
  cover([[fisher[2][0], 125], [fisher[5][0], 125], fisher[4], fisher[3]], 3.6, true)
  cover(rect(fisher[5][0], fisher[7][0], 125, fisher[5][1]), 3.6, true)

  // Slab tops support walking, the undersides and fascias catch the arm
  // of a rising camera. Every flight follows the same smooth ramp as its
  // walking query, independently of the moving tread geometry.
  function surface(a: Vertex, b: Vertex, c: Vertex, down = false) {
    const area = signedArea(a, b, c)
    if (Math.abs(area) < 1e-6) return
    if (area > 0 === down) face(a, c, b)
    else face(a, b, c)
  }
  for (const { points, y, thickness = 0, ceiling } of arcadeDeck.slabs) {
    const corners = points.map(world)
    const top = corners.map((p, i) => at(p, typeof y === 'number' ? y : y[i]))
    surface(top[0], top[1], top[2], ceiling)
    surface(top[0], top[2], top[3], ceiling)
    if (!thickness) continue
    const base = top.map(([x, h, z]): Vertex => [x, h - thickness, z])
    surface(base[0], base[1], base[2], true)
    surface(base[0], base[2], base[3], true)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      wall(corners[i], corners[j], top[i][1], base[i][1], top[j][1], base[j][1])
    }
  }
  for (const { a, b, base, top, endBase = base, endTop = top, guard: rail } of arcadeDeck.walls) {
    const start = world(a),
      end = world(b)
    wall(start, end, arcadeFloor + top, arcadeFloor + base, arcadeFloor + endTop, arcadeFloor + endBase)
    if (rail)
      guard(start, end, arcadeFloor + Math.max(top, endTop) + 1.15, arcadeFloor + top, arcadeFloor + endTop)
  }
  for (const { points, base, height, guard: rail } of arcadeDeck.fixtures) {
    const corners = points.map(world),
      low = arcadeFloor + base,
      top = low + height
    level(corners, top)
    for (let i = 0; i < corners.length; i++) {
      const a = corners[i],
        b = corners[(i + 1) % corners.length]
      wall(a, b, top, low)
      if (rail && height < 2.2) guard(a, b, low + 2.2, top, top)
    }
  }
  // The ceiling is higher than the stone bands above the two open rails.
  const { centres, soffit, depth } = andrewsFascia
  for (const s of centres)
    cover(rect(-hallHalf, hallHalf, s - depth / 2, s + depth / 2), soffit, false, andrewsHead)
}
