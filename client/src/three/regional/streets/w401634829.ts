import type { StreetStudy } from '../streetStudies'

// Three pairs looking north across the south arm of Montreal Square.
// OSM Dec 2026. EA 1 m roof ranges, 2022 composite. Align the eaves
// across the shared walls. Estimate the roof of the smaller pair facing
// Montreal Road from the square. The clipped fronts, painted brick,
// window divisions, roof coverings and corner treatment are conjectural.
// Montreal Square solid brick stock, early 20th century, checked Dec 2026.
// https://www.streetdossier.com/streets/montreal-square-cambridge/
const cream = 'painted:#e1ddcf'
const russet = 'brick:#9d6755'
export default {
  homes: [
    {
      type: 'councilPlain',
      road: 'w132851734',
      edge: 1,
      roof: 'hip',
      cover: 'plain:#635045',
      wall: russet,
      trim: '#eee8de',
      stackWall: 'brick:#885645',
      stack: 'far',
      gutter: '#3e4140',
      pots: 4,
      garden: 'hedge',
      screen: false,
      drive: 'none',
      porch: 'hood',
      paving: 'flags',
      eaves: 5.62,
      ridge: 7.6,
      depth: 7.7,
      glazing: 'bars',
      upperWindows: [
        [0.23, 0.87, 2],
        [0.67, 1.53, 3],
      ],
      lower: [[0.665, 1.75, 3]],
      homes: [
        ['w132851729', 'R', { paint: '#3c505e', depth: 8.94, wall: 'brick:#91634c', garden: 'open' }],
        ['w430376262', 'L', { paint: '#2e4539', depth: 8.94, wall: cream, garden: 'picket' }],
        ['w132851727', 'R', { paint: '#672f2c', wall: cream, porch: 'lean', garden: 'hedge' }],
        ['w430376282', 'L', { paint: '#24403a', porch: 'lean', garden: 'privet' }],
        ['w132851728', 'R', { paint: '#354352', depth: 8.2, wall: 'brick:#a47356', garden: 'hedge' }],
        [
          'w430376316',
          'L',
          { paint: '#76473c', depth: 8.2, garden: 'open', walls: { left: { upper: [[0.55, 0.91, 2]] } } },
        ],
      ],
    },
    // Leave room on the pavement. The raw wall is at 3.3 m from the axis.
    {
      type: 'councilPlain',
      edge: 2,
      depth: 7.32,
      setBack: 1.86,
      eaves: 5.57,
      ridge: 7.52,
      wall: russet,
      stackWall: russet,
      roof: 'gable',
      cover: 'slate:#5c6062',
      garden: 'paved',
      bins: false,
      screen: false,
      drive: 'none',
      porch: 'recess',
      homes: [
        ['w132851731', 'L', { paint: '#37515a', lintel: 'gault:#c3aa83' }],
        ['w430376349', 'R', { paint: '#683532', wall: 'painted:#dfdfd4', gutter: '#292c2c' }],
      ],
    },
  ],
} satisfies StreetStudy
