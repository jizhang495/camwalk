import { vicarageHome } from '../regional/vicarageTerrace'
import type { BuildingDetail } from './types'

// 15 Vicarage Terrace. The window mirrors that of 17 in the photograph. The colour of the
// door is an estimate. Sources are in ../regional/vicarageTerrace.ts.
export default {
  id: 'w52115611',
  name: '15 Vicarage Terrace',
  view: [1460, -152.2, 1461.4, -146.4, 2.8],
  wall: 'brick:#9a725a',
  mass: vicarageHome,
} satisfies BuildingDetail
