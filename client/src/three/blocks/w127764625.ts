import { architect, pubTables } from '../regional/architectPub'
import { pubAt, pubLine } from '../regional/castleRowPlan'
import { onFront } from '../regional/gwydirParts'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// 43 Castle Street, the former County Arms. See architectPub.ts for the evidence.
export default {
  id: 'w127764625',
  name: 'The Architect',
  aliases: ['County Arms'],
  view: [-286.5, -902.5, -297.35, -896.65, 4],
  mass: (k, b) => {
    if (b.points.length !== 12) return false
    onFront(k, b, 5, (s) => architect(k, s))
    if (k.scope === 'district') pubTables(k)(pubAt, yawOf(...pubLine))
    return true
  },
} satisfies BuildingDetail
