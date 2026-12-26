import type { StreetStudy } from '../streetStudies'

// Girton Road, in the gaps between the houses of w197993251 and w4076041.
// The fronts on the west side look east. The last house looks SW across
// the bend to the college. OSM outlines and EA regional 1 m roof ranges
// at b4224293, checked 26 Dec 2026. Ranges give no direction. The pair
// by the permissive path share the mean ridge of the two returns.
// About Girton (17 March 2025), pp. 4–5, gives the period of the roadside
// development. The brick and render mix follows the neighbouring studies.
// https://www.girton-cambs.org.uk/wp-content/uploads/2025/06/About-Girton-Report.pdf#page=5
// Roof ends, openings, extension heights, garden finishes and drives are
// estimates. The small outbuilding south of the path has no roof fit.
const buff = 'gault:#bba57d'
const red = 'brick:#956047'
const cream = 'render:#e3ddce'
const tiles = 'concrete:#605349'
export default {
  homes: [
    // The two detached houses beyond Wellbrook Way have narrow forward
    // wings. Doors sit on the south return of each recessed frontage.
    {
      type: 'lowSemi',
      edge: [1, 5],
      depth: 4.5,
      eaves: 5.6,
      ridge: 6.8,
      roof: 'gable',
      cover: 'slate:#595d60',
      front: [5.5, 6.75, 'gable'],
      wall: buff,
      upper: cream,
      stack: 'far',
      stackWall: red,
      porch: 'hood',
      lower: [
        [0.28, 1.45, 2],
        [0.88, 1.32, 2],
      ],
      upperWindows: [
        [0.11, 1.06, 2],
        [0.28, 1.25, 2],
        [0.88, 1.32, 2],
      ],
      garden: 'hedge',
      drive: 'front',
      paving: 'gravel',
      homes: [['w486142329', 'L', { door: 1.12, paint: '#405244' }]],
    },
    {
      type: 'postWarSemi',
      edge: [1, 3],
      depth: 4.65,
      eaves: 5.3,
      ridge: 6.7,
      roof: 'hip',
      cover: tiles,
      front: [5.25, 6.65, 'hip'],
      wall: 'brick:#a57155',
      stack: 'door',
      porch: 'hood',
      lower: [[0.28, 1.25, 2]],
      upperWindows: [
        [0.11, 1.06, 2],
        [0.28, 1.22, 2],
      ],
      garden: 'beds',
      drive: 'side',
      paving: 'block',
      homes: [['w486142381', 'L', { door: 1, paint: '#3f5059' }]],
    },
    // The southern half of the pair opposite Thornton Road has a two
    // metre step in the front. Both gables meet at the same party wall.
    {
      type: 'lowSemi',
      depth: 8.9,
      eaves: 6.1,
      ridge: 7.55,
      cover: tiles,
      wall: buff,
      glazing: 'top',
      stack: 'far',
      stackWall: red,
      porch: 'hood',
      drive: 'front',
      homes: [
        [
          'w155223854',
          'L',
          {
            edge: 4,
            door: 1.05,
            side: [2.65, 3.6, 'lean'],
            rear: [2.65, 3.45, 'lean'],
            lower: [[0.68, 2.15, 3]],
            upperWindows: [
              [0.22, 1.02, 2],
              [0.68, 2.12, 3],
            ],
            garden: 'open',
            paving: 'gravel',
            paint: '#70433b',
          },
        ],
        [
          'w925236433',
          'R',
          {
            edge: 2,
            door: 1.42,
            side: 2.65,
            rear: [3.05, 3.65, 'lean'],
            lower: [
              [0.41, 1.17, 2],
              [0.76, 2.36, 3],
            ],
            upperWindows: [
              [0.2, 1.12, 2],
              [0.43, 1.15, 2],
              [0.76, 2.3, 3],
            ],
            garden: 'beds',
            paving: 'block',
            paint: '#37493d',
          },
        ],
      ],
    },
    {
      type: 'lowSemi',
      edge: 5,
      depth: 13,
      eaves: 5.8,
      ridge: 7.5,
      ridges: 'across',
      roof: 'hip',
      wall: 'gault:#baa171',
      cover: 'concrete:#6d5950',
      porch: 'recess',
      lower: [
        [0.41, 1.45, 2],
        [0.77, 2.52, 4],
      ],
      upperWindows: [
        [0.17, 1.19, 2],
        [0.41, 1.46, 2],
        [0.77, 2.5, 4],
      ],
      rear: [2.7, 3.32, 'lean'],
      walls: {
        left: {
          lower: [
            [0.3, 1.25, 2],
            [0.72, 1.5, 2],
          ],
          upper: [
            [0.45, 0.9, 1],
            [0.77, 1.5, 2],
          ],
        },
      },
      homes: [
        ['w238560402', 'L', { door: 1.4, garden: 'beds', drive: 'front', paving: 'gravel', paint: '#344a49' }],
      ],
    },
  ],
  blocks: [
    [
      'w867815214',
      'store',
      {
        front: 1,
        roof: 'gable',
        eaves: 2.38,
        ridge: 3.15,
        wall: 'plank:#746453',
        cover: 'felt:#545856',
        walls: { 1: ['Ld'], 0: ['.s.'] },
        door: '#586057',
        trim: '#534c40',
      },
    ],
  ],
} satisfies StreetStudy
