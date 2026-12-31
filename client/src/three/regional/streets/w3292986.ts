import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// D06 B774, B776 and B780. Baldock Way south of Cavendish Avenue.
// Cambridgeshire Collection, 1–11 in 1922. The stepped ends, hipped
// returns and shallow hoods are clear. The EA 1 m surface TL4555 still
// shows the lower outer wings and a ridge around eight metres.
// https://capturingcambridge.org/queen-ediths/baldock-way/baldock-way/
// The present joinery, colours and individual garden treatments are
// estimates. Keep the modern street and the drives on each frontage.
const shared: HomeChange = { thrift: true, flatBacks: true, screen: false }
const early: HomeChange = {
  ...shared,
  eaves: 5.4,
  ridge: 8.13,
  roof: 'gable',
  overhang: 0.23,
  wall: 'render:#e4dfd3',
  cover: 'plain:#6b5347',
  crest: '#744e3f',
  frame: '#edeae1',
  gutter: '#323331',
  stack: 'both',
  stackWall: 'brick:#8c5740',
  stackHead: 'corbel',
  stackLong: 1.05,
  stackHigh: 1.12,
  pots: 3,
  side: {
    eaves: 3.05,
    ridge: 5.94,
    roof: 'hip',
    walls: { front: { lower: [[0.5, 1, 2]] } },
  },
  door: 5.85,
  porch: 'hood',
  porchSize: [1.47, 0.68],
  glazing: 'bars',
  lower: [
    [0.413, 1.29, 2],
    [0.84, 1.23, 2],
  ],
  upperWindows: [
    [0.412, 1.14, 2],
    [0.84, 1.1, 2],
  ],
  garden: 'hedge',
  drive: 'front',
  paving: 'gravel',
}

export default {
  // EA TL4555 crown groups on the shared boundary at No. 15,
  // beyond No. 11 and around the corner drive at No. 34.
  limes: [
    [1, 48.79, 7.31, 11.02],
    [2, 29.54, 9, 12.98],
    [2, 115.54, 6.96, 8.17],
    [2, 120.18, 16.41, 15.07],
    [2, 119.06, 21.85, 9.14],
  ],
  homes: [
    {
      type: 'councilPlain',
      ...early,
      edge: 3,
      depth: 6.42,
      homes: [
        ['w177322326', 'L', { main: [2.55, 9.58], paint: '#45594f', leaves: '#446035' }],
        ['w177322322', 'R', { main: [0, 6.95], paint: '#35394b', paving: 'block' }],
      ],
    },
    {
      type: 'councilPlain',
      ...early,
      edge: 5,
      main: [2.9, 10.68],
      depth: 5.72,
      ridge: 8.02,
      rear: [5.12, 7.67, 'gable'],
      wall: 'dash:#d5c5ac',
      door: 6.39,
      paint: '#62483a',
      garden: 'beds',
      homes: [['w177322321', 'L']],
    },
    // East side continued. The 1922 photograph resolves Nos. 7–11.
    // The local archive also groups Nos. 13 and 15 with the earlier
    // houses. Use the EA profile for the higher southern end of No. 15.
    // https://capturingcambridge.org/queen-ediths/baldock-way/1-baldock-way/
    {
      type: 'councilPlain',
      ...early,
      edge: 3,
      main: [0, 7.28],
      depth: 5.96,
      ridge: 8.02,
      wall: 'dash:#d5c5ac',
      garden: 'beds',
      paint: '#3d4f45',
      homes: [['w177322335', 'R']],
    },
    {
      type: 'councilPlain',
      ...early,
      edge: 3,
      depth: 6.24,
      ridge: 7.91,
      wall: 'render:#ded8c7',
      cover: 'plain:#645047',
      door: 5.39,
      homes: [
        ['w172667574', 'L', { main: [2.22, 9.12], paint: '#595d64', paving: 'block' }],
        ['w177322324', 'R', { main: [0, 6.89], paint: '#613c2f', leaves: '#415a34' }],
      ],
    },
    {
      type: 'councilPlain',
      ...early,
      depth: 6.95,
      ridge: 8.18,
      wall: 'dash:#dfd5c1',
      cover: 'concrete:#5d524a',
      door: 5.65,
      homes: [
        [
          'w172919373',
          'L',
          {
            edge: 5,
            main: [2.28, 9.34],
            rear: [2.88, 3.75, 'lean'],
            paint: '#385051',
          },
        ],
        [
          'w177322325',
          'R',
          {
            edge: 3,
            main: [0, 7.22],
            side: {
              eaves: 4.78,
              ridge: 6.92,
              roof: 'hip',
              walls: {
                front: {
                  lower: [[0.5, 1.09, 2]],
                  upper: [[0.5, 0.98, 2]],
                },
              },
            },
            paint: '#4c362e',
            paving: 'block',
          },
        ],
      ],
    },
    // Nos. 4A and 4B. The July 2006 report describes the pair with
    // parking in front, superseding the proposal for a single house.
    // The wing lengths follow the mapped walls and the tile slopes the
    // EA profile. No. 4 next door has a much shallower roof.
    // https://democracy.cambridge.gov.uk/Data/South%20Area%20Committee/20060713/Agenda/Item%208.4%20-%2032%20Cavendish%20Avenue%20CB1%207US%20Queen%20Edith%E2%80%99s.pdf#page=8
    {
      type: 'leanPorch',
      ...shared,
      depth: 9.14,
      eaves: 5.4,
      ridge: 8.9,
      roof: 'gable',
      overhang: 0.18,
      rear: [4.92, 6.78, 'gable'],
      wall: 'gault:#c1a57c',
      cover: 'plain:#604c42',
      trim: '#e3ded5',
      frame: '#eae7de',
      sill: '#8d5641',
      doorStyle: 'panel',
      porch: 'gable',
      garden: 'beds',
      drive: 'front',
      paving: 'block',
      door: 1.33,
      lower: [[0.68, 2.24, 3]],
      upperWindows: [
        [0.218, 1.09, 2],
        [0.68, 1.74, 3],
      ],
      homes: [
        ['w177322333', 'L', { edge: 3, paint: '#39464c' }],
        ['w177322320', 'R', { edge: 1, paint: '#5c3a2b' }],
      ],
    },
    {
      type: 'lowSemi',
      ...shared,
      edge: 1,
      depth: 7.59,
      eaves: 5.37,
      ridge: 7.02,
      roof: 'gable',
      wall: 'brick:#a97c63',
      cover: 'concrete:#574b40',
      stack: 'left',
      stackWall: 'brick:#925538',
      pots: 2,
      porch: 'canopy',
      door: 3.13,
      lower: [
        [0.114, 1.23, 2],
        [0.68, 3.84, 5],
      ],
      upperWindows: [
        [0.133, 1.75, 3],
        [0.37, 1.32, 2],
        [0.71, 2.93, 4],
      ],
      garden: 'hedge',
      drive: 'front',
      paving: 'concrete',
      paint: '#485444',
      homes: [['w172667487', 'L']],
    },
    // The two corner houses face separate parts of Cavendish Avenue.
    // Bidwells' 2026 view of No. 32A shows two narrow upper lights over
    // a white gabled canopy. Keep the broad gravel entrance and hedges.
    // The 2013 view from No. 38 shows a part of the neighbouring roof.
    // https://www.onthemarket.com/details/19554243/
    // https://media.onthemarket.com/properties/1789620/doc_1_3.pdf
    {
      type: 'leanPorch',
      ...shared,
      road: 'w3292985',
      edge: 2,
      depth: 8.96,
      eaves: 5.48,
      ridge: 7.86,
      roof: 'gable',
      wall: 'brick:#a65d3c',
      cover: 'concrete:#5a514c',
      gables: [{ at: 0.43, wide: 3.99, top: 7.33, out: 0.18 }],
      frame: '#efe9df',
      trim: '#edeae2',
      sill: '#91462d',
      band: 'brick:#a95531',
      soldierBand: true,
      bandAt: [2.45],
      bandHigh: 0.2,
      porch: 'gable',
      porchAt: 0.43,
      porchSize: [2.94, 1.33],
      sideLight: true,
      doorStyle: 'panel',
      door: 5.22,
      lower: [
        [0.136, 1.35, 2],
        [0.791, 2.19, 3],
      ],
      upperWindows: [
        [0.136, 1.35, 2],
        [0.354, 0.66, 1],
        [0.509, 0.66, 1],
        [0.791, 2.19, 3],
      ],
      garden: 'hedge',
      flank: 'hedge',
      drive: 'full',
      paving: 'gravel',
      paint: '#e4e0d8',
      homes: [['w172294655', 'L']],
    },
    {
      type: 'detached',
      ...shared,
      road: 'w23911370',
      edge: 2,
      depth: 8.11,
      main: [0, 8.79],
      eaves: 5.27,
      ridge: 7.54,
      roof: 'gable',
      wall: 'gault:#c4a26e',
      cover: 'plain:#6e5448',
      side: { eaves: 2.93, roof: 'flat', walls: { front: { lower: [[0.5, 1.39, 2]] } } },
      stack: 'middle',
      stackWall: 'brick:#854d35',
      pots: 3,
      bay: false,
      porch: 'hood',
      door: 4.28,
      lower: [
        [0.156, 1.86, 3],
        [0.588, 2.17, 3],
      ],
      upperWindows: [
        [0.142, 1.51, 2],
        [0.363, 1.09, 2],
        [0.59, 1.8, 3],
      ],
      garden: 'hedge',
      drive: 'front',
      paving: 'gravel',
      paint: '#585f4e',
      homes: [['w172294725', 'L']],
    },
  ],
} satisfies StreetStudy
