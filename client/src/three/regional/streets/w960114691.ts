import type { StreetStudy } from '../streetStudies'

// Entrance to the court at the former No. 20 St Margaret's Square.
// Approved scheme for twelve flats (C/01/1177/FP), under construction
// by September 2002. The profile in the 2022 EA composite suggests
// accommodation under the roof. Dormer count, bands, stairs and window
// positions are inferred. See also the cottages on the inner service way.
// https://democracy.cambridge.gov.uk/Data/Planning/20020911/Agenda/C020838FP%2020%20St%20Margarets%20Square%2C%20Cambridge.pdf#page=1
export default {
  blocks: [
    [
      'w172294566',
      'courtFlats',
      {
        front: 2,
        floors: 2,
        eaves: 6.5,
        ridge: 9,
        roof: 'gable',
        cover: 'concrete:#62564e',
        wall: 'gault:#c3a978',
        trim: '#ebe8dd',
        door: '#34484c',
        frame: '#eeece0',
        canopy: 'gable',
        bands: [
          [3.1, 0.21, 'brick:#9c5b42'],
          [6, 0.15, 'brick:#a6654b'],
        ],
        dormers: [5.95, 1.28, 1.16],
        // Service way w960114690 in the 16 December 2026 extract passes
        // through the short south wing, centred on edge 0 and exiting at 6.
        // Keep the drive open. Width and height of the arch are estimated.
        sizes: { T: [3.8, 2.76, 0] },
        arch: true,
        walls: {
          0: ['W', 'T'],
          1: ['s.w', 's.w'],
          2: ['WwIwwWw', 'WwDwwWw'],
          3: ['ww', 'ws'],
          5: ['ns', 'ws'],
          6: ['wWwwgWww', 'wWwwgWw.'],
          7: ['ws', 'w.'],
        },
      },
    ],
  ],
  homes: [
    // Opposite the entry to the court. This first pair looks west
    // across St Margaret's Square, close to the road. The low ridge on
    // the northern house guides the unmeasured southern half. Where
    // each wing turns in towards the other, step down to an annexe.
    {
      type: 'paleSemi',
      road: 'w4235905',
      edge: 4,
      eaves: 5.6,
      ridge: 7,
      depth: 6.63,
      wall: 'brick:#9c6248',
      upper: 'dash:#e0d2b9',
      cover: 'plain:#654d42',
      garden: 'open',
      drive: 'front',
      paving: 'block',
      screen: false,
      flatBacks: true,
      doorStyle: 'stained',
      porch: 'recess',
      stack: 'far',
      pots: 3,
      homes: [
        ['w172294631', 'L', { paint: '#39485a', rear: [4.8, 5.95, 'gable'], side: [3.2, 4.14, 'lean'] }],
        [
          'w172294610',
          'R',
          { paint: '#734332', paving: 'gravel', rear: [3.1, 4.29, 'gable'], side: [3.2, 4.14, 'lean'] },
        ],
      ],
    },
  ],
} satisfies StreetStudy
