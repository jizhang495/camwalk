import { landingHeight, terrainHeight, withinCity } from '@camwalk/shared'
import { arcadeFloor, arcadeFurniture, hallLocal, hallPoint } from './arcadePlan'
import { cabinAt } from './grandArcade/decks'
import { arcadeHeight, arcadeLevelClear, arcadeSolids } from './grandArcade/collision'
import { courtFixtures } from './grandArcade/courtFixtures'
import { inLibrary, libraryFloor } from './grandArcade/libraryPlan'
import { lionFixtures } from './grandArcade/lionFixtures'
import { hiltonDoors, hiltonPorch } from './hiltonPlan'
import { eagleRing, gelatoRing } from './eaglePlan'
import { grocerExit, grocerRing } from './sidneyGrocerPlan'
import { marksRing, nextRing } from './sidneyShopPlan'
import { heffersRing, heffersStart } from './heffersPlan'
import { apronRun, bankOpening } from './bridgeProfile'
import { channels, hostelSlip, rails } from './causeway'
import { bankReturn, clareBank } from './clareBankPlan'
import { typewriterRail } from './typewriterPlan'
import { pembrokeIds, pembrokeClear } from './pembrokePlan'
import { gibbsId, gateRadius, offset } from './blocks/gibbsPassage'
import { andrewPiers } from './blocks/andrewPorchPlan'
import { indigoFurniture } from './blocks/indigoPlan'
import { pathologyColumns } from './blocks/pathologyPorchPlan'
import { walks } from './coveredWalks'
import { streetTrees } from '../geo/streetTrees'
import { boundarySpan } from './regional/boundarySpan'
import { parkingGuards } from './regional/parkingPlan'
import { placeFences } from './regional/places'
import { jesusDitch } from './regional/places/plans/jesusDitch'
import { openRings } from './regional/openings'
import { sidgwickWall } from './regional/sidgwickWall'
import { coleridgeFurniture } from './regional/coleridgePlan'
import { vergeTrunks } from './regional/vergePlan'
import { yardEdges } from './regional/defrevilleYardsPlan'
import { gardenEdges } from './regional/terracePlan'
import { blockPieces } from './regional/homeBlockPlan'
import { homePieces } from './regional/homePlan'
import { millVineryEdges } from './regional/millVineryEdges'
import { stationEntrances, stationFurniture, stationPiers } from './stationAccess'
import { openGround } from './regional/estatePlan'
import { fitzBoundary } from './regional/fitzBoundary'
import { gardenHostelEdges } from './regional/gardenHostelPlan'
import { bramptonEdges } from './regional/bramptonEdges'
import { bramptonSouthEdges } from './regional/bramptonSouthEdges'
import { cromwellEdges } from './regional/cromwellEdges'
import { cyprusEdges } from './regional/cyprusEdges'
import { hobartEdges } from './regional/hobartEdges'
import { maltaEdges } from './regional/maltaEdges'
import { matthewsCornerEdges } from './regional/matthewsCornerPlan'
import { matthewsVillaEdges } from './regional/matthewsVillaPlan'
import { matthewsPairEdges } from './regional/matthewsPairsPlan'
import { matthewsLodgeEdges } from './regional/matthewsLodgesPlan'
import { mitchamsEdges } from './regional/mitchamsEdges'
import { brackynPorches } from './regional/brackynPorches'
import { corrieEdges } from './regional/corriePlan'
import { hawkingEdges } from './regional/hawkingSetting'
import { chapelEdges } from './regional/johnsChapelPlan'
import { westminsterEdges } from './regional/westminsterPlan'
import { maltingEdges } from './regional/maltingPlan'
import { maltingLaneEdges } from './regional/maltingLanePlan'
import { millCornerEdges } from './regional/millCornerPlan'
import { newnhamTerraceEdges } from './regional/newnhamTerracePlan'
import { newnhamHouseEdges } from './regional/newnhamHousePlan'
import { grantaEdges } from './regional/grantaPlan'
import { bridgeArcadeEdges } from './regional/bridgeArcadePlan'
import { bridgeRowEdges } from './regional/bridgeRowPlan'
import { graftonEdges } from './regional/graftonPlan'
import { kingStreetEastEdges } from './regional/kingStreetEastPlan'
import { kingStreetNorthEdges } from './regional/kingStreetNorthPlan'
import { clareCourtEdges } from './regional/clareCourtPlan'
import { magdaleneCrippsEdges } from './regional/magdaleneCrippsPlan'
import { chestertonHouseEdges } from './regional/wentworthPlan'
import { homertonRails } from './regional/homerton'
import { emmanuelRails } from './regional/emmanuelBoundary'
import { johnsRails } from './regional/johnsRails'
import { regionalWalls } from './regional/regionalWalls'
import { lichfieldFurniture } from './regional/lichfieldPlan'
import { lichfieldWestEdges } from './regional/lichfieldWestPlan'
import { nevilleTrunks } from './regional/nevilleGrounds'
import { pythagorasYardEdges } from './regional/pythagorasYardEdges'
import { wesleyEdges } from './regional/wesleyRangesPlan'
import { forumEdges } from './regional/jesusForumPlan'
import { vineryEdges } from './regional/vineryPlan'
import { castleStreetEdges } from './regional/castleStreetPlan'
import { castleRowEdges } from './regional/castleRowPlan'
import { shellyEdges } from './regional/shellyPlan'
import { gwydirEdges } from './regional/gwydirPlan'
import { richmondEdges } from './regional/richmondYards'
import { varsityEdges } from './regional/varsityPlan'
import { parkParadeEdges } from './regional/parkParadePlan'
import { cornerEdges } from './regional/sturtonCornersPlan'
import { ainsworthEdges } from './regional/ainsworthModelsPlan'
import { norfolkCornerEdges } from './regional/norfolkCornersPlan'
import { stMatthewsEdges } from './regional/stMatthewsPlan'
import { thodayCornerEdges } from './regional/thodayCornersPlan'
import { sturtonEdges } from './regional/sturtonHallsPlan'
import { city, type Feature, type Vec2 } from '../geo'
import { region } from '../geo/region'
import shore from '../geo/terrainShore.json'
import { xuZhimo } from '../geo/xuZhimo'
import { target, type Place } from './layout'
import { bridgePavements, length, majorFootway, nearest, roadWidth, yawOf } from './roadPlan'

export { gateAxis, gatePavement, length, nearest, roadWidth, yawOf } from './roadPlan'

export const marketRoofs = city.buildings.filter((b) => b.tags.building === 'roof' && b.id.startsWith('w400'))
export const buildings = city.buildings.filter(
  // The college cycle court is mapped as a building despite covered=no.
  // Only its boundary wall has height. See blocks/w147487987.ts.
  (b) => b.id !== 'w147487987' && !pembrokeIds.has(b.id) && !['bridge', 'pedestrian'].includes(b.tags.building)
)
export const bridges = city.bridges.filter((f) => !!f.tags.highway)

// Closed entrances project beyond the walls. Keep walkers outside
// the first tread or, at the level entrance, the timber doors.
export const closedSteps: Feature[] = []
function closedFlight(f: Feature, i: number, a: number, b: number, half: number, depth: number, offset = 0) {
  const p = f.points,
    [x, z] = p[i]
  const yaw = yawOf(p[a], p[b]),
    c = Math.cos(yaw),
    s = Math.sin(yaw)
  const at = (u: number, v: number): Vec2 => [x + (offset + u) * c + v * s, z - (offset + u) * s + v * c]
  closedSteps.push({
    id: f.id + '-steps-' + i,
    tags: {},
    points: [at(-half, depth), at(-half, -0.08), at(half, -0.08), at(half, depth)],
  })
}

// On Green Street the corner doors project about 23 cm from the chamfered
// walls. Keep the survey vertices for rendering and the map. Blue Boar
// shares Marvin's old square corner, with the opposite ring direction.
const entranceRings = new Map(stationEntrances)
const marvins: Vec2[] = [
  [108.116, -299.081],
  [109.441, -298.75],
]
for (const b of buildings) {
  const p = b.points
  if (b.id === 'w164708968') {
    // Wilkins Hall has the two wider flights. At the west return the
    // door sits 4 cm behind the surveyed entrance point.
    for (const i of [10, 15]) closedFlight(b, i, i + 1, i - 1, 1.695, 1.269)
    for (const i of [31, 33, 44, 47, 48]) closedFlight(b, i, i + 1, i - 1, 1.365, 1.269)
    closedFlight(b, 0, 1, 57, 1.365, 1.23)
    closedFlight(b, 25, 25, 24, 1.268, 0.25)
  }
  // Include the projecting piers beside the Corpus gate.
  if (b.id === 'w148880379') closedFlight(b, 46, 53, 39, 2.675, 0.635, 0.139)
  // The shopfront rails and corner door turn the mapped square corner.
  // Follow their outer edges and the two entrance steps on Silver Street.
  if (b.id === 'w157588880')
    entranceRings.set(b, [
      p[0],
      [10.216, 165.476],
      [11.696, 174.439],
      [11.94, 174.554],
      [11.327, 175.482],
      [10.896, 175.374],
      [-0.504, 178.375],
      [-0.601, 178.002],
      [-1.273, 178.179],
      [-1.19, 178.496],
      [-2.596, 178.867],
      [-2.679, 178.549],
      [-13.242, 181.33],
      [-13.158, 181.648],
      [-14.565, 182.018],
      [-14.648, 181.7],
      ...p.slice(2),
    ])
  if (b.id === hiltonPorch.roofId) entranceRings.set(b, hiltonDoors)
  if (b.id === 'w149032866') entranceRings.set(b, eagleRing(p))
  if (b.id === 'w134519866') entranceRings.set(b, gelatoRing(p))
  if (b.id === 'w13864475') entranceRings.set(b, grocerRing(p))
  if (b.id === 'w1047150807') entranceRings.set(b, nextRing(p))
  if (b.id === 'w229676052') entranceRings.set(b, marksRing(p))
  const bookshop = heffersStart(b.id)
  if (bookshop !== undefined) entranceRings.set(b, heffersRing(p, bookshop))
  if (b.id === 'w1288648592')
    entranceRings.set(b, [...p.slice(0, 4), [100.783, -285.269], [100.255, -283.577], ...p.slice(5)])
  if (b.id === 'w1288644221') entranceRings.set(b, [...p.slice(0, -1), ...marvins])
  if (b.id === 'w166139209')
    entranceRings.set(b, [
      p[0],
      p[1],
      grocerExit.sidney,
      grocerExit.green,
      ...p.slice(3, 10),
      marvins[1],
      marvins[0],
      ...p.slice(11),
    ])
}
// The oak leaves of Nevile’s Gate project from the mapped fence in
// Trinity Lane. Follow the rear stonework, both piers and the closed
// doors of w166155937, keeping the original map centreline.
export const nevileGate = city.walls.find((f) => f.id === 'w166156228')!
entranceRings.set(nevileGate, [
  [-80.66, -261.906],
  [-80.239, -261.881],
  [-80.153, -263.345],
  [-79.943, -263.333],
  [-79.558, -263.402],
  [-79.523, -264.006],
  [-79.783, -264.178],
  [-79.559, -267.991],
  [-79.28, -268.131],
  [-79.245, -268.735],
  [-79.618, -268.849],
  [-79.828, -268.862],
  [-79.742, -270.326],
  nevileGate.points[2],
  [-80.141, -270.73],
])
// The projecting Fitzwilliam portico is part of the walkable street
// silhouette. Keep the imported survey intact for the map.
const museum = region.buildings.find((b) => b.id === 'w5649709')
if (museum) {
  const index = museum.points.findIndex(([x, z]) => x === 161 && z === 420.8)
  if (index >= 0) {
    const ring = museum.points.slice()
    ring.splice(index + 1, 0, [163.35, 418.73], [146.75, 399.83])
    entranceRings.set(museum, ring)
  }
}
export const collisionRing = (f: Feature) => entranceRings.get(f) ?? openRings.get(f.id) ?? f.points

export const streetAxes = city.roads.map((f): Feature => {
  // At numbers 1–5 the nominal width of King's Parade left almost no
  // footway against the shop windows. Offset the two inner nodes of the
  // vehicle lane within the street, keeping the surveyed junctions fixed.
  if (f.id === 'w3993048')
    return {
      ...f,
      points: f.points.map(([x, z], i): Vec2 => [x - (i === 1 ? 1.91 : i === 2 ? 1.66 : 0), z]),
    }
  // The mapped path comes within 1.73 m of the centre of the 8 m road.
  // Keep the crossing at Burrell's Walk and follow the west verge about
  // 6.2 m from the road axis, clear of the lamp bases, up to the spur.
  if (f.id === 'w80993449')
    return {
      ...f,
      points: [
        ...f.points.slice(0, 8),
        [-432.11, -200.45],
        [-443.64, -307.11],
        [-446.26, -314.84],
        [-463.31, -363.24],
        [-469.45, -393.84],
        [-466.72, -422.74],
        [-449.31, -490.26],
        [-446.92, -504.17],
        [-443.73, -522.49],
        [-443.72, -530.2],
        region.roads.find((r) => r.id === 'w1564060112')!.points[0],
      ],
    }
  return f
})
// Disregard intermediate survey points on straight runs when laying out bays.
// Retain the original survey for the roof and wall footprint.
export function facadeRing(points: Vec2[], tolerance = 0.06, lower?: Vec2[]) {
  const line = points.filter((v, i, p) => {
    const prev = p[(i + p.length - 1) % p.length],
      next = p[(i + 1) % p.length]
    // A straight upper wall can span a passage. Keep the jamb where the
    // shared ground-floor outline leaves it, even on a collinear edge.
    if (lower?.includes(v) && (!lower.includes(prev) || !lower.includes(next))) return true
    return nearest(v[0], v[1], prev, next) > tolerance * tolerance
  })
  return line.length < 3 ? points : line
}

/** Whether the box round an edge comes this close, which is quicker to tell than the distance. */
const beside = (x: number, z: number, a: Vec2, b: Vec2, r: number) =>
  (a[0] < b[0] ? x > a[0] - r && x < b[0] + r : x > b[0] - r && x < a[0] + r) &&
  (a[1] < b[1] ? z > a[1] - r && z < b[1] + r : z > b[1] - r && z < a[1] + r)
// The outline of the river has hundreds of edges, and few of them come near a place. List the
// edges of a long outline by strips of 4 m from north to south, each with 1 m to spare.
const strips = new WeakMap<Vec2[], Map<number, number[]>>()
function stripsOf(loop: Vec2[]) {
  const found = new Map<number, number[]>()
  loop.forEach(([, north], i) => {
    const [, south] = loop[i ? i - 1 : loop.length - 1]
    const last = Math.floor((Math.max(north, south) + 1) / 4)
    for (let n = Math.floor((Math.min(north, south) - 1) / 4); n <= last; n++) {
      const edges = found.get(n)
      if (edges) edges.push(i)
      else found.set(n, [i])
    }
  })
  strips.set(loop, found)
  return found
}
function insideLong(x: number, z: number, loop: Vec2[], r: number, edgeInside: boolean) {
  const edges = (strips.get(loop) ?? stripsOf(loop)).get(Math.floor(z / 4))
  let result = false
  if (edges)
    for (const i of edges) {
      const a = loop[i],
        b = loop[i ? i - 1 : loop.length - 1]
      if (r > 0 && beside(x, z, a, b, r + 1e-6) && nearest(x, z, a, b) < r * r) return edgeInside
      if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) result = !result
    }
  return result
}
function inside(x: number, z: number, loop: Vec2[], r: number, edgeInside = true) {
  if (loop.length > 32 && r < 0.99) return insideLong(x, z, loop, r, edgeInside)
  let result = false
  for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
    const a = loop[i],
      b = loop[j]
    if (r > 0 && beside(x, z, a, b, r + 1e-6) && nearest(x, z, a, b) < r * r) return edgeInside
    if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0]) result = !result
  }
  return result
}
export function occupies(x: number, z: number, f: Feature, r = 0) {
  const walk = walks[f.id]
  if (walk) return inside(x, z, walk.lower, r)
  const arcade = arcadeSolids.get(f)
  if (arcade) return arcade.some((ring) => inside(x, z, ring, r))
  const open = openGround.get(f)
  if (open) return open.solid.some((ring) => inside(x, z, ring, r))
  if (f.id === gibbsId && Math.abs(offset(x, z)) < gateRadius - 0.174 - r) return false
  if (f.id === 'w164708972' && Math.abs(z + 38.375 + 0.108 * (x + 17.705)) < 1.68 - r) return false
  if (stationPiers.get(f)?.some((ring) => inside(x, z, ring, r))) return true
  if (!inside(x, z, collisionRing(f), r)) return false
  if (!f.holes) return true
  // Only subtract the courtyard if the whole disc fits between its walls.
  // River islands and rail reserves keep the centre-point test.
  const margin = f.tags.building && f.tags.building !== 'no' ? r : 0
  return !f.holes.some((h) => inside(x, z, h, margin, false))
}
function cells(features: Feature[], margin = 1, width = 16) {
  return grid(features, margin, width).at
}
// Most walks see a small part of the map. Note once which blocks of 16 by 16 cells
// a footprint reaches and list it in the cells of a block on the first question there.
const across = 16
function grid(features: Feature[], margin: number, width: number) {
  type Cells = (readonly Feature[] | undefined)[]
  const blocks: (Cells | undefined)[] = new Array(128 * 128)
  const reaching = new Map<number, number[]>()
  const cell = (x: number) => Math.floor(x / width)
  const block = (i: number, j: number) => ((i >> 4) + 64) * 128 + (j >> 4) + 64
  // First and last cell along X, then along Z.
  let spans: Int16Array | undefined
  function span(f: Feature, to: Int16Array, at: number) {
    // Scan the ring once. Long river polygons can cover thousands of cells.
    let west = Infinity,
      north = Infinity,
      east = -Infinity,
      south = -Infinity
    // A porch, a station pier or a planted forecourt can reach a different
    // cell from the mapped roof. Index all the solids tested by occupies().
    const parts = openGround.get(f)?.solid ?? stationPiers.get(f)
    const rings = parts ? [collisionRing(f), ...parts] : [collisionRing(f)]
    for (const ring of rings)
      for (const [x, z] of ring) {
        if (x < west) west = x
        if (x > east) east = x
        if (z < north) north = z
        if (z > south) south = z
      }
    to[at] = cell(west - margin)
    to[at + 1] = cell(east + margin)
    to[at + 2] = cell(north - margin)
    to[at + 3] = cell(south + margin)
  }
  function measure() {
    const spans = new Int16Array(features.length * 4)
    for (let n = 0; n < features.length; n++) {
      span(features[n], spans, n * 4)
      const lastX = spans[n * 4 + 1] >> 4,
        lastZ = spans[n * 4 + 3] >> 4
      for (let i = spans[n * 4] >> 4; i <= lastX; i++)
        for (let j = spans[n * 4 + 2] >> 4; j <= lastZ; j++) {
          const key = block(i * across, j * across)
          const list = reaching.get(key)
          if (list) list.push(n)
          else reaching.set(key, [n])
        }
    }
    return spans
  }
  /** Adds a feature to its cells in the block that begins at this cell. */
  function list(f: Feature, spans: Int16Array, at: number, cells: Cells, west: number, north: number) {
    // Most cells contain just one feature. Share that list along the
    // whole road or river and only copy where footprints overlap.
    const single = [f]
    const lastX = Math.min(spans[at + 1], west + across - 1),
      firstZ = Math.max(spans[at + 2], north),
      lastZ = Math.min(spans[at + 3], north + across - 1)
    for (let i = Math.max(spans[at], west); i <= lastX; i++)
      for (let j = firstZ; j <= lastZ; j++) {
        const n = (i - west) * across + j - north
        const bucket = cells[n]
        cells[n] = bucket ? bucket.concat(single) : single
      }
  }
  function open(i: number, j: number) {
    const key = block(i, j)
    const known = blocks[key]
    if (known) return known
    const cells: Cells = (blocks[key] = new Array(across * across).fill(undefined))
    spans ??= measure()
    for (const n of reaching.get(key) ?? [])
      list(features[n], spans, n * 4, cells, (i >> 4) * across, (j >> 4) * across)
    return cells
  }
  const own = new Int16Array(4)
  return {
    add(f: Feature) {
      span(f, own, 0)
      for (let i = own[0] >> 4; i <= own[1] >> 4; i++)
        for (let j = own[2] >> 4; j <= own[3] >> 4; j++)
          list(f, own, 0, open(i * across, j * across), i * across, j * across)
    },
    at(x: number, z: number) {
      const i = cell(x),
        j = cell(z)
      if (!(i >= -1024 && i < 1024 && j >= -1024 && j < 1024)) return
      return (blocks[block(i, j)] ?? open(i, j))[(i & 15) * across + (j & 15)]
    },
  }
}
// The gardens of thousands of homes are planned as somebody comes near them.
// Add those of a square of 32 m on the first question about a place in it.
const homeSquare = 32
function withHomes(features: Feature[]) {
  const { add, at } = grid(features, 1, 16)
  const added = new Set<Feature>()
  const ready = new Uint8Array(512 * 512)
  return (x: number, z: number) => {
    const i = Math.floor(x / homeSquare),
      j = Math.floor(z / homeSquare)
    const square = (i + 256) * 512 + j + 256
    if (ready[square] === 0) {
      ready[square] = 1
      const [west, north] = [i * homeSquare - 1, j * homeSquare - 1]
      const box = { west, north, east: west + homeSquare + 2, south: north + homeSquare + 2 }
      for (const piece of [...homePieces(box), ...blockPieces(box)])
        if (!added.has(piece)) {
          added.add(piece)
          add(piece)
        }
    }
    return at(x, z)
  }
}
// The Lammas Land bridge occupies its own mapped water polygon. Only the
// two adjoining reaches are open water at walking height. Their shared
// edges give CitySurface the two rail guards across the channel.
export const lammasSpan = 'w431162577'
// The central Mill Pond outline omits the two Darwin islands. Reuse the
// regional rings subtracted by tools/terrain/hydro.py for walking as well.
export const millPondIslands = region.grass.filter((f) => shore.islands.includes(f.id))
export const waterAreas = [
  ...city.water.map((f) =>
    f.id === 'r1943297' ? { ...f, holes: millPondIslands.map((island) => island.points) } : f
  ),
  ...region.water.filter((f) => f.id !== lammasSpan),
  jesusDitch,
]
// The tree renderer streams the regional canopy. Reserve the same stems
// for landing, routing and walking even before those cells arrive.
const trunks = Array.from(streetTrees, ([key, [x, z]]) => ({
  ...boundarySpan([x - 0.22, z], [x + 0.22, z], 'square'),
  height: 3,
  id: 'tree-' + key,
}))
// Walls, railings, gates and posts of the newer districts. They stop walkers, and the
// planner does not step through them either. A new list belongs in here.
const newerWalls = [
  ...regionalWalls,
  ...lichfieldFurniture,
  ...lichfieldWestEdges,
  ...nevilleTrunks,
  ...millVineryEdges,
  ...hobartEdges,
  ...cromwellEdges,
  ...cyprusEdges,
  ...maltaEdges,
  ...bramptonEdges,
  ...bramptonSouthEdges,
  ...yardEdges,
  ...vineryEdges,
  ...gwydirEdges,
  ...castleStreetEdges,
  ...castleRowEdges,
  ...shellyEdges,
  ...cornerEdges,
  ...ainsworthEdges,
  ...norfolkCornerEdges,
  ...stMatthewsEdges,
  ...thodayCornerEdges,
  ...gardenHostelEdges,
  ...mitchamsEdges,
  ...pythagorasYardEdges,
  ...sturtonEdges,
  ...brackynPorches,
  ...bridgeArcadeEdges,
  ...bridgeRowEdges,
  ...corrieEdges,
  ...matthewsVillaEdges,
  ...wesleyEdges,
  ...forumEdges,
  ...hawkingEdges,
  ...matthewsCornerEdges,
  ...matthewsPairEdges,
  ...chapelEdges,
  ...matthewsLodgeEdges,
  ...westminsterEdges,
  ...richmondEdges,
  ...varsityEdges,
  ...parkParadeEdges(region.buildings),
  ...maltingEdges,
  ...maltingLaneEdges,
  ...millCornerEdges,
  ...newnhamTerraceEdges,
  ...newnhamHouseEdges,
  ...grantaEdges,
  ...graftonEdges,
  ...kingStreetEastEdges,
  ...kingStreetNorthEdges,
  ...clareCourtEdges,
  ...magdaleneCrippsEdges,
  ...chestertonHouseEdges,
]
// The gardens of the homes are not in this list. See withHomes above.
export const regionalFurniture = [
  ...trunks,
  ...stationFurniture,
  ...gardenEdges,
  ...sidgwickWall,
  ...coleridgeFurniture,
  ...vergeTrunks,
  ...parkingGuards,
  ...homertonRails,
  ...emmanuelRails,
  ...johnsRails,
  ...fitzBoundary,
  ...newerWalls,
  // Rapier uses this order when building the collision mesh. Append the
  // arcade fixtures so the station and other existing boxes keep their indices.
  ...arcadeFurniture,
  ...[...courtFixtures, ...lionFixtures].map(({ id, points, height }) => ({
    id,
    height,
    tags: {},
    points: points.map(([x, s]) => hallPoint(x, s)),
  })),
  ...pathologyColumns,
  ...andrewPiers,
  ...indigoFurniture,
]
// The return encloses a room with no exit. Its four wall faces alone
// would leave the centre clear for a Blink or a map arrival.
const bankWall = city.walls.find((f) => f.id === clareBank.id)!
const bankRoom = { ...bankWall, points: bankReturn(bankWall.points) }
const solid = cells([...buildings, nevileGate, bankRoom, ...region.buildings, ...region.railReserves]),
  furniture = withHomes([...regionalFurniture, ...closedSteps, ...typewriterRail]),
  thinWalls = withHomes([...newerWalls, ...placeFences, ...typewriterRail]),
  water = cells(waterAreas),
  regionalDecks = cells(
    region.roads.filter((f) => f.tags.bridge),
    9
  )
export { solid as mappedSolids, water as mappedWater }
// Two floors can share a map position. What stands under a deck leaves the deck
// clear, and the reverse. Both count while the level of the feet is unknown.
const levels = new Map(parkingGuards.flatMap((f) => ('level' in f && f.level ? [[f.id, f.level]] : [])))
function onLevel({ id }: Feature, x: number, z: number, feet?: number) {
  const level = levels.get(id)
  return !level || feet === undefined || feet > terrainHeight(x, z) + 1.5 === (level === 'deck')
}

/** Whether one of the newer garden walls or railings stands close by. */
export const besideWall = ([x, z]: Vec2) => thinWalls(x, z) !== undefined
/** Whether a short straight step cuts through a garden wall or railing. A span
 * that already holds the start does not count. */
export function crossesWall(from: Vec2, to: Vec2) {
  // The planner asks this for each step beside a gate, so nothing is copied here.
  const a = thinWalls(...from),
    b = thinWalls((from[0] + to[0]) / 2, (from[1] + to[1]) / 2),
    c = thinWalls(...to)
  return (
    cutsAny(from, to, a) || (b !== a && cutsAny(from, to, b)) || (c !== a && c !== b && cutsAny(from, to, c))
  )
}
const cutsAny = (from: Vec2, to: Vec2, walls: readonly Feature[] = []) =>
  walls.some((f) => cutsRing(from, to, f.points) && !inside(...from, f.points, 0))
function cutsRing([x, z]: Vec2, [u, v]: Vec2, ring: Vec2[]) {
  const dx = u - x,
    dz = v - z
  let [px, pz] = ring[ring.length - 1]
  let left = dx * (pz - z) - dz * (px - x) > 0
  for (const [qx, qz] of ring) {
    const now = dx * (qz - z) - dz * (qx - x) > 0
    if (now !== left) {
      const ex = qx - px,
        ez = qz - pz
      if (ex * (z - pz) - ez * (x - px) > 0 !== ex * (v - pz) - ez * (u - px) > 0) return true
      left = now
    }
    px = qx
    pz = qz
  }
  return false
}

// The outside face of these spans points towards the public footway.
// A pin blocked by the stone or ironwork should be approached on that
// side, keeping the open gates and the grounds behind them selectable.
const streetRails = [...emmanuelRails, ...fitzBoundary]
export function railApproach(x: number, z: number): Vec2 | undefined {
  const nearby = furniture(x, z)
  const span = nearby && streetRails.find((r) => nearby.includes(r) && occupies(x, z, r, 0.36))
  if (!span) return
  const [cx, cz] = span.centre
  const s = Math.sin(span.yaw),
    c = Math.cos(span.yaw)
  // The broadest museum pier projects 74 cm from the centre line.
  const d = 1.25 - ((x - cx) * s + (z - cz) * c)
  return [x + d * s, z + d * c]
}
export function regionalCrossing(x: number, z: number, margin: number, accept?: (way: Feature) => boolean) {
  return regionalDecks(x, z)?.some((f) => {
    if (accept && !accept(f)) return false
    const half = roadWidth(f) * 0.5 + margin
    const walks = bridgePavements[f.id] ?? 0
    return f.points.some((b, i) => {
      if (!i) return false
      const a = f.points[i - 1]
      const side = (b[0] - a[0]) * (z - a[1]) < (b[1] - a[1]) * (x - a[0]) ? 1 : 2
      return nearest(x, z, a, b) < (half + (walks & side ? majorFootway : 0)) ** 2
    })
  })
}
const lowWalls = city.walls
  .filter((w) => ['w95406723', 'w95406726', 'w147488083', 'w158932507', clareBank.id].includes(w.id))
  .map(({ points }) => ({ points, box: boxOf([points]) }))
// The enclosed Bridge of Sighs joins two private college buildings.
// Its centre must not become an isolated public route or landing.
export const privateGallery = 'w172186487'
const publicCrossing = (way: Feature) => way.id !== privateGallery
// The OSM endpoints at Garret Hostel and Trinity are over water.
// Allow the narrow landward extension used by the physical deck.
const aprons = bridges.filter(apronRun).map(bankOpening)
const crossing = (x: number, z: number) =>
  bridges.some((b) =>
    b.points.some((v, i) => i > 0 && nearest(x, z, v, b.points[i - 1]) < (roadWidth(b) * 0.5 + 0.35) ** 2)
  )
type Box = [west: number, east: number, north: number, south: number]
function boxOf(rings: Vec2[][]): Box {
  const box: Box = [Infinity, -Infinity, Infinity, -Infinity]
  for (const ring of rings)
    for (const [x, z] of ring) {
      if (x < box[0]) box[0] = x
      if (x > box[1]) box[1] = x
      if (z < box[2]) box[2] = z
      if (z > box[3]) box[3] = z
    }
  return box
}
const reaches = ([west, east, north, south]: Box, x: number, z: number, r: number) =>
  x > west - r - 1e-6 && x < east + r + 1e-6 && z > north - r - 1e-6 && z < south + r + 1e-6
// Most footprints in the cell of a place lie further away from it. A box round everything that
// `occupies` looks at in one of them tells so at once.
const boxes = new Map<Feature, Box>()
function covers(f: Feature, x: number, z: number, r: number) {
  let box = boxes.get(f)
  if (!box) {
    const walk = walks[f.id]
    const open = walk ? { solid: [walk.lower] } : openGround.get(f)
    boxes.set(f, (box = boxOf(open?.solid ?? [collisionRing(f), ...(stationPiers.get(f) ?? [])])))
  }
  return reaches(box, x, z, r) && occupies(x, z, f, r)
}
export function onWater(x: number, z: number, r: number) {
  return water(x, z)?.some((b) => covers(b, x, z, r)) ?? false
}
export function streetClear(x: number, z: number, r = 0.33, camera = false, feet?: number) {
  return withinCity(x, z, r) && streetSurfaceClear(x, z, r, camera, feet)
}

/** Physical obstructions only. Traffic continues past the limit on player travel. */
export function streetSurfaceClear(x: number, z: number, r: number, camera = false, feet?: number) {
  const room = arcadeLevelClear(x, z, r, feet)
  if (room !== undefined) return room
  if (!pembrokeClear(x, z, r)) return false
  if (solid(x, z)?.some((b) => covers(b, x, z, r))) return false
  if (camera) return true
  if (furniture(x, z)?.some((f) => inside(x, z, f.points, r) && onLevel(f, x, z, feet))) return false
  if (x > -233 && x < -209 && z > -230 && z < -208)
    for (const [a, b] of hostelSlip.rails) if (nearest(x, z, a, b) < (r + 0.08) ** 2) return false
  if (x < -249 && x > -405 && z > -206 && z < -186) {
    for (const line of rails) if (nearest(x, z, line[0], line[1]) < (r + 0.064) ** 2) return false
    for (const line of channels)
      for (let i = 1; i < line.length; i++)
        if (nearest(x, z, line[i - 1], line[i]) < (r + 0.85) ** 2) return false
  }
  if (
    lowWalls.some(
      ({ points, box }) =>
        reaches(box, x, z, r + 0.14) &&
        points.some((a, i) => i > 0 && nearest(x, z, a, points[i - 1]) < (r + 0.14) ** 2)
    )
  )
    return false
  if (
    onWater(x, z, r) &&
    landingHeight(x, z) === undefined &&
    !crossing(x, z) &&
    !aprons.some((span) => span.covers(x, z, r)) &&
    !regionalCrossing(x, z, 0.22, publicCrossing)
  )
    return false
  return true
}

// The approach to the memorial crosses King's College Bridge. Both paths
// adjoining its named deck are unnamed in OSM.
const namedWays = streetAxes.filter((f) => f.tags.name && (!f.tags.bridge || f.id === 'w12727892'))
// Street labels are looked up occasionally. Use larger cells than for
// collision and retain the same search margin and survey order.
const regionalStreets = cells(
  region.roads.filter((f) => f.tags.name),
  11,
  48
)
const streetSegments = namedWays.flatMap((f) =>
  f.points.slice(1).map((b, i) => ({
    name: f.tags.name.replaceAll("'", '’'),
    a: f.points[i],
    b,
    range: roadWidth(f) / 2 + (f.tags.bridge ? 0.35 : 2.85),
  }))
)
// The HUD shows the actual street. The wider multiplayer zones
// are deliberately left unchanged so nearby visitors can keep chatting.
export function nearbyStreet({ x, z, y }: { x: number; z: number; y?: number }) {
  const floor = arcadeHeight(x, z, y)
  if (floor !== undefined || cabinAt(x, z, y)) {
    const [u, s] = hallLocal(x, z)
    if ((y ?? floor ?? arcadeFloor) >= arcadeFloor + libraryFloor - 1 && inLibrary(u, s))
      return 'Cambridge Central Library'
    if (u < -12 && s < 80) return 'John Lewis'
    return u >= 73.5 && (u > 89 || s < 120) ? 'Lion Yard' : 'Grand Arcade'
  }
  if (Math.hypot(x - xuZhimo.view[0], z - xuZhimo.view[1]) <= 4.5) return xuZhimo.name
  if (x > 80 && x < 134 && z < -123 && z > -188) return 'Market Square'
  if (x > -111 && x < -100 && z > 270 && z < 283) return 'Mill Lane'
  let best = Infinity,
    label = ''
  for (const { a, b, range, name } of streetSegments) {
    if (
      x < Math.min(a[0], b[0]) - range ||
      x > Math.max(a[0], b[0]) + range ||
      z < Math.min(a[1], b[1]) - range ||
      z > Math.max(a[1], b[1]) + range
    )
      continue
    const d = nearest(x, z, a, b)
    if (d < best && d <= range * range) {
      best = d
      label = name
    }
  }
  for (const f of regionalStreets(x, z) ?? []) {
    const half = roadWidth(f) / 2
    const range = half + 2.85
    for (let i = 1; i < f.points.length; i++) {
      const d = nearest(x, z, f.points[i - 1], f.points[i])
      if (d < best && d <= range * range) {
        best = d
        label = f.tags.name.replaceAll("'", '’')
        // On Hills Road the nearest named line from the college pavement
        // is the bike lane. Show its qualifier only on the lane itself.
        if (f.tags.highway === 'cycleway' && d > half * half) label = label.replace(/ \(cycleway\)$/, '')
      }
    }
  }
  return label
}
export const streetTargets: Place[] = [
  target('lore', 'King’s College', -13.2, 2, -38.9, 1, 4.6, 4.2, 7),
  target('lore', 'The Corpus Clock', 12.8, 1.5, 26.8, 3.7, 3, 4, 6),
]
