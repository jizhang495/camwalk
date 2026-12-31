import type { StreetStudy } from '../streetStudies'

// Last house before the path to Leys Road. Use the longer run of
// Highworth Avenue to set out the little path through its front garden.
export default {
  homes: [
    // The narrow detached house immediately before the Leys cycle cut
    // has an asymmetric timbered gable, a dark bay with leaded lights
    // and a small shelter of red tiles on the lower right.
    // https://www.rightmove.co.uk/house-prices/details/fdc541b3-4cf3-4441-a245-369acef2a5df
    {
      type: 'detached',
      edge: 3,
      road: 'w1113776309',
      eaves: 5.544,
      ridge: 7.115,
      roof: 'hip',
      wall: 'dash:#e5ded1',
      cover: 'plain:#6d584a',
      trim: '#413c37',
      frame: '#e2ddcf',
      gutter: '#292727',
      stack: 'none',
      plinth: 'painted:#6b5545',
      sill: '#393636',
      glazing: 'bars',
      door: 1.868,
      doorStyle: 'panel',
      paint: '#292727',
      porch: 'hood',
      porchAt: 0.212,
      porchSize: [2.914, 0.764],
      porchPaint: '#272628',
      hood: 'plain:#b46943',
      bay: {
        at: 0.708,
        wide: 2.576,
        out: 0.613,
        shape: 'canted',
        top: 'hood',
        lights: 3,
        paint: '#302d2b',
        base: 'dash:#e3daca',
      },
      lower: [[0.113, 0.526, 1, 2.062, 1.076]],
      upperWindows: [
        [0.221, 0.934, 2],
        [0.707, 1.395, 3],
      ],
      heads: [2.512, 5.012],
      tall: [1.611, 1.237],
      gables: [{ wide: 4.069, at: 0.698, out: 0.13, top: 7.352, timber: '#403934', wall: 'dash:#e6ded1' }],
      plot: 4.126,
      paving: 'flags',
      drive: 'none',
      garden: 'open',
      screen: false,
      leaves: '#63813c',
      fences: [
        ['hedge', [0.128, -2.579], [0.113, -0.946], 1.456],
        ['hedge', [7.125, -0.454], [7.12, -4.437], 2.067],
      ],
      homes: [['w166367536', 'R']],
    },
  ],
} satisfies StreetStudy
