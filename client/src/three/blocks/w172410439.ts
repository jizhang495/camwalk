import { paintSchool } from '../regional/parkSchool'
import type { BuildingDetail } from './types'

// Park Street Church of England Primary School, on the corner of Lower Park Street and New Park Street.
// Gault brick, slate and one storey. Two gables with a round-headed window between square ones face the
// street, and a wall with an iron gate closes the yard between them.
// Photographs, measurements and what is estimated: regional/parkSchoolPlan.ts and the site record.
const model: BuildingDetail = {
  id: 'w172410439',
  name: 'Park Street Primary School',
  aliases: ['Park Street Church of England Primary School', 'Park Street School'],
  view: [148.2, -634.9, 149, -645.2, 2.6],
  mass: paintSchool,
}
export default model
