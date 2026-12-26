import type { Feature } from './index'

// Howe Farm, southwest of Huntingdon Road. The December 2026 extract
// still has the 2012 corners of all six buildings. The May 2024 Reporter
// identifies the group. The September 2025 environmental statement
// confirms demolition of the remaining buildings in 2024 (photo A5.5
// and bat assessment §1.6). Its boundary plan separates the row and
// outbuilding from Howelands to the southeast.
// https://www.admin.cam.ac.uk/reporter/2023-24/weekly/6742/6742-public.pdf#page=6
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=37
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=101
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=233
const formerFarm = new Set([
  'w155194936', // Detached range and two parallel sheds around the yard
  'w155194942',
  'w155194943',
  'w171764960', // Howe Farm Close row
  'w171764965', // Detached house
  'w171764981', // Small outbuilding between the row and the site boundary
])

// Retire this correction when the source outlines catch up. Keep the yard
// road w501347185 and its access restriction independent of the buildings.
export function standingBuildings(surveyed: Feature[]) {
  return surveyed.filter(({ id }) => !formerFarm.has(id))
}
