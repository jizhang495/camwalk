import { paintArthurRank } from '../regional/arthurRank'
import type { BuildingDetail } from './types'

// Arthur Rank House, the former hospice behind Brookfields Hospital, opened in 1981.
// https://www.arhc.org.uk/about-us/our-organisation/our-history
// Roofs, eaves and the hood of the east door follow the survey of the Environment Agency of
// 11 December 2019. No photograph was found. The brick is that of the lodge on the same site,
// 1 May 2010, https://www.geograph.org.uk/photo/1866674
// All doors and windows are estimates. The hospice has moved, so there is no sign.
export default {
  id: 'w134014619',
  name: 'Arthur Rank House',
  view: [2506.4, 672.4, 2499.4, 666.4, 2],
  eaves: 2.75,
  mass: paintArthurRank,
} satisfies BuildingDetail
