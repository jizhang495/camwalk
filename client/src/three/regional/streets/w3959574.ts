import type { StreetStudy } from '../streetStudies'

// Great Eastern Street, the straight run north of the bend. Cambridge City
// Council, Romsey Town Conservation Area Appraisal, pp. 16–18, identifies the
// early railway terraces, gault fronts, moulded two-panel doors and fanlights.
// https://democracy.cambridge.gov.uk/documents/s4071/Romsey%20Town%20CAA.pdf#page=17
// See also the 2016 consultation on No. 1, 16/0990/FUL, for the buff brick,
// white rendered end and sash windows. No house numbers inferred here.
// OpenStreetMap outlines and EA 1 m roof fits at 774e0cc2a. Match the two
// different roof lines across the street, carrying them over missing samples.
// Door handing, joinery colours, coats, chimney pairs and kitchen wings are
// estimates. No raised front boundaries on these pavement plots.

export default {
  homes: [
    {
      // Railway side, about 4.08 m per front. Keep the access below 801
      // clear on both sides, including beside the backs of 802 and 800.
      type: 'plainRow',
      edge: 0,
      eaves: 6.2,
      ridge: 8.15,
      heads: [2.65, 5.63],
      tall: [1.78, 1.57],
      lower: [[0.69, 1.16, 1]],
      upperWindows: [[0.61, 1.12, 1]],
      panes: [2, 1],
      doorStyle: 'long',
      wall: 'gault:#b6a27c',
      lintel: 'gault:#c4ae84',
      stackWall: 'gault:#998567',
      cover: 'slate:#64666b',
      scraper: true,
      outrigger: { two: 2.5, one: 1.8, wide: 2.32 },
      homes: [
        ['w842260804', 'R', { paint: '#385252', sides: 'render:#e2dcca', outrigger: { one: 3.6 } }],
        ['w842260803', 'L', { paint: '#6b3534', panes: [1, 1] }],
        ['w842260802', 'R', { paint: '#36465c', outrigger: false }],
        ['w842260800', 'L', { paint: '#282c2d', outrigger: false }],
        ['w842260799', 'R', { paint: '#53746c', lintel: 'render:#e6e2d7' }],
        ['w842260798', 'L', { paint: '#a54f38', doorStyle: 'panel' }],
        ['w842260797', 'R', { paint: '#345265', coat: 'painted:#e6e1d0', panes: [1, 1] }],
        ['w842260796', 'L', { paint: '#773d34', outrigger: { two: 3.7, one: 1.8 } }],
        ['w842260795', 'R', { paint: '#28383a', loft: ['light'] }],
        ['w842260794', 'L', { paint: '#728888', frame: '#d6d5c8' }],
        ['w842260793', 'R', { paint: '#7b3435', scraper: false, doorStyle: 'half' }],
        ['w842260792', 'L', { paint: '#395345', wall: 'gault:#aa9876' }],
        ['w842260791', 'R', { paint: '#d2b581', outrigger: { one: 4.2, lowRoof: 'flat' } }],
        ['w842260790', 'L', { paint: '#222c34', lintel: 'render:#ede8da' }],
        ['w842260789', 'R', { paint: '#506577', panes: [1, 1] }],
        ['w842260788', 'L', { paint: '#874a3e', coat: 'painted:#e7e0c8' }],
        ['w842260787', 'R', { paint: '#486b5a', outrigger: { two: 2.4, one: 3.6 } }],
        ['w842260786', 'L', { paint: '#40505e', cover: 'slate:#545960' }],
        ['w842260785', 'R', { paint: '#6b342d', doorStyle: 'panel', scraper: false }],
        ['w842260784', 'L', { paint: '#778e92', frame: '#e6e0d5' }],
        ['w842260783', 'R', { paint: '#234f51', wall: 'gault:#ac9976' }],
        ['w842260782', 'L', { paint: '#373936', loft: ['light'], panes: [1, 1] }],
        ['w842260781', 'R', { paint: '#923f39', outrigger: { one: 3.9 } }],
        ['w842260780', 'L', { paint: '#375168', sill: '#c7c3b7' }],
        ['w842260779', 'R', { paint: '#395048', doorStyle: 'half', scraper: false }],
        ['w842260778', 'L', { paint: '#8a684a', coat: 'render:#e7dfcd' }],
        ['w842260777', 'R', { paint: '#374f62', outrigger: { two: 3.3, one: 2.3 } }],
        ['w842260776', 'L', { paint: '#753f3f', lintel: 'render:#ebe3d6' }],
        ['w842260775', 'R', { paint: '#263737', panes: [1, 1], outrigger: { one: 3.1 } }],
      ],
    },
    {
      // Opposite row from the return southwards. The average depth here
      // drops to 7.35 m and the first floor sashes sit considerably lower.
      type: 'plainRow',
      edge: 2,
      eaves: 5.3,
      ridge: 7.7,
      heads: [2.42, 4.82],
      tall: [1.53, 1.41],
      lower: [[0.69, 1.08, 1]],
      upperWindows: [[0.6, 1.05, 1]],
      doorStyle: 'long',
      panes: [2, 1],
      scraper: true,
      wall: 'gault:#bca984',
      lintel: 'gault:#cdb78d',
      cover: 'slate:#62666a',
      stackHigh: 1.18,
      outrigger: { two: 2.8, one: 2.2, wide: 2.23 },
      homes: [
        ['w842260770', 'L', { paint: '#37465c', outrigger: false }],
        ['w842260758', 'R', { paint: '#20483f', wall: 'gault:#ae9d80' }],
        ['w842260757', 'L', { paint: '#943f34', doorStyle: 'panel' }],
        ['w842260756', 'R', { paint: '#525855', outrigger: { one: 4.8 } }],
        ['w842260755', 'L', { paint: '#3b6871', lintel: 'render:#e8e6dd' }],
        ['w842260754', 'R', { paint: '#755245', coat: 'painted:#e6e1d3', scraper: false }],
        ['w842260753', 'L', { paint: '#303636', panes: [1, 1] }],
        ['w842260752', 'R', { paint: '#963e39', outrigger: { two: 3.5, one: 1.8 } }],
        ['w842260751', 'L', { paint: '#546f5e', cover: 'slate:#595f66' }],
        ['w842260750', 'R', { paint: '#253e56', doorStyle: 'half', panes: [1, 1] }],
        ['w842260749', 'L', { paint: '#d4b77e', frame: '#d8d6cb' }],
        ['w842260748', 'R', { paint: '#2b4d4d', loft: ['light'] }],
        ['w842260747', 'L', { paint: '#813b38', wall: 'gault:#b2a081' }],
        ['w842260746', 'R', { paint: '#2e3d46', outrigger: { one: 3.7, lowRoof: 'flat' } }],
        ['w842260745', 'L', { paint: '#40675d', sill: '#b8b4a7' }],
        ['w842260744', 'R', { paint: '#694737', scraper: false, doorStyle: 'panel' }],
        ['w842260743', 'L', { paint: '#74959d', coat: 'render:#f0e9d7' }],
        ['w842260742', 'R', { paint: '#46383c', panes: [1, 1] }],
        ['w842260741', 'L', { paint: '#303e38', outrigger: { two: 3.2, one: 3.1 } }],
        ['w842260740', 'R', { paint: '#a44b36', lintel: 'render:#e1dacc' }],
        ['w842260739', 'L', { paint: '#434f66', frame: '#e2dcd1' }],
        ['w842260738', 'R', { paint: '#65867f', wall: 'gault:#b4a17b' }],
        ['w842260737', 'L', { paint: '#293138', doorStyle: 'panel', panes: [1, 1] }],
        ['w842260736', 'R', { paint: '#813637', outrigger: { two: 2.6, one: 3.3 } }],
        ['w842260735', 'L', { paint: '#456474', coat: 'painted:#e9e5da' }],
        ['w842260734', 'R', { paint: '#436256', scraper: false }],
        ['w842260733', 'L', { paint: '#263745', outrigger: { one: 3.6 } }],
      ],
    },
  ],
  blocks: [
    // The centre of service way w842260774 crosses the entire plot from
    // w842260773 to w842260772. Leave an open arch with a room above.
    [
      'w842260801',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 6.2,
        ridge: 8.15,
        roof: 'gable',
        ridges: 'along',
        cover: 'slate:#64666b',
        wall: 'gault:#b6a27c',
        lintel: 'gault:#c4ae84',
        arch: true,
        glazing: 'bars',
        frame: '#ebe6dc',
        overhang: 0.16,
        sizes: { T: [3.05, 2.85, 0], w: [1.12, 1.57, 2] },
        walls: { 0: ['w', 'T'], 2: ['w', '.'] },
      },
    ],
  ],
} satisfies StreetStudy
