import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Pearce Close, off Gough Way, and the low house in the gardens behind it.
//
// Measured: eaves, ridges and their direction, wings and garages, from the Environment
// Agency 1 m height survey flown on 11 December 2019. The new house at the head is younger.
//
// Seen in photographs:
// - w1343551593, Goose Architects, 2024–25. The new house occupies part of
//   the garden of No. 6, as recorded by Greater Cambridge under C/04715/20.
//   Heights estimated from the photographs. The local painter uses this
//   plan for the footprint, porch, carport and boundary walls.
//   https://www.cambridge2000.com/cambridge2000/html/2025/P62310668o.html
//   https://www.greatercambridgeplanning.org/media/lfcornfk/greater-cambridge-housing-trajectory-and-housing-land-supply-report-2025.pdf#page=450
// - w176178445 beside it: the red brick side gable, pale windows and a dark
//   tiled roof are clear in the Bidwells views from the street and garden.
//   https://www.onthemarket.com/details/17123497/
// - w192968146 and its neighbour w176178453, dated 1983: red brick below black and white boards,
//   red-brown pantiles and small tiled porches. https://www.rightmove.co.uk/properties/149966465
//   No. 1's covered side gate, borders, blue door and the white door next
//   door are on the cover of https://www.onthemarket.com/details/15174924/
//
// Estimates: w176178436, w176178451 and w175888453, all backs, the garage doors and the gardens.
const buff = 'gault:#b09c7c'
const brick = 'brick:#9c6852'
const hung = 'tile:#5b4138'
const white = '#e6e4dc'
const tiles = 'concrete:#6b5a4c'
const pantiles = 'pantile:#8a604c'
const cedar = 'plank:#a9703f'
const black = '#2b2e31'
const sixties: HomeChange = {
  wall: buff,
  cover: tiles,
  crest: '#63544a',
  trim: '#e8e6de',
  gutter: '#dedcd5',
  thrift: true,
  flatBacks: true,
  doorStyle: 'half',
  porch: 'canopy',
  hood: '#e8e6de',
  garden: 'open',
  drive: 'garage',
  paving: 'tarmac',
  bins: false,
}

export default {
  // Two lamps in the view west from No. 5. The nearer one stands across
  // the separate path by the hedge. Heights and offsets are estimates.
  // https://media.onthemarket.com/properties/17123497/1600933156/image-10-1024x1024.jpg
  posts: [
    [0, 1, 13.15, 'lamp', 0.31, 6.17],
    [0, 1, 19.42, 'lamp', 3.86, 5.27],
  ],
  homes: [
    // South side, from the west, then down the gravel drive.
    {
      type: 'lowSemi',
      ...sixties,
      homes: [
        [
          'w176178436',
          'L',
          {
            edge: 3,
            main: [0, 10.4],
            eaves: 4.9,
            ridge: 6.7,
            depth: 7.3,
            front: { eaves: 2.4, ridge: 4, roof: 'gable', garage: true, paint: white },
            lower: [[0.52, 2.1, 3]],
            upperWindows: [
              [0.15, 1.2, 2],
              [0.44, 2.1, 3],
              [0.74, 0.8, 1],
            ],
            patches: [[0.3, 4.6, 2.6, 4.75, hung]],
          },
        ],
        [
          'w176178445',
          'L',
          {
            edge: 6,
            eaves: 4.8,
            ridge: 6.6,
            depth: 6.7,
            wall: brick,
            frame: '#cdd0ad',
            walls: { left: {} },
            trim: '#4a3a32',
            gutter: '#2f2b29',
            side: false,
            drive: 'none',
            plot: 2.4,
            paving: 'gravel',
            // The old outline includes the north end of the wing in
            // what is now the lawn of No. 5. Keep only the gabled part
            // against the house. The front setback is estimated.
            setBack: 0.24,
            fill: true,
            main: [0, 10.918],
            rear: false,
            add: [
              {
                at: [-3.06, 0, 1.37, 8.32],
                wing: {
                  eaves: 2.413,
                  ridge: 4.095,
                  roof: 'gable',
                  walls: { left: {}, front: { lower: [[0.434, 1.51, 3, 2.224, 1.192]] }, rear: {} },
                },
              },
            ],
          },
        ],
        [
          'w176178451',
          'L',
          {
            edge: 3,
            main: [-8.65, 5],
            eaves: 4.9,
            ridge: 6.7,
            depth: 7,
            roof: ['gable', 'hip'],
            // The gravel of the shared drive runs up to the door.
            garden: 'none',
            drive: 'none',
            front: { eaves: 2.75, garage: true, paint: white },
            door: 1,
            lower: [[0.64, 1.8, 3]],
            upperWindows: [
              [-1.25, 1.8, 3],
              [-0.5, 1.2, 2],
              [0.1, 1.2, 2],
              [0.64, 1.8, 3],
            ],
          },
        ],
        // One sloping roof along the garden and a flat part across its end.
        [
          'w175888453',
          'L',
          {
            edge: 0,
            main: [-5.6, 13.4],
            mono: 'rear',
            eaves: 3,
            ridge: 4.8,
            depth: 5.15,
            floors: 1,
            front: 3.5,
            side: 3,
            door: 0.9,
            lower: [
              [0.5, 2.4, 3],
              [0.7, 2.4, 3],
              [0.89, 2.4, 3],
            ],
            upperWindows: [],
            road: 'w55216748',
            garden: 'none',
            drive: 'none',
          },
        ],
      ],
    },
    // The pair of 1983 across the head.
    {
      type: 'lowSemi',
      ...sixties,
      eaves: 5,
      ridge: 7.2,
      depth: 7.3,
      wall: 'brick:#a3604a',
      cover: pantiles,
      crest: '#7d5746',
      trim: black,
      gutter: black,
      porch: 'lean',
      hood: pantiles,
      doorStyle: 'panel',
      drive: 'front',
      paving: 'block',
      homes: [
        [
          'w192968146',
          'L',
          {
            edge: 3,
            plot: 4.5,
            upper: 'board:#36383c',
            paint: '#2c4366',
            door: 1.991,
            porchSize: [1.797, 0.726],
            split: 2.242,
            thrift: false,
            walls: { left: {} },
            frame: '#f1eadc',
            paving: 'flags',
            lower: [
              [0.5, 1.8, 3],
              [0.84, 0.7, 1],
            ],
            upperWindows: [
              [0.202, 1.287, 2, 4.674, 1.156],
              [0.559, 0.55, 1, 4.651, 1.231],
              [0.84, 1.2, 2, 4.672, 1.187],
            ],
            stack: 'far',
            pots: 2,
            add: [
              {
                at: [-2.7, 0, 0.7, 5.6],
                wing: {
                  eaves: 2.321,
                  ridge: 2.617,
                  roof: 'lean',
                  wall: 'board:#36383c',
                  walls: { front: {}, left: {} },
                },
              },
            ],
          },
        ],
        [
          'w176178453',
          'L',
          {
            edge: [7, 3],
            plot: 4.6,
            main: [0, 6.95],
            ridges: 'each',
            depth: 10.3,
            upper: 'board:#e8e6de',
            paint: '#e8e8df',
            // The white door and its sidelight face across the planted
            // garden, on the flank which projects ahead of No. 1.
            // pearceClose paints that entrance. Keep the path beside
            // the corner and leave the street-facing wall blank.
            doorStyle: 'none',
            door: -0.694,
            porch: 'none',
            drive: 'none',
            paving: 'flags',
            walls: { left: {} },
            side: false,
            lower: [],
            upperWindows: [
              [0.3, 1.1, 2],
              [0.7, 1.1, 2],
            ],
            front: {
              eaves: 2.3,
              ridge: 4,
              roof: 'gable',
              walls: { left: { lower: [[0.5, 2.3, 0]] }, front: {}, right: {} },
              paint: white,
            },
          },
        ],
      ],
    },
    // The new house. Its outline includes the carport on the north.
    {
      type: 'lowSemi',
      ...sixties,
      wall: 'gault:#c3a97c',
      cover: 'plain:#a4553c',
      crest: '#9c5039',
      trim: black,
      gutter: black,
      frame: black,
      homes: [
        [
          'w1343551593',
          'L',
          {
            edge: 2,
            main: [3.3, 11.9],
            eaves: 5.4,
            ridge: 8.4,
            ridgeAt: 3.2,
            rearEaves: 6,
            depth: 8.4,
            plot: 1.1,
            setBack: 0.125,
            fill: true,
            door: 5.578,
            paving: 'flags',
            gardenWall: 'painted:#d7bf9b',
            doorStyle: 'plank',
            paint: black,
            porch: 'none',
            side: false,
            lower: [[0.84, 2.7, 4, 2.78, 0.32]],
            upperWindows: [
              [0.395, 1, 2],
              [0.55, 1, 2],
              [0.76, 1, 2],
              [0.92, 1, 2],
            ],
            patches: [
              [0.41, 1.15, 0.05, 2.4, cedar],
              [0.598, 1.15, 0.05, 2.4, cedar],
              [0.84, 2.75, 0.05, 2.4, cedar],
            ],
            walls: {
              right: {
                lower: [
                  [0.3, 3.2, 4, 2.4, 2.3],
                  [0.76, 2.6, 3, 2.4, 2.3],
                ],
                upper: [
                  [0.14, 1, 2],
                  [0.38, 1, 1, 5, 2.1],
                  [0.66, 1, 1, 5, 2.1],
                  [0.88, 1, 2],
                ],
                gable: [[0.42, 1.7, 3, 7.35, 0.45]],
              },
            },
            stack: 'far',
            pots: 1,
            loft: ['solar'],
            drive: 'none',
            add: [
              { at: [0.2, 3.3, 1.4, 6.6], wing: { eaves: 2.6, open: 2.35, posts: true } },
              // Timber cupboard and compressor behind the pergola.
              { at: [0.358, 1.141, 4.817, 6.472], wing: 1.873 },
              { at: [1.194, 2.111, 5.853, 6.472], wing: 1.151 },
            ],
            fences: [
              ['wall', [0.226, 1.39], [0.226, 6.57], 1.872, '#cdba97'],
              ['wall', [0.159, 6.57], [3.31, 6.57], 2.429, '#cdba97'],
              ['wall', [11.89, 0.9], [13.847, 0.9], 2.142, '#cdba97'],
              ['fence', [13.847, 0.9], [15.014, 0.9], 1.946, black],
              ['wall', [15.014, 0.9], [16.176, 0.9], 2.142, '#cdba97'],
              ['fence', [16.176, 0.9], [15.947, 9.24], 1.8, '#a9703f'],
              ['fence', [15.947, 9.24], [8, 9], 1.8, '#a9703f'],
              ['fence', [8, 9], [8, 8.39], 1.8, '#a9703f'],
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    // Two rows of garages with a concrete yard between them.
    [
      'w176193795',
      'store',
      { front: 0, eaves: 2.35, wall: brick, walls: { 0: ['GGGGGG'] }, trim: '#e8e6de', garageDoor: white },
    ],
    [
      'w176193838',
      'store',
      { front: 2, eaves: 2.35, wall: brick, walls: { 2: ['GGGGGG'] }, trim: '#e8e6de', garageDoor: '#6f8794' },
    ],
  ],
} satisfies StreetStudy
