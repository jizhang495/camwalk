import type { StreetStudy } from '../streetStudies'

// Low collection kiosk in the car park behind the Newmarket Road terrace.
// 774e0cc2a maps the use and footprint. No EA height here. Estimate one
// storey with a flat cap, a pair of collection shutters and a glazed counter.
export default {
  blocks: [
    [
      'w610900640',
      'store',
      {
        front: 0,
        eaves: 3.55,
        ridge: 3.55,
        wall: 'zinc:#a5a9a5',
        parapet: 0.3,
        head: 2.63,
        trim: '#646c71',
        door: '#4c6068',
        garageDoor: '#6a7477',
        bands: [[3.16, 0.5, 'board:#43565e']],
        frame: '#404a4f',
        walls: { 0: ['GXG'], 1: ['.d.'], 2: ['.Ls'], 3: ['W..'] },
        widths: { 0: [1.22, 1, 1.22] },
      },
    ],
  ],
} satisfies StreetStudy
