import { steppedHome } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// One of six homes north of Norfolk Street that step back from each other, number 3 from
// the west. Its plan repeats that of the three to the east, where the 2019 height survey gives
// a front part of three storeys and a long lower roof behind it. No photograph was found.
// Pale brick, brown frames, concrete tiles, doors and windows are estimates by the type of
// about 1980.
export default {
  id: 'w134385098',
  name: 'Stepped homes north of Norfolk Street, 3',
  view: [1346, -67.7, 1344.5, -76.4, 4.2],
  wall: 'stock:#c6b08a',
  mass(k, b) {
    steppedHome(k, b, 3)
    return true
  },
} satisfies BuildingDetail
