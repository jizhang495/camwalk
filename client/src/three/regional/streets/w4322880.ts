import type { StreetStudy } from '../streetStudies'

// Stanley Court, two-storey flats around the turning head and on the two spurs.
// OSM Dec 2026 and EA 2022 heights. Broad lights suggested by an estate
// agent's photographs of one flat (2020, p2), not a survey of every stack.
// https://media.onthemarket.com/properties/9160858/1314166442/document-0.pdf
// Brick colours, entry positions, rear elevations and the house split are estimates.
export default {
  homes: [
    {
      type: 'quoinedSemi',
      edge: 3,
      road: 'w3875398',
      eaves: 6.8,
      ridge: 9.2,
      garden: 'open',
      drive: 'front',
      screen: false,
      homes: [
        ['w137336292', 'RL', { each: { 0: { paint: '#5b342b' }, 1: { paint: '#436461', garden: 'beds' } } }],
      ],
    },
  ],
  blocks: [
    // Along Stanley Road and back towards the court. The short end wall on
    // each side of the mouth has a landing light but no entrance into the turn.
    [
      'w137339601',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.8,
        ridge: 7,
        wall: 'brick:#ab785d',
        glazing: 'top',
        walls: { 3: ['WwsWwsW', 'WwDWwdW'], 0: ['.s.', '...'], 1: ['WwsWWswW', 'WwsWWswW'], 2: ['.w.'] },
        canopy: 'hood',
      },
    ],
    [
      'w137339606',
      'councilFlats',
      {
        front: 1,
        floors: 2,
        eaves: 5.6,
        ridge: 6.9,
        wall: 'brick:#ab785d',
        glazing: 'top',
        walls: { 1: ['WwsWwsW', 'WwDWwDW'], 0: ['.s.', '...'], 3: ['WswWWwsW'], 2: ['.w.'] },
        door: '#354842',
      },
    ],
    [
      'w137339604',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.9,
        ridge: 7.3,
        wall: 'brick:#b08364',
        walls: { 0: ['WswW', 'WDwW'], 1: ['w.s.', 'w...'], 2: ['WsWW'], 3: ['.ww.'] },
        glazing: 'top',
        canopy: 'hood',
      },
    ],
    // The close-spaced run has blank gables at the narrow maintenance gaps.
    [
      'w137339608',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.8,
        ridge: 7.1,
        wall: 'brick:#ad7959',
        walls: { 3: ['WwswW', 'WwDwW'], 1: ['WWswW'], 2: ['.w.s'], 0: ['.'] },
        door: '#344a58',
        canopy: 'hood',
      },
    ],
    [
      'w137339602',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.4,
        ridge: 7.3,
        wall: 'brick:#ac795b',
        walls: { 3: ['WwswW', 'WwDwW'], 1: ['WwswW'], 0: ['.'], 2: ['.'] },
        widths: { 3: [1.35, 1, 1, 1, 1.35] },
        door: '#5d4234',
      },
    ],
    [
      'w137339599',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.3,
        ridge: 7.4,
        wall: 'brick:#b27f5e',
        walls: { 3: ['WwswW', 'WwDwW'], 1: ['WwswW'], 0: ['.'], 2: ['.'] },
        door: '#3e554a',
      },
    ],
    [
      'w137339600',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.5,
        ridge: 7.2,
        wall: 'brick:#ad7959',
        walls: { 3: ['WwswW', 'WwDwW'], 1: ['WwswW'], 0: ['.w.s', '...s'], 2: ['.'] },
        widths: { 3: [1.35, 1, 1, 1, 1.35] },
        door: '#5d4234',
        canopy: 'hood',
      },
    ],
  ],
} satisfies StreetStudy
