import { lastYard, southHouse } from '../regional/coleridgeModern'
import { modern as plan } from '../regional/coleridgeVillasPlan'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Third house of the row with 203 and 205 Coleridge Road. The map gives it the outline of 205, and
// a tree hides it in the pictures of 2017, so it repeats 205. See ../regional/coleridgeModern.ts.
export default {
  id: plan.last,
  name: 'House south of 205 Coleridge Road',
  view: [1874.5, 1754.1, 1890.2, 1760.9, 3.8],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => southHouse(k, s))
    lastYard(k)
    return true
  },
} satisfies BuildingDetail
