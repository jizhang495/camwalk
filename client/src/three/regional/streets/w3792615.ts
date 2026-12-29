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
// The committee report §§10.58–62 describes a red brick front with a gable.
// Stephen Craven, 25 August 2025, https://www.geograph.org.uk/photo/8138634
// The pre-works survey has a second line of 10 m returns towards edge 0,
// 4.6–5.6 m from its left end. The main ridge ends near U 16. Returns
// over the last 6 m are around 4–5.6 m. Estimate the break, hip profiles,
// upper bay and attic light. The pale new front was still under construction.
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
        // Fit the earlier lower roof inside the same outline. No added
        // footprint or assumption about the completed northern extension.
        bars: [
          { at: [-0.06, 15.63, 0, 14.27], ridgeAt: 7.55, gableEnd: 'right' },
          { at: [15.63, 21.78, 0, 14.27], ridges: 'across', eaves: 3.94, ridge: 5.48, ridgeAt: 2.25 },
        ],
        gablets: [[0, 0.246, 6.35, 3.27]],
        wall: 'brick:#814f40:#846c5a:0.85',
        stackWall: 'brick:#784a3b:#7b6450:0.83',
        gutter: black,
        trim: '#543d33',
        frame: '#d8d1c4',
        glazing: 'bars',
        overhang: 0.35,
        lintel: 'brick:#694436',
        recesses: { 0: { deep: 0.19, sill: 0.109 } },
        bands: [
          [0.61, 0.18, 'brick:#684539'],
          [2.95, 0.07, 'brick:#654237'],
          [3.2, 0.15, 'brick:#674035'],
          [3.35, 0.058, 'render:#b99c7b'],
          [3.41, 0.105, 'brick:#59382d'],
          [6.2, 0.16, 'brick:#634235'],
          [6.4, 0.15, 'brick:#8f5944'],
        ],
        door: '#3d4547',
        canopy: 'hood',
        slab: '#776b5e',
        sill: '#cbbca5',
        pitch: 3.49,
        head: 2.64,
        // Group the first-floor oriel under the cross-gable and leave
        // the entrance centred on the original 21.78 m frontage.
        widths: { 0: [3.45, 3.82, 2.35, 2.54, 3.2, 3.2, 3.22] },
        bay: [2.86, 0.7],
        sizes: { w: [1.34, 1.63, 1], W: [1.96, 1.71, 2], C: [2.86, 1.35, 3], s: [0.96, 0.92, 2] },
        walls: { 0: ['.s.....', 'wCwnwww', 'WWwDwwW'], 1: ['wwsw'], 2: ['wnwwnw', 'wdwsww'], 3: ['wwnw'] },
        usual: ['.'],
        stacks: [[4.14, 7.26, 4]],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
