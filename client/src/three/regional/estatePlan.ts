import { annsOpen } from './annsCourtPlan'
import { libraryId, libraryOpen } from './annsLibraryPlan'
import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { chapelCourtOpen } from './chapelCourtPlan'
import { batemanOpen } from './batemanPlan'
import { bridgeArcadeOpen } from './bridgeArcadePlan'
import { bridgeLaneOpen } from './bridgeLanePlan'
import { crippsOpen } from './crippsPlan'
import { drawnFloors, drawnRings } from './drawnWalls'
import { economicsOpen } from './economicsPlan'
import { fisherGround, fisherId } from './fisherPlan'
import { forecourtOpen } from './forecourtPlan'
import { grantchesterChurchGround } from './grantchesterChurchPlan'
import { ansteyHallGround } from './places/plans/ansteyHall'
import { churchLaneGround } from './places/plans/churchLane'
import { olemGround } from './olemPlan'
import { stMarksGround } from './stMarksPlan'
import { trumpingtonChurchGround } from './trumpingtonChurchPlan'
import { ansteyGround } from './places/plans/ansteyFarm'
import { ansteyEastGround } from './places/plans/ansteyEast'
import { arburyMiddleGround } from './places/plans/arburyCourts'
import { avalonMeadowsGround } from './places/plans/avalonMeadows'
import { avalonWayGround } from './places/plans/avalonWay'
import { bakeHouseGround, vicarageGround } from './places/plans/bakeHouse'
import { beadBendGround } from './places/plans/beadBend'
import { beadRoadGround } from './places/plans/beadRoad'
import { otterCloseGround } from './places/plans/otterClose'
import { chargerCornerGround } from './places/plans/chargerCorner'
import { northStationGround } from './cambridgeNorth'
import { carmineRoadGround } from './places/plans/carmineRoad'
import { churchLanePairsGround } from './places/plans/churchLanePairs'
import { cosmexClinicGround } from './places/plans/cosmexClinic'
import { bidwellsResidentialGround } from './places/plans/bidwellsResidential'
import { ashGround } from './places/plans/girtonCourts'
import { herewardRoadGround } from './places/plans/herewardRoad'
import { highStreetCottagesGround } from './places/plans/highStreetCottages'
import { huntingdonCottagesGround } from './places/plans/huntingdonCottages'
import { huntingdonStablesGround } from './places/plans/huntingdonStables'
import { huntingdonYardGround } from './places/plans/huntingdonYard'
import { johnLewisDepotGround } from './places/plans/johnLewisDepot'
import { mrcChaucerGround } from './places/plans/mrcChaucer'
import { oldHouseGround } from './places/plans/oldHouse'
import { redwoodsGround } from './places/plans/westRoadside'
import { researchStationGround } from './places/plans/researchStation'
import { ryleGround } from './places/plans/ryleYard'
import { shellTrumpingtonGround } from './places/plans/shellTrumpington'
import { sloaneCourtGround } from './places/plans/sloaneCourt'
import { soleDuckGround } from './places/plans/soleDuck'
import { stoneCrossGround } from './places/plans/stoneCross'
import { swirlesGround } from './places/plans/swirlesCourt'
import { trumpingtonMewsGround } from './places/plans/trumpingtonMews'
import { trumpingtonParkRideGround } from './places/plans/trumpingtonParkRide'
import { whitlocksGround } from './places/plans/whitlocks'
import { wildlifeTrustOfficeGround } from './places/plans/wildlifeTrustOffice'
import { winchmoreDriveGround } from './places/plans/winchmoreDrive'
import { cottageGround } from './places/plans/trumpingtonCottages'
import { stairGround } from './goldingPlan'
import { openBlocks } from './homeBlockPlan'
import { churchillFloors } from './churchillCourtPlan'
import { hotelGround } from './eddingtonHotelPlan'
import { fennersFloors } from './fennersPassage'
import { area, openHomes, toLocal, toWorld, type Frame, type OpenFloor, type Plane } from './homePlan'
import { thirdCourtOpen } from './johnsThirdPlan'
import { jesusFloor, jesusOpen } from './jesusPassagePlan'
import { schoolCourt, schoolCourtGround } from './catharinePlan'
import { cromarty, cromartyGround } from './rossPlan'
import { briggsStreet, briggsStreetGround, briggsWest, briggsWestGround } from './thodayCourtsPlan'
import { midwinterGround, midwinterId } from './kimberleyCorners'
import { memorialPassages } from './memorialPlan'
import { mitreOpen } from './mitrePlan'
import { newCourtOpen } from './newCourtPlan'
import { ridleyGround, ridleyId } from './ridleyEastPlan'
import { franklinGround, franklinId } from './franklinPlan'
import { quaysideOpen } from './quaysidePlan'
import { varsityOpen } from './varsityPlan'
import { laneOpen } from './quaysideLanePlan'
import { raisedOpen } from './sidgwickRaisedPlan'
import { gwydirOpen } from './gwydirPlan'
import { courtFloor, courtId } from './victoriaPlan'
import { passageId, passageFloor } from './wolfsonPassagePlan'
import { youngCampusOpen } from './youngCampusPlan'

// Plan of one block of flats on the Lichfield Road estate. Every outline has
// a long bar with an open stair in the middle, a square end unit behind it and
// a narrow bridge between the two. Nothing in this file draws anything, so that
// navigation can read the open ground floor from `openGround`.
//
// U runs along the stair side from the viewer's left. V runs into the block.

/** Where the ridge runs across a roof and how high its two walls stand. */
export type Profile = {
  /** Wall height at the stair side of a bar, or at the low U side of an end unit. */
  near: number
  ridge: number
  far: number
  /** Ridge as a share of the depth. */
  at: number
}
export const even: Profile = { near: 5.4, ridge: 6.9, far: 5.4, at: 0.5 }
export const storey = 2.62
/** Clear height of the passage. */
export const headroom = 2.3
/** Underside of the bridge roof and of the stair ceiling. */
export const upperHead = 4.98

/**
 * Every block: the edge of its original outline on the stair side, and the side of the flight as
 * seen from there. The store has the opposite back corner. Where the map leaves out the open
 * ground on both sides of the bridge, its depth follows, and then the widest the stair may be
 * between its middle and its walls.
 */
export const estate: Record<string, [edge: number, flight: -1 | 1, gap?: number, half?: number]> = {
  w172664131: [9, -1],
  w172664145: [9, -1],
  w172664168: [4, 1],
  w172664173: [10, -1],
  w172664187: [10, -1],
  w173044313: [10, -1],
  w173044314: [11, -1],
  w173044319: [12, -1],
  w173044322: [10, -1],
  w173045548: [9, -1],
  w173045549: [4, 1],
  w173045550: [4, 1],
  w173045552: [10, -1],
  w173045553: [10, -1],
  w173045554: [11, 1],
  w173045555: [10, -1],
  w173045558: [11, 1],
  w173047010: [11, -1],
  w173047011: [11, -1],
  // Neville Road. The depths come from the height survey of December 2019, good to about 0.3 m. The
  // survey has the stair box of 63–73, 27–37 and 39–49 on this side. The rest follows the blocks above.
  w171774853: [6, -1, 2.2],
  w171774818: [6, -1, 2],
  w171774854: [5, -1, 2],
  w171774847: [2, -1, 1.8],
  w171774816: [2, -1, 2],
  w171774840: [5, -1, 2],
  // The west end of Lichfield Road. The stair of 93–103 is 3.4 m wide in the photograph of March
  // 2024, with its flight on the right. The council's site plan of September 2023 has the stores
  // of 110–132 and 158–180, always on the south. The flights of 69–91 and 105–115 are estimates.
  // https://www.geograph.org.uk/photo/7729871
  w173047004: [10, -1, 0, 1.72],
  w173047006: [4, 1, 0, 1.72],
  w173047003: [10, -1, 0, 1.72],
  w173047005: [4, 1, 0, 1.72],
  w173043293: [11, 1, 0, 1.72],
  w173043298: [10, -1, 0, 1.72],
  w173044329: [11, 1, 0, 1.72],
  w173044325: [10, -1, 0, 1.72],
}

export type Flats = {
  id: string
  site: Feature
  frame: Frame
  /** Corners in order: stair side left and right, then the far side right and left. */
  bar: Vec2[]
  /** Corners in order: beside the bridge left and right, then the outer side right and left. */
  end: Vec2[]
  /** Corners in order: at the bar left and right, then at the end unit right and left. */
  bridge: Vec2[]
  /** Middle and half width of the open stair. */
  stair: number
  half: number
  /** Side with the flight of stairs, as seen from the stair side. */
  flight: -1 | 1
  /** Walls which another building stands against. */
  joined: { left: boolean; right: boolean; outer: boolean }
}

function inside([x, z]: Vec2, ring: Vec2[]) {
  let result = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) result = !result
  })
  return result
}
const between = ([a, b]: Vec2, [c, d]: Vec2, t: number): Vec2 => [a + t * (c - a), b + t * (d - b)]
const span = 3.4
/** Cuts the open ground into an outline which shows bar and end unit as one T. */
function opened([p0, p1, p2, right, p6, p7, left, p11]: Vec2[], gap: number): Vec2[] {
  const down = (p: Vec2, q: Vec2) => between(p, q, gap / Math.hypot(q[0] - p[0], q[1] - p[1]))
  const p5 = down(right, p6),
    p8 = down(left, p7)
  // As on Lichfield Road the bridge leads to the middle of the unit.
  const middle = (p5[0] + p8[0]) / 2
  const at = (p: Vec2, q: Vec2, side: -1 | 1) =>
    between(p, q, (middle + (side * span) / 2 - p[0]) / (q[0] - p[0]))
  return [p0, p1, p2, at(p11, p2, 1), at(p8, p5, 1), p5, p6, p7, p8, at(p8, p5, -1), at(p11, p2, -1), p11]
}

export function planFlats(site: Feature): Flats {
  const { points } = site
  const [edge, flight, gap, most = 1.5] = estate[site.id]
  const a = points[edge],
    b = points[(edge + 1) % points.length]
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  const frame = { x: a[0], z: a[1], dx: (b[0] - a[0]) / d, dz: (b[1] - a[1]) / d }
  const order = points.map((_, i) => points[(edge + i) % points.length])
  // One outline has a survey point in the middle of a party wall.
  const mapped = order
    .filter((p, i) => {
      const q = order[(i + order.length - 1) % order.length],
        r = order[(i + 1) % order.length]
      const long = Math.hypot(r[0] - q[0], r[1] - q[1])
      return Math.abs((r[0] - q[0]) * (p[1] - q[1]) - (r[1] - q[1]) * (p[0] - q[0])) / long > 0.15
    })
    .map((p) => toLocal(frame, p))
  const ring = gap && mapped.length === 8 ? opened(mapped, gap) : mapped
  if (ring.length !== 12 || area(ring) < 0) throw new Error('Not an estate block: ' + site.id)
  const [p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11] = ring
  const bridge = [p10, p3, p4, p9]
  const near = region.buildings.filter(
    ({ id, points: [p] }) =>
      Math.abs(p[0] - a[0]) < 80 &&
      Math.abs(p[1] - a[1]) < 80 &&
      id !== site.id &&
      Math.hypot(p[0] - a[0], p[1] - a[1]) < 80
  )
  const taken = (p: Vec2, q: Vec2) => {
    // Just outside the wall, at a quarter, a half and three quarters.
    const long = Math.hypot(q[0] - p[0], q[1] - p[1])
    const out = 0.35 / long
    const hits = [0.25, 0.5, 0.75].filter((t) => {
      const [u, v] = between(p, q, t)
      const at = toWorld(frame, [u + (q[1] - p[1]) * out, v - (q[0] - p[0]) * out])
      return near.some((o) => inside(at, o.points))
    })
    return hits.length > 1
  }
  return {
    id: site.id,
    site,
    frame,
    bar: [p0, p1, p2, p11],
    end: [p8, p5, p6, p7],
    bridge,
    stair: (p10[0] + p3[0]) / 2,
    half: Math.max(1.4, Math.min(most, (p3[0] - p10[0]) / 2)),
    flight,
    joined: { left: taken(p11, p0), right: taken(p1, p2), outer: taken(p6, p7) },
  }
}

/** Point across the stair, measured from the wall with the flight. */
export const fromFlight = (plan: Flats, d: number) => plan.stair + plan.flight * (plan.half - d)
export const flight = { wide: 1.06, top: 0.8, foot: 4.05, risers: 14 }
export const store = { wide: 1.2, deep: 2.1, out: 0.33, high: 1.96 }
/** Depth of the bar beside the stair. */
export const depthAt = ({ bar }: Flats, u: number) => {
  const [, , c, d] = bar
  return d[1] + ((c[1] - d[1]) * (u - d[0])) / (c[0] - d[0])
}

const turned = (ring: Vec2[]) => (area(ring) < 0 ? ring.slice().reverse() : ring)
/** The two halves of the bar on either side of the stair. */
export function halves(plan: Flats): [Vec2[], Vec2[]] {
  const [a, b, c, d] = plan.bar
  const l = plan.stair - plan.half,
    r = plan.stair + plan.half
  return [
    [a, [l, 0], [l, depthAt(plan, l)], d],
    [[r, 0], b, c, [r, depthAt(plan, r)]],
  ]
}
/** The cupboard at the back of the passage. Its doors stand proud of the wall. */
export function storeRing(plan: Flats): Vec2[] {
  const wall = fromFlight(plan, 2 * plan.half),
    side = fromFlight(plan, 2 * plan.half - store.wide)
  const back = depthAt(plan, plan.stair)
  return turned([
    [wall, back - store.deep],
    [side, back - store.deep],
    [side, back + store.out],
    [wall, back + store.out],
  ])
}
function flightRing(plan: Flats): Vec2[] {
  // The first metre and a half below the top landing has room to walk under.
  const wall = fromFlight(plan, 0),
    side = fromFlight(plan, flight.wide)
  return turned([
    [wall, flight.top + 0.7],
    [side, flight.top + 0.7],
    [side, flight.foot],
    [wall, flight.foot],
  ])
}
/** Solid parts of the ground floor in map metres. The passage and the ground under the bridge stay open. */
export const lowerStorey = (plan: Flats): Vec2[][] =>
  [...halves(plan), plan.end, storeRing(plan), flightRing(plan)].map((ring) =>
    ring.map((p) => toWorld(plan.frame, p))
  )

/** Ceilings over the stair and under the bridge, in map metres. */
const ceilings = (plan: Flats): Vec2[][] => {
  const [left, right] = halves(plan)
  return [[left[1], right[0], right[3], left[2]], plan.bridge].map((ring) =>
    ring.map((p) => toWorld(plan.frame, p))
  )
}
/** The way in beside the flight and past the store, and the way below the bridge from side to side. */
function walks(plan: Flats): [stair: Vec2[], bridge: Vec2[]] {
  const back = depthAt(plan, plan.stair)
  // Between the bar and the end unit, which are not quite parallel. The store
  // stands a little way out, so keep to the far side where there is room.
  const [a, b, c, d] = plan.bridge
  const wide = Math.min(d[1] - a[1], c[1] - b[1])
  const aside = Math.min(store.out / 2, (wide - 0.8) / 2)
  const [left, right] = [between(a, d, 0.5), between(b, c, 0.5)]
  const under = (u: number): Vec2 => {
    const [, v] = between(left, right, (u - left[0]) / (right[0] - left[0]))
    return [u, v + aside]
  }
  // Past both corners of the end unit.
  const out = (side: -1 | 1) => under(side < 0 ? plan.end[0][0] - 1 : plan.end[1][0] + 1)
  const beside = (flight.wide + 2 * plan.half) / 2,
    past = (2 * plan.half - store.wide) / 2
  const stair: Vec2[] = [
    [plan.stair, -1.5],
    [fromFlight(plan, beside), 0.5],
    [fromFlight(plan, beside), flight.foot + 0.35],
    [fromFlight(plan, past), back - store.deep - 0.3],
    under(fromFlight(plan, past)),
    out(plan.flight),
  ]
  const world = (line: Vec2[]) => line.map((p) => toWorld(plan.frame, p))
  return [world(stair), world([out(-1), out(1)])]
}
const flats = new Map<Feature, OpenFloor | undefined>()
/** Many questions never come near the estate. Plan a block on the first one about it. */
function floorOf(site: Feature) {
  const known = flats.get(site)
  if (known || !flats.has(site)) return known
  const plan = planFlats(site)
  const floor = { solid: lowerStorey(plan), ceilings: ceilings(plan), walks: walks(plan) }
  flats.set(site, floor)
  return floor
}
for (const site of region.buildings)
  if (site.id in estate) flats.set(site, undefined)
  else if (newCourtOpen[site.id]) flats.set(site, newCourtOpen[site.id])
  else if (crippsOpen.has(site)) flats.set(site, crippsOpen.get(site)!)
  else if (chapelCourtOpen.has(site)) flats.set(site, chapelCourtOpen.get(site)!)
  else if (site.id in thirdCourtOpen) flats.set(site, thirdCourtOpen[site.id])
  else if (site.id in annsOpen) flats.set(site, annsOpen[site.id])
  else if (site.id === passageId && site.points.length === 8) flats.set(site, passageFloor(site))
  else if (site.id === libraryId) flats.set(site, libraryOpen)
  else if (site.id in raisedOpen) flats.set(site, raisedOpen[site.id])
  else if (site.id === fisherId) flats.set(site, fisherGround)
  else if (memorialPassages.has(site)) flats.set(site, memorialPassages.get(site)!)
  else if (stairGround.has(site)) flats.set(site, stairGround.get(site)!)
  else if (jesusOpen.has(site.id)) flats.set(site, jesusFloor(site))
  else if (site.id === midwinterId) flats.set(site, midwinterGround)
  else if (site.id === courtId) flats.set(site, courtFloor)
  else if (gwydirOpen.has(site.id)) flats.set(site, gwydirOpen.get(site.id)!)
  else if (ansteyHallGround.has(site.id)) flats.set(site, ansteyHallGround.get(site.id)!)
  else if (arburyMiddleGround.has(site.id)) flats.set(site, arburyMiddleGround.get(site.id)!)
  else if (churchLaneGround.has(site.id)) flats.set(site, churchLaneGround.get(site.id)!)
  else if (site.id === schoolCourt.id && schoolCourtGround) flats.set(site, schoolCourtGround)
  else if (site.id === cromarty.id && cromartyGround) flats.set(site, cromartyGround)
  else if (site.id === briggsWest.id && briggsWestGround) flats.set(site, briggsWestGround)
  else if (site.id === briggsStreet.id && briggsStreetGround) flats.set(site, briggsStreetGround)
  else if (economicsOpen.has(site)) flats.set(site, economicsOpen.get(site)!)
  else if (quaysideOpen.has(site)) flats.set(site, quaysideOpen.get(site)!)
  else if (laneOpen.has(site)) flats.set(site, laneOpen.get(site)!)
  else if (bridgeLaneOpen.has(site)) flats.set(site, bridgeLaneOpen.get(site)!)
  else if (mitreOpen.has(site)) flats.set(site, mitreOpen.get(site)!)
  else if (bridgeArcadeOpen.has(site)) flats.set(site, bridgeArcadeOpen.get(site)!)
  else if (site.id === ridleyId) flats.set(site, ridleyGround)
  else if (site.id === franklinId) flats.set(site, franklinGround)
  else if (forecourtOpen.has(site)) flats.set(site, forecourtOpen.get(site)!)
  else if (youngCampusOpen.has(site)) flats.set(site, youngCampusOpen.get(site)!)
  else if (batemanOpen.has(site)) flats.set(site, batemanOpen.get(site)!)
  else if (varsityOpen.has(site)) flats.set(site, varsityOpen.get(site)!)
  else if (site.id === 'w34617230' && site.points.length === 10) flats.set(site, grantchesterChurchGround)
  else if (site.id === 'w33167535' && site.points.length === 26)
    flats.set(site, olemGround(drawnRings.get(site.id)!))
  else if (site.id === 'w174922647' && site.points.length === 16) flats.set(site, stMarksGround)
  else if (site.id === 'w150907265' && site.points.length === 18) flats.set(site, trumpingtonChurchGround)
  else if (site.id === 'w150904765' && site.points.length === 6) flats.set(site, bakeHouseGround)
  else if (site.id === 'w150904767' && site.points.length === 4) flats.set(site, vicarageGround)
  else if (site.id === 'w274229458' && site.points.length === 4) flats.set(site, ashGround)
  else if (site.id === 'w464096021' && site.points.length === 20) flats.set(site, northStationGround(site))
  else if (site.id === 'w501347120') flats.set(site, ryleGround(site))
  else if (site.id === 'w501347169') flats.set(site, swirlesGround(site))
  else if (ansteyGround.has(site.id)) flats.set(site, ansteyGround.get(site.id)!)
  else if (ansteyEastGround.has(site.id)) flats.set(site, ansteyEastGround.get(site.id)!)
  else if (avalonMeadowsGround.has(site.id)) flats.set(site, avalonMeadowsGround.get(site.id)!)
  else if (avalonWayGround.has(site.id)) flats.set(site, avalonWayGround.get(site.id)!)
  else if (beadBendGround.has(site.id)) flats.set(site, beadBendGround.get(site.id)!)
  else if (otterCloseGround.has(site.id)) flats.set(site, otterCloseGround.get(site.id)!)
  else if (beadRoadGround.has(site.id)) flats.set(site, beadRoadGround.get(site.id)!)
  else if (chargerCornerGround.has(site.id)) flats.set(site, chargerCornerGround.get(site.id)!)
  else if (carmineRoadGround.has(site.id)) flats.set(site, carmineRoadGround.get(site.id)!)
  else if (churchLanePairsGround.has(site.id)) flats.set(site, churchLanePairsGround.get(site.id)!)
  else if (cosmexClinicGround.has(site.id)) flats.set(site, cosmexClinicGround.get(site.id)!)
  else if (mrcChaucerGround.has(site.id)) flats.set(site, mrcChaucerGround.get(site.id)!)
  else if (researchStationGround.has(site.id)) flats.set(site, researchStationGround.get(site.id)!)
  else if (bidwellsResidentialGround.has(site.id)) flats.set(site, bidwellsResidentialGround.get(site.id)!)
  else if (herewardRoadGround.has(site.id)) flats.set(site, herewardRoadGround.get(site.id)!)
  else if (highStreetCottagesGround.has(site.id)) flats.set(site, highStreetCottagesGround.get(site.id)!)
  else if (huntingdonCottagesGround.has(site.id)) flats.set(site, huntingdonCottagesGround.get(site.id)!)
  else if (huntingdonStablesGround.has(site.id)) flats.set(site, huntingdonStablesGround.get(site.id)!)
  else if (huntingdonYardGround.has(site.id)) flats.set(site, huntingdonYardGround.get(site.id)!)
  else if (johnLewisDepotGround.has(site.id)) flats.set(site, johnLewisDepotGround.get(site.id)!)
  else if (oldHouseGround.has(site.id)) flats.set(site, oldHouseGround.get(site.id)!)
  else if (site.id === 'w860345525' && site.points.length === 8) flats.set(site, redwoodsGround)
  else if (shellTrumpingtonGround.has(site.id)) flats.set(site, shellTrumpingtonGround.get(site.id)!)
  else if (sloaneCourtGround.has(site.id)) flats.set(site, sloaneCourtGround.get(site.id)!)
  else if (soleDuckGround.has(site.id)) flats.set(site, soleDuckGround.get(site.id)!)
  else if (stoneCrossGround.has(site.id)) flats.set(site, stoneCrossGround.get(site.id)!)
  else if (trumpingtonMewsGround.has(site.id)) flats.set(site, trumpingtonMewsGround.get(site.id)!)
  else if (trumpingtonParkRideGround.has(site.id)) flats.set(site, trumpingtonParkRideGround.get(site.id)!)
  else if (whitlocksGround.has(site.id)) flats.set(site, whitlocksGround.get(site.id)!)
  else if (wildlifeTrustOfficeGround.has(site.id)) flats.set(site, wildlifeTrustOfficeGround.get(site.id)!)
  else if (winchmoreDriveGround.has(site.id)) flats.set(site, winchmoreDriveGround.get(site.id)!)
  else if (site.points.length === 4 && cottageGround.has(site.id)) flats.set(site, cottageGround.get(site.id)!)
  else if (drawnFloors.has(site)) flats.set(site, drawnFloors.get(site)!)
/**
 * What navigation needs of each block, and of the homes over a passage: the solid parts of the
 * ground floor, the ceilings of the open rest and the ways through it. The cloister below the
 * Cripps Building has its own plan.
 */
export const openGround = {
  get: (site: Feature): OpenFloor | undefined => floorOf(site) ?? openHomes.get(site) ?? openBlocks.get(site),
  *[Symbol.iterator](): Generator<[Feature, OpenFloor]> {
    yield* openHomes
    yield* openBlocks
    for (const site of flats.keys()) yield [site, floorOf(site)!]
  },
}

// These passages run under non-residential buildings. Their plans share the
// ground-floor outlines with the painters, including the piers between bays.
for (const floors of [churchillFloors, hotelGround, fennersFloors])
  for (const [site, floor] of floors) flats.set(site, floor)

/** Two slopes over a bar, rising from its long walls. */
export function barPlanes({ bar }: Flats, { near, ridge, far, at }: Profile): [Plane, Plane] {
  const [, , c, d] = bar
  const deep = (c[1] + d[1]) / 2
  const front = (ridge - near) / (at * deep),
    back = (ridge - far) / ((1 - at) * deep)
  // The far wall is not quite parallel to the front.
  const lean = (c[1] - d[1]) / (c[0] - d[0])
  return [
    [0, front, near],
    [back * lean, -back, far + back * (d[1] - lean * d[0])],
  ]
}
/** Two slopes over an end unit, with the ridge running away from the bar. */
export function endPlanes({ end }: Flats, { near, ridge, far, at }: Profile): [Plane, Plane] {
  const [a, b, c, d] = end
  const wide = (b[0] + c[0] - a[0] - d[0]) / 2
  const left = (ridge - near) / (at * wide),
    right = (ridge - far) / ((1 - at) * wide)
  const lean = (d[0] - a[0]) / (d[1] - a[1]),
    tilt = (c[0] - b[0]) / (c[1] - b[1])
  return [
    [left, -left * lean, near - left * (a[0] - lean * a[1])],
    [-right, right * tilt, far + right * (b[0] - tilt * b[1])],
  ]
}
