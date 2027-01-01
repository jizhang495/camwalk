import type { HomeChange, WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Milne Avenue. Use the address side, including where a short cross street
// is closer. The separate cycleways w501347214 and w906215676 are the limits
// of the front paving. Keep the gaps at Huxley, Florey and Stickfast open.
// https://alisonbrooksarchitects.com/knights-park-reconnaisance-eddington-cambridge/ (25 August 2023)
// https://www.knightspark-eddington.co.uk/wp-content/uploads/2024/03/32341_HLL_KP_Athena_houses_brochure_Lot4_v28_LR.pdf
// Lot 4 plots 21–24 have garages off the rear lane. Earlier homes have two
// full floors and rooms in the roof. EA 2022 composite tops cluster around
// 10.4–11.3 m. Infer the eaves behind the tall dormers from w906215700.
// Ends, door handing, metal tones and the unsurveyed northern row estimated.
const rear: WallPlan = {
  lower: [
    [0.33, 3.34, 3, 2.57, 2.44],
    [0.79, 2.05, 2],
  ],
  upper: [
    [0.24, 2.34, 2],
    [0.726, 2.58, 2],
  ],
}
const flank: WallPlan = {
  lower: [
    [0.2, 1.25, 1],
    [0.8, 2.15, 2],
  ],
  upper: [
    [0.2, 1.25, 1],
    [0.49, 1.1, 1],
    [0.8, 2.15, 2],
  ],
}
const avenue: HomeChange = {
  floors: 2,
  parapet: 0,
  eaves: 6.97,
  ridge: 10.71,
  knee: [2.99, 1.06],
  ridgeAt: 4.72,
  wall: 'brick:#b7a68b',
  upper: 'brick:#ccbea2',
  split: 3.14,
  frame: '#48403a',
  trim: '#73675a',
  cover: 'zinc:#837c71',
  dormerWall: 'zinc:#c9beac',
  dormers: [
    [0.24, 2.55, 2, 9.54, 2.18],
    [0.719, 2.6, 2, 9.54, 2.18],
  ],
  heads: [2.59, 5.93],
  tall: [2.44, 2.19],
  juliet: 'bars',
  lower: [
    [0.216, 2.49, 2],
    [0.78, 2.35, 2],
  ],
  upperWindows: [
    [0.24, 2.68, 2],
    [0.72, 2.8, 2],
  ],
  doorStyle: 'tall',
  paint: '#644e3d',
  patches: [[0.5, 1.79, 0, 3.1, 'zinc:#665548']],
  garden: 'paved',
  paving: 'flags',
  // Measure each apron from its own cycleway. The 35 cm skirt tucks
  // 8 cm under the 2.9 m paving. Allow more at the two bends by Walton.
  footway: 1.72,
  walls: { rear },
  flatBacks: true,
}
const west: HomeChange = { ...avenue, edge: 1, road: 'w906215676' }
const east: HomeChange = {
  ...avenue,
  edge: 3,
  road: 'w501347214',
  wall: 'brick:#8b7966',
  upper: 'brick:#c9b89c',
  dormerWall: 'zinc:#d3c9b4',
}
const garage: WallPlan = {
  lower: [
    [0.284, 3.15, 0],
    [0.764, 2.7, 2, 2.56, 2.36],
  ],
  upper: [[0.69, 3.4, 3]],
}
// Completed houses between Huxley Row and Stickfast Place. The street sees
// alternate low decks and shared party walls. The gable windows and the
// widths of the recessed porches are estimates. See places/milneCourt.ts.
// https://www.geograph.org.uk/photo/7642592 (2 June 2023)
// https://www.geograph.org.uk/photo/8247206 (4 February 2026)
const courtBrick = 'brick:#ac9f99:#b8b1aa:0.88'
const byDeck = (right: boolean): WallPlan => ({
  upper: [
    [right ? 0.22 : 0.78, 1.74, 2, 5.93, 2.56],
    [right ? 0.67 : 0.33, 1.06, 1, 5.93, 1.84],
  ],
  gable: [[right ? 0.42 : 0.58, 0.86, 1, 8.84, 1.97]],
})
const courtEnd: WallPlan = {
  lower: [
    [0.19, 0.9, 1, 2.63, 1.72],
    [0.42, 0.9, 1, 2.63, 1.72],
    [0.81, 2.15, 2, 2.57, 2.44],
  ],
  upper: [
    [0.37, 0.87, 1, 5.9, 1.9],
    [0.8, 1.81, 2, 5.9, 1.9],
  ],
  gable: [
    [0.255, 0.96, 1, 9.14, 1.92],
    [0.55, 0.91, 1, 8.4, 1.87],
  ],
}
// The same zinc folds and sheltered entrance recur at Florey Terrace.
// John Sutton, 5 August 2022, looking NW from the Walton Way crossing.
// https://www.geograph.org.uk/photo/7246484
// The paired gaps and handed roof fronts are estimates. Retain the
// surveyed outer spans and ridge heights. See regional/milneFold.ts.
const folded: HomeChange = {
  dormers: [],
  pipes: 'stack',
  // The felt and zinc bases both use matte. Use the unseamed one here
  // because the exposed metal on this slope is folded horizontally.
  cover: 'felt:#596466',
  trim: '#666b69',
  gutter: '#5a605e',
  wall: courtBrick,
  upper: courtBrick,
  frame: '#202326',
  glazing: 'top',
  paint: '#27282a',
  stepColour: '#908e86',
  // The dark entrance lining runs on to the lower glass under the deck.
  porchSize: [2.94, 0.58],
  door: 4.02,
  patches: [[0.55, 3.18, 0, 2.57, 'board:#23292b']],
  lower: [[0.155, 1.07, 1, 2.61, 1.72]],
  upperWindows: [
    [0.27, 1.73, 2, 6.18, 2.68],
    [0.595, 0.92, 1, 5.84, 1.84],
  ],
  juliet: '#232528',
  side: {
    eaves: 3.2,
    roof: 'flat',
    wall: courtBrick,
    cover: 'felt:#776e67',
    // A fixed light on a 47 cm sill beneath the entrance fascia.
    walls: { front: { lower: [[0.5, 1.52, 1, 2.27, 1.8]] } },
  },
}
// The wider plots at Walton have longer cheeks and a higher knee.
const walton: HomeChange = {
  ...folded,
  knee: [3.48, 1.6],
  patches: [[0.51, 3.16, 0, 2.57, 'board:#23292b']],
}
// The stepped flank of w1127507077 is visible opposite w993665359
// in the February 2026 view. The far end by Florey faces the 2022 camera.
const stickfastEnd: WallPlan = {
  // The dark room at the end of the run projects into the planted
  // strip, below the first tall upper light. The bay owns its solid.
  bay: {
    at: 0.175,
    shape: 'square',
    storeys: 1,
    top: 'parapet',
    wide: 3.49,
    out: 1.71,
    lights: 1,
    walls: 'board:#5a5051',
    paint: '#4d4645',
    lowerGlass: '#919688',
  },
  lower: [
    [0.55, 0.9, 1, 2.56, 1.73],
    [0.84, 0.89, 1, 2.17, 1.47],
  ],
  upper: [
    [0.19, 1.79, 2, 5.93, 2.51],
    [0.42, 0.86, 1, 5.93, 1.86],
    [0.7, 0.96, 1, 4.67, 1.77],
  ],
  gable: [
    [0.4, 0.9, 1, 8.35, 1.79],
    [0.8, 0.97, 1, 9.14, 1.89],
  ],
}
const floreyEnd: WallPlan = {
  lower: [
    [0.13, 1.04, 1, 2.57, 1.72],
    [0.78, 2.15, 2],
  ],
  upper: [[0.78, 1.77, 2, 5.93, 1.91]],
  gable: [[0.19, 1.38, 1, 9.17, 1.71]],
}
export default {
  homes: [
    // Lot 4 has a narrower lane at the back and fuller glazing to the avenue.
    {
      type: 'cubeTown',
      ...west,
      depth: 14.48,
      eaves: 6.47,
      ridge: 10.16,
      knee: [2.98, 1.08],
      wall: 'brick:#aa9a84',
      upper: 'brick:#b9ac96',
      dormerWall: 'zinc:#d5c9b2',
      dormers: [
        [0.267, 2.63, 2, 9.08, 2.11],
        [0.72, 2.02, 2, 9.08, 2.11],
      ],
      heads: [2.61, 5.74],
      upperWindows: [
        [0.26, 2.97, 2],
        [0.705, 2.51, 2],
      ],
      walls: { rear: garage },
      homes: [
        ['w1302322195', 'C', { walls: { rear: garage, left: flank } }],
        ['w1302322194', 'C'],
        ['w1302322196', 'C', { paint: '#524a3c' }],
        ['w1302322197', 'C', { walls: { rear: garage, right: flank } }],
      ],
    },
    {
      // Florey to Aston, s115.93 to 81.57 m. Sutton's first visible SW
      // fold slopes towards the right. Estimate two mirrored pairs with
      // 2.08 m decks in these 8.56–8.62 m plots. Keep both end heights.
      type: 'cubeTown',
      ...west,
      ...walton,
      depth: 12.67,
      eaves: 7.08,
      ridge: 11.08,
      patches: [[0.48, 3.16, 0, 2.57, 'board:#23292b']],
      homes: [
        ['w906215701', 'R', { main: [2.08, 9], walls: { rear, left: byDeck(false) } }],
        ['w906215702', 'L', { main: [-0.4, 6.48], walls: { rear, right: byDeck(true) } }],
        ['w906215703', 'R', { main: [2.08, 9], walls: { rear, left: byDeck(false) } }],
        ['w640386500', 'L', { main: [-0.4, 6.48], walls: { rear, right: byDeck(true) } }],
      ],
    },
    {
      type: 'cubeTown',
      ...west,
      ...walton,
      depth: 13.68,
      patches: [[0.48, 3.16, 0, 2.57, 'board:#23292b']],
      homes: [
        ['w906215698', 'L', { main: [-0.4, 6.32], walls: { rear, left: flank, right: byDeck(true) } }],
        ['w906215699', 'R', { main: [2.08, 8.8], walls: { rear, left: byDeck(false) } }],
        ['w906215700', 'L', { main: [-0.4, 6.32], walls: { rear, right: byDeck(true) } }],
        ['w640386502', 'R', { main: [2.08, 8.8], walls: { rear, left: byDeck(false), right: flank } }],
      ],
    },
    {
      // Short pairs either side of the Huxley and Stickfast crossings.
      type: 'cubeTown',
      ...east,
      depth: 10.77,
      homes: [
        ['w1127507071', 'C', { walls: { rear, left: flank } }],
        ['w1127507072', 'C', { walls: { rear, right: flank } }],
      ],
    },
    {
      type: 'cubeTown',
      ...east,
      depth: 11.28,
      eaves: 6.78,
      ridge: 10.39,
      knee: [3.42, 1.6],
      ...folded,
      homes: [
        ['w1127507073', 'L', { main: [-0.4, 5.62], walls: { rear, left: flank, right: byDeck(true) } }],
        ['w1127507074', 'R', { main: [1.8, 8], walls: { rear, left: byDeck(false) } }],
        ['w1127507075', 'L', { main: [-0.4, 5.62], walls: { rear, right: byDeck(true) } }],
        [
          'w993665359',
          'R',
          {
            main: [1.8, 8],
            cover: 'felt:#b4a794',
            gutter: '#887d6f',
            walls: { rear, left: byDeck(false), right: courtEnd },
          },
        ],
      ],
    },
    {
      type: 'cubeTown',
      ...east,
      ...folded,
      depth: 11.81,
      eaves: 6.78,
      ridge: 10.39,
      knee: [3.42, 1.6],
      patches: [[0.52, 3.16, 0, 2.57, 'board:#23292b']],
      homes: [
        [
          'w1127507077',
          'L',
          { main: [-0.4, 5.96], tall: [1.84, 2.19], walls: { rear, left: stickfastEnd, right: byDeck(true) } },
        ],
        ['w860345161', 'R', { main: [1.81, 8.1], walls: { rear, left: byDeck(false), right: floreyEnd } }],
      ],
    },
    {
      type: 'cubeTown',
      ...east,
      ...walton,
      depth: 13.29,
      homes: [
        [
          'w640386503',
          'L',
          { main: [-0.4, 6.02], footway: 1.69, walls: { rear, left: flank, right: byDeck(true) } },
        ],
        ['w906215697', 'R', { main: [1.88, 8.3], walls: { rear, left: byDeck(false) } }],
        ['w906215696', 'L', { main: [-0.4, 6.02], walls: { rear, right: byDeck(true) } }],
        [
          'w906215695',
          'R',
          { main: [1.88, 8.3], footway: 1.62, walls: { rear, left: byDeck(false), right: flank } },
        ],
      ],
    },
  ],
  blocks: [
    // Small service house beyond the bend. The map gives the NE fall
    // of its single slope and EA the range. Door layout is estimated.
    [
      'w1301991782',
      'store',
      {
        front: 3,
        roof: 'lean',
        eaves: 3.2,
        ridge: 4.7,
        wall: 'brick:#b3a28a',
        cover: 'zinc:#676761',
        walls: { 3: ['LL'], 2: ['.s'], 0: ['s.'] },
        usual: ['.'],
        door: '#55534e',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
