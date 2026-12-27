import type { Feature } from '../../geo'
import { streets } from './roadSection'

// Use the same finish on the street and its distant ribbon. A local painter
// may still supply a surveyed cross section, forecourt or bridge surface.
export function roadFinish({ id, tags }: Pick<Feature, 'id' | 'tags'>, rail = false): string {
  if (rail) return 'asphalt:#a79584'
  // Staff path on ballast between Mill Road and Coldham's Lane.
  if (id === 'w1183464763') return 'aggregate:#a89f92'
  if (id === 'w43407810' || id === 'w947874751') return 'asphalt:#94928e'
  if (id === 'w53580498' || id === 'w3992990' || id === 'w3992971') return 'asphalt:#9c9e9f'
  const { highway, surface } = tags
  // The lane surface takes precedence over a generic road or path class.
  // Piggy Lane has a continuous concrete apron, unlike jointed slabs.
  if (surface === 'concrete:plates') return 'pavement:#ecebe7'
  if (surface === 'concrete' || surface === 'concrete:lanes') return 'aggregate:#e1e1df'
  if (surface === 'grass') return 'grass:#99aa6a'
  if (surface === 'ground') return 'aggregate:#ad9679'
  if (surface === 'cobblestone' || surface === 'sett') return 'setts:#beb5a8'
  if (surface === 'paving_stones') return 'flags:#e3dacc'
  if (/^(fine_gravel|gravel|dirt|earth|unpaved|compacted)$/.test(surface) || highway === 'track')
    return 'aggregate:#baa382'
  if (highway === 'pedestrian') return 'flags:#e3dacc'
  return streets.has(highway) ||
    highway === 'cycleway' ||
    highway === 'service' ||
    /^(asphalt|paved|tarmac)$/.test(surface)
    ? 'asphalt:#c6c1b7'
    : 'pavement:#dbd6cb'
}
