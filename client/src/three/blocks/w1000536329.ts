import { rangeId, theatreId } from '../regional/youngCampusPlan'
import { paintTheatre } from '../regional/youngTheatre'
import type { BuildingDetail } from './types'

// Lecture theatre of Anglia Ruskin University at the west end of Young Street, by Richard Murphy
// Architects, opened in September 2015: a bow of green copper in three bands, black fins under a
// waving roof, one floor of brick and a glazed ground floor behind round columns.
// https://www.geograph.org.uk/photo/7826244 (N Chadwick, 16 July 2023, the bow)
// https://www.geograph.org.uk/photo/5810766 (John Sutton, 17 June 2018, Young Street)
// https://www.geograph.org.uk/photo/4583203 (Hugh Venables, 22 July 2015)
// The brick box at the east end is missing from the map. Its place and height come from the height
// survey of 2019, its windows from the architects' pictures shown in April 2016,
// https://e-architect.com/cambridge/anglia-ruskin-university-building-cambridge
//
// The roof line along Young Street is measured. The north wall in the lane, the link to the range
// and the plant behind the roof are estimates from one picture each.
export default {
  id: theatreId,
  name: 'Anglia Ruskin University, lecture theatre',
  partOf: rangeId,
  view: [1335.2, -283.8, 1345.4, -288.6, 7],
  mass: paintTheatre,
} satisfies BuildingDetail
