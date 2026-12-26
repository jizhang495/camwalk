import { paintNeville } from '../regional/nevilleFlats'
import type { BuildingDetail } from './types'

// Six blocks of six flats stand round the lawns on the west side of Neville Road
// and at the corner of Lichfield Road. They share the plan of the blocks on
// Lichfield Road, about 1970, and the height survey of December 2019 gives them
// the same roofs, bridges and square end units. No photograph of these six was
// found. The nearest one shows No. 44 with the wall of 46–56 on its left, in the
// same mottled buff brick below the same dark gutter (listing of September 2024):
// https://www.rightmove.co.uk/properties/152359610
// The sister blocks: https://www.cambridge.gov.uk/lichfield-road-sheltered-housing-scheme
//
// The map draws each block as one T. The survey shows open ground on both sides
// of the bridges, and footpath w171774826 runs through here.
//
// The stairs are on the long side away from the end unit, as on Lichfield Road.
// The survey has a stair box in the middle of that side here (0.7 m before the
// wall), at 27–37 (0.5 m) and, faintly, at 39–49 (0.3 m). Chance bulges along
// such walls on both estates stay below about 0.2 m in 19 of 20 places. At 46–56
// and 51–61 the bulge is no larger than that, and 75–85 has none, so their stair
// side is an estimate.
const model: BuildingDetail = {
  id: 'w171774847',
  name: '63–73 Neville Road',
  aliases: ['Neville Road flats', 'Neville Road estate flats'],
  view: [2219.4, 1649.6, 2212.6, 1637.6, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: paintNeville,
}
export default model
