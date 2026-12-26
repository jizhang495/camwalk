import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// South Court and West House. Follow the 2024.1 college plan and
// the EA composite for the separate roof ranges. The stair projections
// and facing court elevations follow the 16 December 2026 OSM plan.
// Bay counts, door positions, window panels and roof lights are estimates.
// https://www.homerton.cam.ac.uk/sites/default/files/2025-02/homerton_site_plan_2025.pdf
// https://www.homerton.cam.ac.uk/current-members/students/accommodation/student-accommodation-information-and-faqs
const rooms: BlockOptions = {
  wall: 'brick:#b4785c',
  roof: 'gable',
  parapet: 0,
  cover: 'concrete:#6b564a',
  pitch: 3.25,
  frame: '#e4e1d7',
  trim: '#654b40',
  panel: 'board:#815549',
  sill: '#d0c6b3',
  usual: ['P'],
  glazing: 'top',
  canopy: 'slab',
  sizes: { P: [1.33, 1.55, 2], g: [2.1, 2.31, 3] },
  paths: false,
}
export default {
  blocks: [
    [
      'w148113997',
      'studentRooms',
      {
        ...rooms,
        front: 8,
        eaves: 11.4,
        ridge: 12.9,
        walls: {
          6: ['nn'],
          7: ['wgw'],
          8: ['PPPgPPPPPgPPPPPgPPP', 'PPPDPPPPPDPPPPPDPPP'],
          9: ['PPPgPPPP', 'PPPDPPPP'],
          10: ['.ww.'],
        },
        bands: [
          [2.91, 0.1, 'brick:#914e39'],
          [8.59, 0.1, 'brick:#914e39'],
        ],
      },
    ],
    [
      'w148114001',
      'studentRooms',
      {
        ...rooms,
        front: 3,
        eaves: 13.4,
        ridge: 18.4,
        wall: 'brick:#a96a52',
        walls: {
          0: ['PPPPggPPPP', 'PPPPDDPPPP'],
          2: ['wgw'],
          3: ['PPPPPPPPP'],
          5: ['gg', 'DD'],
          7: ['PPPPPPPP'],
          8: ['.g.'],
          9: ['PPPPPPgPPPPPP', 'PPPPPPDPPPPPP'],
          11: ['.w.'],
        },
        roofLights: 4.14,
        piers: 0.1,
      },
    ],
    // Unnamed narrow strip between w148114012 and w148114017. No EA
    // fit. Estimate a low utility building and leave both routes clear.
    [
      'w148113991',
      'store',
      {
        front: 0,
        eaves: 2.66,
        ridge: 3.2,
        roof: 'mono',
        cover: 'zinc:#67706e',
        wall: 'brick:#965c49',
        walls: { 0: ['LL..LL..LL..LL'], 2: ['s..s..s..s..s'] },
        door: '#474946',
      },
    ],
  ],
} satisfies StreetStudy
