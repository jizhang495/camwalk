import type { StreetStudy } from '../streetStudies'

// Hills Road at Harrison Drive. John Sutton, 23 April 2024,
// https://www.geograph.org.uk/photo/7756539. The red asphalt abuts
// both kerbs. Retain the falls and the drop at the drive, and leave
// the independent cycleways w566807934 and w566807935 in place.
const red = 'asphalt:#d3937f'

// Either side of Hills Road by Homerton. OSM 16 Dec 2026, EA composite
// roof ranges and the March 2012 Hills Road appraisal, pp. 19–21.
// https://greatercambridgeplanning.org/media/3q2l5vvm/suburbs-and-approaches-hills-road.pdf
// The appraisal describes tiled roofs, brick, render and tall front hedges.
// Pairing, colour, bays, rear wings, openings and garden edges are estimates.
// Keep drives back from both cycle strips and the turn into Blinco Grove.
export default {
  walks: [
    [2, -1, red],
    [2, 1, red],
    // Blinco Grove to Hills Avenue, looking north past Luard Road.
    // Tim and Chris Heaton, 22 October 2023, Geograph 7650129 and
    // 7648651. A grass margin separates each red strip from the walk.
    [5, -1, red],
    [5, 1, red],
    [6, -1, red],
    [6, 1, red],
    // The completed GCP scheme continues past Alliance Court. The
    // council's 2012 view of the buildings predates these cycle strips.
    [7, -1, red],
    [7, 1, red],
  ],
  // The lamp bases are behind the separate pavement. The overhead
  // wire crosses the road south of Luard Road. Offsets are estimates.
  posts: [
    [5, 1, 87.5, 'lamp', 4.07, 8.9],
    [5, -1, 118.5, 'lamp', 4.62, 8.7],
    [6, 1, 34.75, 'lamp', 4.47, 8.83],
    [6, -1, 40.27, 'lamp', 4.54, 8.94],
    [6, -1, 62.84, 'pole', 5.12, 9.84],
    [6, 1, 78.94, 'pole', 4.78, 8.62],
  ],
  homes: [
    {
      type: 'tiledSemi',
      edge: 5,
      footway: 8.45,
      crossing: 6.19,
      depth: 9.25,
      eaves: 6.3,
      ridge: 8.9,
      roof: 'hip',
      wall: 'brick:#a9654a',
      rear: [4.91, 6.68, 'lean'],
      garden: 'privet',
      drive: 'front',
      paving: 'gravel',
      homes: [['w172152122', 'RL', { paint: '#35494a', each: { 1: { paint: '#583b33' } } }]],
    },
    {
      type: 'tallBaySemi',
      edge: 7,
      footway: 8.45,
      crossing: 6.19,
      depth: 8.68,
      eaves: 6.9,
      ridge: 9.7,
      roof: 'hip',
      wall: 'render:#e3ddce',
      cover: 'plain:#885f49',
      rear: [4.8, 6.74, 'hip'],
      garden: 'open',
      drive: 'front',
      paving: 'block',
      homes: [['w172152134', 'LR', { paint: '#313b40', each: { 1: { paint: '#344939' } } }]],
    },
    {
      // Match the eaves of the shared two-storey front to the mean
      // of the EA ranges. The deeper west ends narrow on both sides.
      type: 'gaultBay',
      footway: 8.5,
      crossing: 6.16,
      depth: 8.97,
      eaves: 6.65,
      ridge: 9.85,
      cover: 'slate:#575964',
      wall: 'gault:#c1a881',
      glazing: 'sash',
      roof: 'gable',
      garden: 'open',
      drive: 'front',
      paving: 'gravel',
      rear: [5.26, 7.4, 'gable'],
      homes: [
        ['w178352221', 'L', { edge: 1, paint: '#703e34' }],
        ['w178352222', 'R', { edge: 3, paint: '#27443e' }],
      ],
    },
  ],
} satisfies StreetStudy
