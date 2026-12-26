import { carport, northHouse, northYard } from '../regional/coleridgeModern'
import { modern as plan } from '../regional/coleridgeVillasPlan'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 203 Coleridge Road, with the open garage and the fence that it shares with 205. Sources and
// estimates for both houses are in ../regional/coleridgeModern.ts.
export default {
  id: plan.north,
  name: '203 Coleridge Road',
  view: [1871, 1748.6, 1887.4, 1743.4, 3.6],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      northHouse(k, s)
      carport(k, s)
    })
    northYard(k)
    return true
  },
} satisfies BuildingDetail
