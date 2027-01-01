import type { WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Florey Terrace west, the two-storey row with occupied roofs north of
// the footway and the three-storey row across the swale. EA 2022 gives 6.6–6.7
// to 9.5–9.6 m to the north and 9.4–10.5 m opposite.
// Hill’s June 2023 street plan, and the walks photographed in 2023.
// https://www.knightspark-eddington.co.uk/wp-content/uploads/2023/06/32501_HILL_Knights_Park_host_brochure_Update_v9_LR.pdf#page=6
// https://alisonbrooksarchitects.com/knights-park-reconnaisance-eddington-cambridge/
// The zinc dormers simplify the folds. Handing, colours, lengths of paved
// approaches and placement of crossings are estimated.
const back: WallPlan = {
  lower: [[0.5, 4.42, 3, 2.56, 2.4]],
  upper: [
    [0.28, 2.18, 2],
    [0.75, 1.95, 2],
  ],
}
const flank: WallPlan = {
  lower: [
    [0.25, 0.93, 1],
    [0.74, 1.33, 1],
  ],
  upper: [
    [0.27, 1.31, 1],
    [0.64, 0.97, 1],
  ],
}

// Bidwells, photograph 01. Narrow utility light and sliding doors to the
// enclosed lawn, then an upper terrace next to a wide single window.
// Keep a link behind the board fences to the existing garage building.
const gardenBack: WallPlan = {
  lower: [
    [0.18, 0.91, 1, 2.34, 2.24],
    [0.626, 2.28, 3, 2.34, 2.24],
  ],
  upper: [
    [0.154, 1.85, 2, 4.96, 0.81],
    [0.626, 2.28, 2, 5.34, 1.86],
  ],
}

export default {
  homes: [
    {
      type: 'cubeTown',
      edge: 0,
      depth: 14.48,
      floors: 2,
      eaves: 6.68,
      ridge: 9.58,
      parapet: 0,
      knee: [2.36, 0.92],
      ridgeAt: 4.4,
      wall: 'brick:#8b7967',
      upper: 'brick:#cbbba1',
      split: 3.08,
      cover: 'zinc:#777066',
      trim: '#776355',
      frame: '#493f39',
      paint: '#504237',
      dormerWall: 'zinc:#d1c7b4',
      dormers: [
        [0.265, 2.05, 2, 8.81, 1.76],
        [0.72, 2.26, 2, 8.81, 1.76],
      ],
      heads: [2.56, 5.74],
      tall: [2.42, 2.12],
      door: 1.16,
      doorStyle: 'tall',
      lower: [[0.657, 3.46, 3]],
      upperWindows: [
        [0.247, 1.89, 2],
        [0.727, 2.44, 2],
      ],
      juliet: 'bars',
      flatBacks: true,
      walls: { rear: back },
      garden: 'paved',
      // A 35 cm skirt takes the paving just under the 1.64 m walk.
      // The last apron follows its turn along the path to Ash.
      footway: 1.1,
      homes: [
        ['w640386489', 'R', { road: 'w938363223', walls: { rear: back, left: flank } }],
        ['w906215694', 'R'],
        ['w906215693', 'R', { wall: 'brick:#867564' }],
        ['w906215692', 'R'],
        ['w906215691', 'R'],
        ['w906215690', 'R', { walls: { rear: back, right: flank } }],
      ],
    },
    {
      // Bidwells' second photograph of the terrace looks across the swale
      // to Nos. 2–8. Full-height return and deep loggia above the door.
      // https://www.bidwells.co.uk/properties/reapit/lettings/cb3/florey-terrace-cambridge/
      type: 'flushRow',
      edge: 2,
      depth: 11.46,
      floors: 3,
      eaves: 9.78,
      ridge: 10.37,
      parapet: 0,
      mono: 'rear',
      overhang: 0.04,
      wall: 'brick:#c0a895',
      cover: 'zinc:#948e83',
      paint: '#41342f',
      trim: '#7c7062',
      frame: '#554735',
      pipes: 'stack',
      heads: [2.34, 5.31],
      tall: [2.24, 2],
      porch: 'none',
      door: 1.17,
      doorStyle: 'tall',
      lower: [[0.71, 2.03, 2]],
      upperWindows: [
        [0.18, 1.97, 2, 5.23, 2.54],
        [0.71, 1.9, 2],
      ],
      walls: { rear: gardenBack },
      fences: [['fence', [0, 11.56], [0, 17.88], 1.78, '#9d8268']],
      flatBacks: true,
      footway: 6.12,
      garden: 'paved',
      homes: [
        ['w906215709', 'R', { fences: [], walls: { rear: gardenBack, left: flank } }],
        ['w906215710', 'R', { eaves: 9.99, ridge: 10.02 }],
        ['w906215711', 'R', { wall: 'brick:#c7b19e' }],
        ['w906215712', 'R', { paint: '#4b3d34' }],
        ['w640386498', 'L', { eaves: 9.88, ridge: 9.94, walls: { rear: gardenBack, right: flank } }],
      ],
    },
  ],
} satisfies StreetStudy
