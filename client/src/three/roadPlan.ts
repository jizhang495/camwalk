import { city, type Feature, type Vec2 } from '../geo'

// Measurements of the mapped roads. This file imports only the map, so the
// plans of walls and posts can use it before the street plan is ready.
export function roadWidth({ id, tags }: Feature) {
  // Keep a footway between the narrow lane and the mapped churchyard rail.
  if (id === 'w3993082') return 3.08
  // Two single lanes around the Grantchester tree. Estimate between the
  // granite edge and The Green Man's forecourt. Neither has a pavement.
  // https://www.geograph.org.uk/photo/8376621 and https://www.geograph.org.uk/photo/8219397
  if (id === 'w4159694' || id === 'w4159697') return 3.8
  // Estimate from the five windows at the bend by Grantchester Village Hall.
  // https://www.geograph.org.uk/photo/6816807
  if (id === 'w4159700') return 3.6
  // The single shared drive at 1 Symonds Lane, between the hedge and
  // the cottage entrances. https://fs-03.apex27.co.uk/data_ab80/listing_68380_0076_13cdab4a.pdf#page=1
  if (id === 'w4159762') return 3.6
  // Bridle Way, Grantchester. Estimate the single lane between grass
  // verges from the signs and bend in https://www.geograph.org.uk/photo/3424005.
  if (id === 'w4159734') return 3.85
  // Lammas Field. The 2022 EA profile (TL4055) and the narrow gap
  // between w174752231 and w209786204 leave about 4 m for the drive.
  if (id === 'w3997807') return 4
  // Leys playing fields. A single lane, parking and the margin at the boards.
  // Estimate from https://www.geograph.org.uk/photo/7559920, August 2023.
  if (id === 'w4040838') return 5.5
  // The tagged width includes footways through the Trumpington junction.
  if (id === 'w3993100') return 7.04
  if (id === 'w365877271') return 3.05
  // Both pavements on Magdalene Bridge lack bridge tags. Use the
  // combined span for landings and cuts in the Cam bank walls.
  if (id === 'w3992971') return 9.24
  // Thornton Road and St Margaret's Road, from kerb to kerb in the intensity
  // of the Environment Agency lidar flown in December 2019 and February 2023.
  if (id === 'w4076056') return 6.5
  if (id === 'w4076061') return 5.4
  // Petworth Street, tagged 4.5 m. The height survey of December 2019 has 12.9 m from
  // wall to wall, and cars stand on both sides with a lane between them. A walker
  // needs all of that lane to cross between them:
  // https://www.geograph.org.uk/photo/8140155 (2 September 2025) and
  // https://www.geograph.org.uk/photo/6559158 (17 February 2019).
  if (id === 'w3987021') return 5.9
  // Brampton Road from Fairfax Road to Coldham's Lane. An estate agent's view from straight
  // above has 8 to 8.5 m from kerb to kerb, with cars on both sides and a lane between them:
  // https://www.rightmove.co.uk/properties/87712341 (seen in 2026). The tag for its class is 5.9 m.
  if (id === 'w307506876') return 8
  if (tags.bridge) {
    // Minimum clear deck on the Abbey–Chesterton crossing. The floor
    // and rails in abbeyChestertonBridge follow the widening at midspan.
    if (id === 'w508703888') return 4.51
    // FP11. Estimate the spacing of the two post lines from the deck
    // and handrail proportions in Geograph 1824176 and 8362257.
    if (id === 'w103994052') return 1.18
    const widths: Record<string, number> = {
      "King's College Bridge": 5.24,
      'Clare Bridge': 5.8,
      'Trinity Bridge': 4.3,
      'Garret Hostel Lane Bridge': 3.8,
      // Clear band between parapets in the regional 1 m DSM profiles.
      'Wren Bridge': 3.7,
    }
    if (widths[tags.name]) return widths[tags.name]
  }
  const explicit = Number.parseFloat(tags.width)
  if (explicit > 0 && explicit < 15) return explicit
  switch (tags.highway) {
    case 'bus_guideway':
      // Cambridge has paired 2.6 m tracks in a 6 m section. A separate
      // one-way track or the alternating approach to Trumpington gets
      // one track and its two guide kerbs. Exclude the parallel path.
      // https://www.greatshelfordparishcouncil.gov.uk/wp-content/uploads/sites/105/2021/03/ITL16234-R-01c-Technical-Feasibility-of-Shelford-Alignment_FINAL_ISSUED.pdf#page=13
      return tags.oneway === 'yes' || tags.oneway === 'alternating' ? 3 : 6
    case 'busway':
      // Unguided bus lanes, estimated between kerbs at the Trumpington
      // stands. Use the ordinary carriageway width for two-way links.
      return tags.oneway === 'yes' ? 3.6 : 5.9
    case 'pedestrian':
      return 5
    case 'residential':
    case 'living_street':
    case 'unclassified':
    case 'tertiary':
      return 5.9
    case 'motorway':
    case 'trunk':
      return 10
    case 'motorway_link':
    case 'trunk_link':
    case 'primary_link':
    case 'secondary_link':
      return 5
    case 'tertiary_link':
      // The one-lane slips from Coldhams Lane are vehicle roads. Allow
      // a second lane on the two-way connection w673498519.
      return tags.oneway === 'yes' ? 3.6 : 5.9
    case 'secondary':
      return 7
    case 'primary':
      return 8
    case 'cycleway':
      return 2.9
    case 'service':
      return 3.6
    default:
      return tags.name === 'Mathematical Bridge' ? 2.8 : 1.64
  }
}
// Unmapped pavement strips included in the Grantchester bridge decks.
// Bit 1 is on the left of the mapped way, bit 2 on the right. The bank
// opening must include the same strips as the walking surface.
export const majorFootway = 1.88
export const bridgePavements: Readonly<Record<string, number | undefined>> = {
  w4079962: 3,
  w4159691: 2,
}

export const length = ([x, z]: Vec2, [a, b]: Vec2) => Math.hypot(x - a, z - b)

// The bus gate is a single carriageway which widens around a short central
// refuge. The two mapped lane axes share endpoints. Their inner kerbs would
// otherwise turn into long spikes as the lanes merge. Use the midpoint of
// each opposing pair and estimate 2 m from each axis to its outside kerb.
// Keep both original axes for navigation, the U1 route and street queries.
const roadPoints = (id: string) => city.roads.find((f) => f.id === id)!.points
const toQueensRoad = roadPoints('w53662296')
const gateWidths = new Map<Vec2, number>()
export const gateAxis = roadPoints('w53662295').map((p, i) => {
  const q = toQueensRoad.at(-1 - i)!
  const centre: Vec2 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  gateWidths.set(centre, Math.max(5.9, length(p, q) + 4))
  return centre
})
export const gatePavement = { left: 1.88, right: 2.33, widths: gateWidths }

export function yawOf([x, z]: Vec2, [a, b]: Vec2) {
  return Math.atan2(z - b, a - x)
}
export function nearest(x: number, z: number, a: Vec2, b: Vec2) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1)))
  return (x - a[0] - dx * t) ** 2 + (z - a[1] - dz * t) ** 2
}
