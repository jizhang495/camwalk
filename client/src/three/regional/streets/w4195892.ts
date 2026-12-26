import type { StreetStudy } from '../streetStudies'

// The two Gravel Hill Cottages back onto the ground north of the IoA path.
// The University records a farm on Gravel Hill from 1910 to 1997.
// https://www.em.admin.cam.ac.uk/what-we-do/estate-operations/university-farm-rural-estate/about-farm
// OSM on b4224293 places the shared wall and small rear outshots. The two
// ridge samples agree (EA 1 m lidar, 11 Dec 2019). Average the two eaves
// samples across that roof. Buff brick, slate, openings, paths and hedge
// heights are estimates. Leave the current use and tenancy unspecified.
export default {
  homes: [
    {
      type: 'cottage',
      edge: 5,
      depth: 7.37,
      levels: [22.9, 24.85],
      roof: 'gable',
      wall: 'gault:#bdab83',
      cover: 'slate:#545556',
      crest: '#726962',
      lintel: 'brick:#90523f',
      camber: true,
      stack: 'far',
      stackWall: 'gault:#ad976e',
      stackBand: 'brick:#94513e',
      stackHead: 'corbel',
      pots: 3,
      doorStyle: 'plank',
      porch: 'hood',
      glazing: 'bars',
      panes: [2, 2],
      trim: '#e3decd',
      gutter: '#353333',
      lower: [[0.65, 1.73, 3]],
      upperWindows: [
        [0.24, 1.23, 2],
        [0.65, 1.71, 3],
      ],
      rear: { eaves: 2.3, ridge: 3.08, roof: 'lean', wall: 'gault:#a89371' },
      garden: 'hedge',
      drive: 'none',
      paving: 'flags',
      flatBacks: true,
      homes: [
        ['w119245501', 'L', { door: 1.68, paint: '#374d44' }],
        // The lane turns away at this end, leaving an open verge.
        ['w630301122', 'R', { door: 1.81, paint: '#454a54', garden: 'open', plot: 10.4 }],
      ],
    },
  ],
} satisfies StreetStudy
