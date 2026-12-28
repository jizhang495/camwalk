import type { HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Angus Close, south of the former depot. Cambridge City Council 11/1295/FUL
// §1.3 describes late 1980s / early 1990s two-storey houses facing both roads.
// https://democracy.cambridge.gov.uk/documents/s20041/111295FUL%20-%20Committee%20Report.pdf
// OSM at b4224293 for the returns and orientations, Environment Agency 1 m
// composite (2022) for the local heights. The small pair shares the mean of
// its two ridge fits.
//
// Looking in from Devonshire Road, N Chadwick, Geograph, CC BY-SA 2.0.
// 16 Feb 2019, buff stretchers and red soldiers on both end walls
// https://www.geograph.org.uk/photo/6538112
// 17 Feb 2019, continuous tarmac footways and lean-to roofs past the bend
// https://www.geograph.org.uk/photo/6559268
// 1 Dec 2019, name board on the left, stacked casements on the right
// https://www.geograph.org.uk/photo/6774855
// Estimate the street section from the gap between the returns. Tints,
// band height, porch dimensions, windows, divisions of the short terrace,
// planting and the continuation round onto Devonshire Road are estimates.
const masonry = {
  wall: 'brick:#bf9e75:#93816a:0.82',
  band: 'brick:#975946:#8d7059:0.75',
  soldierBand: true,
  bandHigh: 0.225,
  bandAt: [3.675],
} satisfies HomeOptions
const navy = '#29394c'
export default {
  footway: 1.05,
  tarmac: true,
  homes: [
    {
      type: 'leanPorch',
      road: 'w3217814',
      edge: 2,
      depth: 7.96,
      eaves: 5.2,
      ridge: 8.25,
      ...masonry,
      bandAt: [3.6],
      drive: 'none',
      garden: 'open',
      paving: 'flags',
      homes: [
        ['w134667534', 'R', { paint: '#603735' }],
        [
          'w134667519',
          'L',
          { paint: navy, walls: { right: { board: ['ANGUS CLOSE', 0.13, 1.42, 1.25, '#2c3540'] } } },
        ],
        [
          'w134667524',
          'RLL',
          {
            depth: 7.38,
            eaves: 6.1,
            ridge: 7.9,
            bandAt: [3.75],
            heads: [2.44, 5.15],
            each: {
              0: {
                paint: '#35574b',
                bins: false,
                glazing: 'top',
                walls: { left: { lower: [[0.5, 0.65]], upper: [[0.5, 0.65]] } },
              },
              1: { paint: navy, garden: 'beds' },
              2: { paint: '#743c34' },
            },
          },
        ],
      ],
    },
    {
      type: 'leanPorch',
      edge: 1,
      eaves: 5.9,
      ridge: 8,
      depth: 9.85,
      ...masonry,
      glazing: 'top',
      heads: [2.38, 5.09],
      lower: [[0.68, 1.85, 3]],
      upperWindows: [
        [0.22, 1.02, 2],
        [0.68, 1.68, 3],
      ],
      garden: 'open',
      drive: 'front',
      paving: 'block',
      homes: [
        [
          'w134667518',
          'R',
          {
            depth: 8.93,
            eaves: 6.2,
            ridge: 8.2,
            paint: navy,
            porchSize: [5.2, 1.07],
            porchAt: 0.37,
            footway: 4.65,
            garden: 'beds',
            drive: 'none',
          },
        ],
        ['w134667535', 'R', { paint: '#6b3735' }],
        [
          'w134667517',
          'L',
          { paint: '#315549', frame: '#e9e8e0', loft: ['light'], garden: 'paved', drive: 'none' },
        ],
      ],
    },
  ],
} satisfies StreetStudy
