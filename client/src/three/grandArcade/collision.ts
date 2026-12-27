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
  bridgeSoffit,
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
import {
  church,
  court,
  fisher,
  link,
  lion,
  lionWalls,
  mallFar,
  mallNear,
  north,
  northApron,
  northBend,
  northCross,
  northTurn,
  petty,
  rise,
  south,
} from './plan'

const grandBuilding = city.buildings.find((f) => f.id === 'w273015950')!
const yardBuilding = city.buildings.find((f) => f.id === 'w40937938')!
const grand = grandBuilding.points
const yard = yardBuilding.points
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

// Keep each shop island as a simple ring. The original vertices on the
// outside are shared with adjoining buildings and the indoor edges follow
// the same plan as the shopfronts. Street queries and Rapier share these rings.
export const arcadeSolids = new Map<Feature, Vec2[][]>([
  [
    grandBuilding,
    [
      // St Andrew's Street to the bridge, on the UNIQLO side.
      [
        ...grand.slice(50),
        ...grand.slice(0, 2),
        ...arcadeEntrance(1),
        ...court.slice(7, 10).reverse().map(world),
        world(mallEnd),
        world(link[0]),
        linkNear,
      ],
      // Opposite bank, including the recess at the south lifts.
      [
        ...grand.slice(3, 44),
        liftFar,
        ...north.slice(0, 3).reverse().map(world),
        ...court.slice(4, 7).reverse().map(world),
        ...south.slice().reverse().map(world),
        ...court.slice(1, 4).reverse().map(world),
        ...arcadeEntrance(-1).reverse(),
      ],
      // The pier between the two passages.
      [liftNear, ...grand.slice(46, 50), linkFar, world(link[1]), world(north[6]), world(north[5])],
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
      [...yard.slice(8, 26), ...lionWalls[1].map(world)],
      [...yard.slice(27, 37), ...lionWalls[2].map(world)],
      // Church Walk back to the link under the gallery.
      [...yard.slice(39, 63), linkNear, ...lionWalls[3].map(world)],
    ],
  ],
])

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
strip(north[0], north[6], northCross, north[1], 4)
strip(north[1], northCross, north[5], northTurn, 4)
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
function bounds(axis: 0 | 2) {
  const values = floor.flatMap((face) => face.map((p) => p[axis]))
  return [Math.min(...values), Math.max(...values)]
}
const [west, east] = bounds(0),
  [northBound, southBound] = bounds(2)
export function arcadeHeight(x: number, z: number) {
  if (x < west || x > east || z < northBound || z > southBound) return
  const h = surfaceHeight(deck, x, z, 0)
  if (h) return Math.max(h, terrainHeight(x, z))
}

// Give the camera both faces of every low crossing. A camera swinging in
// from a high gallery or the street must meet the fascia before the ceiling.
export function arcadeSurfaces(
  level: (ring: Vec2[], y: number) => void,
  wall: (a: Vec2, b: Vec2, high: number, low: number, endHigh?: number, endLow?: number) => void,
  face: (...points: Triangle) => void
) {
  for (const f of floor) face(...f)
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
  function cover(corners: Vec2[], height: number, graded = false, top = 9) {
    const pts = corners.map(world)
    const roof = pts.map((p, i) => at(p, height + (graded ? rise(...corners[i]) : 0)))
    face(roof[0], roof[1], roof[2])
    face(roof[0], roof[2], roof[3])
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      wall(pts[i], pts[j], arcadeFloor + top, roof[i][1], arcadeFloor + top, roof[j][1])
    }
  }
  cover([[-hallHalf, bridgeStart], [hallHalf, bridgeStart], court[10], court[0]], bridgeSoffit)
  for (const [l, r] of [
    [12, 15.5],
    [68, 72],
  ])
    cover(
      [
        [l, mallNear(l)],
        [l, mallFar(l)],
        [r, mallFar(r)],
        [r, mallNear(r)],
      ],
      bridgeSoffit
    )
  cover(south, 4.3)
  // Downlights and the two copper transoms in the north lift lobby.
  cover([north[0], north[1], north[5], north[6]], 3.67)
  cover([north[1], north[2], northBend, north[5]], 3.67)
  cover([northBend, north[3], north[4], north[5]], 3.67)
  cover(rect(69.775, 72.732, 122.085, 122.315), 3.319)
  cover(rect(75.895, 76.105, near, far), 3.44)

  cover(link, 3.7)
  cover(rect(74.86, 76.89, lion[0][1], lion[1][1]), 4.275)
  cover(rect(90.338, 90.462, 96.26, 103.24), 4.398, false, 5.042) // Hanging sign.
  const leftChurch = church[0][0],
    rightChurch = church[1][0]
  cover(rect(leftChurch, rightChurch, 85.6, 90.55), 3.75, true)
  cover(rect(leftChurch, rightChurch, church[2][1], 63), 3.6, true)
  cover(rect(leftChurch, rightChurch, 63, 63.45), 3.6, true)
  cover([[152, petty[0][1]], [152, petty[1][1]], petty[2], petty[3]], 3.6, true)
  cover(rect(fisher[0][0], fisher[7][0], fisher[0][1], 125), 3.6, true)
  cover(rect(fisher[2][0], fisher[1][0], fisher[2][1], 125), 3.6, true)
  cover([[fisher[2][0], 125], [fisher[5][0], 125], fisher[4], fisher[3]], 3.6, true)
  cover(rect(fisher[5][0], fisher[7][0], 125, fisher[5][1]), 3.6, true)
}
