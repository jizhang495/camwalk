import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Eden Street Backway: 3 to 9 Portland Place, whose fronts face a footpath in the west and
// whose back rooms stand in a row of low saw teeth on the lane.
//   https://www.geograph.org.uk/photo/5868817 (10 August 2018), the teeth from the south
//   https://www.geograph.org.uk/photo/1182442 (17 February 2009), rear windows and stacks
//   https://www.geograph.org.uk/photo/1217739 (17 February 2009), the teeth from the north
//   https://www.geograph.org.uk/photo/8098541 (18 July 2025), slates and the end stack
// Heights come from the 1 m survey. Seven equal widths follow from the length and the
// seven teeth. The fronts were not photographed, so doors, front windows and gardens are
// estimates. So is the house behind Eden House, which only the survey shows.
const white = '#efece3',
  black = '#2a2b2c'
const paints: `#${string}`[] = ['#33483f', '#e8e5da', '#6b2d33', '#23457c', '#e6e2d6', '#4b5c66', '#26282b']
const gardens = ['hedge', 'wall', 'beds', 'privet', 'wall', 'hedge', 'beds'] as const

export default {
  homes: [
    {
      type: 'roundDoorRow',
      edge: 30,
      road: 'w172296404',
      eaves: 4.95,
      ridge: 6.85,
      depth: 9.3,
      wall: 'gault:#9a8a6c',
      lintel: 'gault:#b3a27e',
      ring: 'gault:#b3a27e',
      imposts: white,
      reveals: white,
      sill: white,
      frame: white,
      gutter: '#2b2d2e',
      panes: [2, 2],
      heads: [2.25, 4.55],
      tall: [1.5, 1.35],
      lower: [[0.68, 1, 1]],
      upperWindows: [[0.68, 1, 1]],
      stack: 'far',
      stackRows: 1,
      pots: 3,
      potColour: '#b0563a',
      outrigger: false,
      drive: 'none',
      rear: false,
      walls: { rear: { lower: [], upper: [[0.3, 1.15, 2, 4.6, 1.05], [0.75, 0.75, 1, 4.6, 1.05]] } },
      homes: [
        [
          'w171465036',
          'R'.repeat(7),
          {
            each: Object.fromEntries(
              paints.map((paint, i): [number, HomeChange] => [
                i,
                {
                  paint,
                  garden: gardens[i],
                  // High at the north side, low over the black door on the lane.
                  add: [
                    {
                      at: [0, 4.3, 9.3, 12.35],
                      wing: {
                        eaves: 2.3,
                        ridge: 4,
                        roof: 'shed',
                        wall: 'gault:#c3b490',
                        paint: black,
                        trim: '#4d4a47',
                        walls: { rear: { door: 0.14, lower: [] } },
                      },
                    },
                  ],
                },
              ])
            ),
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 0,
      road: 'w3986846',
      eaves: 5.6,
      ridge: 8.5,
      depth: 6.6,
      main: [2.9, 8.6],
      door: 3.7,
      side: 2.4,
      rear: 2.6,
      wall: 'gault:#a8966f',
      frame: white,
      sill: white,
      gutter: '#2b2d2e',
      paint: '#4b5c66',
      outrigger: false,
      garden: 'none',
      homes: [['w171465035', 'L']],
    },
  ],
} satisfies StreetStudy
