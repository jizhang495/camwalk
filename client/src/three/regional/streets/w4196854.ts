import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Regency Square, immediately north of the Clifton Road cycleway.
// Cambridge Planning, 2013, §1.2 describes 24 homes on three floors.
// https://democracy.cambridge.gov.uk/documents/s21552/136001S106BA%2520-%2520Report.pdf
// The three-storey town houses frame the drive, with flats in the two
// projecting wings west of the garden. OSM 16 Dec 2026 sets the plan,
// the EA 1 m range of 8.9–10.9 m on the flats sets the scale. The two
// terraces lack height samples. Their roof profiles, all colours, windows,
// door positions and paths to the turning loop are estimates.
const square = {
  wall: 'gault:#c5b08a',
  lintel: 'brick:#9b5d46',
  cover: 'concrete:#635449',
  trim: '#e9e6dc',
  frame: '#eeebe2',
  door: '#34464b',
  glazing: 'top',
  canopy: 'hood',
  bands: [
    [2.83, 0.12, 'brick:#9f6248'],
    [5.7, 0.12, 'brick:#9f6248'],
  ],
} satisfies BlockOptions

const town = {
  ...square,
  roof: 'hip',
  eaves: 8.5,
  ridge: 10.7,
  front: 2,
  mitrePaths: true,
  sizes: { W: [1.9, 1.37, 3], w: [1.25, 1.23, 2] },
  // Paired outward-looking fronts along the main road. The doors
  // are inside the square, towards the parking court.
  walls: {
    0: ['WwwWWw', 'WwwWwW'],
    1: ['.n.', '...'],
    2: ['wWwwWw', 'dWwdWd'],
    3: ['.n.', '...'],
  },
} satisfies BlockOptions

export default {
  blocks: [
    // OSM service building behind the flats, beside the west end
    // of the cycleway. Unmeasured. Keep the doors off the path.
    [
      'w1027461934',
      'store',
      {
        front: 3,
        wall: 'brick:#945f48',
        door: '#495950',
        trim: '#414a4d',
        eaves: 2.61,
        parapet: 0.13,
        walls: { 3: ['L'], 0: ['s'] },
      },
    ],
    ['w172508987', 'courtFlats', { ...town, door: '#3f5348', gablets: [[2, 0.5, 4.8, 1.36]] }],
    [
      'w172508988',
      'courtFlats',
      {
        ...town,
        door: '#703835',
        walls: {
          ...town.walls,
          2: ['WwwWwW', 'WddWdw'],
        },
        gablets: [[2, 0.5, 4.65, 1.32]],
      },
    ],
    [
      'w172509585',
      'courtFlats',
      {
        ...square,
        front: 10,
        eaves: 8.9,
        ridge: 10.9,
        bars: [
          { edge: 10, deep: 8.1 },
          { edge: 2, deep: 13.8 },
          { edge: 6, deep: 13.8 },
        ],
        walls: {
          0: ['n'],
          1: ['wwWw'],
          2: ['wWw'],
          3: ['Wnw', 'WnD'],
          4: ['WwwwwW'],
          5: ['wnW', 'DnW'],
          6: ['wWw'],
          7: ['wWww'],
          8: ['n'],
          9: ['wW'],
          10: ['wWWwnwwWwwnwWwW'],
          11: ['Ww'],
        },
        gablets: [
          [10, 0.19, 5.1, 1.65],
          [10, 0.81, 5.1, 1.65],
        ],
        sizes: { W: [1.85, 1.4, 3], w: [1.22, 1.34, 2] },
      },
    ],
  ],
} satisfies StreetStudy
