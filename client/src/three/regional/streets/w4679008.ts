import type { StreetStudy } from '../streetStudies'

// The club occupies the flat-roofed building. Its neighbour to the
// north-west is City Cycle Hire (w210219928), a converted convenience.
// The white fascia and dark boards along the path are visible beyond
// the workshop in the visitor view. Keep the club door and green-facing
// windows. EA TL4055 supports a roof a little over three metres high.
// https://mindtrip.ai/attraction/cambridge-cambridgeshire/city-cycle-hire/at-cCv9zkPo
export default {
  blocks: [
    [
      'w210219935',
      'store',
      {
        front: 2,
        eaves: 3.1,
        ridge: 3.1,
        wall: 'board:#523a32',
        base: 'board:#4c3730',
        cover: 'felt:#797972',
        frame: '#e4e1d5',
        door: '#49362b',
        trim: '#e8e5dd',
        walls: { 2: ['XDX'], 3: ['WwW'], 4: ['swd.'], 5: ['.d'] },
        bands: [[2.711, 0.389, 'board:#e3e3db']],
        canopy: 'slab',
        overhang: 0.39,
      },
    ],
  ],
} satisfies StreetStudy
