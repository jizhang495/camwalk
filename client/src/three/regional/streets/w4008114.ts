import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// No. 5 Chapel Street and the 1963 Chesterton Towers gardens.
// https://democracy.cambridge.gov.uk/Data/Environment%20Scrutiny%20Committee/20090623/Agenda/Item%2017%20-%20CHESTERTON%20CONSERVATION%20AREA%20APPRAISAL_2.pdf
// 2009, §§6.1.18–19 and appendix 2. Gault, the round doorway and hipped tile
// roof are recorded at the junction. EA 2022 composite and OSM levels fix
// the height of the three staggered blocks. Brick colour, garage bays, stair
// positions, fenestration and balcony dimensions are estimates.
const towers = {
  floors: 3,
  roof: 'flat',
  parapet: 0.189,
  overhang: 0.115,
  cover: 'felt:#6c6a67',
  wall: 'gault:#bc9e76',
  trim: '#ded9ca',
  panel: 'board:#706458',
  glazing: 'top',
  frame: '#ece9db',
  slab: '#c6b8a5',
  rail: '#484b45',
  balcony: [0.97],
  canopy: 'slab',
  pitch: 3.25,
  usual: ['Ww', 'ww'],
  sizes: { W: [2.23, 1.48, 3] },
} satisfies BlockOptions

export default {
  tarmac: true,
  footway: 1.31,
  homes: [
    {
      type: 'roundDoorRow',
      edge: 3,
      eaves: 6.49,
      ridge: 8.56,
      depth: 6.37,
      wall: 'gault:#ab997a',
      roof: 'hip',
      cover: 'plain:#77574a',
      garden: 'paved',
      outrigger: false,
      panes: [3, 2],
      lower: [
        [0.109, 1.23, 1],
        [0.291, 1.31, 1],
        [0.718, 1.31, 1],
        [0.891, 1.23, 1],
      ],
      upperWindows: [
        [0.109, 1.23, 1],
        [0.291, 1.31, 1],
        [0.502, 1.18, 1],
        [0.718, 1.31, 1],
        [0.891, 1.23, 1],
      ],
      porch: 'round',
      doorHead: 'render:#e5d9c3',
      dentil: 'gault:#c4af85',
      cogged: 'eaves',
      stack: 'both',
      paint: '#283e36',
      homes: [['w878027597', 'C']],
    },
  ],
  blocks: [
    // East of the medieval tower, then the two blocks across the lawn.
    [
      'w131311024',
      'councilFlats',
      {
        ...towers,
        front: 8,
        eaves: 8.3,
        ridge: 8.3,
        walls: {
          5: ['BW', 'Ww'],
          6: ['wPW', 'wWw'],
          8: ['WgW', 'WDW'],
          9: ['WwW'],
          10: ['WPw'],
          11: ['BW', 'Ww'],
          14: ['WwW'],
          15: ['WBP', 'Www'],
        },
      },
    ],
    [
      'w131312102',
      'councilFlats',
      {
        ...towers,
        front: 14,
        eaves: 8.2,
        ridge: 8.2,
        wall: 'gault:#b69873',
        walls: {
          0: ['wWW'],
          1: ['WB', 'Ww'],
          3: ['BPW', 'wPW'],
          4: ['WPw'],
          5: ['WwW'],
          10: ['WPW'],
          11: ['wBw', 'WwW'],
          12: ['wWgW', 'wWDW'],
          14: ['WPw'],
        },
      },
    ],
    [
      'w131312104',
      'councilFlats',
      {
        ...towers,
        front: 1,
        eaves: 8.4,
        ridge: 8.4,
        walls: {
          0: ['WPW'],
          1: ['BW', 'wW'],
          2: ['WwPW'],
          7: ['WBW', 'WwW'],
          8: ['WPw'],
          9: ['WwWw'],
          11: ['wPW'],
          12: ['WgW', 'WDW'],
          14: ['WPw'],
        },
      },
    ],
  ],
} satisfies StreetStudy
