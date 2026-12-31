import type { HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Grayling Close, looking north-west towards High Street in January
// 2023. https://www.geograph.org.uk/photo/7391804. The seven houses
// marked as one storey have two rows of lights, with the eaves about
// 5.8 m above the garden on the EA composite. No chimney stacks.
// The six at the end face the footpath. Bush & Co's exterior shows
// the short bathroom casement and the flat canopy over a brick store.
// https://www.onthemarket.com/details/17744355/ (number not given).
const buff = 'gault:#b79f84:#ad8b6c:0.42'
const white = '#edece6'
const terrace: HomeOptions = {
  floors: 2,
  eaves: 5.813,
  ridge: 7.289,
  cover: 'concrete:#514b43',
  crest: '#5a5047',
  trim: '#e6e5de',
  gutter: '#e3e2dd',
  pipe: '#e0dfdc',
  wall: buff,
  glazing: 'top',
  frame: white,
  sill: '#e8e8df',
  door: 2.056,
  doorStyle: 'half',
  paint: '#eae8e0',
  lower: [[0.739, 1.86, 2, 2.393, 1.182]],
  upperWindows: [
    [0.286, 1.97, 3, 4.956, 0.749],
    [0.739, 1.855, 2, 4.954, 1.086],
  ],
  walls: { left: {}, right: {} },
  drive: 'none',
  paving: 'concrete',
  screen: false,
  stack: 'none',
  // An open landing, extending right of the store. The entrance to
  // the latter is on the return. Both doors and the windows stay shut.
  add: [
    {
      at: [0.035, 1.292, -1.339, 0],
      wing: {
        eaves: 2.693,
        cover: 'felt:#57554f',
        trim: white,
        wall: buff,
        paint: '#3d4140',
        walls: { front: {}, left: {}, right: { lower: [[0.5, 0.764, 0]] } },
      },
    },
    { at: [1.292, 2.817, -1.339, 0], wing: { eaves: 2.693, open: 2.492, cover: 'felt:#57554f', trim: white } },
    { at: [2.677, 2.746, -1.289, -1.218], wing: { eaves: 2.496, wall: 'render:#efede6', trim: white } },
  ],
}
export default {
  footway: 1.596,
  tarmac: true,
  // Cars on the terrace side only. Leave the mouth and turning end open.
  parking: [
    [1, 15.972, 1.886, 6, true],
    [1, 22.619, 1.872, 4],
    [1, 29.332, 1.877, 3, true],
    [1, 35.62, 1.895, 3, true],
    [1, 51.592, 1.883, 6, true],
  ],
  homes: [
    {
      type: 'estateRow',
      ...terrace,
      edge: 1,
      wall: 'gault:#a58d73:#977a60:0.42',
      gutter: '#403a35',
      trim: '#67605b',
      divider: 'hedge',
      dividerHigh: 1.017,
      garden: 'hedge',
      gardenWall: 'brick:#815541',
      leaves: '#687345',
      homes: [
        ['w1038236618', 'L', { garden: 'beds', paint: '#e1dfd0' }],
        ['w1038236619', 'L', { paint: '#46565e', glazing: 'mixed' }],
        ['w1038236620', 'L', { garden: 'wall', gardenWall: 'gault:#a5937c', paint: '#463f3b' }],
        ['w1038236621', 'L', { garden: 'open', paint: '#4f6264', bins: true }],
        ['w1038236622', 'L', { paint: '#e2ded1', leaves: '#516839' }],
        ['w1038236623', 'L', { garden: 'privet', paint: '#e5e4de', glazing: 'mixed', divider: 'rail' }],
        ['w135763036', 'L', { garden: 'wall', paint: '#794c3d', divider: 'rail' }],
      ],
    },
    {
      type: 'estateRow',
      ...terrace,
      road: 'w135697409',
      edge: 2,
      garden: 'open',
      plot: 3.684,
      homes: [
        ['w135763039', 'L', { garden: 'beds', paint: '#51555b' }],
        ['w1038236617', 'L', { garden: 'hedge', leaves: '#7a8546' }],
        ['w1038236616', 'L', { paint: '#505458', glazing: 'mixed' }],
        ['w1038236615', 'L', { paint: '#8ca799', bins: true }],
        ['w1038236614', 'L', { garden: 'beds', paint: '#575e61' }],
        ['w1038236613', 'L', { garden: 'hedge', paint: '#e3e0ce', leaves: '#76804e' }],
      ],
    },
    // The separate north house has white barge boards, a three-light
    // and a smaller two-light window in the gable above the dark fence.
    {
      type: 'estateRow',
      edge: 3,
      floors: 2,
      eaves: 5.55,
      ridge: 6.821,
      wall: 'gault:#ad9576',
      cover: 'concrete:#584e43',
      trim: white,
      gutter: '#3e3f3c',
      sill: white,
      overhang: 0.205,
      frame: white,
      glazing: 'plain',
      stack: 'none',
      door: 3.67,
      doorStyle: 'half',
      porch: 'hood',
      lower: [
        [0.226, 1.668, 2],
        [0.766, 1.937, 3],
      ],
      upperWindows: [
        [0.208, 1.64, 2],
        [0.506, 1.129, 2],
        [0.788, 1.727, 3],
      ],
      walls: {
        right: {
          lower: [[0.341, 1.564, 3]],
          upper: [
            [0.317, 1.763, 3, 4.719, 0.98],
            [0.72, 1.211, 2, 4.709, 0.92],
          ],
        },
      },
      garden: 'open',
      paving: 'concrete',
      homes: [['w135762746', 'L', { paint: '#44433d' }]],
    },
  ],
} satisfies StreetStudy
