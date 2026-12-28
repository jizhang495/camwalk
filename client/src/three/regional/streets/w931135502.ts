import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The service way runs between two shop gables on Cherry Hinton Road.
// Look north to Cowper Road and south to St Margaret's Square. The
// commercial frontages stop and start. Retain the domestic upper floors
// and leave unconfirmed trades unnamed.
//
// John Sutton, January 2020, https://www.geograph.org.uk/photo/6389640
// Land rear of 239, September 2023, sections 2 and 3. A shop on the
// Cowper Road corner, with a house next to it at No. 241.
// https://docs.planning.org.uk/20230921/179/S16TJ4DXLUX00/46zfqm6c7nj5jq42.pdf#page=5
// Opposite, the report on No. 208 describes the adjoining pitched roofs
// and the one-storey return of No. 210 (January 2023, §§2.2, 8.10).
// https://democracy.cambridge.gov.uk/documents/s61487/22-02936-FUL%20208-208a%20Cherry%20Hinton%20Rd%20Report.pdf
// Business rates entries on both sides, including 210–218 and 235–239
// https://mungo.good-stuff.co.uk/cb17aw and https://mungo.good-stuff.co.uk/cb17da
//
// EA 2022 composite and OSM 16 Dec 2026. Space the narrow terraces from
// their rear returns, giving the two retail corners more room for glazing.
// Exact shop boundaries, wall colours, door sides, wings and plot edges
// are estimates. Keep the north edge of the gardens behind the separate
// asphalt footway w176821643 and the service openings clear.
const road = 'w436110096'
// Cowper Road in John Sutton's 8 January 2022 photograph, looking east.
// https://www.geograph.org.uk/photo/7063913
// Both deep forecourts and the shop window cards are in places/cowperShops.
// The lettering describes goods visible in the photograph. Trades may change.
const cowperBrick = 'gault:#a89b76:#82785f:0.78'
const westShop = {
  garden: 'none',
  lower: [],
  doorStyle: 'none',
  paint: '#e8eae5',
  wall: cowperBrick,
  panes: [1, 1],
  upperLintel: 'gault:#806f56',
} satisfies HomeChange
const street = {
  type: 'lintelRow',
  road,
  footway: 7.1,
  garden: 'wall',
  gardenWall: 'gault:#ac9771',
  outrigger: false,
  wall: 'gault:#b49d76',
  cover: 'slate:#585b63',
  frame: '#ebe8dd',
  pots: 6,
  screen: false,
  flatBacks: true,
} as const
const retail = {
  type: 'shopRow',
  road,
  outrigger: false,
  wall: 'gault:#bca67d',
  cover: 'slate:#5f6164',
  heads: [2.63, 5.08] as [number, number],
  paint: '#31393b',
  garden: 'paved',
  flatBacks: true,
  screen: false,
} as const
export default {
  homes: [
    // North, west of Cowper Road. Five pairs of outrigger rooms. Bring
    // the last two windows down to stall height under a common fascia.
    {
      ...street,
      edge: 21,
      eaves: 5.8,
      ridge: 7.9,
      depth: 7.66,
      rear: [4.86, 6.29, 'gable'],
      upperWindows: [[0.65, 1.17, 1]],
      homes: [
        [
          'w171768719',
          'RLRLRLRLRL',
          {
            at: [3.95, 7.82, 11.67, 15.6, 19.56, 23.44, 27.55, 31.62, 35.58],
            each: {
              0: { paint: '#553933', garden: 'open', coat: 'painted:#e8e2d6' },
              1: { paint: '#334a44', loft: ['light'] },
              2: { paint: '#37485b', garden: 'rail', motif: true },
              3: { paint: '#794437', garden: 'picket', glazing: 'top' },
              4: { paint: '#303d3f', garden: 'privet', loft: ['light'] },
              5: { paint: '#e8e4d3', coat: 'painted:#dbd3c6' },
              6: { paint: '#6a403c', garden: 'open', panes: [2, 1] },
              7: { paint: '#435247', garden: 'open', glazing: 'top' },
              8: {
                ...westShop,
                shop: { paint: '#e8eae5', door: 'right', stall: 0.64 },
              },
              9: {
                ...westShop,
                shop: { paint: '#e8eae5', door: 'none', stall: 0.64, round: 2.84 },
              },
            },
          },
        ],
      ],
    },
    // No. 239 faces Cherry Hinton Road. The exposed Cowper Road gable
    // has a street plate below the sash and no return display.
    {
      ...street,
      edge: 19,
      eaves: 6.4,
      ridge: 8.2,
      depth: 7.39,
      wall: cowperBrick,
      rear: [5.17, 6.55, 'gable'],
      heads: [2.65, 5.44],
      upperLintel: 'gault:#897b5f',
      homes: [
        [
          'w171770879',
          'LRLRLRLRLR',
          {
            at: [5.94, 10.56, 15.01, 19.44, 24.11, 28.66, 33.18, 37.66, 42.11],
            each: {
              0: {
                garden: 'none',
                lower: [],
                doorStyle: 'none',
                paint: '#e8e8df',
                panes: [1, 1],
                sides: 'gault:#baac87:#958562:0.88',
                walls: {
                  left: {
                    upper: [
                      [0.24, 1.08, 1],
                      [0.92, 0.79, 1],
                    ],
                    board: ['COWPER ROAD', 0.89, 1.16, 1.28, '#232628'],
                  },
                },
                shop: {
                  paint: '#ebe8db',
                  fascia: '#b51f19',
                  text: 'GROCERIES',
                  door: 'middle',
                  stall: 0.2,
                  high: 3.18,
                },
              },
              1: { garden: 'open', paint: '#3a473e', loft: ['light'] },
              2: { paint: '#553732', garden: 'picket' },
              3: { paint: '#324351', panes: [2, 1] },
              4: { paint: '#715044', garden: 'privet' },
              5: { paint: '#42483e', glazing: 'top' },
              6: { paint: '#24504e', loft: ['lights'], garden: 'rail' },
              7: { paint: '#26394a', porch: 'round', garden: 'picket' },
              8: { paint: '#632f26', garden: 'open' },
              9: { paint: '#41574d', garden: 'beds', glazing: 'top' },
            },
          },
        ],
      ],
    },
    // Wider plots towards Neville Road with shallower projecting bays.
    {
      ...street,
      type: 'stoneBayRow',
      edge: 3,
      depth: 7.7,
      eaves: 5.8,
      ridge: 7.98,
      bay: { wide: 2.34, out: 0.7 },
      drive: 'front',
      paving: 'block',
      homes: [
        ['w171770876', 'R', { paint: '#45373a', rear: [4.9, 6.25, 'gable'] }],
        ['w171770872', 'L', { paint: '#32514c', garden: 'open', paving: 'gravel' }],
      ],
    },
    {
      ...street,
      type: 'redBayRow',
      edge: 3,
      depth: 8.03,
      eaves: 5.68,
      ridge: 7.85,
      porch: 'round',
      bay: { wide: 2.5 },
      bandAt: [2.89],
      paving: 'tiles',
      homes: [
        ['w171770875', 'L', { paint: '#294153', garden: 'privet' }],
        ['w171770878', 'R', { paint: '#6c3f34', loft: ['light'], drive: 'front', paving: 'block' }],
      ],
    },
    {
      ...street,
      type: 'stoneBayRow',
      edge: 3,
      eaves: 5.6,
      ridge: 7.7,
      roof: 'hip',
      bay: { wide: 2.64, lights: 2 },
      drive: 'side',
      paving: 'gravel',
      homes: [['w171770877', 'L', { paint: '#353d42', garden: 'hedge', coat: 'painted:#e8e1cf' }]],
    },

    // South, from the showroom to the service entrance. Each frontage
    // reads east to west. Step down to the long flat additions at the back.
    {
      ...retail,
      depth: 7.38,
      eaves: 5.8,
      ridge: 7.4,
      homes: [
        [
          'w172294701',
          'RL',
          {
            edge: 1,
            rear: 2.95,
            each: {
              0: { shop: { paint: '#3c4647', door: 'left', stall: 0.43 }, paint: '#5f645c' },
              1: { shop: { paint: '#404d55', door: 'right', stall: 0.26 }, paint: '#313f4b' },
            },
          },
        ],
      ],
    },
    {
      ...retail,
      depth: 7.61,
      eaves: 5.8,
      ridge: 7.7,
      homes: [
        [
          'w172294580',
          'RL',
          {
            edge: 3,
            rear: [3.34, 4.44, 'lean'],
            each: {
              0: { paint: '#303e3d', shop: { paint: '#425849', door: 'left', stall: 0.53, round: 1.55 } },
              1: {
                paint: '#3d3734',
                shop: { paint: '#664039', door: 'middle', stall: 0.49, awning: '#976445' },
              },
            },
          },
        ],
      ],
    },
    // Between the service and St Margaret's Square. Four pairs of rear
    // rooms. A change from domestic bays to plate glass at the west end.
    {
      ...street,
      edge: 15,
      depth: 7.48,
      eaves: 6,
      ridge: 7.7,
      footway: 6.4,
      rear: [4.75, 6.19, 'gable'],
      upperWindows: [[0.67, 1.2, 1]],
      wall: 'gault:#b69c75',
      heads: [2.53, 5.19],
      homes: [
        [
          'w171778705',
          'LRLRLRLR',
          {
            at: [4.18, 8.32, 12.57, 16.77, 21, 25.2, 29.4],
            each: {
              0: { paint: '#2e443c', garden: 'open' },
              1: { paint: '#345267', panes: [2, 1] },
              2: { paint: '#6a352d', garden: 'rail', loft: ['light'] },
              3: { paint: '#454c40', garden: 'wall', coat: 'painted:#eee8db' },
              4: { paint: '#26484d', garden: 'open' },
              5: { paint: '#493639', garden: 'open', glazing: 'top' },
              6: { garden: 'paved', lower: [], shop: { paint: '#414954', door: 'middle', stall: 0.4 } },
              7: {
                garden: 'paved',
                lower: [],
                shop: { paint: '#494e46', door: 'left', round: 2.1, stall: 0.34 },
              },
            },
          },
        ],
      ],
    },
    // Across the entrance, unusually deep rooms on the east end and
    // beside the square. Lower the roof over the far ends of those wings.
    {
      ...street,
      type: 'bandedRow',
      edge: 21,
      eaves: 5.5,
      ridge: 8.2,
      depth: 7.95,
      footway: 6.4,
      rear: [
        [5.15, [4.7, 6.12, 'gable']],
        [22, 2.87],
      ],
      upperWindows: [
        [0.23, 0.78, 1],
        [0.67, 1.15, 1],
      ],
      homes: [
        [
          'w171778356',
          'RLRLRLRL',
          {
            at: [4.95, 9.62, 14.3, 19.16, 23.82, 28.73, 33.62],
            each: {
              0: { paint: '#57383b', loft: ['light'], garden: 'open' },
              1: { paint: '#394f40', garden: 'privet', paving: 'tiles' },
              2: { paint: '#2a4851', garden: 'wall', porch: 'round' },
              3: { paint: '#683d31', garden: 'hedge', drive: 'front' },
              4: { paint: '#465047', garden: 'open', glazing: 'top' },
              5: { paint: '#3c4957', garden: 'picket', coat: 'painted:#e4ddcd' },
              6: { paint: '#4e4039', loft: ['light'], garden: 'wall' },
              7: { paint: '#453435', garden: 'open', panes: [2, 1] },
            },
          },
        ],
      ],
    },
    // The western half of the high pair and the isolated end have no
    // height sample. Match the ridge next door and the lower row beyond.
    {
      ...street,
      type: 'tallBayRow',
      edge: 3,
      depth: 7.83,
      eaves: 6.6,
      ridge: 8.7,
      footway: 6.4,
      bay: { wide: 2.33, top: 'hip' },
      heads: [2.76, 5.65],
      tall: [1.76, 1.63],
      porch: 'round',
      lintel: 'brick:#9a5945',
      rear: [5.1, 6.45, 'gable'],
      homes: [
        ['w171778357', 'L', { paint: '#344750', garden: 'privet', paving: 'tiles' }],
        ['w171778361', 'R', { paint: '#603936', drive: 'front', paving: 'gravel' }],
      ],
    },
    {
      ...street,
      type: 'stoneBayRow',
      edge: 1,
      depth: 8.08,
      eaves: 5.85,
      ridge: 8.15,
      footway: 6.4,
      rear: [
        [3.71, [4.72, 6.24, 'gable']],
        [3.2, 2.75],
      ],
      homes: [['w171778367', 'R', { paint: '#395046', garden: 'open', drive: 'front', paving: 'block' }]],
    },
  ],
} satisfies StreetStudy
