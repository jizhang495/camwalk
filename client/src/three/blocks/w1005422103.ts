import { paintMulberry } from '../regional/timberWorks'
import { at, mulberryId } from '../regional/timberWorksPlan'
import type { BuildingDetail } from './types'

// The Mulberry Tree Building at the north end of Timber Works, with a nursery on
// the ground floor. Two brick wings, a glazed joint and dark balconies as on Geograph
// 7281694 (13 September 2022) and 7122638 (19 March 2022). The windows
// follow the floor plans in Hill's brochure of April 2021. Its picture is computer
// drawn, and the dark red panels of the ground floor show in it and from the air.
// No name of the nursery could be read, so it has none here.
const eye = at(189, 41),
  target = at(203, 28)

export default {
  id: mulberryId,
  name: 'Mulberry Tree Building',
  aliases: ['4–58 Clara Rackham Street'],
  view: [eye[0], eye[1], target[0], target[1], 6],
  mass(k, site) {
    paintMulberry(k, site)
    return true
  },
} satisfies BuildingDetail
