import { steppedHome } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// One of six homes north of Norfolk Street that step back from each other, number 5 from
// the west. The 2019 height survey gives a front part of three storeys with eaves at 7.6 m
// and a ridge at 9.7 m, and a long lower roof that falls from 6.2 to 3.5 m behind it. No
// photograph was found. Pale brick, brown frames, concrete tiles, doors and windows are
// estimates by the type of about 1980.
export default {
  id: 'w134385100',
  name: 'Stepped homes north of Norfolk Street, 5',
  view: [1363.2, -64.6, 1361.4, -73.5, 4.2],
  wall: 'stock:#c6b08a',
  mass(k, b) {
    steppedHome(k, b, 1)
    return true
  },
} satisfies BuildingDetail
