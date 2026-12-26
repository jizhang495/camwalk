import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { fourHouses, nightSlate, streetRed } from '../regional/clareStreetHouses'
import { onLine } from '../regional/catharineParts'
import type { BuildingDetail } from './types'

// 14 to 20 Castle Street, four houses with canted bays, now rooms of Clare College.
// Seen: the edge of the front, down the hill in May 2022,
// https://www.geograph.org.uk/photo/7214616 : red brick, pale stone bands and a dark
// moulded cornice.
// Measured: eaves, ridge and stacks in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: windows, doors, slates and the back.

export default {
  id: 'w127761110',
  name: '14 to 20 Castle Street',
  view: [-221.5, -806.5, -224.6, -823.4, 5],
  wall: streetRed.tint,
  roof: nightSlate.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 20) return false
    onLine(k, b, b.points[19], b.points[16], (s) => fourHouses(k, s))
    return true
  },
} satisfies BuildingDetail
