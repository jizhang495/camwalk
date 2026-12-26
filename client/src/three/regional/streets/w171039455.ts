import type { StreetStudy } from '../streetStudies'

// Two buildings in the private court behind the listed ranges. Regional
// OSM at b4224293 shows the short pair along the north–south path and a
// stepped return across it. No reliable EA height fit for either. Low
// roofs, doors and tints estimated after the adjoining Royal Albert Homes.
// The service court uses the existing w171039455, with no new through path.
export default {
  blocks: [
    [
      'w171039456',
      'councilFlats',
      {
        front: 1,
        floors: 1,
        eaves: 3.1,
        ridge: 5.85,
        roof: 'hip',
        wall: 'gault:#c6b692',
        cover: 'slate:#565c60',
        walls: { 1: ['WddW'], 3: ['wwww'] },
        usual: ['s'],
        pitch: 4,
        door: '#3a4c4d',
        frame: '#e8e3d9',
        stacks: [[6.7, 4.25, 2]],
        paths: [],
      },
    ],
    [
      'w172139024',
      'councilFlats',
      {
        front: 6,
        floors: 1,
        eaves: 3.2,
        ridge: 5.7,
        wall: 'gault:#bfae89',
        cover: 'slate:#565a62',
        walls: { 6: ['wWwDwWw'], 2: ['wwww'] },
        usual: ['s'],
        frame: '#e6e3d9',
        canopy: 'hood',
        door: '#49594f',
        paths: [],
      },
    ],
  ],
} satisfies StreetStudy
