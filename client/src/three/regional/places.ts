import type { Feature, Marker, Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'
import { dataFiles } from './dataFiles'

/**
 * The solid and planted parts of one group of streets or grounds. Keep each
 * plan data only, in places/plans/<name>.ts. Navigation reads it without the
 * renderer. The painter with the same name in places/ draws the rest and
 * loads with the first tile that needs it.
 */
export type PlacePlan = {
  /** West, north, east and south limits of the painted ground, in whole metres. It streams by these. */
  bounds?: [left: number, back: number, right: number, forward: number]
  /** Ordinary homes and sheds drawn by the painter. They need no search result of their own. */
  homes?: string[]
  /** Mapped ways drawn by the painter in place of the standard ribbon. */
  ways?: string[]
  /**
   * Streets of `ways` whose road runs beside the mapped line: metres from the start of the way, then
   * from the line to the kerb and to the back of the pavement, on the left (-1) and on the right.
   * The tests of parked cars and pavements measure from these kerbs.
   */
  kerbs?: Record<string, Record<-1 | 1, [s: number, kerb: number, back: number][]>>
  /** Metres which cars stand over those kerbs, in bays marked half on the pavement. */
  onto?: number
  /**
   * Streets without the raised pavement that the map would put against each
   * kerb. Feet stay on the ground there, so draw verges and paths within 2 cm of it.
   */
  unraised?: string[]
  /**
   * Side streets whose raised pavements would run out into the surveyed lanes
   * of an unraised street, with the metres to add to its mapped half width.
   */
  mouths?: Record<string, number>
  /** Mapped stairs and decks above the ground. They have no walking floor, so solids close them. */
  closed?: string[]
  /** Map X/Z, height and crown width in metres, then the genus if known. */
  trees?: [x: number, z: number, height: number, crown: number, genus?: string][]
  /** Hedges, walls and fences that stop a walker. Heights are above the ground. */
  walls?: [name: string, line: Vec2[], depth: number, height: number][]
  /** Other solids, each a convex outline of four points. State the level of those on or under a raised floor. */
  solids?: [name: string, outline: [Vec2, Vec2, Vec2, Vec2], height: number, level?: Level][]
}
type Level = 'deck' | 'ground'
type Guard = Feature & { height: number; centre: Vec2; level?: Level }

const files =
  import.meta.env?.MODE !== undefined
    ? import.meta.glob<PlacePlan>('./places/plans/*.ts', { eager: true, import: 'default' })
    : dataFiles<PlacePlan>('places/plans', /\.ts$/)

export const places = new Map<string, PlacePlan>()
for (const [path, plan] of Object.entries(files)) places.set(path.split('/').at(-1)!.slice(0, -3), plan)

const each = <T>(pick: (plan: PlacePlan, name: string) => T[]) =>
  [...places].flatMap(([name, plan]) => pick(plan, name))

export const placeWays = new Map(each((plan, name) => (plan.ways ?? []).map((id) => [id, name] as const)))
export const unraised = new Set(each((plan) => plan.unraised ?? []))
export const mouths = new Map(each((plan) => Object.entries(plan.mouths ?? {})))
export const placeHomes = new Map(each((plan, name) => (plan.homes ?? []).map((id) => [id, name] as const)))

// Seed each crown from its position, so a new tree leaves the others alone.
export const placeTrees: Marker[] = each((plan) =>
  (plan.trees ?? []).map(([x, z, height, crown, genus]) => ({
    id: 'q' + (Math.round((x + 5000) * 10) * 100000 + Math.round((z + 5000) * 10)),
    point: [x, z] as Vec2,
    tags: { height: String(height), diameter_crown: String(crown), ...(genus && { genus }) },
  }))
)

// The top of a guard is level. Split long runs so that each piece follows
// the ground.
function run(id: string, line: Vec2[], depth: number, height: number): Guard[] {
  return line.slice(1).flatMap((b, i) => {
    const a = line[i],
      n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4))
    const cuts = Array.from({ length: n + 1 }, (_, j): Vec2 => {
      const t = j / n
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    })
    return cuts.slice(1).map((to, j) => ({
      ...boundarySpan(cuts[j], to, depth),
      id: id + '-' + i + '-' + j,
      height,
    }))
  })
}
export const placeGuards: Guard[] = [
  ...each((plan, name) => (plan.walls ?? []).flatMap(([id, ...wall]) => run(name + '-' + id, ...wall))),
  ...each((plan, name) =>
    (plan.solids ?? []).map(([id, points, height, level]) => ({
      id: name + '-' + id,
      points,
      height,
      level,
      tags: {},
      centre: [(points[0][0] + points[2][0]) / 2, (points[0][1] + points[2][1]) / 2] as Vec2,
    }))
  ),
  ...placeTrees.map(({ id, point: [x, z] }) => ({
    ...boundarySpan([x - 0.2, z], [x + 0.2, z], 'square'),
    id: 'trunk-' + id,
    height: 3,
  })),
]
// The planner goes round the thin walls of these places. Without them it can lead through
// a fence into a small front garden, or through the planted bed on Hemingford Road.
const fenced = [
  'ferryPath',
  'clareCourt',
  'magdaleneCripps',
  'hemingfordRoad',
  'kerridgeClose',
  'gonvillePlace',
  'perseAndClare',
  'whittleFen',
  'tennisCourtApproach',
  'fellowsGarden',
  'stChadsCourt',
  'newmarketCrossing',
  'caseysYard',
  'barnwellAbbey',
  'pathologyGarden',
  'botanyGate',
  'trinityAvenueGate',
  'technologyGate',
  'scholarsWalk',
  'knott',
  'zoologyScreen',
  'kingsMeadowGate',
  'hobsonsConduit',
  'brookgate-pub',
  'brookgate-yard-gate',
  'aldi',
  'homertonDrive',
  'devonshireRoad',
  'fennersLawn-vent',
  'unionRoad-west-inner',
  'unionRoad-west-outer',
  'caiusKLawn',
  'hillsChurch',
  'pyeYard',
  'ibbersonGarden',
  'fitzwilliamVillas',
  'harrisonBend',
  'harrisonVerge',
  'scholarsPieceRails',
  'shellyTerrace',
  'saxonEntrance',
  'brooklandsJunction',
  'girtonGables',
  'chestertonCourt',
  'jesusAvenue',
  'homertonField',
  'falmouthMeadow',
  'lucyLodge',
  'hartingtonCrossing',
  'chestnutAvenue',
  'marshallEnds',
  'purbeckGarden',
  'kitchenBridge',
  'pressApproach',
  'civilParking',
  'brookside-school-rail',
  'brooksideLawn',
  'haddonGarden',
  'histonFillingStation',
  'drummerStation',
  'stAthanasiosYard',
  'helmoreSouth',
  'zionSteps',
  'fenCausewayBanks',
  'mathsCentre-newton',
  'parkersPieceNorth',
  'parkTerraceVerandas-bench',
  'parkTerraceVerandas-bin',
  'hillsBusway-guard',
  'hillsBusway-wire',
  'hobsonMainWalk',
  'hobsonVerge-water',
  'cavendishEast-resonance',
  'howesClose',
  'shireForecourt',
  'pantonSouth-church',
  'hillsRailBank',
  'clareHall-terrace',
  'clareHall-garden',
  'carlyle-forecourt',
  'carlyle-gate',
  'carlyle-works',
  'grantchesterYard',
  'grantchesterMeadows',
  'grantchesterSouthGate',
  'grantchesterCrossing',
  'grantchesterFootpath',
  'orchardTeaGarden',
  'orchardCarPark',
  'greenManGreen',
  'grantchesterHall',
  'grantchesterFootbridge',
  'grantchesterVicarage',
  'grantchesterWillow',
  'grantchesterEntry',
  'mosqueGarden',
  'abbeyRailBank',
  'longRoadBusway',
  'grantchesterBank',
  'redLionYard',
  'grantchesterWisteria',
  'kingsCottage',
  'derbyStores',
  'carlton',
  'byronsPool',
  'longRoadVerge',
  'meadowLarkTerrace',
  'grantchesterMillApproach',
  'trumpingtonChurchyard',
  'grantCottages',
  'miltonLibrary',
  'waitrose',
  'marisLane',
  'abbeyStadium',
  'leysLatham',
  'cambridgeLakes',
  'hazelwood',
  'greenDragonGarden',
  'orchardParkSports',
  'orchardParkPadel',
  'trinityCentre',
  'bartonFlats',
  'bartonRoad',
  'stLaurence',
  'orchardCommunity',
  'orchardSkate',
  'pianoforte',
  'kingsHeadDitton',
  'arburyCourt',
  'orchardMuga',
  'fenDittonHall',
  'goldenHind',
  'royalEngineers',
  'bakeHouse',
  'highStreetGrantchester',
  'stMarksNewnham',
  'orchardPlay',
  'warMemorialDitton',
  'grantchesterLacies',
  'croftGardens',
  'goodShepherd',
  'revolutionFitness',
  'dittonBungalows',
  'orchardTravelodge',
  'orchardPremier',
  'arburyGurdwara',
  'leperChapel',
  'hardwickWest',
  'norfolkHouse',
  'hickorys',
  'arburyBaptist',
  'waterStreet',
  'orchardSchool',
  'grantchesterBroadway',
  'skatersMeadow',
  'trumpingtonCottages',
  'olem',
  'dittonHighStreet',
  'cambridgeDistillery',
  'fiveTreesCourt',
  'manselCourt',
  'miltonUnion',
  'perneRoundabout',
  'marmaladeLane',
  'waterStreetBank',
  'sciencePark26',
  'arburyOffices',
  'skatersHouses',
  'mertonNorth',
  'stMaryDitton',
  'mertonStreet',
  'bartonDrives',
  'grantchesterGardens',
  'highStreetResidence',
  'grantchesterBays',
  'chedworthWall',
  'swallowGardens',
  'dittonFootbridge',
  'fenViewCourt',
  'darwinCorner',
  'miltonFiftyThree',
  'regentWorks',
  'arburySurgery',
  'graylingClose',
  'colwynCourt',
  'lilacCourt',
  'camsideGarden',
  'hundredHouses',
  'pearlClose',
  'mertonSouth',
  'richardson',
  'ansteyFarm',
  'grantchesterWest',
  'broadwayCottages',
  'byronsLodge',
  'luardGardens',
  'chestertonGardens',
  'broadwayPasture',
  'newmarketRetail',
  'fellowsHouse',
  'ansteyEast',
  'cotonRoadCottages',
  'grapeHouse',
  'unionLane',
  'sedleyBow',
  'studentCastle',
  'arburyVets',
  'bartonLake',
  'carltonWay',
  'chestertonMethodist',
  'fraserCorner',
  'miltonThirtyNine',
  'stGeorgeClose',
  'chestertonMaltings',
  'greenCourt',
  'bioInnovation',
  'martinsStileGardens',
  'newmarketDining',
  'bradfieldCentre',
  'laciesYard',
  'chestertonClubCourt',
  'highStreetChesterton',
  'stanleyAvenue',
  'bridleWay',
  'newmarketGarden',
  'newnhamCoop',
  'centralAvenue',
  'cotonBend',
  'scienceParkWorks',
  'cambridgeManor',
  'miltonGuest',
  'chieftainCorners',
  'ansteyHall',
  'bridleCottages',
  'chapelHouse',
  'gilbertGardens',
  'leysRoad',
  'mertonHouse',
  'mertonCourt',
  'newmarketParking',
  'newmarketPizza',
  'sedleyClose',
  'sedleyNrap',
  'valesPlace',
  'woodlandsCare',
  'arburyLodge',
  'hollandMerchant',
  'lammasEnd',
  'carltonNorth',
  'chieftainWay',
  'victoriaHomes',
  'barrStudio',
  'unionLaneFronts',
  'northEndHouse',
  'ivyDene',
  'millWayBarn',
  'grantchesterManor',
  'luardClose',
  'sciencePark22',
  'lammasCourt',
  'norfolkYard',
  'marfieldCourt',
  'berrylands',
  'birchClose',
  'cowanCourt',
  'gilbertVerge',
  'grantchesterMillPond',
  'highworthGardens',
  'highworthIsland',
  'hillHouse',
  'orchardParkCourts',
  'rosehipRoad',
  'unwinSquare',
  'chestertonEast',
  'scienceParkLabs',
  'langdonHouse',
  'wolfsonHouses',
  'coldhamsSkate',
  'ferryLane',
  'perseSportsCentre',
  'bridleWest',
  'orchardGreen',
  'peterhouseMews',
  'henleyDepot',
  'grantchesterParking',
  'churchLane',
  'brimleyGardens',
  'oldHouse',
  'lammasField',
  'greenEndCoop',
  'sherbourneLodge',
  'aruCampus',
  'abbeyLeisure',
  'schlumbergerBank',
  'kestrelRise',
  'girtonAvenue',
  'cotonRoadSouth',
  'brownsFieldCentre',
  'whitlocks',
  'orchardEast',
  'orchardGate',
  'topperStreet',
  'orchardChambers',
  'grahamCourts',
  'churchLanePairs',
  'bidwellsResidential',
  'abbeyClinic',
  'driftwayGrove',
  'piperGreen',
  'greenEndGardens',
  'stulpfieldCorner',
  'kendalWay',
  'westCourtReception',
  'chartwellHouse',
  'wolfsonEastGrounds',
  'huntingdonCottages',
  'msmCourt',
  'scienceParkEastYard',
  'renardRiverside',
  'chestertonPavilion',
  'sloaneCourt',
  'perseReception',
  'lammasPavilion',
  'lammasCorner',
  'wolfsonBredon',
  'rawlynCourt',
  'bardTerrace',
  'gentleGroom',
  'vetSchoolLawn',
  'perseArtsCourt',
  'castleSchool',
  'fenChurchStreet',
  'fenGrassey',
  'fenGreenEnd',
  'fenPlough',
  'girtonInn',
  'huntingdonYard',
  'miltonRoadPrimary',
  'mountPleasantHalls',
  'scienceParkEastCourt',
  'thomasGrahamHouse',
  'wolfsonBarton',
  'wolfsonFlats',
  'wolfsonGardens',
  'wesleyHouse',
  'oliveAcademy',
  'nuttersClose',
  'wolfsonCombination',
]
export const placeFences = placeGuards.filter(({ id }) => fenced.some((name) => id.startsWith(name + '-')))
