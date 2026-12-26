import type { StreetStudy } from '../streetStudies'

// Cavendish Road, the court and back ranges. OSM at 774e0cc2a and the EA
// 2022 composite give footprints and roof heights except the northmost
// back range, estimated from the next roof. Street character references
// https://www.greatercambridgeplanning.org/media/wpuf0qxn/mill-road-conservation-area-appraisal.pdf
// (2011) and https://www.onthemarket.com/details/19418556/ (buff terraces).
// Rear volumes, individual widths and the breaks in the paint are estimates.
export default {
  homes: [
    {
      type: 'lintelRow',
      road: 'w143755555',
      garden: 'wall',
      paving: 'flags',
      wall: 'gault:#baa681',
      homes: [
        [
          'w133495050',
          'RLRLRLRLR',
          {
            edge: [0, 2],
            at: [5.08, 10.16, 14.98, 19.8, 24.62, 29.44, 34.26, 39.08],
            eaves: 5.6,
            ridge: 8.1,
            each: {
              0: { paint: '#203442', garden: 'privet' },
              1: { paint: '#76413a', panes: [2, 1] },
              2: { doorStyle: 'stained', garden: 'rail' },
              3: { paint: '#842f28' },
              4: { loft: ['light'], garden: 'open' },
              5: { garden: 'hedge', coat: 'painted:#e8e1d1' },
              6: { paint: '#2d3439', panes: [2, 1] },
              7: { garden: 'privet', paint: '#355048' },
              8: { scraper: true, loft: ['lights'] },
            },
          },
        ],
        [
          'w133497719',
          'RLRLR',
          {
            edge: 4,
            roof: 'hip',
            depth: 8.15,
            rear: 3.15,
            outrigger: false,
            eaves: 6.2,
            ridge: 7.9,
            wall: 'brick:#a06c54',
            each: {
              0: { paint: '#273c39', garden: 'privet' },
              1: { garden: 'privet' },
              2: { doorStyle: 'long', paint: '#613439' },
              3: { paint: '#354c62', garden: 'open' },
              4: { loft: ['light'], paint: '#2a3033' },
            },
          },
        ],
      ],
    },
    {
      type: 'redArchRow',
      road: 'w143755555',
      edge: 2,
      eaves: 5.7,
      ridge: 7.4,
      garden: 'wall',
      paving: 'tiles',
      keys: true,
      homes: [
        [
          'w133497727',
          'RLRLRLRLRLRL',
          {
            each: {
              0: { garden: 'rail', paint: '#5c3641' },
              1: { doorStyle: 'stained', scraper: true },
              2: { garden: 'privet', paint: '#2c4344' },
              3: { panes: [2, 1], garden: 'rail' },
              4: { garden: 'open', loft: ['lights'], paint: '#1f2e42' },
              5: { coat: 'painted:#e8e1d4', paint: '#405255' },
              6: { wall: 'gault:#bfab81', doorStyle: 'long' },
              7: { garden: 'hedge', panes: [2, 1] },
              8: { loft: ['light'], paint: '#703837' },
              9: { paint: '#263843', garden: 'privet' },
              10: { panes: [1, 1], garden: 'open' },
              11: { doorStyle: 'stained', paint: '#273b33' },
            },
          },
        ],
      ],
    },
    // Infill palette from the 2002 proposals for 96A–100 Cavendish Road
    // https://democracy.cambridge.gov.uk/Data/Planning/20020911/Agenda/C020661FP%2096A-100%20Cavendish%20Road%2C%20Cambridge.pdf#page=10
    // The plan differs from the present outlines. Use the timber sashes,
    // stock and slate as analogues. The court entry positions are inferred.
    {
      type: 'townHouse',
      edge: 2,
      garden: 'none',
      glazing: 'sash',
      cover: 'slate:#5c636b',
      wall: 'gault:#c1ad88',
      loft: [],
      knee: [1.55, 0.65],
      dormers: [[0.63, 1.18, 2, 8.25, 1.03]],
      homes: [
        [
          'w133500166',
          'RLRL',
          {
            eaves: 6.9,
            ridge: 9.4,
            each: {
              0: { paint: '#254a50' },
              1: { paint: '#283e52' },
              2: { paint: '#574344' },
              3: { paint: '#4b605d' },
            },
          },
        ],
        [
          'w133500172',
          'RLRL',
          {
            eaves: 6.8,
            ridge: 9.3,
            wall: 'gault:#c9b58c',
            each: {
              0: { paint: '#5c4942' },
              1: { paint: '#244145' },
              2: { paint: '#5b4144' },
              3: { paint: '#244150' },
            },
          },
        ],
        [
          'w133500167',
          'LRL',
          {
            edge: 3,
            road: 'w38805029',
            eaves: 6.9,
            ridge: 8.9,
            knee: [1.4, 0.5],
            dormers: [[0.63, 1.07, 2, 8.1, 1]],
            each: { 1: { paint: '#314647' } },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w133497728',
      'courtFlats',
      {
        front: 0,
        floors: 2,
        eaves: 6.8,
        ridge: 8.7,
        wall: 'gault:#c6b28c',
        cover: 'slate:#626369',
        bands: [[3.1, 0.17, 'brick:#955945']],
        glazing: 'bars',
        canopy: 'hood',
        paths: false,
        walls: {
          0: ['wWnwwWwnWw', 'wWDwwWwDWw'],
          1: ['wnw', 'w.w'],
          2: ['wwnWwwWnww', 'wwsWwwWsww'],
          3: ['wnw', 'wDw'],
        },
        roofLights: 5.7,
        door: '#314a52',
      },
    ],
  ],
} satisfies StreetStudy
