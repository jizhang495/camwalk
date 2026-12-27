import { wolfsonCourt } from '../regional/madingleyHomesCollege'
import type { BuildingDetail } from './types'

// On 29 July 2026 the committee resolved to grant 25/04832/FUL subject
// to a Section 106 agreement. Paragraphs 12.4–5 of the report describe
// the existing courts, the library and the nursery which is to remain.
// https://democracy.cambridge.gov.uk/ieListDocuments.aspx?MId=4945&x=1
// https://democracy.cambridge.gov.uk/documents/s73214/25-04832-FUL%20Wolfson%20Court%20-%20Committee%20Report.pdf#page=26
// See madingleyHomesCollege.ts for the photographs and estimates.
const model: BuildingDetail = {
  id: 'r173247',
  name: 'Wolfson Court',
  view: [-898, -553, -898, -578, 3],
  eaves: 7.7,
  roofRise: 1.6,
  mass(k, site) {
    wolfsonCourt(k, site)
    return true
  },
}
export default model
