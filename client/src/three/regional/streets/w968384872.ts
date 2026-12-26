import type { StreetStudy } from '../streetStudies'

// Anglia Ruskin University at the end of the service drive from
// Collier Road. The important pedestrian faces are inside Coslett Court.
// Keep the court open, with the two separate entrances facing each other
// obliquely. ARU visitor directions checked December 2026.
// https://www.aru.ac.uk/arts-humanities-education-and-social-sciences/ruskin-gallery/visit-us
// The EA 1 m survey and map footprints precede the Creative Quarter
// work. Model that configuration. Openings, roof subdivisions, rooftop
// plant and the two rear elevations are estimates. Frontage records
// and additional joinery are under each building ID.
export default {
  blocks: [
    [
      'w135077624',
      'studentRooms',
      {
        front: 4,
        eaves: 17.9,
        ridge: 17.9,
        ground: 4.1,
        floors: 5,
        parapet: 0.27,
        wall: 'brick:#a97b61',
        trim: '#737776',
        frame: '#444b4c',
        sill: '#696f71',
        panel: 'board:#647170',
        base: 'render:#b9b7ab',
        usual: ['W'],
        pitch: 3.1,
        sizes: { W: [2.43, 1.79, 3], P: [1.35, 1.78, 2], D: [2.27, 2.68, 2] },
        bands: [
          [4.05, 0.22, 'render:#c5c5bf'],
          [7.5, 0.18, 'render:#c3c1b9'],
          [10.95, 0.18, 'render:#c3c1b9'],
          [14.4, 0.18, 'render:#c3c1b9'],
        ],
        walls: {
          4: ['XXXXXXXXX', 'XXXXDXXXX'],
          3: ['WWWPgPWWWW', 'XXXFgFXXXX'],
          8: ['WWWgWWWWPWW', 'WWFgWWWWPWW'],
          5: ['..'],
          6: ['.'],
        },
        piers: 0.12,
        canopy: 'none',
        paths: false,
        plant: [
          [11, 8.12, 6.1, 3.4, 1.28],
          [-3.86, -13.75, 3.8, 6.8, 1.1],
        ],
      },
    ],
    [
      'w170821099',
      'courtFlats',
      {
        front: 2,
        ground: 4.45,
        floors: 2,
        eaves: 10.1,
        ridge: 12.8,
        wall: 'brick:#984f39',
        cover: 'slate:#676568',
        frame: '#e1ded3',
        door: '#364245',
        lintel: 'brick:#803c31',
        sill: '#c3b09a',
        trim: '#d5c7ae',
        glazing: 'bars',
        usual: ['W'],
        sizes: { W: [1.79, 2.17, 3], D: [1.98, 2.58, 2] },
        pitch: 3.52,
        overhang: 0.2,
        roofLights: 4.35,
        canopy: 'none',
        paths: false,
        bands: [
          [0.56, 0.18, 'brick:#643e35'],
          [4.23, 0.18, 'brick:#643e35'],
          [9.54, 0.19, 'brick:#6e4131'],
        ],
        // Tall arched iron lights in the gallery wall are drawn individually.
        walls: {
          2: ['.....', '..D..'],
          3: ['WW', 'gD'],
          4: ['WW', 'ww'],
          0: ['WW', 'ww'],
          7: ['..'],
          10: ['WWWWWWWWWW', 'wwwwwwwww.'],
        },
        bars: [
          { at: [-7.5, 27.17, -0.07, 18.2], roof: 'gable', ridges: 'along' },
          { at: [-7.51, 0.2, -4.91, 7.8], roof: 'gable', ridge: 11.93 },
          { at: [18.97, 27.29, -6.28, 6.54], roof: 'gable', ridge: 12.24 },
          { at: [26.92, 31.46, -2.4, 5.16], roof: 'hip', ridge: 11.37 },
        ],
      },
    ],
  ],
} satisfies StreetStudy
