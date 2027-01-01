import { yorkMarksRings } from './yorkMarksPlan'
import { maxwellLevel } from './places/plans/maxwellGrounds'
import { shellyRings } from './shellyPlan'
import { laneRings } from './quaysideLanePlan'
import { pubId, pubRing, southRowId, southRowRing } from './ainsworthModelsPlan'
import { cornerId as laneCornerId, cornerRing as laneCornerRing } from './jesusLaneEastPlan'
import { northRings } from './newmarketNorthPlan'
import { millId, millRing } from './romseyMillPlan'
import { janesCeilings, janesRings } from './janesCourtPlan'
import { wc, wcRing } from './hemingfordPlan'
import { millRoadEastCeilings, millRoadEastRings } from './millRoadEastPlan'
import { annsCeilings } from './annsCourtPlan'
import { libraryCeilings } from './annsLibraryPlan'
import { catharineRings } from './catharinePlan'
import { cornerId as helmoreId, cornerRing as helmoreRing } from './helmorePlan'
import { known as schoolKnown, schoolId, schoolRing } from './matthewSchoolPlan'
import { leahRings } from './leahPlan'
import { bagnallRings } from './bagnallPlan'
import { coleridgeVillaRings } from './coleridgeVillasPlan'
import { churchRing as methodistRing } from './castleStreetPlan'
import { churchId as christId, churchRing as christRing } from './christChurchPlan'
import {
  napierCeilings,
  north as cobbleNorth,
  northRing,
  row as napierRow,
  rowRing as napierRing,
} from './napierPlan'
import { lichfieldHouseRings } from './lichfieldHousesPlan'
import { aucklandCeilings, aucklandRings } from './aucklandPlan'
import { montrealCeilings, montrealRings } from './montrealMewsPlan'
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { brooksideRings } from './brooksideWalls'
import { drawnCeilings, drawnRings } from './drawnWalls'
import { hotelOverhead } from './eddingtonHotelPlan'
import { marketLane } from './eddingtonMarketLane'
import { fennersRoofs } from './fennersPassage'
import { glassHalls } from './places/plans/mathsCentre'
import { hallBay } from './places/plans/stAndrewsBend'
import { foundationLevel } from '../foundations'
import { lodgeCeilings, lodgeOpening } from './stEdmundsAccess'
import { schoolOutline, schoolWing } from './unionSchoolFront'
import { whiteSwanRing } from './whiteSwanPlan'
import { bentinckDoor } from './places/plans/bentinckCorner'
import { region } from '../../geo/region'
import { arcadeRoofs } from './johnsThirdPlan'
import { buckinghamRing } from './buckinghamDecks'
import { chapelRing } from './johnsChapelPlan'
import { raisedCeilings } from './sidgwickRaisedPlan'
import { memorialCeilings } from './memorialPlan'
import { newCourtCeilings } from './newCourtPlan'
import { fisherCeilings } from './fisherPlan'
import { grantaCeilings } from './grantaPlan'
import { crippsCeilings } from './crippsPlan'
import { timberId, timberJetty, timberRing } from './bridgeRowPlan'
import { economicsCeilings } from './economicsPlan'
import { boathouseRings, peterRing } from './boathousePlan'
import { hamiltonRings, julietCeiling } from './hamiltonPlan'
import { avenueShopsRing, mitchamsRings } from './mitchamsPlan'
import { springfieldCeiling, trafalgarRings } from './trafalgarPlan'
import { flatsId, flatsRing } from './eastRoadPlan'
import { surgeryId, surgeryRing, threeId, threeRing } from './newnhamWalkPlan'
import { timberCeilings, timberRings } from './timberWorksPlan'
import { gardenId, gardenRing, shedId, shedRing } from './tramYardPlan'
import { johnCornerId, johnCornerRing } from './johnStreetPlan'
import { cornerId as norfolkCorner, cornerRing as norfolkRing } from './norfolkWestPlan'
import { honeyCeilings, honeyRings } from './honeyHillPlan'
import { officeCeilings, officeRings } from './poundHillPlan'
import { poundRings } from './castlePoundPlan'
import { collegeRing } from './westminsterPlan'
import { mewsCeilings, mewsRings } from './honeyMewsPlan'
import { boatRings } from './kimberleyBoatsPlan'
import { splayRing } from './romseyShopsPlan'
import { romseyLandmarkRings } from './romseyLandmarksPlan'
import { richmondCeilings, richmondRings } from './richmondYards'
import { youngCampusCeilings, youngCampusRings } from './youngCampusPlan'
import { mackayId, mackayRing, vicarageId, vicarageRing } from './newStreetWorksPlan'
import { clough, cloughRing } from './cloughPlan'
import { buttery, butteryRing } from './kennedyPlan'
import { parkParadeRings } from './parkParadePlan'
import { houseId as paradeOneId, houseRing as paradeOneRing } from './parkParadeOnePlan'
import { newParkRings } from './newParkPlan'
import { maypoleRings } from './portugalPlan'
import { kimberleyRings } from './kimberleyCorners'
import { maltingLaneRings } from './maltingLanePlan'
import { flatsId as millCornerId, flatsRing as millCornerRing } from './millCornerPlan'
import { newnhamHouseRing } from './newnhamHousePlan'
import { oneAndTwoRing } from './emmanuelRoadPlan'
import { beaulandsRings } from './beaulandsPlan'
import { belvoirRings } from './belvoirBoatsPlan'
import { defrevilleRings } from './defrevillePlan'
import { shrubberyRing } from './defrevilleYardsPlan'
import { passageCeilings, passageRings } from './lowerParkPlan'
import { paradiseCeilings, paradiseRings } from './paradisePlan'
import { hostelRing as emmanuelHostelRing, house, houseWidth, railedRing } from './parkerCollegePlan'
import { passageFloors, sevenARing, shelter, shelterRing, terrace, terraceRing } from './parkerPlan'
import { rows as earlRows, shortRing } from './earlStreetPlan'
import { northRing as victoriaNorthRing, rows as victoriaRows } from './victoriaPlan'
import { norfolkRings } from './norfolkCornersPlan'
import { clarendonRings } from './clarendonPlan'
import { prospectRings } from './prospectPlan'
import { melbourneRings } from './melbourneRowPlan'
import { warkworthRings } from './warkworthPlan'
import { brandonRings } from './brandonPlan'
import { collegeRings } from './parksideCollegePlan'
import { parksideRings } from './parksideRowPlan'
import { stMatthewsBlockRings } from './stMatthewsBlocksPlan'
import { stMatthewsRings } from './stMatthewsPlan'
import { vicarageRings } from './vicarageTerracePlan'
import { jesusRings } from './squareRowsPlan'
import { davyRings } from './davyPlan'
import { storeyRings } from './storeyPlan'
import { corrieRings } from './corriePlan'
import { cottageRings } from './brackynPorches'
import { philipsMillRings } from './philipsMillPlan'
import { shopRings } from './cromwellShopsPlan'
import { anLacRing } from './anLacPlan'
import { vineryHomesRing } from './vineryPlan'
import { hawkesRing } from './hawkesPlan'
import { perneCornerRing } from './perneCornerPlan'
import { kiteRings } from './kiteOpenings'
import { zimbabweId, zimbabweRing } from './zimbabwePlan'
import { linnettCeilings, sturtonRings } from './sturtonHallsPlan'
import { matthewsVillaRings } from './matthewsVillaPlan'
import { doors, toMap, type UV } from './rayDolbyDecks'
import { seymourRings } from './seymourPlan'
import { criminology, criminologyRing, teachingCeilings } from './teachingPlan'
import { hawkingRing, recess } from './hawkingPlan'
import { mitchell, mitchellRing } from './sidgwickHallsPlan'
import { cafeRing, greenhalghRing } from './wesleyRangesPlan'
import { courtRing, lodgeRing, officeRing } from './jesusRingsPlan'
import { adcRing } from './parkStreetPlan'
import { unionId, unionRing } from './unionPlan'
import { ramanujanCeilings, ramanujanId, ramanujanRing } from './ramanujanPlan'
import { championId, championRing } from './kingStreetPlan'
import { almsId, almsRing, runId, runRing } from './kingStreetEastPlan'
import { churchRing } from './stMartinPlan'
import { drumRing, toilets } from './commonToiletsPlan'
import { westRoadRings } from './westRoadHousesPlan'
import { corner as newSquareCorner, cornerRing } from './newSquarePlan'
import { dollsCloseCeilings, dollsCloseRings } from './dollsClosePlan'
import { carParkId, carParkRing, graftonCeilings, graftonId, graftonRing } from './graftonPlan'
import { thodayRings } from './thodayCornersPlan'
import { thodayCourtRings } from './thodayCourtsPlan'
import { bowRing, cornerId } from './johnsBow'
import { ridleyCeilings } from './ridleyEastPlan'
import { franklinCeilings, storeId, storeRing } from './franklinPlan'
import { hollandRings } from './hollandPlan'
import { rossRings } from './rossPlan'
import { pavilionId, pavilionRing } from './scholarsGardenPlan'
import { flatsRings } from './robertsFlatsPlan'
import { castlebrae, castlebraeCeilings, castlebraeRing } from './castlebraePlan'
import { flats as rowFlats, flatsCeilings, flatsRing as rowRing } from './castleRowPlan'
import { southRings } from './fitzroySouthPlan'
import { manorRings } from './manorPlan'
import { burleighRings } from './burleighPlan'
import { churchId as wesleyId, churchRing as wesleyRing } from './wesleyChurchPlan'
import { arcade as kingStreetArcade, arcadeCeiling, kingStreetNorthRings } from './kingStreetNorthPlan'
import { eightBRing, nineARing, nineRing } from './places/plans/conistonEnd'
import { yardRings } from './places/plans/hintonYard'
import { parsonageRings } from './parsonagePlan'
import { combRings } from './edenBackwayPlan'
import { cornerId as pikesCorner, cornerRing as pikesCornerRing } from './pikesWalkPlan'
import { passageCeiling, passageId, passageRing } from './shortStreetPlan'
import { hostelId, hostelRing } from './gardenHostelPlan'
import { libraryRing } from './libraryPlan'
import { arcade as forbesArcade, forbesRing, forbesRoofs } from './ashbyPlan'

// The map draws one outline for all storeys. These buildings stand open below
// or beside an upper floor, so walkers need the outline of the lower walls.
// The map and the models keep the original.
const points = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []

const dolby = 'r17935287',
  mott = 'w14473333'
/** The open corner below the south terrace, on the first floor and in the garden under it. */
const corner = [
  [0, doors.pier],
  [doors.line, doors.pier],
  [doors.line, doors.wall],
  [doors.recess, doors.wall],
  [doors.recess, 1.7],
  [0, 1.7],
].map((p) => toMap(p as UV))
const ring = points(dolby),
  // The outline runs south from the west end of this corner to the avenue.
  start = ring.findIndex(([x, z], i) => {
    const [u, v] = toMap([0, 0]),
      [p, q] = ring[(i + 1) % ring.length]
    return Math.hypot(p - u, q - v) < 0.1 && Math.hypot(x - u, z - v) > 20
  })
const lab = points(mott)

/** Walking outline by building. A resurvey of the map falls back to its own outline. */
export const openRings = new Map<string, Vec2[]>()
for (const [id, ring] of brooksideRings(points)) openRings.set(id, ring)
const lodge = lodgeOpening(points('w60375445'))
if (lodge) openRings.set('w60375445', lodge)
const unionWing = region.buildings.find((b) => b.id === schoolWing)
if (unionWing) openRings.set(schoolWing, schoolOutline(unionWing))
// The White Swan's entrance cuts across the corner of Mill Road and Kingston Street.
const swan = points('w134949669')
if (swan.length === 8) openRings.set('w134949669', whiteSwanRing(swan))
// The former shop on Bentinck Street has a diagonal door under the square upper floor.
const bentinck = points('w151072482')
if (bentinck.length === 4)
  openRings.set('w151072482', [bentinck[0], ...bentinckDoor(bentinck), ...bentinck.slice(2)])
if (start >= 0) openRings.set(dolby, [...ring.slice(0, start + 1), ...corner, ...ring.slice(start + 1)])
if (lab.length === 10)
  openRings.set(
    mott,
    lab.filter((_, i) => i !== 3 && i !== 4)
  )
// The carriage way of 18 to 24 St Peter's Street is open to its gate, between two bows,
// and the corner of 7 Shelly Row stands clear of the footway.
for (const [id, ring] of shellyRings) openRings.set(id, ring)
// The raised passage of Buckingham Court runs on to the wall above the car park door.
openRings.set('w137992304', buckinghamRing(points('w137992304')))
// The north transept and the round end of St John's College Chapel stand inside the mapped lines.
openRings.set('w158913949', chapelRing(points('w158913949')))
// Two college boathouses stand behind their outlines on the river.
for (const [id, ring] of belvoirRings) openRings.set(id, ring)
// The porch of 30a Lichfield Road stands back in its front.
for (const [id, ring] of lichfieldHouseRings) openRings.set(id, ring)
// 72 Jesus Lane has an angle for its door and a range towards King Street that the map leaves out.
openRings.set(laneCornerId, laneCornerRing)
// The buildings between New Street and Young Street.
for (const [id, ring] of youngCampusRings) openRings.set(id, ring)
// St Matthew's Vicarage stands back from its mapped front, with a yard before the west wing.
openRings.set(vicarageId, vicarageRing)
// The shop door of Mackay's stands in a recess.
openRings.set(mackayId, mackayRing)
// The stairs of three of the flats in Beaulands Close stand in deeper recesses.
for (const [id, ring] of beaulandsRings) openRings.set(id, ring)
// The doors of some villas on De Freville Avenue stand back between their bays.
for (const [id, ring] of defrevilleRings) openRings.set(id, ring)
openRings.set('w169445982', shrubberyRing)
// 128 Thoday Street and 151 Ross Street end beside the paths w151748339 and w220401881, for which
// the map leaves only 0.95 m. Their end walls stand 0.2 m further back, as in the street files.
for (const [id, a, b] of [
  ['w430813384', [2079.1, 417.9], [2086.3, 420.8]],
  ['w129701624', [2147.9, 377.3], [2138.9, 374.2]],
] satisfies [string, Vec2, Vec2][]) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.2
  openRings.set(
    id,
    points(id).map(([x, z]) =>
      [a, b].some((p) => p[0] === x && p[1] === z) ? [x - (b[1] - a[1]) / d, z + (b[0] - a[0]) / d] : [x, z]
    )
  )
}
// The street fronts of two Emmanuel College buildings stand behind railings.
openRings.set('w161131065', emmanuelHostelRing())
openRings.set('w161131061', railedRing(points('w161131061'), house, houseWidth))
// The map has the edge of the roof for the pavilion in the Scholars' Garden of St John's College.
openRings.set(pavilionId, pavilionRing)
// 1 and 2 Emmanuel Road and 7A Parker Street stand behind a paved strip inside their outlines.
openRings.set('w171463863', oneAndTwoRing(points('w171463863')))
openRings.set('w171463868', sevenARing(points('w171463868')))
// Three passages lead into 1 to 6 Parker Street from the yard, and the cycle shelter of Emmanuel College is open in front.
openRings.set(terrace.id, terraceRing())
openRings.set(shelter.id, shelterRing())
// The range of 7 to 11 Earl Street is less deep than its outline, and the door of 9 Victoria Street stands back.
openRings.set(earlRows.short.id, shortRing())
openRings.set(victoriaRows.north, victoriaNorthRing())
// The corner shop, 17 and 21 Aylestone Road stand beside the place where the map has them,
// and the court of 92 Kimberley Road is open.
for (const [id, ring] of kimberleyRings) openRings.set(id, ring)
// The Loft on Malting Lane and the cottages on Church Rate Walk stand behind their mapped lines.
for (const [id, ring] of maltingLaneRings) openRings.set(id, ring)
// The flats at 31 Newnham Road have a recessed lobby and no porch, unlike the mapped India House.
openRings.set(millCornerId, millCornerRing)
// The pedimented bay of Newnham House is narrower than on the map.
openRings.set('w119612808', newnhamHouseRing)
// The corners below the turrets of Richmond Terrace and St John's Road are cut off.
for (const [id, ring] of richmondRings(points)) openRings.set(id, ring)
// The houses on Park Parade stand behind front gardens that the map leaves out.
for (const [id, ring] of parkParadeRings(points)) openRings.set(id, ring)
// So does No. 1, which has a garage behind it that the map leaves out as well.
openRings.set(paradeOneId, paradeOneRing)
// 21 to 27 Portugal Street stand 2.8 m behind their outline, and the corner beside them has a splay.
for (const [id, ring] of newParkRings) openRings.set(id, ring)
// The bar of the Maypole wraps its east gable, outside the mapped outline.
for (const [id, ring] of maypoleRings) openRings.set(id, ring)
// The hostels on West Road and 38 and 40 Grange Road have bays and a recess that the map leaves out.
for (const [id, ring] of westRoadRings) openRings.set(id, ring)
// One steps under the oriel of Clough Hall to its garden door.
openRings.set(clough, cloughRing(points(clough)))
// The porch of Newnham’s Buttery stands at its east end, open on two sides.
openRings.set(buttery, butteryRing(points(buttery)))
// Newnham’s cycle store beside the Rosalind Franklin Building is open in front of its screen.
openRings.set(storeId, storeRing)
// The corner of 270 Mill Road is cut off below its cornice.
openRings.set('w129692491', splayRing(points('w129692491')))
// 300 Mill Road has a recessed door, the yard of 298 is open, and Beechwood House ends short of its outline.
for (const [id, ring] of philipsMillRings) openRings.set(id, ring)
// The boathouses and houses below Banhams Close stand square to their own fronts.
for (const [id, ring] of boatRings) openRings.set(id, ring)
// The saw-tooth houses on Eden Street Backway stand beside their outlines, with courts between them.
// Eden Court and 50 to 52 Eden Street have smaller rear parts than the map.
for (const [id, ring] of combRings) openRings.set(id, ring)
// The shops of 15 and 16 Bridge Street stand back under two jetties, with a way in to Jordan’s Yard.
const timber = points(timberId)
if (timber.length === 6) openRings.set(timberId, timberRing(timber))
// The Geldart fills more of its corner than the map shows.
openRings.set(southRowId, southRowRing)
openRings.set(pubId, pubRing)
// 28 Clarendon Street has a cut corner below its first floor, and a way through beside it.
for (const [id, ring] of clarendonRings) openRings.set(id, ring)
// The public houses and the shop in Prospect Row stand back from their mapped fronts.
for (const [id, ring] of prospectRings) openRings.set(id, ring)
// 23 to 25 Parkside stand forward of the map, and the back of No. 22 steps in.
for (const [id, ring] of parksideRings) openRings.set(id, ring)
// Parkside College has pavilions at its corners and a deeper north range than the map.
for (const [id, ring] of collegeRings) openRings.set(id, ring)
// 1 to 16 Melbourne Place stand in one straight line, longer than the map shows.
for (const [id, ring] of melbourneRings) openRings.set(id, ring)
for (const [id, ring] of [...warkworthRings, ...brandonRings]) openRings.set(id, ring)
// 1 to 10 Jesus Terrace stand behind their mapped fronts.
for (const [id, ring] of jesusRings) openRings.set(id, ring)
// The boathouse of Peterhouse is narrower than its outline.
openRings.set('w14021911', peterRing)
for (const [id, ring] of boathouseRings) openRings.set(id, ring)
// So are The Hamiltons and 94 Chesterton Road. Their neighbours have porches, recesses and yards that the
// map leaves out, and 13 Hamilton Road stands over an open parking bay.
for (const [id, ring] of [...hamiltonRings, ...mitchamsRings, ...trafalgarRings]) openRings.set(id, ring)
openRings.set('w166374937', avenueShopsRing(points('w166374937')))
// The Tram Shed leaves room for the gates beside it, and Garden Court fills a notch of the map.
openRings.set(shedId, shedRing)
openRings.set(gardenId, gardenRing)
// The care home, the health centre and the former hospice at Brookfields stand inside the edges of their roofs.
for (const [id, ring] of seymourRings) openRings.set(id, ring)
// The doorway of 44–45 Burleigh Street cuts the corner off below its tower.
openRings.set(flatsId, flatsRing(points(flatsId)))
// The old public house at 15 John Street has its doors across the corner, below a square first floor.
openRings.set(johnCornerId, johnCornerRing(points(johnCornerId)))
// The door of 15-17 Norfolk Street stands back between its windows.
openRings.set(norfolkCorner, norfolkRing(points(norfolkCorner)))
// The corners of Norfolk Street stand behind their mapped fronts, and Beaconsfield House before its own.
for (const [id, walls] of norfolkRings) openRings.set(id, walls)
for (const [id, walls] of [...stMatthewsRings, ...stMatthewsBlockRings, ...vicarageRings])
  openRings.set(id, walls)
// The shop corners of 22 to 30 Fitzroy Street and of 75 Burleigh Street stand back under their first floors.
// So do the doors of Eden Chapel.
for (const [id, walls] of southRings(points)) openRings.set(id, walls)
// Car ports under 20 to 27 and 80 to 86 Paradise Street, and a way through 37 to 41.
for (const [id, walls] of paradiseRings) openRings.set(id, walls)
// The stairs and gates of Manor Place stand back behind its outlines.
for (const [id, walls] of manorRings(points)) openRings.set(id, walls)
// The corner door of 46–47 Burleigh Street stands under a balcony.
for (const [id, walls] of burleighRings(points)) openRings.set(id, walls)
// The flats on Davy Road are shallower than their outlines and stand apart from their stores.
for (const [id, walls] of davyRings) openRings.set(id, walls)
// The corner door of 25 Northampton Street cuts its outline, and the shop windows of 21 to 24 bow out.
for (const [id, walls] of storeyRings) openRings.set(id, walls)
// 23 to 33 Cromwell Road are shallower than their outlines.
for (const [id, walls] of shopRings) openRings.set(id, walls)
// The porches of the flats off Corrie Road stand outside their outlines.
for (const [id, walls] of corrieRings) openRings.set(id, walls)
// The front of 1b Brackyn Road stands back beside its bay.
for (const [id, walls] of cottageRings) openRings.set(id, walls)

// Linnett House stands open under its first floor, and the dance studio on
// Sturton Street fills only the east part of its mapped outline.
for (const [id, walls] of sturtonRings) openRings.set(id, walls)
// The doors of the middle blocks and end houses of St Matthew's Gardens stand in open porches.
for (const [id, walls] of matthewsVillaRings) openRings.set(id, walls)
// The café of West Court stands on an open terrace, and the Greenhalgh Building
// is shorter than the house that the map still shows.
openRings.set('w1211030517', cafeRing)
openRings.set('w408943016', greenhalghRing)
// At Jesus College a path leads through the border to the Master’s Lodge, the offices have a
// carriage arch, and the stair doors of Library Court stand back in notches.
openRings.set('w161063781', lodgeRing(points('w161063781')))
openRings.set('w161063751', officeRing(points('w161063751')))
openRings.set('w13208181', courtRing(points('w13208181')))
// The entrance of the ADC Theatre stands back under its front.
openRings.set('w151527561', adcRing(points('w151527561')))
// The white box of the Institute of Criminology stands on columns over a porch.
openRings.set(criminology, criminologyRing)
// A door of the Stephen Hawking Building stands in a recess under a bay, and the
// south wall of the Lady Mitchell Hall behind its two corners.
if (hawkingRing) openRings.set('w26378100', hawkingRing)
if (mitchellRing) openRings.set(mitchell, mitchellRing)
// The newer houses and the corner buildings round Catharine Street leave their outlines.
for (const [id, walls] of catharineRings) openRings.set(id, walls)
// The town houses of Cavendish Place and the corner houses of Leah Manning Close do so too.
for (const [id, walls] of leahRings) openRings.set(id, walls)
// The door of Hawkes House lies at the end of an open passage inside its outline.
const [, , , , north, south] = points('w172791751')
if (north && south) openRings.set('w172791751', hawkesRing(north, south))
// The addition of 66 Perne Avenue ends beyond its outline, and a corner beside it is open.
const [right, , , left] = points('w172791845')
if (left && right) openRings.set('w172791845', perneCornerRing(left, right))
// The entrance gables of the Cambridge Union stand side by side, with steps and beds before them.
openRings.set(unionId, unionRing)
// The cut corner, the porches and the pavement of Ramanujan House lie inside its mapped outline.
openRings.set(ramanujanId, ramanujanRing)
// Two passages lead through the cottages of Lower Park Street to the garden behind them.
for (const [id, walls] of passageRings) openRings.set(id, walls)
// The corner door of the Champion of the Thames stands back under the first floor.
openRings.set(championId, championRing(points(championId)))
// The doors of the King Street Run stand in a porch. The gable of Jakenett's Almshouses is straight.
openRings.set(runId, runRing(points(runId)))
openRings.set(almsId, almsRing)
// Cromwell Court has an arcade before its shops, and the almshouses beside it stand behind railings.
for (const [id, walls] of kingStreetNorthRings(points)) openRings.set(id, walls)
// The map draws the upper walls of the Wesley Methodist Church. Its aisles stand outside them.
openRings.set(wesleyId, wesleyRing)
// St Martin's Church is narrower than its outline, and its main doors stand in a recess.
openRings.set('w165213144', churchRing)
// Christ Church on Newmarket Road has a wider glass porch than the map shows.
openRings.set(christId, christRing)
// A lane and an arched passage lead under the row on Napier Street.
openRings.set(napierRow.id, napierRing)
// Parsonage Street: the room at the north end and its yard stand before the mapped outline, and four houses stand back.
for (const [id, ring] of parsonageRings) openRings.set(id, ring)
openRings.set(cobbleNorth.id, northRing)
// The flats of Bailey Mews and Auckland Court have ways through them, and three neighbours open ground floors.
for (const [id, ring] of aucklandRings) openRings.set(id, ring)
// Two ways lead under Montreal Mews and one under Ashtead Court.
for (const [id, ring] of montrealRings) openRings.set(id, ring)
// The rounded house at 35 New Square stands outside the mapped line, and the
// dome of the toilets on Midsummer Common covers a walk round their walls.
openRings.set(newSquareCorner.id, cornerRing)
// Fair Street has an arch for carriages between the former hostel and No 5.
for (const [id, walls] of dollsCloseRings) openRings.set(id, walls)
openRings.set(toilets.id, drumRing)

// The yard of the Methodist church in Castle Street lies open between hall and church.
const methodist = points('w166383909')
if (methodist.length === 10) openRings.set('w166383909', methodistRing(methodist))
// Shop windows of the Grafton Centre stand behind columns, and its café and north ranges beside their outline.
if (graftonRing.length) openRings.set(graftonId, graftonRing)
if (carParkRing.length) openRings.set(carParkId, carParkRing)
// The Empress, 191 Mill Road and the flats behind it stand partly beside their outlines on Thoday Street.
for (const [id, ring] of thodayRings) openRings.set(id, ring)
// School Court leaves a garden and two recesses open, and the north range of Bill Briggs Court a yard.
for (const [id, ring] of thodayCourtRings) openRings.set(id, ring)
// The rounded corner of Bridge Street and St John's Street, with its stall risers.
const rounded = bowRing()
if (rounded) openRings.set(cornerId, rounded)
// The community centre, the courts and the corner buildings of Ross Street leave their outlines.
for (const [id, walls] of rossRings) openRings.set(id, walls)
for (const [id, walls] of hollandRings) openRings.set(id, walls)
// Romsey Mill Centre has a porch and a lobby before the walls on the map.
openRings.set(millId, millRing)
// The middle of the toilets of Vinery Park lies behind the corner that the map draws there.
openRings.set(wc.id, wcRing)
// The houses on Coleridge Road and Ashbury Terrace are longer, wider or stepped where the map is plain.
for (const [id, walls] of coleridgeVillaRings) openRings.set(id, walls)
// Three blocks of Ruth Bagnall Court stand behind their mapped front, and one has a corner open.
for (const [id, walls] of bagnallRings) openRings.set(id, walls)
// The tower of Castlebrae stands on open arches.
const brae = points(castlebrae)
if (brae.length === 16) openRings.set(castlebrae, castlebraeRing(brae))
// The flats of Castle Row stand on open car ports.
const ports = points(rowFlats)
if (ports.length === 5) openRings.set(rowFlats, rowRing(ports))

// The door of 28 Thompson's Lane stands at the head of brick steps beside its gable.
openRings.set(zimbabweId, zimbabweRing(points(zimbabweId)))
// The loggia of the flats on Honey Hill lies open to the green.
for (const [id, outline] of honeyRings) openRings.set(id, outline)
// The glass front of Pound Hill House stands back behind its column.
for (const [id, outline] of officeRings) openRings.set(id, outline)
// The iron hall of Castle End Mission has a narrower porch than its outline on the map.
for (const [id, outline] of poundRings) openRings.set(id, outline)
// The side of Westminster College to Pound Hill has two recesses which the map leaves out.
openRings.set('w147987669', collegeRing(points('w147987669')))
// Car ports below the flats of Honey Hill Mews.
for (const [id, outline] of mewsRings) openRings.set(id, outline)

// The walls of An Lac House stand back under wide eaves, which the map takes for its outline.
openRings.set('w133058848', anLacRing)
// The carport of Denmore Lodge is open, and 49 New Square stands back from one end of its outline.
for (const [id, ring] of kiteRings) openRings.set(id, ring)
// Car ports under the boarded links of 188 to 196 Vinery Road.
openRings.set('w133271222', vineryHomesRing)

// The flats of Timber Works step back beside their joints, and two ways lead through them.
for (const [id, walls] of timberRings) openRings.set(id, walls)

// Wyng Gardens stands behind a planted bed, and the door of 5 Thompson's Lane in a recess.
for (const [id, ring] of laneRings) openRings.set(id, ring)

// The University Library stands on wide stone feet, and its north link behind the mapped outline.
openRings.set('r1950099', libraryRing)
// Garden Hostel stands back at its bedroom doors, its timber front and beside the stair tower.
openRings.set(hostelId, hostelRing)
// The Forbes Mellon Library has an open arcade on three sides, and its octagon stands outside the outline.
const forbes = 'w98523431'
openRings.set(forbes, forbesRing)

/** Upper storeys and door canopies above open ground, as ceilings for the camera. */
export const overhead: { roof: Vec2[]; low: number; high: number }[] =
  lab.length === 10 ? [{ roof: lab.slice(2, 6), low: 12.9, high: 16.8 }] : []
// The storeys over the open arcade of Third Court at St John's.
overhead.push(...arcadeRoofs)
// The vaults over the passages of 1 to 6 Parker Street, and the roof of the shelter.
for (const roof of passageFloors()) {
  const floor = terrainHeight(...roof[0])
  overhead.push({ roof, low: floor + 2.5, high: floor + 6 })
}
{
  const roof = points(shelter.id),
    floor = terrainHeight(...roof[0])
  overhead.push({ roof, low: floor + 2.3, high: floor + 2.6 })
}
// The upper floors of 15 and 16 Bridge Street over the pavement and that way in.
if (timber.length === 6) {
  const floor = terrainHeight(...timber[0])
  overhead.push({ roof: timberJetty(timber), low: floor + 2.3, high: floor + 7 })
}
// The rooms over the passage through Richmond Terrace and St John's Road.
overhead.push(...richmondCeilings)
// The tower, the gate and the cloister of New Court at St John's College.
overhead.push(...newCourtCeilings)
// The gate tower of Ridley Hall.
overhead.push(...ridleyCeilings)
// The balconies, lobbies and way through of the Rosalind Franklin Building.
overhead.push(...franklinCeilings)
// The memorial arch of Clare College, with the lintel and the entablatures in it.
overhead.push(...memorialCeilings)
// The Raised Faculty Building over the podium of the Sidgwick Site.
overhead.push(...raisedCeilings)
// The bridge, the brick box and the gate passage of the buildings on New Street.
overhead.push(...youngCampusCeilings)
// The cloister and the link of the Fisher Building beside it.
overhead.push(...fisherCeilings)
// The storeys of the Cripps Building over its open cloister.
overhead.push(...crippsCeilings)
// The bedrooms over the two passages of Lower Park Street.
overhead.push(...passageCeilings)
// The upper floors over the car ports and the way through on Paradise Street.
overhead.push(...paradiseCeilings)
// The first floor of Linnett House over the way to its yard.
overhead.push(...linnettCeilings)
// The storeys of the Faculty of Economics over the paved space at its doors.
overhead.push(...economicsCeilings)
// The west bay of the Sidgwick Lecture Block over its covered way, and that porch.
overhead.push(...teachingCeilings)
// The bay of the Stephen Hawking Building over its recess.
if (hawkingRing) {
  const floor = terrainHeight(...recess[0])
  overhead.push({ roof: recess, low: floor + 2.5, high: floor + 8 })
}
// The first floor of Ramanujan House over its cut corner and porches.
overhead.push(...ramanujanCeilings)
// The storeys of Ann's Court over its arches.
overhead.push(...annsCeilings)
// The upper floor of the flats on Honey Hill over that loggia.
overhead.push(...honeyCeilings)
// The roof of Pound Hill House over its recessed front.
overhead.push(...officeCeilings)
// Flats above the car ports of Honey Hill Mews.
overhead.push(...mewsCeilings)
// The terrace over the loggia of the Bartlam Library beside it.
overhead.push(...libraryCeilings)
// The room over the carriage arch on Fair Street.
overhead.push(...dollsCloseCeilings)
// The first floor of the Grafton Centre over its columns.
overhead.push(...graftonCeilings)
// The porches of the Cam Foundry on its court and of Brookfields Hospital.
overhead.push(...millRoadEastCeilings(points))
for (const [id, ring] of millRoadEastRings(points)) openRings.set(id, ring)
// The rooms in the tower of Castlebrae.
overhead.push(...castlebraeCeilings)
// The flats of Timber Works over the two ways through them.
overhead.push(...timberCeilings)
// The first floor of Cromwell Court over the arcade.
{
  const floor = terrainHeight(...arcadeCeiling[0])
  overhead.push({ roof: arcadeCeiling, low: floor + kingStreetArcade.head, high: floor + 5.9 })
}
// The first floor over the carriage way beside The Granta.
overhead.push(...grantaCeilings)
// The flats of Castle Row over their car ports.
overhead.push(...flatsCeilings)
// The rooms over the lane and the passage of Napier Street.
overhead.push(...napierCeilings)
// The rooms over the open ways of Bailey Mews, Auckland Court and the synagogue.
overhead.push(...aucklandCeilings)
// The first floor of 13 Hamilton Road over its parking bay.
overhead.push(julietCeiling, springfieldCeiling)
// The rooms over the drives of Montreal Mews and Ashtead Court.
overhead.push(...montrealCeilings)
// The upper floor of the Forbes Mellon Library over its arcade.
const forbesFloor = terrainHeight(...forbesRoofs[0][3])
for (const roof of forbesRoofs)
  overhead.push({ roof, low: forbesFloor + forbesArcade.ceiling, high: forbesFloor + 5.4 })

overhead.push(...fennersRoofs, ...hotelOverhead, ...lodgeCeilings)
// The low canopy spans the path from St Andrew’s Hall to its annexe.
const hall = region.buildings.find((b) => b.id === 'w114457677')
if (hall?.points.length === 16) {
  const floor = foundationLevel(hall)
  overhead.push({ roof: hallBay(9.28, 15.36, 9.01, 11.65), low: floor + 3.15, high: floor + 3.38 })
}
if (marketLane) {
  openRings.set(marketLane.id, marketLane.solid)
  overhead.push(marketLane.ceiling)
}
// The outside walk passes below the terrace edge between the maths
// pavilion windows and the solid brick stairs.
for (const { id, first, roof, wall } of glassHalls) {
  const outline = points(id)
  if (!roof.every(([x, z], i) => outline[first + i]?.[0] === x && outline[first + i]?.[1] === z)) continue
  openRings.set(id, [...outline.slice(0, first), ...wall, ...outline.slice(first + roof.length)])
  overhead.push({ roof, low: 8.93, high: 9.35 })
}

// The zinc canopy over the west doors of the Maxwell Centre, and the cheek on
// each side of it, as modelled in blocks/w390253291.ts.
const [from, to] = points('w390253291').slice(6)
if (from && to) {
  const w = Math.hypot(to[0] - from[0], to[1] - from[1]),
    [x, z] = [(to[0] - from[0]) / w, (to[1] - from[1]) / w]
  /** Metres along the front from the doors, and out from the wall. */
  const front = (along: number, out: number): Vec2 => {
    const u = w / 2 + 11.9 + along
    return [from[0] + u * x - out * z, from[1] + u * z + out * x]
  }
  const floor = maxwellLevel
  for (const [l, r, low, high] of [
    [-2.68, 2.68, 3.9, 4.2],
    [-2.68, -2.44, 2.45, 3.9],
    [2.44, 2.68, 2.45, 3.9],
  ])
    overhead.push({
      roof: [front(r, 0), front(l, 0), front(l, 1.8), front(r, 1.8)],
      low: floor + low,
      high: floor + high,
    })
}
/** The two cheeks, at the north and south end of that canopy. */
export const canopyCheeks = overhead.slice(-2)

/** Walls that a camera on a raised floor beside them could otherwise look over, in metres. */
export const tallWalls = new Map([[dolby, 11]])
// The flats at York Terrace have a drive under them, 26 and 33 to 39b Abbey Walk stand back from
// their mapped fronts, and a verandah runs along York Street Medical Practice.
for (const [id, walls] of yorkMarksRings) openRings.set(id, walls)
// The council flats beside East Road stand back below their access decks.
for (const [id, walls] of flatsRings) openRings.set(id, walls)
// The surgery has a recess before its entrance. 3 Newnham Walk has a north wing and a longer east end than on the map.
openRings.set(surgeryId, surgeryRing)
openRings.set(threeId, threeRing)
// The canopy of St Matthew's Primary School is open, and its walls stand up to two metres off the mapped line.
if (schoolKnown) openRings.set(schoolId, schoolRing)
// The corner of the Helmore Building stands back over a low front wall on East Road.
openRings.set(helmoreId, helmoreRing)
// Open car ports under 27 and 18 Janes Court.
for (const [id, walls] of janesRings) openRings.set(id, walls)
overhead.push(...janesCeilings)
// A flat-roofed room stands beside the low front of 9 Coniston Road, outside its outline.
openRings.set('w171783429', nineRing)
// The map cuts a corner of 9a short. 8b has a narrower wing and a longer low end than on the map.
openRings.set('w171784223', nineARing)
openRings.set('w171783415', eightBRing)
// Of the garages behind 181 to 193 Cherry Hinton Road only one is left, and the house beside them has a corner more.
for (const [id, ring] of yardRings) openRings.set(id, ring)
// St Philip's, the Royal Standard and the Labour Club have parts before their mapped fronts.
for (const [id, walls] of romseyLandmarkRings) openRings.set(id, walls)
// The villas and Burleigh House stand behind the mapped line of their fronts, and the canopy of the building society is open.
for (const [id, ring] of northRings) openRings.set(id, ring)
// The way under 6 Short Street, and the door across the corner of 96 King Street.
openRings.set(passageId, passageRing)
overhead.push(passageCeiling)
openRings.set(pikesCorner, pikesCornerRing)
// Eaves, upper floors, bays and porches that the map mixes up with the walls near the ground.
for (const [id, ring] of drawnRings) openRings.set(id, ring)
overhead.push(...drawnCeilings)
