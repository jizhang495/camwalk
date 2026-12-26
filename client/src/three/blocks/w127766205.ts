import { kerbside } from '../regional/castleEndGround'
import { aprons } from '../regional/castleRowPlan'
import { no53 } from '../regional/castleRowShops'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 53 Castle Street, three plain storeys of gault brick under hipped slates.
// Seen: https://www.geograph.org.uk/photo/6949935 (October 2020, along the street) and
// https://www.geograph.org.uk/photo/5942726 (16 October 2018, from Castle Hill).
// Measured: roof in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: panes of the sashes, the back and the side to the court.
export default {
  id: 'w127766205',
  name: '53 Castle Street',
  view: [-303.6, -942.5, -313.3, -941.6, 4.2],
  mass: (k, b) => {
    if (b.points.length !== 7) return false
    onFront(k, b, 4, (s) => no53(k, s))
    if (k.scope === 'district') kerbside(k, aprons.no53.line, aprons.no53.roads)
    return true
  },
} satisfies BuildingDetail
