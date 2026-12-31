import type { StreetStudy } from '../streetStudies'

// The guesthouse at 82 frames the paired red roofs on its right and
// the white detached house on its left. In the two undated views
// the rooflight, stack, pale fencing and upper casements are visible.
// https://www.expedia.co.uk/Cambridge-Hotels-Arbury-Manor.h48518327.Hotel-Information
// https://www.klook.com/en-US/hotels/detail/323556-north-cambridge-guesthouse/
// The survey shows the long loft at 78 and a small return to 84.
// Door colours and openings behind the fence are estimates.
const red = 'brick:#9d553d'
const cream = 'render:#efece4'
const brown = 'concrete:#6a5a4e'

export default {
  homes: [
    {
      type: 'estateRow',
      edge: 3,
      eaves: 5.269,
      ridge: 7.988,
      ridgeAt: 5.912,
      roof: 'hip',
      depth: 11.632,
      cover: brown,
      crest: '#6a5245',
      gutter: '#e3e2d8',
      trim: '#eeebe3',
      pipe: '#453b37',
      wall: red,
      sill: '#f1ebe3',
      frame: '#f0eee8',
      doorStyle: 'half',
      glazing: 'plain',
      heads: [2.252, 4.947],
      garden: 'open',
      paving: 'concrete',
      drive: 'none',
      bins: false,
      homes: [
        [
          'w162274053',
          'L',
          {
            plot: 13.024,
            paint: '#334c43',
            door: 4.111,
            stack: 'right',
            stackWall: 'brick:#954d36',
            pots: 2,
            stackHigh: 0.917,
            lower: [
              [0.178, 1.288, 2],
              [0.742, 2.759, 3],
            ],
            upperWindows: [
              [0.142, 1.417, 2],
              [0.472, 1.142, 2],
              [0.763, 2.637, 2],
            ],
            roofLights: [0.597],
            rearDormers: [[0.558, 4.611, 4, 7.544, 1.086]],
            dormerWall: red,
            dormerRoof: 'flat',
            rear: { eaves: 2.927, ridge: 3.533, roof: 'lean' },
            fences: [
              ['fence', [-0.557, -10.162], [-0.497, 4.911], 1.759, '#b19369'],
              ['fence', [-0.552, -10.162], [2.959, -10.528], 1.713, '#b19369'],
              ['fence', [5.348, -10.782], [8.503, -11.115], 1.748, '#b19369'],
            ],
          },
        ],
        [
          'w176655752',
          'L',
          {
            plot: 13.811,
            paint: '#304452',
            door: 1.109,
            wall: 'brick:#a35c41',
            lower: [
              [0.426, 1.634, 2],
              [0.784, 2.445, 3],
            ],
            upperWindows: [
              [0.179, 1.624, 2],
              [0.474, 1.286, 2],
              [0.792, 2.088, 2],
            ],
            rear: { eaves: 2.683, ridge: 3.33, roof: 'lean' },
            fences: [['hedge', [2.374, -11.944], [7.923, -12.092], 1.318]],
          },
        ],
      ],
    },
    {
      type: 'estateRow',
      edge: 5,
      wall: cream,
      trim: '#2f353c',
      pipe: '#282e35',
      cover: 'slate:#576372',
      gutter: '#272d35',
      frame: '#36383a',
      roof: 'hip',
      ridges: 'across',
      eaves: 5.186,
      ridge: 7.459,
      depth: 9.794,
      rear: { eaves: 4.641, ridge: 6.428, roof: 'hip' },
      glazing: 'top',
      sill: '#e1ddd7',
      door: 5.689,
      doorStyle: 'panel',
      paint: '#39445c',
      upperWindows: [
        [0.278, 2.092, 3],
        [0.748, 2.136, 3],
      ],
      lower: [[0.283, 2.19, 3]],
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      plot: 4.321,
      bins: false,
      fences: [['hedge', [0.067, -2.488], [3.871, -2.808], 1.465]],
      homes: [['w162274341', 'L']],
    },
  ],
} satisfies StreetStudy
