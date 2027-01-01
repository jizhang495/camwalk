import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// D06 B784-07, the seven plots along the southern side of the
// cul-de-sac. Use the existing street and leave the cycle filter
// on Luard Road intact. Surface heights refer to EA TL4555, 2022.
// The older survey outlines predate the replacements at 3 and 5.
const close: HomeChange = {
  thrift: true,
  flatBacks: true,
  wall: 'brick:#a86547',
  cover: 'plain:#72513d',
  roof: 'hip',
  trim: '#e1dfd3',
  gutter: '#363733',
  frame: '#f2ede1',
  sill: '#c1b296',
  glazing: 'top',
  porch: 'hood',
  doorStyle: 'half',
  sideLight: false,
  bay: false,
  stack: 'none',
  screen: false,
  garden: 'hedge',
  drive: 'front',
  paving: 'gravel',
}

export default {
  homes: [
    // No. 1. The long front slope reaches a lower eave to the
    // east of the tall cross-gable. 26/00170/HFUL allows further
    // alterations but their extent on site is uncertain.
    {
      type: 'detached',
      ...close,
      edge: 2,
      roof: 'gable',
      wall: 'brick:#9d634d',
      cover: 'plain:#745640',
      eaves: 3.12,
      rearEaves: 5.24,
      ridge: 7.93,
      ridgeAt: 5.69,
      gables: [{ at: 0.758, wide: 5.18, top: 7.91, wall: 'board:#d8d4c8', window: [2.09, 3, 1.35, 0.61] }],
      paint: '#344c52',
      door: 4.32,
      porch: 'canopy',
      porchSize: [2.56, 1.15],
      lower: [
        [0.183, 2.51, 3],
        [0.484, 0.44, 1, 2.13, 1.89],
        [0.757, 2.67, 4],
      ],
      upperWindows: [],
      walls: {
        rear: {
          lower: [
            [0.31, 2.74, 3],
            [0.708, 3.32, 4, 2.19, 1.97],
          ],
          upper: [
            [0.21, 2.1, 3],
            [0.51, 1.19, 2],
            [0.768, 1.96, 3],
          ],
        },
      },
      drive: 'none',
      garden: 'none',
      homes: [['w172138995', 'L']],
    },
    // No. 2. The archive garden view shows the long roof behind
    // the beech hedge. A light upper storey stands out over the
    // west return. The side extension was revised in 20/04640/HFUL.
    {
      type: 'detached',
      ...close,
      edge: 4,
      roof: 'gable',
      eaves: 5.21,
      ridge: 7.23,
      depth: 8,
      wall: 'brick:#a2684c',
      cover: 'concrete:#72675e',
      trim: '#e7e4d9',
      paint: '#44605a',
      gutter: '#ededdf',
      frame: '#efeee9',
      sill: '#e1dccf',
      door: 5.84,
      porch: 'hood',
      porchSize: [2.49, 0.93],
      lower: [
        [0.139, 2.67, 4],
        [0.291, 0.85, 1],
        [0.573, 2.04, 3],
        [0.821, 3.16, 4],
      ],
      upperWindows: [
        [0.148, 2.37, 3],
        [0.361, 1.23, 2],
        [0.56, 2.13, 3],
        [0.829, 2.7, 4],
      ],
      stack: 'left',
      stackIn: 5.18,
      stackLong: 1.09,
      pots: 2,
      stackWall: 'brick:#a36b51',
      walls: {
        rear: {
          lower: [
            [0.584, 2.12, 3],
            [0.829, 1.54, 2],
          ],
          upper: [
            [0.586, 2.17, 3],
            [0.818, 1.26, 2],
          ],
        },
      },
      rear: {
        eaves: 5.39,
        roof: 'flat',
        wall: 'board:#dddeda',
        walls: { rear: { lower: [[0.5, 2.73, 4]], upper: [[0.51, 2.82, 4]] } },
      },
      garden: 'hedge',
      leaves: '#50662d',
      drive: 'front',
      paving: 'block',
      homes: [['w172139011', 'L']],
    },
    // No. 3. The 2021 report on No. 5 confirms the replacement
    // was under construction with a 9.1 m ridge. Follow the final
    // revision of 19/0484/FUL, with two hips on the street side.
    // https://democracy.cambridge.gov.uk/documents/s48066/190484FUL%20-%20Report.pdf#page=2
    {
      type: 'detached',
      ...close,
      edge: 2,
      stretch: [0.71, 2.72, 0.18, 2.39],
      depth: 11.04,
      eaves: 5.62,
      ridge: 9.1,
      wall: 'brick:#aa704d',
      cover: 'slate:#655f5f',
      trim: '#454444',
      frame: '#323938',
      sill: '#c7bcae',
      bay: {
        shape: 'square',
        at: 0.178,
        wide: 4.56,
        out: 0.92,
        storeys: 2,
        top: 'hip',
        hipRise: 1.68,
        lights: 4,
        twin: true,
        walls: 'brick:#a46b4d',
      },
      porch: 'lean',
      porchSize: [4.05, 0.93],
      door: 7.04,
      doorStyle: 'plank',
      paint: '#9d6336',
      lower: [
        [0.414, 0.61, 1, 2.17, 1.94],
        [0.59, 0.61, 1, 2.17, 1.94],
      ],
      upperWindows: [[0.501, 2.26, 3]],
      roofLights: [0.437, 0.545],
      loft: ['lights'],
      walls: {
        rear: {
          lower: [
            [0.213, 3.16, 4, 2.46, 2.23],
            [0.5, 2.46, 3, 2.46, 2.23],
            [0.799, 3.14, 4, 2.46, 2.23],
          ],
          upper: [
            [0.213, 2.35, 3],
            [0.5, 2.03, 3],
            [0.799, 2.34, 3],
          ],
        },
      },
      add: [
        {
          at: [-3.46, 0.06, 0.64, 9.23],
          wing: { eaves: 2.91, roof: 'flat', walls: { front: { lower: [[0.396, 1.16, 2]] } } },
        },
      ],
      garden: 'hedge',
      drive: 'front',
      paving: 'block',
      homes: [['w172139004', 'L']],
    },

    // No. 4. A shallow cross-wing and garage step forward of the
    // pale main range. The small glazed return faces No. 3.
    // https://democracy.cambridge.gov.uk/documents/s48066/190484FUL%20-%20Report.pdf#page=9
    {
      type: 'detached',
      ...close,
      edge: 6,
      eaves: 5.43,
      ridge: 7.24,
      depth: 10.61,
      roof: 'gable',
      ridgeAt: 6.3,
      wall: 'render:#deded4',
      cover: 'plain:#805a43',
      frame: '#f2f3ec',
      trim: '#453d34',
      gutter: '#302f2a',
      sill: '#cacac2',
      door: 2.18,
      porch: 'canopy',
      porchSize: [4.68, 1.64],
      paint: '#594b38',
      lower: [
        [0.085, 0.54, 1, 2.17, 2.03],
        [0.266, 1.23, 2],
      ],
      upperWindows: [[0.162, 1.68, 3]],
      main: [0, 13.54],
      side: { eaves: 5.29, ridge: 6.07, roof: 'cross' },
      front: {
        eaves: 5.29,
        ridge: 6.07,
        roof: 'gable',
        garage: true,
        walls: { front: { upper: [[0.5, 1.91, 3]] } },
        paint: '#78756b',
      },
      add: [
        {
          at: [4.96, 13.33, -1.78, 0],
          wing: {
            eaves: 5.32,
            ridge: 6.41,
            roof: 'gable',
            walls: {
              front: {
                lower: [
                  [0.23, 2.26, 3],
                  [0.712, 2.98, 4],
                ],
                upper: [
                  [0.227, 2.14, 3],
                  [0.719, 2.48, 3],
                ],
              },
            },
          },
        },
        { at: [13.53, 15.72, 2.93, 7.91], wing: { eaves: 2.51, ridge: 3.13, roof: 'lean', glazed: true } },
      ],
      walls: {
        rear: {
          lower: [
            [0.28, 3.31, 4, 2.21, 2.02],
            [0.674, 2.64, 4],
          ],
          upper: [
            [0.193, 1.68, 2],
            [0.459, 2.25, 3],
            [0.796, 1.95, 3],
          ],
        },
      },
      storePaint: '#65594f',
      drive: 'garage',
      garden: 'open',
      homes: [['w172139054', 'L']],
    },
    // No. 5. The builder's completed elevation marks the two gables,
    // dark bay and zinc-clad gallery either side of a timber door.
    // The 9.1 m ridges give the scale of the new house. Keep the
    // measured entrance centred on the path in places/luardClose.
    // https://www.herts-construction.co.uk/luard-close
    // https://democracy.cambridge.gov.uk/documents/s56283/2100383FUL%20-%205%20Luard%20Close.pdf#page=2
    {
      type: 'detached',
      ...close,
      edge: [2, 4],
      fill: true,
      stretch: [4.87, 2.06, 0.16, 7.23],
      depth: 11.76,
      eaves: 5.71,
      ridge: 9.1,
      wall: 'gault:#dfb97f',
      cover: 'slate:#637483',
      crest: '#7b8589',
      gutter: '#2c3742',
      trim: '#394854',
      frame: '#273545',
      sill: '#3f4a56',
      glazing: 'bars',
      heads: [2.62, 5.29],
      tall: [1.79, 1.81],
      gables: [
        { at: 0.13, wide: 4.52, top: 9.09 },
        { at: 0.866, wide: 4.64, top: 9.09 },
      ],
      bay: {
        at: 0.128,
        shape: 'square',
        wide: 3.64,
        out: 0.66,
        storeys: 2,
        top: 'flat',
        lights: 3,
        walls: 'board:#495467',
        apron: 'board:#4c5766',
        base: 'board:#414d5d',
      },
      loft: ['lights'],
      roofLights: [0.357, 0.41, 0.463],
      door: 7.56,
      doorStyle: 'plank',
      paint: '#b46f3d',
      storePaint: '#a96132',
      porch: 'canopy',
      porchSize: [5.14, 1.17],
      porchAt: 0.435,
      hood: '#334455',
      lower: [
        [0.382, 0.56, 1, 2.51, 2.36],
        [0.486, 0.56, 1, 2.51, 2.36],
        [0.652, 1.11, 2, 2.56, 1.54],
        [0.866, 3.46, 0, 2.57, 2.57],
      ],
      upperWindows: [
        [0.435, 2.49, 4, 5.13, 1.84],
        [0.866, 2.71, 4, 5.45, 1.61],
      ],
      patches: [
        [0.643, 1.74, 0.06, 4.07, 'board:#495767'],
        [0.866, 3.19, 3.59, 5.68, 'zinc:#303b47'],
      ],
      walls: {
        left: { lower: [[0.23, 1.23, 2]], upper: [[0.61, 0.77, 1, 4.94, 0.56]] },
        right: { lower: [[0.53, 0.91, 1]], upper: [[0.38, 0.73, 1, 4.91, 0.56]] },
      },
      rear: {
        eaves: 3.07,
        roof: 'flat',
        walls: {
          rear: {
            lower: [
              [0.19, 3.04, 3, 2.57, 2.4],
              [0.52, 4.33, 5, 2.57, 2.4],
              [0.83, 3.26, 3, 2.57, 2.4],
            ],
          },
        },
      },
      add: [
        { at: [-0.92, 0.04, 1.01, 9.96], wing: { eaves: 3.03, roof: 'flat', walls: { front: { lower: [] } } } },
        {
          at: [17.36, 17.97, 1.06, 8.77],
          wing: { eaves: 3.02, roof: 'flat', walls: { front: { lower: [] } } },
        },
      ],
      garden: 'none',
      drive: 'none',
      homes: [['w172139013', 'L']],
    },

    // No. 6. The east return starts behind the main entrance.
    // Its roof descends towards the gardens along the south side.
    {
      type: 'detached',
      ...close,
      edge: 6,
      depth: 9.2,
      eaves: 5.37,
      ridge: 8.15,
      ridgeAt: 4.13,
      roof: 'gable',
      cover: 'plain:#6c4e3b',
      wall: 'gault:#c7a873',
      side: { eaves: 3.27, ridge: 6.21, roof: 'lean' },
      rear: { eaves: 3.31, ridge: 5.51, roof: 'lean' },
      door: 3.96,
      porch: 'canopy',
      porchSize: [3.44, 1.16],
      paint: '#784338',
      trim: '#413733',
      frame: '#e2e1d6',
      glazing: 'plain',
      lower: [
        [0.145, 2.11, 3],
        [0.483, 1.03, 2],
        [0.763, 3.19, 4],
      ],
      upperWindows: [
        [0.167, 2.16, 3],
        [0.398, 1.21, 2],
        [0.602, 1.79, 2],
        [0.831, 2.08, 3],
      ],
      paving: 'gravel',
      garden: 'beds',
      homes: [['w172138983', 'L']],
    },
    // No. 7. The high roof comes towards the turn, gable first.
    // The much longer range behind it rises to about 5 m, then
    // drops to a flat roof at its southern end. See 17/1337/FUL.
    {
      type: 'detached',
      ...close,
      edge: 7,
      depth: 11.55,
      main: [0, 7.28],
      eaves: 5.73,
      ridge: 8.72,
      ridges: 'across',
      roof: 'gable',
      wall: 'brick:#a86d49',
      trim: '#e9e8df',
      cover: 'plain:#704c3d',
      gutter: '#423a38',
      frame: '#ebece3',
      sill: '#b7a889',
      overhang: 0.19,
      porch: 'hood',
      porchSize: [2.1, 0.92],
      door: 1.69,
      paint: '#4d5a53',
      lower: [
        [0.349, 0.43, 1, 2.11, 1.8],
        [0.682, 2.81, 4],
      ],
      upperWindows: [
        [0.247, 1.67, 2],
        [0.68, 2.31, 3],
      ],
      walls: {
        left: {
          lower: [
            [0.263, 2.12, 3],
            [0.557, 1.7, 2],
            [0.824, 1.78, 2],
          ],
          upper: [
            [0.259, 2.11, 3],
            [0.636, 1.36, 2],
            [0.876, 0.67, 1],
          ],
        },
      },
      side: false,
      rear: false,
      add: [
        {
          at: [-12.26, 7.33, 11.55, 19.21],
          wing: {
            eaves: 3.01,
            ridge: 4.94,
            roof: 'cross',
            walls: {
              front: {
                lower: [
                  [0.119, 2.84, 0],
                  [0.319, 1.79, 2],
                  [0.503, 2.1, 3],
                ],
              },
            },
          },
        },
        { at: [7.33, 15.33, 12.1, 19.09], wing: { eaves: 3.24, roof: 'flat' } },
      ],
      storePaint: '#695a45',
      drive: 'none',
      garden: 'none',
      homes: [['w172138984', 'L']],
    },
  ],
} satisfies StreetStudy
