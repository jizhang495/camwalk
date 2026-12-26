import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Service court opening off Wycliffe Road. The two December 2026 OSM
// garage blocks are 25.6-25.7 m long, 5.4-5.7 m deep. Nine shutters at
// about 2.85 m centres is an estimate. Both banks face into the court.
// No height fit. Assume single-storey brick, a shallow felt roof and
// painted steel up-and-over doors. Leave the walk behind the east bank clear.
const garage = {
  eaves: 2.43,
  ridge: 2.43,
  cover: 'felt:#575654',
  trim: '#55534f',
  overhang: 0.11,
  wall: 'brick:#a4785d',
  parapet: 0.12,
  usual: ['.'],
  paths: false,
  sizes: { G: [2.32, 2.06, 0] },
} satisfies BlockOptions

export default {
  blocks: [
    ['w226254773', 'store', { ...garage, front: 0, walls: { 0: ['GGGGGGGGG'] }, garageDoor: '#d5d4c9' }],
    ['w226254772', 'store', { ...garage, front: 2, walls: { 2: ['GGGGGGGGG'] }, garageDoor: '#a9b2b0' }],
  ],
} satisfies StreetStudy
