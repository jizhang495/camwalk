import type { StreetStudy } from '../streetStudies'

// Further down the same south-west side of Huntingdon Road, at the turn
// opposite the service drive. There is no owned road in w10n13. Reference
// the surveyed asphalt walk (w141699667) to end each drive at its true edge.
// OSM, 16 Dec 2026. EA 2022 composite, local flight unknown. The detached
// interwar houses and garden plots follow the character study, pp. 18–20.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-180/HUNTINGDON%20SAS.pdf
// Front doors, casements, roof shape, planting and finishes are inferred.
// w161654421 has no height fit. Its neighbours bracket the chosen ridge.
// The two Hughes houses between the first two entries are in places/kapitza.
export default {
  homes: [
    {
      type: 'detached',
      road: 'w141699667',
      footway: 1.85,
      crossing: 1,
      bay: false,
      screen: false,
      flatBacks: true,
      drive: 'front',
      homes: [
        [
          'w161654386',
          'C',
          {
            edge: 3,
            eaves: 5.9,
            ridge: 8.4,
            depth: 10.05,
            rear: [2.75, 3.58, 'lean'],
            wall: 'brick:#a4765a',
            cover: 'plain:#694833',
            stack: 'both',
            stackIn: 2.85,
            pots: 3,
            lower: [
              [0.185, 2.52, 3],
              [0.815, 2.52, 3],
            ],
            upperWindows: [
              [0.185, 2.1, 3],
              [0.5, 1.32, 2],
              [0.815, 2.1, 3],
            ],
            gables: [{ wide: 3.3, top: 7.9, window: [1.21, 2, 0.85], wall: 'render:#eadfcc' }],
            doorStyle: 'stained',
            paint: '#5b4131',
            paving: 'gravel',
            garden: 'beds',
          },
        ],
        [
          'w161654421',
          'C',
          {
            edge: 1,
            eaves: 5.85,
            ridge: 8.22,
            depth: 12.05,
            wall: 'render:#dfd6c8',
            plinth: 'brick:#865640',
            cover: 'plain:#7d4b39',
            stack: 'middle',
            pots: 4,
            porch: 'hood',
            lower: [
              [0.14, 2.1, 3],
              [0.33, 1.1, 2],
              [0.76, 2.88, 4],
            ],
            upperWindows: [
              [0.14, 2.1, 3],
              [0.33, 1.1, 2],
              [0.53, 1.22, 2],
              [0.76, 2.36, 3],
            ],
            glazing: 'plain',
            frame: '#e6eadf',
            doorStyle: 'panel',
            paint: '#315044',
            paving: 'block',
            garden: 'open',
          },
        ],
        [
          'w161654428',
          'C',
          {
            edge: 1,
            eaves: 6.4,
            ridge: 7.9,
            depth: 13.85,
            crown: 4.65,
            wall: 'gault:#c5a579',
            cover: 'concrete:#60544e',
            stack: 'none',
            porch: 'cheeks',
            doorStyle: 'tall',
            paint: '#3b464b',
            tall: [1.6, 1.52],
            heads: [2.65, 5.64],
            lower: [
              [0.15, 2.67, 4],
              [0.83, 2.58, 4],
            ],
            upperWindows: [
              [0.15, 2.67, 4],
              [0.5, 1.71, 2],
              [0.83, 2.58, 4],
            ],
            panels: 'tile:#805b47',
            frame: '#f2eae0',
            paving: 'tarmac',
            garden: 'hedge',
          },
        ],
        [
          'w161654450',
          'C',
          {
            edge: 3,
            depth: 15.63,
            eaves: 5.3,
            ridge: 8,
            roof: 'hip',
            rear: [3.1, 4.56, 'gable'],
            wall: 'brick:#a26f55',
            upper: 'dash:#e9dec5',
            cover: 'plain:#734e43',
            stack: 'far',
            stackIn: 3.5,
            pots: 3,
            porch: 'arch',
            paint: '#5b3e34',
            lower: [
              [0.13, 2.44, 3],
              [0.31, 1.22, 2],
              [0.75, 2.85, 4],
            ],
            upperWindows: [
              [0.13, 2.28, 3],
              [0.31, 1.22, 2],
              [0.5, 1.1, 2],
              [0.75, 2.4, 3],
            ],
            glazing: 'top',
            paving: 'gravel',
            garden: 'beds',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
