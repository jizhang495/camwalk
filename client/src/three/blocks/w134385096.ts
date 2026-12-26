import { steppedHome } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// One of six homes north of Norfolk Street that step back from each other, number 1 from
// the west. Its plan repeats that of the three to the east, where the 2019 height survey gives
// a front part of three storeys and a long lower roof behind it. No photograph was found.
// Pale brick, brown frames, concrete tiles, doors and windows are estimates by the type of
// about 1980.
export default {
  id: 'w134385096',
  name: 'Stepped homes north of Norfolk Street, 1',
  view: [1329.3, -71, 1327.9, -79.3, 4.2],
  wall: 'stock:#c6b08a',
  mass(k, b) {
    steppedHome(k, b, 5)
    return true
  },
} satisfies BuildingDetail
