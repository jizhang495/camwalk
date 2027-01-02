import type { StreetStudy } from '../streetStudies'

// The pair next to the Golden Hind. Geograph 5560761 and EA TL4560
// show a hip across both homes and two shallow roughcast gables.
// Leave the track beside Milton Road clear of the garden boundaries.
const buff = 'dash:#d5c6a6'
const red = 'brick:#975b45'
export default {
  homes: [
    {
      type: 'paleSemi',
      edge: 0,
      ridge: 8.116,
      eaves: 5.437,
      roof: 'hip',
      overhang: 0.226,
      cover: 'plain:#645045',
      crest: '#614d41',
      trim: '#59483b',
      gutter: '#37322d',
      pipe: '#3d3730',
      wall: buff,
      sides: 'gault:#d0b389',
      plinth: red,
      stack: 'far',
      stackWall: 'gault:#bb9c78',
      stackBand: 'brick:#765443',
      stackHigh: 0.747,
      pots: 4,
      potColour: '#704c39',
      gables: [{ at: 0.679, top: 7.119, wide: 4.019, wall: buff }],
      door: 1.294,
      doorStyle: 'half',
      paint: '#eae9df',
      porch: 'hood',
      porchSize: [2.221, 0.813],
      hood: 'plain:#614d3d',
      patches: [
        [0.187, 2.392, 0.198, 2.697, red],
        [0.192, 2.264, 2.712, 5.389, 'tile:#775043'],
      ],
      glazing: 'top',
      frame: '#f1efe5',
      sill: '#dedbd1',
      upperWindows: [
        [0.188, 1.189, 2, 5.036, 1.327],
        [0.683, 2.588, 3, 5.167, 1.677],
      ],
      bay: { shape: 'square', at: 0.675, wide: 2.971, out: 0.627, top: 'hood', base: red, lights: 4 },
      garden: 'hedge',
      leaves: '#47613c',
      footway: 11.934,
      drive: 'side',
      paving: 'concrete',
      screen: false,
      homes: [
        ['w128399156', 'L', { walls: { left: { upper: [[0.622, 0.829, 1]] } } }],
        [
          'w430251591',
          'R',
          {
            garden: 'open',
            fences: [['fence', [4.662, -0.621], [4.662, -5.28], 1.101, '#987556']],
            walls: {
              right: {
                lower: [[0.782, 0.853, 1]],
                upper: [
                  [0.139, 0.646, 1],
                  [0.647, 0.827, 1],
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
