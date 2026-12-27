import { nursery } from '../regional/madingleyHomesCollege'
import type { BuildingDetail } from './types'

// Paragraph 12.4 of the 29 July 2026 committee report leaves the nursery
// building in place. The operator gives a 24 December closure date without
// a year. Keep the building separate from the college accommodation.
// https://democracy.cambridge.gov.uk/documents/s73214/25-04832-FUL%20Wolfson%20Court%20-%20Committee%20Report.pdf#page=26
// https://www.brighthorizons.co.uk/our-nurseries/wolfson-court-day-nursery-and-preschool
const model: BuildingDetail = {
  id: 'w157567661',
  name: 'Wolfson Court Day Nursery',
  tenantUnverified: true,
  view: [-932, -702, -924, -712, 3],
  eaves: 3,
  roofRise: 5.3,
  mass(k, site) {
    nursery(k, site)
    return true
  },
}
export default model
