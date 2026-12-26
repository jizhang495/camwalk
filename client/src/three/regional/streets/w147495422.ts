import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Mud Lane behind Melbourne Place, with the garages at the foot of its gardens. Heights come
// from the 2022 height survey. The brick, the pale render and the dark door follow a
// photograph of 14 April 2019 from the lane end; the other doors are estimates.
// https://www.geograph.org.uk/photo/6654796
const garages: BlockOptions = {
  wall: 'gault:#c9c2ae',
  cover: 'felt:#77726a',
  trim: '#4b4640',
  gutter: '#34322f',
  eaves: 2.4,
  sizes: { G: [2.3, 2, 1] },
}
export default {
  blocks: [
    [
      'w171570900',
      'store',
      {
        ...garages,
        wall: 'render:#d9d5c9',
        front: 0,
        garageDoor: '#2b2d2f',
        walls: { 0: ['GG'], 1: ['.'], 2: ['.'], 3: ['.'] },
      },
    ],
    [
      'w171570902',
      'store',
      {
        ...garages,
        front: 2,
        garageDoor: '#dcdad2',
        walls: { 0: ['GG'], 1: ['.'], 2: ['GGGGG'], 3: ['.'], 4: ['.'], 5: ['.'], 6: ['.'], 7: ['.'] },
      },
    ],
  ],
} satisfies StreetStudy
