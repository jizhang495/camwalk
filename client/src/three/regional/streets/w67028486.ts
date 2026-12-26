import type { StreetStudy } from '../streetStudies'

// Bunkers Hill, the two detached houses after the crossing and the pair
// and single house opposite the short return. The last three front edges
// are on a common line 26.0–26.3 m from the axis of the return. Keep the
// corner clear for the cycleway w514528659.
// OSM at b4224293 gives the gables and two floors for all three. Regional
// EA 1 m composite ranges used throughout, averaging the eaves and ridge
// of the pair. EPC age bands here include 1950s–60s and 1980s housing.
// https://www.streetlist.co.uk/cb/cb3/cb3-0/bunkers-hill (checked 26 Dec 2026)
// https://www.girton-cambs.org.uk/wp-content/uploads/2025/06/Girton-Active-Travel-Report-Current.pdf#page=23
// The Girton active travel report (2025) describes the Eddington cycle link.
// Front door positions, finishes, wings, boundaries and drives are estimated.
// The two low ridges farther up the hill do not establish a roof direction.

export default {
  homes: [
    {
      type: 'lowSemi',
      edge: 8,
      road: 'w67028487',
      eaves: 5.6,
      ridge: 6.5,
      depth: 7,
      wall: 'brick:#a47453',
      panels: 'board:#564e44',
      frame: '#f3efdf',
      trim: '#645345',
      gutter: '#4f443c',
      cover: 'concrete:#645d55',
      glazing: 'plain',
      porch: 'hood',
      doorStyle: 'half',
      stack: 'none',
      lower: [
        [0.17, 2.82, 4],
        [0.31, 0.88, 1],
        [0.76, 3.22, 4],
      ],
      upperWindows: [
        [0.16, 2.35, 3],
        [0.36, 1.15, 2],
        [0.61, 1.86, 3],
        [0.84, 2.34, 3],
      ],
      // A step in the frontage and a deeper return at the road end.
      front: [5.55, 5.94, 'lean'],
      side: [5.52, 6.36, 'gable'],
      rear: [3, 3.65, 'lean'],
      garden: 'beds',
      drive: 'front',
      paving: 'gravel',
      homes: [['w171764957', 'C', { paint: '#324a4d' }]],
    },
    {
      type: 'lowSemi',
      edge: 11,
      eaves: 5.6,
      ridge: 6.6,
      depth: 13.7,
      ridges: 'across',
      wall: 'brick:#ad8864',
      panels: 'board:#dcd5c5',
      cover: 'concrete:#554e48',
      frame: '#ece9dc',
      stack: 'none',
      lower: [[0.66, 3.02, 4]],
      upperWindows: [
        [0.21, 1.5, 2],
        [0.69, 2.52, 3],
      ],
      // Set the cross wing behind the long flank looking back up the hill.
      rear: [
        [5.7, [5.4, 6.4, 'cross']],
        [6, [2.8, 3.42, 'gable']],
      ],
      walls: {
        right: {
          lower: [
            [0.18, 1.88, 3],
            [0.49, 1.43, 2],
            [0.82, 2.44, 3],
          ],
          upper: [
            [0.2, 1.58, 2],
            [0.5, 1.16, 2],
            [0.82, 1.58, 2],
          ],
        },
      },
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      homes: [['w171764984', 'L', { paint: '#46362e' }]],
    },
    {
      type: 'buffHouse',
      edge: 1,
      // The cycleway is the nearest Bunkers Hill segment to these
      // buildings, but the gardens end at the wider residential return.
      footway: 4.78,
      crossing: 4.42,
      depth: 8.1,
      eaves: 5.7,
      ridge: 7.45,
      roof: 'gable',
      wall: 'brick:#b89771',
      band: 'brick:#976b51',
      cover: 'concrete:#6c5a50',
      trim: '#705744',
      frame: '#e8e3d9',
      stack: 'none',
      porch: 'lean',
      doorStyle: 'half',
      lower: [[0.66, 2.56, 3]],
      upperWindows: [
        [0.22, 1.33, 2],
        [0.69, 2.14, 3],
      ],
      garden: 'open',
      drive: 'front',
      paving: 'concrete',
      homes: [
        ['w171764955', 'L', { paint: '#3c4c45' }],
        ['w204825033', 'R', { paint: '#704a38', paving: 'block' }],
        [
          'w171764970',
          'C',
          {
            eaves: 5.9,
            ridge: 7.5,
            depth: 7.7,
            wall: 'brick:#b08b62',
            paint: '#3a4549',
            porch: 'gable',
            lower: [
              [0.19, 1.95, 3],
              [0.81, 1.98, 3],
            ],
            upperWindows: [
              [0.19, 1.95, 3],
              [0.5, 0.83, 1],
              [0.81, 1.98, 3],
            ],
            garden: 'beds',
            paving: 'gravel',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
