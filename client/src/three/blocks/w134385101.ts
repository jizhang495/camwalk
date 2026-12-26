import { steppedHome } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// One of six homes north of Norfolk Street that step back from each other, number 6 from
// the west. The 2019 height survey gives a front part of three storeys with eaves at 7.6 m
// and a ridge at 9.7 m, and a long lower roof that falls from 6.2 to 3.5 m behind it. No
// photograph was found. Pale brick, brown frames, concrete tiles, doors and windows are
// estimates by the type of about 1980.
export default {
  id: 'w134385101',
  name: 'Stepped homes north of Norfolk Street, 6',
  view: [1371.6, -63.4, 1369.5, -72.2, 4.2],
  wall: 'stock:#c6b08a',
  mass(k, b) {
    steppedHome(k, b, 2, true)
    return true
  },
} satisfies BuildingDetail
