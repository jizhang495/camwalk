import type { StreetStudy } from '../streetStudies'

// East side of Hills Road, from the Centennial to Vinter Terrace.
// Station Area Conservation Appraisal, entry R, records 19 two-bay houses
// with handed entrances, basement, two main floors, slate bays and dormers.
// https://www.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/Station%20CAA.pdf
// https://above.guide/cambridge/where-to-stay/centennial-hotel-cambridge
// Six hotel houses and 13 continuing south. The two EA 1 m composite
// ranges (8.5–10.7, 8.6–11.3) include the attics. Eaves, bay spacing,
// dormer sizes, rear rooms and tints estimated. Preserve the separately
// mapped footways and the hotel's steps at edge 13 (OSM at b4224293).
export default {
  homes: [
    {
      type: 'stoneBayRow',
      edge: 3,
      depth: 8.76,
      eaves: 7.82,
      ridge: 11.3,
      wall: 'gault:#b6a486',
      lintel: 'gault:#ad9776',
      arch: 'gauged',
      heads: [3.48, 6.9],
      tall: [1.89, 1.75],
      split: 4,
      panes: [2, 1],
      raise: 0.82,
      cellar: [[0.68, 0.85]],
      bay: { top: 'hip', wide: 2.82, at: 0.68, out: 0.74, base: 'gault:#bba887' },
      porch: 'round',
      doorStyle: 'panel',
      door: 1.15,
      paint: '#273a42',
      cover: 'slate:#575961',
      dormers: [{ at: 0.68, wide: 1.55, lights: 2, roof: 'flat', high: 1.29 }],
      stackHigh: 1.4,
      stackRows: 2,
      pots: 6,
      stack: 'far',
      outrigger: false,
      garden: 'open',
      footway: 8.5,
      drive: 'none',
      bins: false,
      screen: false,
      homes: [
        [
          'w151081933',
          'LRLRLRLRLRLRL',
          {
            each: {
              1: { paint: '#62554d' },
              2: { wall: 'gault:#baaa91', paint: '#ede8dc' },
              4: { paint: '#424b40' },
              5: { wall: 'gault:#bfae8a', paint: '#63342c' },
              7: { paint: '#293943' },
              8: { paint: '#475347', wall: 'gault:#ae9973' },
              10: { paint: '#dedbcf' },
              11: { wall: 'gault:#b29e7d', paint: '#28443e' },
              12: { paint: '#3b4252' },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    // White entrance canopy meets the steps at x=1015.8 z=1079.7.
    // Keep the first and fourth openings flush at the stair heads
    // (w1418025538, w1418025545 and w1418025546 in the adjoining batch).
    [
      'w151081935',
      'gardenCourt',
      {
        front: 13,
        floors: 2,
        eaves: 7.82,
        ridge: 10.7,
        roof: 'gable',
        bars: [
          { at: [-0.3, 40.1, -0.3, 9.1] },
          { at: [6.3, 18.92, 8.35, 25], eaves: 6.32, ridge: 8.8, roof: 'hip' },
        ],
        walls: { 13: ['wwwwwwwwwwww', 'WwCwDCCwwCCw'], 1: ['wwwwwww'], 11: ['wwww'] },
        widths: { 13: [1.1, 1.1, 1.1, 1.1, 0.8, 1, 1, 0.8, 1, 1, 1, 1] },
        pitch: 3.35,
        usual: ['w'],
        glazing: 'bars',
        frame: '#ede9df',
        wall: 'gault:#b39d7e',
        sizes: { w: [1.35, 1.88, 2] },
        head: 3.1,
        cover: 'slate:#575961',
        bay: [2.73, 0.66],
        canopy: 'slab',
        slab: '#edeae2',
        door: '#e6ddc6',
        trim: '#ebe8df',
        dormers: [6.6, 1.28, 1.25],
        dormerWall: 'board:#e8e4db',
        stacks: [
          [0.89, 4.4, 4],
          [13.2, 4.4, 6],
          [26.4, 4.4, 6],
          [38.9, 4.4, 4],
        ],
        paths: [],
      },
    ],
  ],
} satisfies StreetStudy
