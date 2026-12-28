import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Elizabeth Way, both sides from the roundabout to the first full run
// of paired houses south of Sandy Lane. The council describes interwar
// houses further south on this road, 19 May 2011, §§1.3 and 8.10.
// https://democracy.cambridge.gov.uk/documents/s4607/11-0078-FUL.pdf
// EA 1 m composite ranges, matching the other half where a house lacks
// heights. The low roof on the bend is distinct. Finish changes, porch
// forms, openings and the use of the small outbuilding are inferred.
// Most of this stretch has less room in front than the southern end.
const stock = 'gault:#c4ac7e'
const cream = 'render:#e4decb'
const white = 'render:#eeeae1'
const clay = 'plain:#604d40'
const verge = {
  footway: 6.13,
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  bins: false,
  flatBacks: true,
} satisfies HomeChange
const pair = {
  ...verge,
  edge: 3,
  eaves: 5.9,
  ridge: 8.2,
  cover: clay,
  wall: cream,
  sides: stock,
  stackWall: 'gault:#aa9876',
  stack: 'far',
  pots: 4,
  doorStyle: 'half',
  porch: 'hood',
  door: 1.24,
  tall: [1.47, 1.32],
  heads: [2.37, 5.25],
  lower: [[0.66, 2.4, 3]],
  upperWindows: [
    [0.23, 1.22, 2],
    [0.68, 2.03, 3],
  ],
  glazing: 'top',
} satisfies HomeChange
const projection = (wide: number, lights: number): HomeChange['front'] => ({
  eaves: 5.4,
  ridge: 7.29,
  roof: 'hip',
  walls: {
    front: {
      lower: [[0.5, wide, lights, 2.62, 1.77]],
      upper: [[0.5, wide, lights, 5.15, 1.52]],
    },
  },
})
export default {
  homes: [
    // East side before and after the foot link at Sandy Lane.
    {
      type: 'detached',
      ...verge,
      edge: 3,
      eaves: 4.6,
      ridge: 6.8,
      wall: cream,
      stackWall: stock,
      cover: clay,
      porch: 'recess',
      bay: { wide: 2.89, at: 0.69, out: 0.76, top: 'hip' },
      heads: [2.2, 4.3],
      tall: [1.43, 1.09],
      upperWindows: [
        [0.25, 1.48, 2],
        [0.69, 2.14, 3],
      ],
      door: 2.27,
      paint: '#33464d',
      garden: 'hedge',
      drive: 'front',
      paving: 'gravel',
      homes: [['w131301534', 'L']],
    },
    {
      type: 'councilPlain',
      ...pair,
      edge: 3,
      eaves: 5.8,
      ridge: 7.4,
      porch: 'recess',
      door: 1.11,
      homes: [
        ['w131302509', 'R', { paint: '#573530', garden: 'paved', wall: white }],
        [
          'w131302505',
          'L',
          {
            depth: 8.58,
            rear: [2.52, 3.26, 'lean'],
            paint: '#315242',
            lower: [[0.67, 1.92, 3]],
            upperWindows: [
              [0.22, 0.89, 2],
              [0.67, 1.73, 3],
            ],
          },
        ],
        [
          'w131302502',
          'L',
          {
            edge: [3, 5],
            front: { eaves: 2.68, ridge: 3.14, roof: 'lean', wall: stock },
            paint: '#454344',
            wall: stock,
            lower: [[0.67, 2.01, 3]],
          },
        ],
      ],
    },
    {
      type: 'lowBungalow',
      ...verge,
      edge: 5,
      wall: 'gault:#baa17b',
      eaves: 3,
      ridge: 4.4,
      roof: 'hip',
      cover: 'concrete:#715f51',
      depth: 10.46,
      rear: 2.56,
      paint: '#414a42',
      frame: '#f1eee5',
      glazing: 'top',
      homes: [['w131302499', 'R']],
    },
    // First pair stands higher. The next two have longer backs and
    // matching roofs. All three show their end walls from the bend.
    {
      type: 'councilPlain',
      ...pair,
      depth: 8.84,
      eaves: 6.9,
      ridge: 8.5,
      heads: [2.77, 5.98],
      tall: [1.56, 1.5],
      homes: [
        ['w430319485', 'L', { paint: '#314241', upper: white, plinth: 'brick:#845a43' }],
        ['w131301536', 'R', { paint: '#413c38', wall: 'dash:#c7b899', porch: 'recess' }],
      ],
    },
    {
      type: 'councilPlain',
      ...pair,
      depth: 9.98,
      homes: [
        ['w430319468', 'L', { paint: '#354b53', wall: white, garden: 'beds' }],
        ['w131302504', 'R', { paint: '#5c3931', porch: 'recess', wall: stock }],
        ['w430319450', 'L', { paint: '#374436', depth: 10.24, paving: 'block', upper: 'dash:#cec3ae' }],
        ['w131302500', 'R', { paint: '#38565e', depth: 10.24, porch: 'recess', garden: 'paved' }],
        [
          'w430319434',
          'L',
          { paint: '#ebece6', depth: 9.97, rear: 2.82, garden: 'beds', wall: 'dash:#c8baa2' },
        ],
      ],
    },
    // Hugh Venables, 2 October 2012, diffuse light across Elizabeth Way.
    // https://commons.wikimedia.org/wiki/File:Elizabeth_Way_-_geograph.org.uk_-_3160625.jpg
    // Looking southwest, w192957188 is on the left. EA 2022 composite
    // (flight date unknown) gives 5.9–7.5 m left and 5.7–7.4 m right.
    // Keep their shared levels. The front hips reach nearly to the ridge
    // in the photo. Their rise, stack positions and paint are estimates.
    {
      type: 'lowSemi',
      ...verge,
      edge: [1, 3],
      eaves: 5.8,
      ridge: 7.45,
      depth: 7.71,
      roof: 'hip',
      ridgeAt: 2.1,
      cover: 'plain:#79513d',
      crest: '#824b37',
      trim: '#423832',
      gutter: '#383332',
      pipes: 'corner',
      stack: 'far',
      stackIn: 4.2,
      stackHigh: 1.62,
      stackWall: 'brick:#9e7458:#ab9180:0.83',
      pots: 0,
      // Let the wings inherit both finishes up to and above the sills.
      wall: 'brick:#95735a:#b19a85:0.86',
      split: 0.83,
      glazing: 'bars',
      // The mapped recesses are only 2.11 and 1.48 m wide. Fit boarded
      // leaves within them, keeping the existing paths and thresholds.
      doorStyle: 'none',
      porch: 'none',
      homes: [
        [
          'w192957188',
          'R',
          {
            upper: 'dash:#e5e2dc',
            frame: '#2c5077',
            front: projection(2.9, 4),
            storePaint: '#416e9e',
            lower: [[0.145, 1.72, 0]],
            upperWindows: [[0.145, 1.7, 2, 5.12, 0.83]],
            // One uninterrupted slope across the party line at 7.30 m.
            // The soffit clears both doors. No posts or extra solid walls.
            add: [
              {
                at: [5.1, 8.85, -1.78, 0],
                wing: { eaves: 2.46, ridge: 4.16, roof: 'lean', open: 2.26, wall: 'board:#4e443c' },
              },
            ],
          },
        ],
        [
          'w192957187',
          'L',
          {
            upper: 'dash:#f6e6c4',
            frame: '#6b3838',
            front: projection(2.72, 5),
            storePaint: '#514a4b',
            lower: [[0.125, 1.31, 0]],
            upperWindows: [[0.125, 1.21, 2, 5.12, 0.83]],
          },
        ],
      ],
    },
    {
      type: 'councilPlain',
      ...pair,
      edge: 1,
      eaves: 5.95,
      ridge: 8,
      depth: 9.87,
      homes: [
        ['w192957184', 'R', { paint: '#35454a', wall: 'dash:#cfbe9f', paving: 'block' }],
        [
          'w170220754',
          'L',
          {
            edge: 3,
            rear: [2.73, 3.46, 'lean'],
            paint: '#4a352c',
            lower: [
              [0.43, 1.31, 2],
              [0.76, 2.13, 3],
            ],
            upperWindows: [
              [0.23, 1.35, 2],
              [0.62, 2.23, 3],
            ],
            garden: 'beds',
          },
        ],
      ],
    },
    {
      type: 'lowSemi',
      ...verge,
      wall: 'brick:#a5785a',
      cover: 'concrete:#615349',
      frame: '#f0eee7',
      glazing: 'top',
      porch: 'recess',
      homes: [
        ['w170220751', 'R', { edge: 1, eaves: 5.9, ridge: 7.2, paint: '#3c4943', panels: 'board:#e0dfd4' }],
        [
          'w170220756',
          'L',
          {
            edge: [1, 3],
            eaves: 5.4,
            ridge: 6.8,
            paint: '#eee8dd',
            front: { eaves: 2.62, wall: 'gault:#bca678' },
            lower: [[0.66, 2.13, 3]],
            upperWindows: [
              [0.23, 1.09, 2],
              [0.69, 1.84, 3],
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    // T-shaped structure inside the back gardens. No through drive.
    [
      'w170220750',
      'store',
      {
        front: 6,
        eaves: 2.66,
        ridge: 3.72,
        roof: 'gable',
        wall: 'gault:#af9672',
        cover: 'concrete:#625548',
        bars: [
          { edge: 6, deep: 3.78 },
          { edge: 2, deep: 8.82, ridges: 'across', ridge: 3.49 },
        ],
        walls: { 6: ['sLw.s'], 1: ['s.'], 2: ['wd'], 3: ['.s'] },
        door: '#515745',
      },
    ],
  ],
} satisfies StreetStudy
