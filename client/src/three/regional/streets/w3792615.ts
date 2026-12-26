import type { StreetStudy } from '../streetStudies'

// The two villa plots at opposite ends of Mount Pleasant. No.18 has
// the corrected white brick and dark trim of the 2013 addendum to
// the conservation appraisal. The extra casements face the drive.
// A narrow light stands for the pointed casement next to the door.
// Allow 25 cm above the 4.5 m EA sample at the cottage eaves to
// accommodate two equal floors below the low roof.
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=1
// For The Knott retain the mapped Victorian house without extrapolating
// the proposed extensions described in Cambridge 23/02696/FUL (2023).
// https://democracy.cambridge.gov.uk/documents/s64478/23-02696-FUL%20-%20Appendix%201%20-%20Mount%20Pleasant%20-%20Design%20Review%20Panel.pdf
// OSM at 774e0cc2a and EA 1 m heights. Estimate sash divisions, stack
// positions, brick tones, roof hips and the villa entrance. The #18
// association follows the map position opposite Mount Pleasant Walk.
const slate = 'slate:#5c6168'
const black = '#343638'
const stone = 'render:#dfd9cd'
const frame = '#efede4'

export default {
  blocks: [
    [
      'w130065908',
      'councilFlats',
      {
        front: 3,
        roof: 'gable',
        cover: slate,
        floors: 2,
        eaves: 4.75,
        ridge: 6.4,
        head: 2.08,
        wall: 'painted:#eeeade',
        gutter: black,
        bands: [[0.23, 0.43, 'painted:#393838']],
        frame,
        glazing: 'bars',
        door: black,
        canopy: 'gable',
        slab: black,
        lintel: stone,
        sill: '#dddacf',
        walls: { 3: ['swwwWww', 'sssDnww'], 0: ['ww', 'Ww'], 1: ['wwsww', 'wssww'], 2: ['nw'] },
        sizes: { w: [1.09, 1.31, 1], W: [1.65, 1.19, 2], n: [0.92, 1.46, 1], s: [0.81, 0.93, 1] },
        stacks: [
          [3.03, 3.7, 3],
          [13.21, 3.7, 3],
        ],
        stackWall: 'gault:#ae977e',
        paths: false,
      },
    ],
    [
      'w147985065',
      'councilFlats',
      {
        front: 0,
        roof: 'hip',
        cover: slate,
        floors: 2,
        eaves: 6.7,
        ridge: 10,
        wall: 'gault:#c5af88',
        gutter: black,
        frame,
        glazing: 'bars',
        overhang: 0.35,
        lintel: 'gault:#b0986d',
        bands: [
          [0.61, 0.183, stone],
          [3.47, 0.162, stone],
          [6.39, 0.146, stone],
        ],
        door: '#3d4547',
        canopy: 'hood',
        sill: '#ded4c2',
        pitch: 3.49,
        head: 2.64,
        sizes: { w: [1.34, 1.63, 1], W: [1.96, 1.71, 2] },
        walls: { 0: ['wwwnwww', 'WwwDwwW'], 1: ['wwsw'], 2: ['wnwwnw', 'wdwsww'], 3: ['wwnw'] },
        stacks: [
          [4.14, 7.26, 4],
          [17.75, 7.26, 4],
        ],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
