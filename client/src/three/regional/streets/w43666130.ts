import type { StreetStudy } from '../streetStudies'

// Scotland Road, 36 and 38. White segmental bays over red brick, pale
// render and red toothed quoins. The porch is a round-headed opening.
// https://www.rightmove.co.uk/house-prices/details/e723293b-a028-4760-9fc8-9600703131ec
// The next two pairs have related widths and lower EA TL4555 ridges.
// Their colour, porch and joinery are local inferences. The continuous
// frontage ends at each side path. Keep the gardens off the pavement.
const red = 'brick:#a55540:#ac947f:0.49'
const light = 'render:#ede8da'
export default {
  homes: [
    {
      type: 'tallBaySemi',
      edge: 2,
      eaves: 5.441,
      ridge: 7.63,
      cover: 'plain:#784d39',
      crest: '#894d39',
      wall: light,
      sides: 'gault:#baa47b',
      quoins: red,
      stackWall: red,
      stackBand: red,
      stackHigh: 1.316,
      potColour: '#9a5439',
      gutter: '#3e3731',
      trim: '#e8e4d6',
      door: 1.218,
      doorStyle: 'half',
      porch: 'arch',
      porchSize: [1.542, 0.819],
      ring: red,
      patches: [[0.193, 2.207, 0.12, 1.814, red]],
      upperWindows: [[0.219, 1.37, 2, 4.862, 1.403]],
      bay: {
        shape: 'canted',
        storeys: 2,
        wide: 2.791,
        out: 0.673,
        at: 0.687,
        lights: 3,
        base: red,
        apron: light,
        top: 'flat',
      },
      frame: '#f1eee5',
      glazing: 'top',
      garden: 'open',
      divider: 'hedge',
      dividerHigh: 1.07,
      leaves: '#556b34',
      drive: 'full',
      paving: 'gravel',
      screen: true,
      bins: false,
      homes: [
        ['w108259557', 'R', { paint: '#e2e0d7' }],
        ['w430251596', 'L', { paint: '#74878a', wall: 'render:#e6e2d6', drive: 'none', garden: 'hedge' }],
        [
          'w108259566',
          'R',
          { paint: '#3e5055', eaves: 5.363, ridge: 7.597, wall: 'render:#e3ddcb', drive: 'front' },
        ],
        [
          'w430251604',
          'L',
          {
            paint: '#744238',
            eaves: 5.363,
            ridge: 7.597,
            wall: 'gault:#cdb18b',
            porch: 'recess',
            patches: [],
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w880925902',
          'R',
          {
            paint: '#526259',
            eaves: 5.209,
            ridge: 7.334,
            wall: 'gault:#bda680',
            drive: 'front',
            garden: 'hedge',
            patches: [],
          },
        ],
        [
          'w880925903',
          'L',
          {
            paint: '#633b31',
            eaves: 5.209,
            ridge: 7.334,
            wall: 'render:#e6dcc7',
            drive: 'front',
            garden: 'hedge',
            paving: 'concrete',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
