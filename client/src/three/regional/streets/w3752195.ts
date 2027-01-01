import type { StreetStudy } from '../streetStudies'
import { slab, shortRow, twoLights, utility } from '../stanesfieldRoad'
import { broad, chalk, corner, paving, red, store } from '../whitehillRoad'

// Thorleye Road. The listed cherries and service trees, and the
// different setbacks on the two sides, guide the grass and drives.
// Crossings and the separate paths round the bend remain clear.
// https://www.cambridge.gov.uk/media/wptjq1k2/schedule-2569-cambridge-city-council.pdf
export default {
  surface: 'asphalt:#8d8a83',
  tarmac: true,
  homes: [
    // At Whitehill Road the short pairs turn at a shared wall. Match
    // the two pitches in absolute height across the sloping plots.
    // https://www.rightmove.co.uk/house-prices/details/418a6495-10a3-41d6-bea8-985582831c42
    // https://www.rightmove.co.uk/house-prices/details/4f3e6e14-d823-4e32-b5a1-5d00b014b1b8
    {
      ...broad,
      drive: 'none',
      garden: 'open',
      wall: 'brick:#bc8869:#d19f73:0.45',
      homes: [
        [
          'w430080283',
          'L',
          {
            edge: 3,
            ...corner(8.566, [8.29, 10.73]),
            door: 1.58,
            frame: '#493d38',
            trim: '#443a35',
            porch: 'lean',
            porchSize: [8.03, 0.82],
            porchAt: 0.508,
            hood: 'concrete:#6f5543',
            paving: 'gravel',
            plot: 1.06,
            lower: [
              [0.417, 0.94, 1],
              [0.748, 1.92, 3],
            ],
            upperWindows: [
              [0.12, 1.29, 2],
              [0.417, 0.92, 2],
              [0.752, 1.91, 3],
            ],
            stack: 'none',
          },
        ],
        [
          'w430080415',
          'R',
          {
            edge: 3,
            ...corner(8.78, [8.29, 10.73]),
            door: 3.1,
            paint: '#515244',
            paving: 'concrete',
            plot: 1.61,
            stack: 'middle',
          },
        ],
        [
          'w168714068',
          'R',
          {
            edge: 2,
            ...corner(8.23, [8.72, 11.16]),
            door: 3.28,
            paint: '#99291c',
            porchSize: [1.98, 0.71],
            hood: chalk,
            lower: [
              [0.156, 0.85, 1],
              [0.721, 2.1, 3],
            ],
            upperWindows: [
              [0.16, 1.03, 2],
              [0.407, 0.89, 2],
              [0.721, 2.08, 3],
            ],
            paving: 'concrete',
            plot: 3.4,
            stack: 'left',
            stackIn: 2.2,
          },
        ],
        [
          'w430080377',
          'R',
          {
            edge: 2,
            ...corner(8.04, [8.72, 11.16]),
            door: 2.16,
            lower: [[0.637, 2.12, 3]],
            paint: chalk,
            porch: 'lean',
            porchSize: [5.2, 0.92],
            porchAt: 0.44,
            plot: 2.86,
            stack: 'middle',
          },
        ],
      ],
    },
    // 7 and 9. Application TBSQOXDXM2H00 in March 2026 is a
    // proposal. Retain the existing pitch measured in the survey.
    // https://docs.planning.org.uk/20260321/179/TBSQOXDXM2H00/3wrrjrjvf63o8w7v.pdf#page=1
    {
      ...slab,
      edge: 0,
      depth: 8.57,
      eaves: 5.04,
      ridge: 7.38,
      homes: [
        ['w168711303', 'L', { garden: 'picket', paint: '#5e4438', drive: 'front' }],
        ['w430080567', 'R', { garden: 'hedge', paint: chalk }],
      ],
    },
    // One end and centre stack are both visible in the June 2023
    // photograph of 15. The two thin upper lights flank a private
    // entrance. The projecting bay and lower wall are painted red.
    // https://www.rightmove.co.uk/house-prices/details/da052b37-346f-4392-80ed-125d99310e7b
    {
      ...shortRow,
      edge: 0,
      depth: 8.3,
      eaves: 5.02,
      ridge: 7.47,
      homes: [
        ['w168711301', 'R', { garden: 'picket', paint: chalk }],
        [
          'w430080079',
          'L',
          {
            garden: 'hedge',
            paint: '#4e463c',
            upperWindows: [
              [0.154, 1.03, 2],
              [0.565, 1.54, 2],
              [0.897, 0.51, 1],
            ],
          },
        ],
        [
          'w430080123',
          'R',
          {
            bins: false,
            door: 0.94,
            paint: chalk,
            wall: 'painted:#a44834',
            upper: 'brick:#b37b5d',
            patches: [[0.946, 0.64, 0.03, 2.32, 'plank:#302721']],
            split: 2.66,
            porch: 'lean',
            porchShared: false,
            porchSize: [6.32, 0.89],
            porchAt: 0.492,
            hood: 'plain:#a55d41',
            porchPaint: chalk,
            lower: [],
            upperWindows: [
              [0.145, 0.97, 2],
              [0.584, 1.48, 2],
              [0.897, 0.51, 1],
            ],
            bay: {
              shape: 'square',
              wide: 2.28,
              storeys: 1,
              out: 0.57,
              lights: 3,
              base: 'painted:#a44733',
              top: 'hood',
              at: 0.616,
            },
            garden: 'open',
            paving: 'flags',
          },
        ],
        ['w430080147', 'L', { paint: '#4d4441', garden: 'wall', drive: 'front' }],
      ],
    },
    // The wider pair has a shallower pitch, also visible in the
    // survey towards the junction. Its doors and side lights are
    // estimates from the broad fronts around Gerard Road.
    {
      ...broad,
      edge: 0,
      depth: 7.68,
      eaves: 5.04,
      ridge: 7.18,
      homes: [
        ['w168711282', 'L', { paint: '#4f3729', garden: 'open', drive: 'front' }],
        ['w430080189', 'R', { paint: chalk, garden: 'hedge', drive: 'none' }],
      ],
    },
    // The lean-to at 25 stands behind the corner of the main block.
    // The next pair repeats the narrow plan on the other side of Gerard
    // Road. The final pair is a little deeper.
    // https://www.rightmove.co.uk/house-prices/details/6cd53f27-767e-4681-b9f6-5d8fbd4dc80e
    {
      ...slab,
      edge: 0,
      depth: 8.14,
      eaves: 5.06,
      ridge: 7.47,
      homes: [
        [
          'w168711280',
          'L',
          {
            garden: 'hedge',
            hood: 'plain:#835239',
            porch: 'lean',
            porchSize: [5.94, 0.91],
            porchAt: 0.493,
          },
        ],
        [
          'w430080228',
          'R',
          {
            bins: false,
            door: 1.55,
            paint: '#513f39',
            porch: 'lean',
            hood: 'plain:#96593a',
            porchSize: [1.94, 0.78],
            drive: 'front',
            garden: 'open',
            paving: 'gravel',
            add: [
              {
                at: [6.42, 8.81, 2.32, 8.14],
                wing: {
                  roof: 'lean',
                  eaves: 2.47,
                  ridge: 3.09,
                  wall: 'board:#e7e2d5',
                  trim: chalk,
                  walls: { front: { lower: [[0.5, 1.24, 2, 2.14, 1.1]] }, right: {} },
                },
              },
            ],
          },
        ],
        ['w168711304', 'L', { garden: 'picket', paint: chalk }],
        ['w430080266', 'R', { garden: 'open', drive: 'front', paint: '#684c3e' }],
        ['w168711297', 'L', { depth: 8.55, garden: 'hedge', paint: '#5c4337' }],
        ['w430080312', 'R', { depth: 8.55, garden: 'wall', drive: 'front', paint: chalk }],
      ],
    },
    // The agent's October 2026 brochure confirms the wide plot at 35.
    // The end of the tall gable falls within the outline, with a low
    // side entrance and a nearer enclosed porch beneath it.
    // https://www.pocock.co.uk/property/thorleye-road-cambridge-cambridgeshire/
    // https://fs-06.apex27.co.uk/data_9c05/listing_985489_0030_90c1b6a4.pdf#page=1
    {
      ...slab,
      edge: 0,
      depth: 8.24,
      eaves: 5.18,
      ridge: 7.55,
      cover: 'plain:#835139',
      wall: 'brick:#aa6f4f:#c49371:0.26',
      homes: [
        [
          'w168711292',
          'L',
          {
            ...paving,
            main: [0.76, 7.83],
            side: false,
            door: 2.67,
            upperWindows: [
              [0.312, 1.1, 2],
              [0.622, 1.08, 2],
              [0.887, 1.03, 2],
            ],
            lower: [[0.744, 2.07, 2]],
            doorStyle: 'none',
            porch: 'none',
            paint: '#714327',
            add: [
              ...utility(-2.28, 0.77, 0.793, undefined, '#633921'),
              {
                at: [1.47, 3.86, -1.39, 0.03],
                wing: {
                  roof: 'hip',
                  eaves: 2.38,
                  ridge: 2.96,
                  cover: 'plain:#875235',
                  paint: '#764326',
                  trim: '#59331e',
                  walls: {
                    front: {
                      door: 0.5,
                      lower: [
                        [0.131, 0.44, 1, 2.19, 1.54],
                        [0.867, 0.45, 1, 2.19, 1.54],
                      ],
                    },
                  },
                },
              },
            ],
          },
        ],
        [
          'w430080344',
          'R',
          {
            main: [0, 6.98],
            side: false,
            door: 2.2,
            upperWindows: [
              [0.255, 0.97, 2],
              [0.559, 1.12, 2],
              [0.838, 1.08, 2],
            ],
            porch: 'gable',
            porchFoot: 'posts',
            porchFace: 'board:#e3e1d4',
            garden: 'wall',
            // The angled frontage leaves a strip in front of the wall.
            // Carry only the drive and the path to the pavement edge.
            footway: 4.96,
            crossing: 4.43,
            drive: 'front',
            paint: chalk,
          },
        ],
      ],
    },
    // The detached gable is on the public side of the Scout drive.
    // A shallow boarded lean-to encloses both the door and a small light.
    // https://www.rightmove.co.uk/house-prices/details/069641ae-a8da-4210-a47c-2772a388ea93
    {
      ...slab,
      edge: 0,
      depth: 8.35,
      eaves: 5.01,
      ridge: 7.38,
      homes: [
        [
          'w168711288',
          'R',
          {
            cover: 'concrete:#524f48',
            bins: false,
            stack: 'none',
            paint: chalk,
            lower: [[0.685, 1.92, 3]],
            upperWindows: [
              [0.213, 0.97, 2],
              [0.685, 1.91, 3],
            ],
            doorStyle: 'none',
            door: 0.96,
            porch: 'none',
            paving: 'gravel',
            add: [
              {
                at: [3.47, 6.33, -1.12, 0.02],
                wing: {
                  roof: 'lean',
                  eaves: 2.5,
                  ridge: 3.19,
                  wall: 'board:#8a775e',
                  paint: '#d2dde5',
                  walls: { front: { door: 0.668, lower: [[0.217, 0.73, 1, 2.19, 0.95]] }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
      ],
    },
    // The lower utility door and outer store at 12 are in the gap
    // beyond the main gable. The other pairs repeat the same width.
    // https://www.rightmove.co.uk/house-prices/details/b1137556-5c81-44b4-ab24-6b0537827c5f
    {
      ...slab,
      edge: 2,
      eaves: 5.04,
      ridge: 7.43,
      homes: [
        ['w430080008', 'L', { depth: 8.24, garden: 'picket', drive: 'front', paint: '#495548' }],
        ['w168714075', 'R', { depth: 8.24, garden: 'hedge', paint: chalk }],
        [
          'w430080097',
          'L',
          {
            depth: 8.13,
            porch: 'glazed',
            porchBase: red,
            paint: chalk,
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w168714065',
          'R',
          {
            ...paving,
            depth: 8.13,
            paving: 'block',
            door: 1.63,
            paint: chalk,
            hood: chalk,
            doorStyle: 'tall',
            lower: [[0.735, 2.08, 3]],
            add: utility(6.52, 9.06, 0.253, undefined),
          },
        ],
        ['w430080155', 'L', { depth: 8.19, garden: 'open', drive: 'front', paint: '#3b443d' }],
        ['w168714077', 'R', { depth: 8.19, garden: 'picket', paint: chalk }],
        ['w430080199', 'L', { depth: 8.16, garden: 'wall', drive: 'front', paint: '#673729' }],
        ['w168714074', 'R', { depth: 8.16, garden: 'open', drive: 'front', paint: chalk }],
      ],
    },
    // Both ends of one row, from the February and October 2014
    // listings. The later image shows the white link beside 30 and
    // the finish of 28 opposite the deeper entrance at 26.
    // https://www.rightmove.co.uk/house-prices/details/c418a0f2-4838-4fd1-a05c-4adb8fc4c311
    // https://www.rightmove.co.uk/house-prices/details/6926f5e2-532e-4e57-bfc9-5ec0aff07dbc
    {
      ...shortRow,
      edge: 2,
      depth: 8.44,
      eaves: 5.03,
      ridge: 7.46,
      homes: [
        [
          'w430080295',
          'R',
          {
            garden: 'picket',
            pickets: '#827158',
            paving: 'gravel',
            paint: chalk,
            wall: 'brick:#9e5d43:#854632:0.34',
            door: 0.9,
            add: [
              {
                at: [-2.46, 0.01, 0.07, 3.04],
                wing: {
                  roof: 'shed',
                  eaves: 2.43,
                  ridge: 2.83,
                  wall: 'board:#dfded8',
                  trim: chalk,
                  paint: '#bc7741',
                  walls: { front: { door: 0.746 }, left: {} },
                },
              },
            ],
          },
        ],
        [
          'w430080260',
          'L',
          {
            paint: chalk,
            wall: 'portland:#cebb9d',
            upper: 'render:#c4a473',
            split: 2.61,
            garden: 'beds',
            drive: 'none',
          },
        ],
        [
          'w430080238',
          'R',
          {
            porch: 'none',
            doorStyle: 'none',
            door: 1.04,
            lower: [],
            paint: chalk,
            add: [
              {
                at: [0.75, 6.51, -1.1, 0.01],
                wing: {
                  roof: 'lean',
                  eaves: 2.37,
                  ridge: 2.88,
                  cover: 'concrete:#6c5135',
                  trim: '#514438',
                  walls: { front: { door: 0.837, lower: [[0.301, 2.04, 2, 2.18, 1.35]] } },
                },
              },
            ],
          },
        ],
        [
          'w168714064',
          'L',
          {
            ...paving,
            cover: 'concrete:#504746',
            paint: '#254039',
            porchShared: false,
            porchSize: [1.73, 0.68],
            porchFoot: 'posts',
            porchPaint: '#54402f',
            add: utility(6.52, 8.93, 0.25, undefined, '#49372f'),
          },
        ],
      ],
    },
    // Single white fascia over a white garage, side light and door.
    // The adjacent pairs repeat the two small opening groups.
    // https://www.rightmove.co.uk/house-prices/details/e3cd09bc-21b4-432f-bbc7-0d94533071ad
    {
      ...twoLights,
      edge: 2,
      depth: 8.49,
      eaves: 5.03,
      ridge: 7.36,
      homes: [
        ['w430080322', 'L', { drive: 'front', garden: 'open', paint: '#48352b' }],
        ['w168714060', 'R', { garden: 'picket', paint: chalk, add: store(6.62, 9.03) }],
        [
          'w430080350',
          'L',
          {
            depth: 8.23,
            porch: 'lean',
            porchSize: [2.21, 0.91],
            hood: 'plain:#844628',
            garden: 'wall',
            paint: chalk,
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w168714084',
          'R',
          {
            ...paving,
            depth: 8.23,
            doorStyle: 'none',
            door: 1.43,
            porch: 'none',
            cover: 'plain:#8b5d48',
            paint: chalk,
            add: [
              {
                at: [4.04, 9.45, -1.01, 0.01],
                wing: {
                  roof: 'flat',
                  eaves: 2.8,
                  trim: chalk,
                  paint: chalk,
                  walls: {
                    front: {
                      door: 0.162,
                      lower: [
                        [0.318, 0.52, 1, 2.15, 1.19],
                        [0.726, 2.34, 0],
                      ],
                    },
                    left: {},
                    right: {},
                  },
                },
              },
              {
                at: [6.33, 9.45, 0, 4.96],
                wing: { roof: 'flat', eaves: 2.8, trim: chalk, walls: { front: {}, right: {} } },
              },
            ],
          },
        ],
      ],
    },
    // The boarded door and a separate casement are under a lower,
    // continuous strip of tiles. The left side is partly screened.
    // https://www.rightmove.co.uk/house-prices/details/f4e5fab0-fd90-4d78-8f88-9a93801199b6
    {
      ...slab,
      edge: 2,
      depth: 8.74,
      eaves: 5.15,
      ridge: 7.48,
      side: false,
      homes: [
        [
          'w430080388',
          'L',
          {
            main: [1.1, 8.14],
            door: 2.69,
            paint: chalk,
            upperWindows: [
              [0.253, 1.04, 2],
              [0.54, 1.17, 2],
              [0.793, 1.06, 2],
            ],
            garden: 'picket',
            drive: 'none',
          },
        ],
        [
          'w168714083',
          'R',
          {
            main: [0, 6.98],
            doorStyle: 'none',
            door: 2.41,
            porch: 'none',
            garden: 'open',
            drive: 'front',
            paving: 'block',
            lower: [[0.768, 2.49, 3]],
            upperWindows: [
              [0.328, 1.08, 1],
              [0.634, 1.08, 1],
              [0.884, 1.07, 1],
            ],
            add: [
              {
                at: [4.34, 7.06, -1.83, 0.02],
                under: [4.34, 9.89],
                wing: {
                  roof: 'lean',
                  eaves: 2.42,
                  ridge: 2.78,
                  trim: '#524740',
                  wall: 'board:#774431',
                  paint: chalk,
                  walls: { front: { door: 0.506 }, left: {}, right: {} },
                },
              },
              {
                at: [7.06, 9.89, -1.83, 0.02],
                under: [4.34, 9.89],
                wing: {
                  roof: 'lean',
                  eaves: 2.42,
                  ridge: 2.78,
                  trim: '#524740',
                  wall: red,
                  walls: { front: { lower: [[0.528, 2.16, 3, 2.28, 1.33]] }, left: {}, right: {} },
                },
              },
              {
                at: [6.98, 9.89, 0, 5.09],
                wing: { roof: 'flat', eaves: 2.78, wall: red, walls: { front: {}, right: {} } },
              },
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
