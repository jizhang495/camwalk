import { southHouse, southYard } from '../regional/coleridgeModern'
import { modern as plan } from '../regional/coleridgeVillasPlan'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 205 Coleridge Road, the second house of a row of three. Sources and estimates for this and 203
// are in ../regional/coleridgeModern.ts. The third house, w326366991, has no model yet.
export default {
  id: plan.south,
  name: '205 Coleridge Road',
  view: [1876.8, 1745.9, 1890.5, 1749.6, 3.6],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => southHouse(k, s))
    southYard(k)
    return true
  },
} satisfies BuildingDetail
