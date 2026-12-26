import { paintCourt } from '../regional/arthurRank'
import type { BuildingDetail } from './types'

// The garden court inside Arthur Rank House. The map draws it as a building, the survey of 2019
// shows open ground with a tree at the north end. Paving, bed and seat are estimates.
export default {
  id: 'w134014618',
  name: 'Garden court of Arthur Rank House',
  partOf: 'w134014619',
  view: [2506.4, 672.4, 2490.7, 663, 2],
  eaves: 0.1,
  roofRise: 0,
  mass: paintCourt,
} satisfies BuildingDetail
