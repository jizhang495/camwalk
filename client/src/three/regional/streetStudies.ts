import type { Vec2 } from '../../geo'
import { dataFiles } from './dataFiles'
import type { BlockRow } from './homeBlocks'
import type { HomeRow } from './homeTypes'
import type { ShopStyle } from './parade'
import type { TerraceStudy } from './terracePlan'

export type ShopRow = {
  edge: number
  shops: ShopStyle[]
  wall: string
  floors?: number
  casements?: boolean
  /** Street-facing gable with a round light. Requires both local heights. */
  frontGable?: boolean
  // Local eaves and ridge over the foundation only where the rear wing
  // distorts the footprint sample or the bulk survey rejects the plot.
  heights?: Vec2
}

export type StreetStudy = {
  // Whole carriageway, including its distant ribbon. Walks keep their own finish.
  surface?: `${'asphalt' | 'aggregate' | 'flags' | 'herringbone' | 'setts'}:#${string}`
  // Keep the existing walls, opening sizes and entrances on these
  // adjoining buildings. Only replace legacy glazing and shop interiors.
  joinery?: string[]
  terraces?: TerraceStudy
  // Width of both footways from the kerb to the back edge, in metres, along the
  // whole way. The gardens of its homes start behind it. Default: 1.48, or 1.88
  // on the larger roads.
  footway?: number
  // Tarmac in place of flags, along the whole way.
  tarmac?: boolean
  // Local pavement evidence on one side of a segment. Left (-1) and
  // right (+1) follow the mapped direction, as for verges below.
  // The flags finish here lays small transverse blocks in 100 mm courses.
  // Where the path is mapped separately, grass can run right up to the kerb.
  walks?: [
    segment: number,
    side: -1 | 1,
    finish: `${'asphalt' | 'flags' | 'grass' | 'herringbone'}:#${string}`,
  ][]
  // Grass at the kerb of the footway: segment, side (1 is right of the mapped
  // direction), metres along it, and the height of a birch in the middle or at
  // another place along the segment.
  verges?: [segment: number, side: -1 | 1, from: number, to: number, birch?: number, at?: number][]
  // Behind the kerb: a timber telegraph pole with a wire to each home near it,
  // or a street lamp, which can carry the round sign of a 20 mph zone. It stands 0.25 m behind
  // the kerb if no other distance is given. The timber or lamp head is
  // 8 m or 5.7 m above ground unless the survey shows otherwise.
  posts?: [
    segment: number,
    side: -1 | 1,
    along: number,
    kind: 'pole' | 'lamp' | 'limit',
    behind?: number,
    height?: number,
  ][]
  // Suburban houses, bungalows and small flats by type. See homeTypes.ts.
  // The way can be a footpath. Any building ID may be listed once.
  homes?: HomeRow[]
  // Blocks of flats and other long buildings with one roof. See homeBlocks.ts.
  blocks?: BlockRow[]
  parade?: [id: string, row: ShopRow][]
  // Cars normally face along the traffic flow on their side. Reverse
  // the facing when parked against it without moving the bay.
  parking?: [segment: number, along: number, offset: number, paint: number, reverse?: boolean][]
  // Limes on the verges of this way. Offsets are to the right of its
  // direction. See vergePlan.ts for trunk guards and limes.ts for crowns.
  limes?: [segment: number, along: number, offset: number, height: number][]
}

// Keep these files data only. Navigation uses the same garden gates, bays
// and parked vehicles as the renderer.
const files =
  import.meta.env?.MODE !== undefined
    ? import.meta.glob<StreetStudy>('./streets/[wr]*[0-9].ts', { eager: true, import: 'default' })
    : dataFiles<StreetStudy>('streets', /^[wr].*\d\.ts$/)

export const studies = new Map<string, StreetStudy>()
export const shopRows = new Map<string, ShopRow>()
export const joinery = new Set<string>()
for (const [path, study] of Object.entries(files)) {
  const id = path.split('/').at(-1)!.slice(0, -3)
  studies.set(id, study)
  for (const building of study.joinery ?? []) joinery.add(building)
  for (const [building, row] of study.parade ?? []) shopRows.set(building, row)
}
