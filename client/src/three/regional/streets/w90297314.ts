import type { StreetStudy } from '../streetStudies'

import type { BlockOptions } from '../homeBlocks'

// Wellington Court (mid 1980s), brick, large glazed panels, three
// levels and pitched roofs. The 2025 statement specifies slate. The
// committee report of 2011 describes the red brick and domestic scale.
// https://docs.planning.org.uk/20250918/179/T2HH8YDXKC900/5tsk46rouq1h28up.pdf#page=7
// https://democracy.cambridge.gov.uk/documents/s4489/11-0055-FUL.pdf#page=1
// Attic lights in the lower roof lines give the third floor. The side
// entrances, rear elevations and small detached structure are estimates.
const red: BlockOptions = {
  front: 0,
  floors: 2,
  roof: 'gable',
  ridges: 'along',
  overhang: 0.14,
  wall: 'brick:#985f49',
  cover: 'slate:#51545a',
  frame: '#3c4140',
  trim: '#e1dcd0',
  gutter: '#383539',
  lintel: 'brick:#7e4a3a',
  sill: '#cfbfab',
  canopy: 'none',
  dormers: [3.88, 1.65, 1.19],
  dormerWall: 'board:#55595c',
  sizes: { W: [2.22, 1.82, 3] },
  usual: ['wn'],
  pitch: 3.45,
}
export default {
  blocks: [
    [
      'w137144571',
      'councilFlats',
      { ...red, eaves: 6.52, ridge: 9.16, walls: { 0: ['WWn', 'WXD'], 2: ['WwW'] } },
    ],
    [
      'w137144589',
      'councilFlats',
      { ...red, eaves: 6.78, ridge: 9.42, walls: { 0: ['nWW', 'DXW'], 2: ['wWW'] } },
    ],
    [
      'w137144567',
      'councilFlats',
      { ...red, front: 2, eaves: 6.64, ridge: 9.06, walls: { 2: ['WgW', 'WDW'], 0: ['WWW', 'wWw'] } },
    ],
    [
      'w137144583',
      'councilFlats',
      {
        ...red,
        ridges: 'across',
        eaves: 7.42,
        ridge: 9.8,
        dormers: [4.3, 1.5, 1.1],
        walls: { 0: ['.w.', 'WgW', 'WDW'], 1: ['wnWWnw', 'wwWWnw'], 2: ['.w.', 'wWw', 'www'] },
      },
    ],
    [
      'w137144580',
      'councilFlats',
      {
        front: 0,
        eaves: 5.2,
        ridge: 7,
        floors: 2,
        wall: 'brick:#945f50',
        cover: 'slate:#5a5c61',
        walls: { 0: ['ww', 'dW'], 1: ['.n', '..'] },
        gutter: '#373635',
        usual: ['.'],
        canopy: 'none',
      },
    ],
  ],
} satisfies StreetStudy
