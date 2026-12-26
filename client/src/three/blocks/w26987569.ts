import { officeRange } from '../regional/greensRoadParts'
import type { BuildingDetail } from './types'

// Westbrook Centre, blocks 1 and 2, with the main entrance at the pointed
// south end. See regional/greensRoadParts.ts for the original elevations.
// The committee voted on 24 July 2024. The employment land trajectory
// records approval on 3 September 2025 (24/00622/FUL, The Platform).
// https://democracy.cambridge.gov.uk/ieListDocuments.aspx?CId=181&MeetingId=4577
// https://consultations.greatercambridgeplanning.org/sites/gcp/files/2025-11/TPGCLPDGCLPSTPA17Dec25.pdf#page=9
// Section 2 of the contractor's 17 February 2025 plan describes the
// proposed sequence after demolition. It gives no record of work on site.
// https://docs.planning.org.uk/20250922/179/T2U7TTDXKPC00/xzwbandgb47lqjkz.pdf#page=5
// Forge_Kn describes four existing offices. The delivery architect refers
// to work following demolition. Neither project page dates any clearance.
// https://www.forgekn.io/the-platform-cambridge
// https://www.designdeliveryunit.com/projects/westbrook-drive-cambridge/
const eaves = 13.6
const model: BuildingDetail = {
  id: 'w26987569',
  name: 'Westbrook Centre',
  view: [456.2, -1308.6, 458.6, -1317.25, 5],
  wall: 'brick:#c0835f',
  eaves,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 8) return false
    officeRange(k, site, {
      eaves,
      ridge: 16.4,
      outer: [1, 2, 3],
      inner: [7, 6, 5],
      caps: [0, 4],
      doors: [
        [7, [452.4, -1323], 6.4],
        [0, [458.6, -1317.3], 6.4],
        [5, [479, -1367], 3.6],
      ],
      sign: 0,
    })
    return true
  },
}
export default model
