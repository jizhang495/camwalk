import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { tenBuff, nightSlate, numberTen } from '../regional/clareStreetHouses'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 10 Castle Street, Hanover House, rooms of Clare College.
// Measured: eaves and the ridge, which runs back from the street, in the Environment
// Agency 1 m survey of 11 December 2019.
// Estimates: everything else. No photograph was found. The brick follows no. 12 beside it.

export default {
  id: 'w127761119',
  name: '10 Castle Street',
  aliases: ['Hanover House'],
  view: [-221, -797.5, -210, -806.6, 4.2],
  wall: tenBuff.tint,
  roof: nightSlate.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 4) return false
    onFront(k, b, 3, (s) => numberTen(k, s))
    return true
  },
} satisfies BuildingDetail
