import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// De Freville Avenue, east side, 10 to 86. The way of this file is the north
// stub of the avenue. Every home names the long way it faces, whose footways,
// posts and cars are in w513368397.
//
// Measured: eaves, ridges, depths, rear wings, box lofts and the peaks over the
// bays, from the Environment Agency 1 m height survey flown on 11 December 2019.
// Seen from the pavement: 10, 12 and the north side of 14 in an estate agent's
// pictures of spring 2025 (https://www.rightmove.co.uk/properties/161106332), a
// strip of the red front of 34 beside Allendale on page 13 of
// the De Freville Conservation Area Appraisal of May 2020
// (https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf).
// It also describes the avenue in words: buff brick, stone bays, slate, pierced
// ridges, low walls, tiled paths, gated passages, and the red extension of 58.
// The bay of 20 and its broad hipped dormer are in an undated postcard from before
// 1914, which looks south from Montague Road. The survey still has both.
// (https://capturingcambridge.org/chesterton-2/de-freville-avenue/11-de-freville-avenue-westcott-terrace/)
// Estimates: everything else at the front. Brick shades follow the builds, and
// doors and bays the bumps and rear wings in the survey. No picture of 16, 24 to
// 32, 46 to 54 or 58 to 86 was found.
// From 58 southwards the map draws the houses about 2.5 m too far east, with all
// their neighbours. They keep the map's place and the front gardens are deeper.
type Piece = NonNullable<HomeChange['add']>[number]
type Roof = 'lean' | 'gable' | 'cross' | 'shed' | 'hip'
/** Rear wing: left, right, front and back, then eaves, ridge and roof. `under` spans a roof shared with the next home. */
const wing = (at: Piece['at'], eaves: number, ridge?: number, roof?: Roof, under?: Piece['under']): Piece => ({
  at,
  wing: ridge ? [eaves, ridge, roof] : eaves,
  ...(under && { under }),
})

const slate = 'slate:#63666c',
  red = 'brick:#94604c'

export default {
  homes: [
    // 10 and 12. Brown gault, cream stone bays under slate hips with a gabled
    // dormer over each, red corners, red arches side by side and new slates.
    {
      type: 'turretVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.2,
      ridge: 9,
      depth: 9,
      wall: 'gault:#9f8359',
      sides: 'gault:#c2ae7c',
      gardenWall: 'gault:#a08a63',
      stackWall: 'gault:#a78d5f',
      cover: 'slate:#6d7177',
      quoins: 'brick:#8f4a37',
      band: 'brick:#93503a',
      bandAt: [5.78],
      dentil: 'brick:#8a5a40',
      lintel: 'brick:#a5543a',
      crested: false,
      trim: '#2b2a29',
      bay: { top: 'hip', paint: '#d8bf8c', base: 'render:#d8bf8c', apron: 'render:#d8bf8c' },
      dormers: [{ at: 0.76, wide: 1.25, lights: 1, high: 1.05, roof: 'gable', up: 0.75 }],
      doorStyle: 'panel',
      screen: true,
      homes: [
        [
          'w161576984',
          'R',
          {
            paint: '#252c48',
            loft: ['lights'],
            roofLights: [0.06, 0.8],
            add: [
              wing([2.4, 6.2, 9, 16.2], 5.4, 7.6, 'gable', [2.4, 10]),
              wing([2.4, 6.2, 16.2, 18.4], 2.6, 3.9, 'lean'),
            ],
          },
        ],
        [
          'w430319345',
          'L',
          {
            paint: '#a92430',
            garden: 'privet',
            loft: ['lights'],
            roofLights: [0.2, 0.95],
            add: [
              wing([0, 3.8, 9, 16.2], 5.4, 7.6, 'gable', [-3.8, 3.8]),
              wing([0, 2.6, 16.2, 18.6], 2.6, 3.9, 'lean'),
            ],
          },
        ],
      ],
    },
    // 14 and 16. Ochre roughcast and brown clay tiles. The middle of the pair
    // comes forward under the same slope and the doors stand back at the ends.
    // Only the north side of 14 is seen, 16 is taken to match.
    {
      type: 'roughcastVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      setBack: 1.1,
      eaves: 6.6,
      ridge: 9.1,
      depth: 8,
      wall: 'render:#b98b4a',
      upper: 'render:#b98b4a',
      cover: 'plain:#6e4d3d',
      stackWall: 'brick:#7d4b3b',
      gardenWall: 'brick:#7d4b3b',
      gutter: '#2c2b2a',
      trim: '#3a332c',
      bay: false,
      gables: [],
      roof: ['gable', 'hip'],
      porch: 'hood',
      hood: 'plain:#6e4d3d',
      doorStyle: 'half',
      paint: '#ded9cb',
      lower: [[0.35, 1, 2]],
      upperWindows: [[0.3, 1.2, 2]],
      stack: 'far',
      screen: true,
      homes: [
        [
          'w161576954',
          'L',
          {
            // Both seen over the hedge of 12.
            walls: { left: { upper: [[0.86, 1.15, 2, 5.3, 0.75]], gable: [[0.6, 0.62, 1, 7.7, 1.15]] } },
            add: [
              {
                at: [4.1, 7.4, -1.1, 0],
                wing: {
                  eaves: 5.9,
                  ridge: 6.6,
                  roof: 'lean',
                  walls: { front: { lower: [[0.5, 2.5, 4]], upper: [[0.5, 2.1, 3]] } },
                },
              },
              wing([0, 3.3, 8, 11.6], 5.7, 7, 'gable'),
              wing([0, 2.9, 11.6, 17.4], 2.8, 3.6, 'shed'),
            ],
          },
        ],
        [
          'w430319358',
          'R',
          {
            garden: 'hedge',
            add: [
              {
                at: [0, 3.3, -1.1, 0],
                wing: {
                  eaves: 5.9,
                  ridge: 6.6,
                  roof: 'lean',
                  walls: { front: { lower: [[0.5, 2.5, 4]], upper: [[0.5, 2.1, 3]] } },
                },
              },
              wing([1.7, 5.6, 8, 11.2], 5.6, 7.3, 'gable'),
              wing([1.8, 5.2, 11.2, 17.3], 2.6, 3.4, 'gable'),
            ],
          },
        ],
      ],
    },
    // 20. Hipped, with a deep second range, a stone bay under a low hip and one
    // broad slated dormer over the middle. The survey has the front standing back
    // at the right, so the door is drawn there.
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.4,
      ridge: 8.9,
      depth: 8.2,
      roof: 'hip',
      rear: [6.1, 8.1, 'hip'],
      crested: true,
      garden: 'privet',
      piers: 'cap',
      screen: true,
      homes: [
        [
          'w161576974',
          'R',
          {
            bay: { at: 0.68, top: 'hip', paint: '#ddd2b6', base: 'render:#ddd2b6', apron: 'render:#ddd2b6' },
            dormers: [{ at: 0.42, wide: 1.9, lights: 2, high: 0.95, up: 0.7, roof: 'hip' }],
            pots: 5,
            add: [wing([0, 3, 12.3, 16.6], 2.4, 3.4, 'lean'), wing([4.9, 7.3, 12.3, 17.2], 2.2)],
          },
        ],
      ],
    },
    // 28. No peak and no tall bay in the survey, so a low one.
    {
      type: 'battlementVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.2,
      ridge: 8.5,
      depth: 8.2,
      wall: 'gault:#bba982',
      stackWall: 'gault:#b3a179',
      screen: true,
      homes: [['w161576978', 'L', { add: [wing([0, 3.4, 8.2, 15.7], 5.4, 6.7, 'shed')] }]],
    },
    // 30, Crickholme in the appraisal. Tall bay in the middle of the front.
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.1,
      ridge: 9,
      depth: 8.9,
      crested: true,
      finial: '#8f4c3a',
      wall: 'gault:#b09c70',
      stackWall: 'gault:#a8946a',
      garden: 'privet',
      piers: 'cap',
      screen: true,
      homes: [
        [
          'w161576957',
          'L',
          {
            bay: { at: 0.58 },
            add: [wing([0, 3.5, 8.9, 16.6], 5.5, 7, 'shed'), wing([0, 3.3, 16.6, 18.4], 2.5, 3.4, 'lean')],
          },
        ],
      ],
    },
    // 32 and 34. Red brick. Two-storey wings under one gable at the front and a
    // range along the street 5.6 m behind them. Each door is at its outer end,
    // that of 32 in a low lobby beside its wing.
    {
      type: 'gabledVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      // The ground beside the wings is open.
      setBack: 0.05,
      eaves: 5.7,
      ridge: 8.3,
      ridges: 'across',
      depth: 5.6,
      wall: 'brick:#8a4b3c',
      stackWall: 'brick:#834737',
      gardenWall: 'brick:#8a4b3c',
      band: 'brick:#74392f',
      bandAt: [3.05],
      crested: false,
      bay: false,
      gables: [],
      side: false,
      doorStyle: 'none',
      lower: [[0.684, 2.1, 3]],
      upperWindows: [[0.684, 1.9, 3]],
      stack: 'middle',
      pipes: 'stack',
      screen: true,
      homes: [
        [
          'w161576967',
          'L',
          {
            main: [2.1, 6],
            add: [
              {
                at: [0, 5.7, 5.6, 12.2],
                wing: {
                  eaves: 5.8,
                  ridge: 8.3,
                  roof: 'cross',
                  walls: { front: { upper: [[0.17, 0.8, 1]] } },
                },
              },
              {
                at: [0, 2.1, 0.7, 2.7],
                wing: { eaves: 2.6, ridge: 3.7, roof: 'lean', walls: { front: { door: 0.5, lower: [] } } },
              },
              wing([0, 5.7, 12.2, 14.7], 2.4, 3.6, 'lean'),
            ],
          },
        ],
        [
          'w430319427',
          'R',
          {
            garden: 'privet',
            main: [-0.3, 3.6],
            add: [
              {
                at: [0, 5.7, 5.6, 12.2],
                wing: {
                  eaves: 5.8,
                  ridge: 8.3,
                  roof: 'cross',
                  walls: { front: { door: 0.83, upper: [[0.83, 0.8, 1]] } },
                },
              },
              wing([0, 5.7, 12.2, 14.2], 2.4, 3.3, 'lean'),
            ],
          },
        ],
      ],
    },
    // 46 and 48, nearly ten metres wide. The front stands 1.3 m behind the
    // outline. The survey has a cross gable over each bay.
    {
      type: 'gabledVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      setBack: 1.3,
      eaves: 6.2,
      ridge: 8.6,
      depth: 7,
      bandAt: [3.05, 3.65],
      dentil: red,
      stack: 'both',
      garden: 'privet',
      screen: true,
      homes: [
        [
          'w161576990',
          'R',
          {
            loft: ['box'],
            gables: [{ wide: 4, top: 8.15, wall: 'render:#e5dfcf', timber: '#3a322c' }],
            lower: [[0.42, 1.15, 1]],
            upperWindows: [
              [0.13, 0.75, 1],
              [0.42, 1.05, 1],
            ],
            add: [wing([7.6, 9.8, 7, 10.7], 2.6)],
          },
        ],
        [
          'w430319476',
          'L',
          {
            bay: { at: 0.66 },
            gables: [{ wide: 4, top: 8.3, wall: 'render:#e5dfcf', timber: '#3a322c' }],
            lower: [
              [0.31, 1.1, 1],
              [0.9, 0.8, 1],
            ],
            upperWindows: [
              [0.12, 0.75, 1],
              [0.31, 1.05, 1],
              [0.9, 0.8, 1],
            ],
            add: [wing([0, 9.8, 7, 11.2], 2.3, 3.5, 'lean')],
          },
        ],
      ],
    },
    // 50. Double front, a second gabled range behind its left half.
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.5,
      ridge: 8.9,
      depth: 8.4,
      crested: true,
      stack: 'both',
      wall: 'gault:#ad9a6d',
      stackWall: 'gault:#a59266',
      piers: 'cap',
      screen: true,
      homes: [
        [
          'w161576981',
          'C',
          {
            bay: { twin: true },
            upperWindows: [[0.5, 0.95, 1]],
            add: [
              wing([0, 6, 8.7, 13.3], 6.3, 8.4, 'gable'),
              wing([6, 9.2, 8.7, 14], 2.6, 4.9, 'gable', [2.8, 9.2]),
            ],
          },
        ],
      ],
    },
    // 52. The widest front. A gable over the bay, a peak near either end drawn as
    // dormers, and two ranges behind.
    {
      type: 'gabledVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.6,
      ridge: 9,
      depth: 7.9,
      bandAt: [3.05, 3.65],
      dentil: red,
      stack: 'both',
      wall: 'gault:#bdaa80',
      stackWall: 'gault:#b3a077',
      garden: 'privet',
      piers: 'cap',
      screen: true,
      homes: [
        [
          'w161576973',
          'R',
          {
            door: 4.2,
            bay: { at: 0.65 },
            gables: [{ wide: 3.6, top: 8.7, wall: 'gault:#bdaa80' }],
            dormers: [
              { at: 0.2, wide: 1.4, lights: 1, roof: 'gable', up: 0.4 },
              { at: 0.9, wide: 1.4, lights: 1, roof: 'gable', up: 0.4 },
            ],
            lower: [
              [0.15, 1.5, 2],
              [0.9, 1.1, 1],
            ],
            upperWindows: [
              [0.15, 1.5, 2],
              [0.38, 0.75, 1],
              [0.9, 1.1, 1],
            ],
            add: [
              wing([0, 6, 8.2, 12.5], 6.4, 8.9, 'gable'),
              wing([6, 11.1, 8.2, 13], 5.7, 7.6, 'cross'),
              wing([0, 4, 12.5, 14], 2.4),
            ],
          },
        ],
      ],
    },
    // 54. Bay in the middle of an eight metre front.
    {
      type: 'turretVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.6,
      ridge: 9.5,
      depth: 8.4,
      wall: 'gault:#b29e72',
      stackWall: 'gault:#aa966b',
      piers: 'cap',
      screen: true,
      homes: [
        [
          'w161576989',
          'L',
          {
            bay: { at: 0.52 },
            lower: [[0.87, 0.9, 1]],
            upperWindows: [
              [0.13, 0.75, 1],
              [0.87, 0.9, 1],
            ],
            add: [wing([0, 3.2, 8.4, 13], 4.9, 6.2, 'shed'), wing([0, 3, 13, 17.8], 2.6, 3.4, 'shed')],
          },
        ],
      ],
    },
    // 58 and 60. The outline gives 58 its four metres on Aylestone Road, which is
    // the low extension in red engineering brick of the appraisal.
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.6,
      ridge: 8.9,
      depth: 7.2,
      rear: false,
      crested: true,
      screen: true,
      homes: [
        [
          'w161577504',
          'R',
          {
            main: [4, 8.6],
            stackIn: 4.32,
            bay: { at: 0.345, wide: 2.3 },
            upperWindows: [[0.114, 0.7, 1]],
            side: {
              eaves: 3.2,
              wall: 'brick:#7a3d34',
              walls: {
                front: { lower: [[0.5, 1.9, 3]] },
                left: {
                  lower: [
                    [0.3, 1.2, 2],
                    [0.72, 1.2, 2],
                  ],
                },
              },
            },
            add: [
              {
                at: [0, 4, 7.2, 12.5],
                wing: { eaves: 3.2, wall: 'brick:#7a3d34', walls: { left: { lower: [[0.5, 1.2, 2]] } } },
              },
              wing([4, 8.35, 7.2, 11.6], 5, 8, 'gable', [4, 12.7]),
            ],
          },
        ],
        [
          'w430319514',
          'L',
          {
            loft: ['box'],
            garden: 'privet',
            lower: [[0.42, 0.75, 1]],
            upperWindows: [
              [0.14, 0.75, 1],
              [0.42, 0.75, 1],
            ],
            add: [
              wing([0, 4.2, 7.2, 11.6], 5, 8, 'gable', [-4.2, 4.2]),
              wing([4.2, 7.2, 7.2, 11], 5.3, 6.6, 'lean'),
              wing([0, 4.2, 11.6, 14.4], 2.5, 3.8, 'lean'),
            ],
          },
        ],
      ],
    },
    // 62 and 64. One tall wing behind both, with its ridge on the party wall.
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.6,
      ridge: 8.8,
      depth: 7.4,
      rear: false,
      wall: 'gault:#b3a076',
      stackWall: 'gault:#ab986f',
      screen: true,
      // One small gable over the party wall, as in the survey.
      dormers: [
        { shared: true, wide: 3.1, lights: 2, high: 0.8, up: 0.12, roof: 'gable', wall: 'gault:#b3a076' },
      ],
      homes: [
        [
          'w161577500',
          'R',
          {
            main: [0.7, 7],
            side: false,
            bay: { at: 0.66 },
            add: [wing([1.2, 6.6, 7.4, 11.4], 5.2, 8.2, 'gable', [1.2, 12])],
          },
        ],
        [
          'w430319519',
          'L',
          {
            loft: ['box'],
            garden: 'privet',
            add: [
              wing([0, 5.4, 7.4, 11.4], 5.2, 8.2, 'gable', [-5.4, 5.4]),
              wing([1, 6.3, 11.4, 14.6], 2.4, 3.6, 'lean'),
            ],
          },
        ],
      ],
    },
    // 66 and 68, both detached. The roof of 68 runs down long and low behind.
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.6,
      ridge: 8.6,
      depth: 8.8,
      crested: true,
      wall: 'gault:#bfac82',
      stackWall: 'gault:#b5a279',
      piers: 'cap',
      screen: true,
      homes: [
        [
          'w161577502',
          'R',
          { add: [wing([2.4, 6.1, 8.8, 14.3], 5.2, 8, 'shed'), wing([2.4, 6.1, 14.3, 15.4], 2.4)] },
        ],
      ],
    },
    {
      type: 'battlementVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.5,
      ridge: 7.9,
      depth: 7.8,
      ridgeAt: 3,
      rearEaves: 5.6,
      wall: 'gault:#ae9b70',
      stackWall: 'gault:#a69369',
      garden: 'privet',
      screen: true,
      homes: [
        [
          'w161577507',
          'R',
          {
            bay: { storeys: 2, top: 'flat', lights: 1, wide: 2.5 },
            upperWindows: [[0.2, 0.75, 1]],
            add: [wing([2.8, 5.7, 8.1, 14], 4.7, 6.9, 'shed'), wing([2.8, 5.7, 14, 15.2], 2.4)],
          },
        ],
      ],
    },
    // 70 and 72, the tallest pair, with peaks over both bays.
    {
      type: 'turretVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 7,
      ridge: 10,
      depth: 8,
      wall: 'gault:#a99566',
      stackWall: 'gault:#a18d60',
      quoins: red,
      piers: 'cap',
      screen: true,
      homes: [
        [
          'w161577509',
          'R',
          {
            bay: { at: 0.58 },
            add: [
              wing([2.8, 6.2, 8.3, 12.8], 5.2, 7.6, 'gable', [2.8, 9.6]),
              wing([2.8, 6.2, 12.8, 14.4], 2.5),
            ],
          },
        ],
        [
          'w430319538',
          'L',
          {
            garden: 'privet',
            add: [wing([0, 3.4, 8.3, 12.8], 5.2, 7.6, 'gable', [-3.4, 3.4]), wing([0, 3.4, 12.8, 14.2], 2.4)],
          },
        ],
      ],
    },
    // 74 to 82, two narrow pairs of one build either side of the garage lane.
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      footway: 7.5,
      edge: 2,
      eaves: 6.6,
      ridge: 8.6,
      depth: 8.2,
      bay: { wide: 2.4 },
      screen: true,
      homes: [
        [
          'w161577506',
          'R',
          {
            loft: ['box'],
            add: [wing([2, 5.4, 8.2, 14.4], 5.3, 7.2, 'gable', [2, 8.8]), wing([2, 5.4, 14.4, 15.5], 2.4)],
          },
        ],
        [
          'w430319548',
          'L',
          {
            garden: 'privet',
            add: [
              wing([0, 3.4, 8.2, 14.4], 5.3, 7.2, 'gable', [-3.4, 3.4]),
              wing([3.4, 5.2, 9, 14.2], 2.4),
              wing([0, 1.6, 14.4, 16], 2.5),
            ],
          },
        ],
        [
          'w161577499',
          'R',
          {
            loft: ['box'],
            add: [wing([2, 5.2, 8.1, 14.5], 5.3, 7.2, 'gable', [2, 8.4])],
          },
        ],
        [
          'w430319565',
          'L',
          {
            loft: ['box'],
            garden: 'privet',
            add: [
              wing([0, 3.2, 8.1, 14.9], 5.3, 7.2, 'gable', [-3.2, 3.2]),
              wing([0.8, 5.2, 14.9, 18.4], 2.5, 3.5, 'lean'),
            ],
          },
        ],
      ],
    },
    // 84 and 86. The long wings behind them stand on the party wall.
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      footway: 7.5,
      eaves: 7,
      ridge: 8.8,
      depth: 7.6,
      rear: false,
      crested: true,
      wall: 'gault:#b8a57c',
      stackWall: 'gault:#ae9b72',
      screen: true,
      homes: [
        [
          'w161577497',
          'R',
          {
            edge: 2,
            loft: ['box'],
            bay: { at: 0.6 },
            add: [wing([2.7, 6.6, 7.6, 14.6], 5.1, 7.4, 'gable', [2.7, 10.5])],
          },
        ],
        [
          'w430319571',
          'L',
          {
            edge: 3,
            garden: 'privet',
            bay: { at: 0.53 },
            lower: [[0.87, 0.85, 1]],
            upperWindows: [
              [0.13, 0.75, 1],
              [0.87, 0.85, 1],
            ],
            add: [wing([0, 3.1, 7.6, 14.6], 5.1, 7.4, 'gable', [-3.9, 3.9]), wing([3.1, 7.3, 7.6, 15.3], 3)],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
