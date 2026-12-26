import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { greyBuff, nightSlate, numberTwelve } from '../regional/clareStreetHouses'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 12 Castle Street, a small shop with a hipped roof.
// Seen: the side and the roof, down the hill in May 2022,
// https://www.geograph.org.uk/photo/7214616 : grey-buff brick under dark slates.
// Measured: eaves and ridges in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the shop front, which carries no name, the windows and the back.

export default {
  id: 'w139269919',
  name: '12 Castle Street',
  view: [-226, -804.5, -215.8, -812, 4],
  wall: greyBuff.tint,
  roof: nightSlate.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 6) return false
    onFront(k, b, 5, (s) => numberTwelve(k, s))
    return true
  },
} satisfies BuildingDetail
