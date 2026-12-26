import { vicarageHome } from '../regional/vicarageTerrace'
import type { BuildingDetail } from './types'

// 11 Vicarage Terrace. Small and oblique in the photograph, so the door and its colour are
// estimates by the others. Sources are in ../regional/vicarageTerrace.ts.
export default {
  id: 'w52115615',
  name: '11 Vicarage Terrace',
  view: [1474.3, -152.1, 1473, -146.3, 2.8],
  wall: 'brick:#8b5b47',
  mass: vicarageHome,
} satisfies BuildingDetail
