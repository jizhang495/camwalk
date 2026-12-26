import { steppedHome } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// One of six homes north of Norfolk Street that step back from each other, number 4 from
// the west. The 2019 height survey gives a front part of three storeys with eaves at 7.6 m
// and a ridge at 9.7 m, and a long lower roof that falls from 6.2 to 3.5 m behind it. No
// photograph was found. Pale brick, brown frames, concrete tiles, doors and windows are
// estimates by the type of about 1980.
export default {
  id: 'w134385099',
  name: 'Stepped homes north of Norfolk Street, 4',
  view: [1354.6, -66.4, 1352.9, -75.2, 4.2],
  wall: 'stock:#c6b08a',
  mass(k, b) {
    steppedHome(k, b, 0)
    return true
  },
} satisfies BuildingDetail
