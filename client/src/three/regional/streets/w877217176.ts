import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The service lane runs between the back of 1–5 and the walk to
// 6–10. The garage in the No. 5 brochure measures 2.4 by 4.8 m.
// https://alto2-live.s3.amazonaws.com/LIBBrc2QFTr1GA5MGOIsOxYcJeg/xfnrP-ePUKEGHkydjjNIuLF7Xu4/Brochure/%5B0%5D/aYROQ-CF3kW8_oxv4DsZ-Q.pdf
// EA TL4560 records a low front edge and a roof rising towards
// the gardens on all six ranges.
// Door counts from the clear width of each mapped range. Finishes
// follow the nearby garages visible from Milton Road in March 2024.
// https://www.greatercambridge.org.uk/news/milton-road-update-march-2024
function garages(front: number, doors: number, garageDoor: string): BlockOptions {
  return {
    front,
    eaves: 2.298,
    ridge: 3.103,
    roof: 'mono',
    wall: 'gault:#ad9173',
    cover: 'felt:#665d55',
    trim: '#8a7765',
    gutter: '#524d47',
    garageDoor,
    sizes: { G: [2.195, 2.008, 1] },
    walls: { [front]: ['G'.repeat(doors)] },
  }
}

export default {
  blocks: [
    ['w171840870', 'store', garages(0, 5, '#748599')],
    ['w171840849', 'store', garages(0, 2, '#8e979f')],
    ['w171840859', 'store', garages(3, 2, '#657b8b')],
    ['w171840860', 'store', garages(2, 2, '#6b7781')],
    ['w171840861', 'store', garages(2, 4, '#859099')],
    [
      'w906370844',
      'store',
      {
        front: 2,
        eaves: 2.312,
        ridge: 3.068,
        roof: 'mono',
        wall: 'brick:#9e674a',
        cover: 'felt:#646263',
        trim: '#725c47',
        walls: { 2: ['.L.'] },
        door: '#485949',
      },
    ],
  ],
} satisfies StreetStudy
