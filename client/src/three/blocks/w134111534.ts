import { paintRoyalStandard } from '../regional/royalStandard'
import type { BuildingDetail } from './types'

// The Royal Standard, a pub at 292 Mill Road on the corner of Malta Road.
//
// Seen: the front on 15 October 2015, https://www.geograph.org.uk/photo/4706317
// and the west end with its sign on 14 July 2026, https://www.geograph.org.uk/photo/8378623
// Measured: ridges, stacks, the bar and the wing behind, in the survey of the Environment Agency
// of December 2019.
// Estimates: the yard side with its windows and doors, and the depth of the bay.
export default {
  id: 'w134111534',
  name: 'The Royal Standard, 292 Mill Road',
  aliases: ['The Royal Standard', '292 Mill Road'],
  view: [2208.6, 762.6, 2205.3, 772.4, 4.6],
  eaves: 6.9,
  mass: paintRoyalStandard,
} satisfies BuildingDetail
