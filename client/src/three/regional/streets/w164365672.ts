import type { StreetStudy } from '../streetStudies'

// Link Building, former Cavendish II, shown with the other 1974 buildings
// before the 2026 strip-out. The University moved Physics in October 2025.
// https://www.em.admin.cam.ac.uk/what-we-do/developing-our-estate/demolition-cavendish-ii
// OSM December 2026. The short crossways w164365672 and w164365668 run
// under the two narrow necks. The passages follow their mapped centrelines.
// Widths, headroom, window spacing and plant are estimates. Split the EA
// 5.8–9.7 m range between the main slab and its stepped plant room.
export default {
  blocks: [
    [
      'w14473604',
      'cityFlats',
      {
        front: 5,
        floors: 2,
        ground: 3.6,
        eaves: 6.9,
        ridge: 6.9,
        parapet: 0.16,
        wall: 'render:#a1988e',
        frame: '#e0e0d9',
        sill: '#c0bfb8',
        cover: 'felt:#767472',
        bands: [[3.62, 0.3, 'render:#8f8479']],
        canopy: 'slab',
        sizes: { W: [2.8, 1.23, 3], T: [3.35, 3.03, 1] },
        usual: ['W'],
        pitch: 3.45,
        walls: {
          1: ['WW', '..'],
          3: ['WW.', '.T.'],
          4: ['WWWWWW', 'W.WWW.'],
          5: ['WWWWWWW', 'WWW.WWW'],
          6: ['WWWWWW', 'W.WWW.'],
          7: ['.WW', 'T..'],
          9: ['WW', '..'],
          11: ['WWWWWWW', 'WWWWWWW'],
          12: ['WW', 'W.'],
        },
        widths: { 3: [1.38, 3.78, 2.6], 7: [2.35, 3.05, 3] },
        plant: [
          [12.5, 12.2, 14, 8, 2.8],
          [7.5, 24, 5, 4, 1.7],
          [15.8, 24, 5.2, 5, 2.1],
        ],
      },
    ],
  ],
} satisfies StreetStudy
