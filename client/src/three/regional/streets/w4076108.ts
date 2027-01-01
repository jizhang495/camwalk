import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Lingholme Close around the eastern spur. Two-storey rows give way
// to three-storey flats, on the EA 1 m ranges at 60b48e4c. The three
// short asphalt paths w885693273, w885693274 and w885693275
// locate their shared doors.
// A 2025 brochure shows two-bedroom flats and common gardens.
// https://fs-02.apex27.co.uk/data_f3d5/listing_74971_0037_78a531b9.pdf
// EPC age bands chiefly cover 1967–75.
// https://checkmypostcode.uk/cb43hw
// Elevations, brick colours, planting, drive widths and number of garage
// bays are estimates. Keep the walkway tight against the eastern flats.
const buff = 'gault:#b89b72'
const tiles = 'concrete:#564e49'
const flats = {
  eaves: 8,
  ridge: 9.1,
  wall: 'brick:#a17156',
  cover: tiles,
  frame: '#eeeae2',
  glazing: 'top',
  trim: '#e0ded4',
  gutter: '#434444',
  canopy: 'none',
  door: '#395358',
  ridges: 'along',
} as const

// The first two six-flat blocks have pairs of balconies either side
// of a single stair screen. On the longer block the extra casements
// sit between the balconies and the dark outer spandrels.
// The January 2017 image and December 2026 listing agree on the first
// frontage, including the recesses at the ends of the balcony runs.
// https://www.rightmove.co.uk/house-prices/details/f072ee32-e0e5-4479-9458-a613e3e1679a
// https://www.rightmove.co.uk/properties/96809103
// https://www.rightmove.co.uk/house-prices/details/da6f6e70-2fce-46c4-a626-31cfb6aabe20
// https://www.rightmove.co.uk/house-prices/details/343e4dea-702c-46f0-9ff9-e25d5146eb16
function balconies(front: 1 | 2): BlockOptions {
  const wider = front === 1
  const back = wider ? 3 : 0
  const ends = wider ? [0, 2] : [1, 3]
  return {
    ...flats,
    front,
    paths: false,
    base: 'gault:#c29f72',
    canopy: 'slab',
    slab: '#d6d4c8',
    rail: 'bars',
    balcony: [1.17],
    head: 2.26,
    finishes: { p: 'board:#523e39', r: 'render:#e9e6db' },
    clad: { [front]: ['prrrrrrrp', 'p.......p'] },
    walls: {
      [front]: [wider ? 'WwB.g.BwW' : 'W.B.g.B.W', 'W.F.D.F.W'],
      [back]: wider ? ['wWWnwWWw'] : ['wWWnWWw'],
      [ends[0]]: ['.s.'],
      [ends[1]]: ['.s.'],
    },
    widths: {
      [front]: wider
        ? [2.97, 2.82, 3.49, 1.57, 2.48, 1.57, 3.49, 2.82, 2.97]
        : [3.31, 1.33, 3.51, 1.49, 2.38, 1.49, 3.51, 1.33, 3.31],
    },
    sizes: {
      W: [wider ? 2.39 : 2.72, 1.29, 3],
      w: [1.17, 1.28, 2],
      F: [3.03, 2.16, 3],
      D: [1.91, 2.24, 2],
      B: [wider ? 3.06 : 2.87, 2.12, 3],
      g: [1.92, 2.22, 3],
    },
  }
}

export default {
  tarmac: true,
  homes: [
    // Both rows face the close. At the northern end the path cuts
    // diagonally across to the wider footway along Warwick Road.
    // The end path crosses the wider verge at the fork of w1443089432.
    {
      type: 'steppedRow',
      crossing: 4.02,
      edge: 2,
      road: 'w4076107',
      depth: 8.3,
      eaves: 5.4,
      ridge: 6.5,
      wall: buff,
      panels: 'board:#dfdbd1',
      cover: tiles,
      porch: 'hood',
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      flatBacks: true,
      homes: [
        ['w162923911', 'L', { paint: '#743c2f', garden: 'beds' }],
        ['w430114050', 'R', { paint: '#474745' }],
        ['w430114082', 'L', { paint: '#34534e', panels: 'board:#6b554a' }],
        ['w430114104', 'R', { crossing: 3.69, paint: '#374550', garden: 'beds' }],
      ],
    },
    {
      type: 'lowSemi',
      edge: 2,
      depth: 7.1,
      eaves: 4.95,
      ridge: 6.4,
      wall: buff,
      panels: 'board:#e2dfd5',
      cover: tiles,
      porch: 'canopy',
      garden: 'beds',
      drive: 'none',
      paving: 'flags',
      plot: 5.7,
      heads: [2.15, 4.52],
      tall: [1.28, 1.12],
      flatBacks: true,
      homes: [
        // The footpath at No. 5 reaches a longer front lean-to, which
        // just leaves the low light at the corner of the original house.
        // https://www.rightmove.co.uk/house-prices/details/24f423d3-9ed9-4a28-bcee-7edcfa3ecb78
        [
          'w162923904',
          'R',
          {
            paint: '#384642',
            garden: 'open',
            door: 2.47,
            doorStyle: 'none',
            porch: 'none',
            wall: 'render:#e2e2db',
            upper: 'render:#e2e2db',
            sides: buff,
            glazing: 'plain',
            lower: [[0.889, 0.74, 1, 2.27, 0.94]],
            upperWindows: [
              [0.24, 1.51, 2, 4.82, 1.04],
              [0.812, 1.71, 2, 4.82, 1.04],
            ],
            patches: [[0.019, 0.214, 0.03, 4.95, buff]],
            add: [
              {
                at: [1.29, 6.41, -1.42, 0],
                wing: {
                  eaves: 2.36,
                  ridge: 3.13,
                  roof: 'lean',
                  wall: 'render:#edeee8',
                  trim: '#e0e0d8',
                  walls: {
                    front: {
                      door: 0.557,
                      lower: [
                        [0.137, 0.69, 1, 2.14, 0.38],
                        [0.778, 0.95, 2, 2.11, 0.89],
                      ],
                    },
                    left: {},
                    right: {},
                  },
                },
              },
            ],
          },
        ],
        ['w430114128', 'L', { paint: '#693a33', porch: 'glazed' }],
        ['w430114137', 'R', { paint: '#424843', garden: 'open' }],
      ],
    },
  ],
  blocks: [
    [
      'w885693278',
      'councilFlats',
      {
        // October 2024, looking across the separate parking lane:
        // https://www.google.com/maps/@?api=1&map_action=pano&pano=1D2oU85xoEcnZgamf8uW0Q&heading=58.72&pitch=-6.30&fov=90
        // Only this frontage fits the right side of that view (19–45°
        // from centre). The pale brick tone is an estimate.
        ...balconies(2),
        wall: 'gault:#c9b58f',
        overhang: 0.18,
        stacks: [
          [7.87, 4.02, 0],
          [14.01, 4.02, 0],
        ],
      },
    ],
    ['w126946556', 'councilFlats', { ...balconies(2), eaves: 8.1 }],
    ['w126946577', 'councilFlats', { ...balconies(1), eaves: 7.75, ridge: 9.3, door: '#675043' }],
    // Service lane w126290057 terminates between two garage rows.
    [
      'w185133381',
      'store',
      { front: 2, wall: buff, garageDoor: '#d6d2c7', walls: { 2: ['GGGGG'] }, cover: 'felt:#5a5856' },
    ],
    [
      'w185133388',
      'store',
      { front: 3, wall: buff, garageDoor: '#697277', walls: { 3: ['GGGGGG'] }, cover: 'felt:#535353' },
    ],
  ],
} satisfies StreetStudy
