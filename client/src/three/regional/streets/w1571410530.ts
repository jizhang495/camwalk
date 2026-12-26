import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Pentlands Close rear court, Dec 2026 OSM. The short stubs flank the
// lane in. Open all doors onto the shared turning space to their north,
// leaving the long blank masonry backs to the gardens. Heights estimated.
const garage = {
  eaves: 2.59,
  ridge: 2.59,
  wall: 'brick:#94644d',
  trim: '#614c41',
  garageDoor: '#e7e3d7',
  parapet: 0.12,
  sizes: { G: [2.22, 2, 0] },
} satisfies BlockOptions
export default {
  blocks: [
    ['w170216402', 'store', { ...garage, front: 2, walls: { 2: ['GGGG'] } }],
    ['w170216443', 'store', { ...garage, front: 2, walls: { 2: ['GGGG'] }, garageDoor: '#7d8886' }],
    ['w179834030', 'store', { ...garage, front: 0, walls: { 0: ['GGGGGGGGGGG'] }, garageDoor: '#b4b7ac' }],
  ],
} satisfies StreetStudy
