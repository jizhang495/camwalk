import type { HomeChange, Wing, Window } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Northern loop of Gough Way, across the mouth of Dane Drive. Dec 2026 OSM
// outlines and access lines. Roof ranges from EA 1 m TL4055, 11 Dec 2019,
// via regionalHeights. Only w176193804 has a fitted ridge direction.
// South Newnham Evidence Base pp. 64–65 shows the staggered 1960s–70s
// detached houses, pitched roofs, hedges, lawns and partly paved drives.
// https://www.greatercambridgeplanning.org/media/qmdhk1wj/south-newnham-evidence-base-for-development-policies.pdf#page=64
// Finish palette follows w433457215 around the bend and w3997834 along
// Dane Drive (Bidwells, c. 2025). Individual colours, bays of casements,
// porch and garage positions, ridge axes, gardens and extensions estimated.
// https://homes.bidwells.co.uk/properties/dane-drive-cambridge-cb3-9lp/rps_bid-CAM060657/
const cream = '#e8e6de'
const hung = 'tile:#5b4138'
const boards = 'board:#e5e4db'
const brick = 'brick:#975f4c'
const buff = 'gault:#b09c7c'
const garage: Wing = { eaves: 2.55, garage: true, paint: cream, trim: cream }
const three: Window[] = [
  [0.16, 1.72, 3],
  [0.45, 1.15, 2],
  [0.78, 2.42, 4],
]
const picture: Window[] = [[0.7, 2.67, 4, 2.15, 1.65]]
const estate: HomeChange = {
  wall: buff,
  cover: 'concrete:#61564d',
  crest: '#5a5047',
  trim: cream,
  gutter: '#dedcd5',
  frame: '#f0efea',
  thrift: true,
  flatBacks: true,
  heads: [2.15, 4.96],
  tall: [1.31, 1.18],
  porch: 'canopy',
  hood: cream,
  doorStyle: 'half',
  garden: 'open',
  drive: 'garage',
  paving: 'tarmac',
  bins: false,
  crossing: 4.3,
  lower: picture,
  upperWindows: three,
}

export default {
  tarmac: true,
  homes: [
    // Outer west edge, south to north. Shallow gables with the garage
    // recessed on the first two plots, then standing out towards the path.
    {
      type: 'lowSemi',
      ...estate,
      ridges: 'each',
      side: garage,
      drive: 'front',
      homes: [
        [
          'w176195871',
          'R',
          {
            edge: 2,
            depth: 10.4,
            eaves: 5.6,
            ridge: 6.9,
            door: 1.68,
            paint: '#516a75',
            wall: brick,
            panels: boards,
            rear: 2.48,
            lower: [
              [0.63, 2.76, 4],
              [0.32, 1.2, 2],
            ],
            garden: 'beds',
          },
        ],
        [
          'w176195865',
          'R',
          {
            edge: 0,
            depth: 11.1,
            eaves: 5.4,
            ridge: 6.8,
            wall: 'brick:#aa795b',
            paint: '#7c4e3d',
            door: 1.64,
            paving: 'block',
            side: { ...garage, paint: '#60798a' },
            patches: [[0.71, 4.31, 2.64, 5.28, hung]],
          },
        ],
        [
          'w176195856',
          'R',
          {
            edge: 0,
            depth: 7.45,
            eaves: 5.2,
            ridge: 6.8,
            main: [0, 15.22],
            ridges: 'along',
            drive: 'garage',
            door: 1.43,
            paint: '#44665e',
            front: garage,
            lower: [[0.76, 2.8, 4]],
            upperWindows: [
              [0.17, 1.72, 3],
              [0.5, 1.15, 2],
              [0.8, 2.21, 3],
            ],
            patches: [[0.68, 4.26, 2.65, 5.12, boards]],
          },
        ],
        // The mapped short drive ends opposite the east wall.
        [
          'w176195874',
          'R',
          {
            edge: 0,
            road: 'w432922460',
            plot: 3.6,
            depth: 10.19,
            eaves: 5.4,
            ridge: 6.9,
            door: 1.89,
            wall: brick,
            paint: '#384c5b',
            paving: 'block',
            upper: hung,
            split: 2.63,
          },
        ],
      ],
    },
    // The north bend, facing south. Keep the private approach clear on
    // the east of the rectangular house. The other two have a wide step
    // in plan and the entrance sits on the recessed length of the front.
    {
      type: 'lowSemi',
      ...estate,
      homes: [
        [
          'w176195841',
          'R',
          {
            edge: 3,
            road: 'w432922459',
            plot: 4.24,
            depth: 12.2,
            ridges: 'across',
            eaves: 5.9,
            ridge: 7,
            door: 2.27,
            drive: 'front',
            porch: 'hood',
            paint: '#55403a',
            wall: 'brick:#ad7856',
            lower: [
              [0.76, 2.55, 0],
              [0.45, 1.12, 2],
            ],
            upper: boards,
            split: 2.77,
          },
        ],
        [
          'w176195884',
          'L',
          {
            edge: 5,
            main: [-0.08, 14.68],
            depth: 10.4,
            eaves: 5.4,
            ridge: 6.7,
            front: garage,
            door: 4.89,
            lower: [[0.27, 2.35, 4]],
            paint: '#516b80',
            patches: [[0.54, 5.18, 2.65, 5.23, hung]],
            upperWindows: [
              [0.25, 1.84, 3],
              [0.54, 1.17, 2],
              [0.83, 1.3, 2],
            ],
            plot: 13.75,
          },
        ],
        [
          'w176195844',
          'L',
          {
            edge: 7,
            depth: 9.9,
            eaves: 5.5,
            ridge: 6.8,
            wall: brick,
            side: garage,
            drive: 'front',
            door: 2.21,
            paint: '#754333',
            plot: 9.6,
            paving: 'block',
            panels: boards,
            lower: [[0.69, 3.1, 4]],
          },
        ],
        // Last house before the path curves round the head of the road.
        [
          'w176195858',
          'R',
          {
            edge: 0,
            depth: 6.38,
            main: [-0.04, 15.78],
            eaves: 5.7,
            ridge: 6.6,
            front: { ...garage, paint: '#617986' },
            door: 1.85,
            paint: '#426070',
            plot: 8.62,
            lower: [[0.7, 2.9, 4]],
            upperWindows: [
              [0.21, 1.42, 2],
              [0.45, 1.37, 2],
              [0.8, 2.52, 4],
            ],
            upper: boards,
            split: 2.72,
          },
        ],
      ],
    },
    // First houses on either side of Dane Drive. The two southern
    // outlines step forward at opposite ends.
    {
      type: 'lowSemi',
      ...estate,
      road: 'w3997834',
      paving: 'block',
      homes: [
        [
          'w176195868',
          'L',
          {
            edge: 7,
            main: [-0.13, 16.34],
            depth: 7.2,
            eaves: 5.5,
            ridge: 6.7,
            front: garage,
            rear: 2.52,
            door: 6.96,
            paint: '#51382f',
            wall: brick,
            plot: 5.6,
            lower: [[0.3, 2.73, 4]],
            upper: hung,
            split: 2.57,
          },
        ],
        [
          'w176193832',
          'L',
          {
            edge: 3,
            main: [-0.05, 16.17],
            depth: 7.85,
            eaves: 5.8,
            ridge: 7.1,
            plot: 11.95,
            door: 5.56,
            front: { ...garage, paint: '#59788b' },
            paint: '#394659',
            lower: [[0.31, 2.63, 4]],
            patches: [[0.35, 4.65, 2.74, 5.48, boards]],
          },
        ],
        [
          'w176193811',
          'L',
          {
            edge: 7,
            main: [-10.1, 11.6],
            depth: 8.9,
            eaves: 5.7,
            ridge: 7.1,
            plot: 13.62,
            door: 2.17,
            wall: 'brick:#9f7259',
            paint: '#574339',
            front: garage,
            rear: [5.5, 6.75, 'gable'],
            upperWindows: [
              [0.16, 1.56, 2],
              [0.48, 1.62, 3],
              [0.8, 2.84, 4],
            ],
            lower: [[0.72, 3.17, 4]],
            panels: hung,
          },
        ],
      ],
    },
    // Inside of the fork between Gough and Wootton Ways. The eaves run
    // along edges 1 and 3 so this short front is the gable end.
    {
      type: 'lowSemi',
      ...estate,
      homes: [
        [
          'w176193804',
          'L',
          {
            edge: 2,
            depth: 12.82,
            eaves: 5.4,
            ridge: 6.8,
            ridges: 'across',
            paint: '#764236',
            wall: 'brick:#a7745a',
            garden: 'beds',
            drive: 'front',
            patches: [[0.67, 4.46, 2.72, 5.26, hung]],
            lower: [[0.73, 2.58, 4]],
            door: 1.65,
          },
        ],
      ],
    },
  ],
  blocks: [
    // Set behind the bend, opening out towards the fields. The architects
    // describe protected upper rooms and full-height glass to the west.
    // Brick, timber, render and PV from the surveyors. Approximate panel
    // divisions, PV count and door on the return to the private drive.
    // The recessed court and green roof are not resolved by the footprint.
    // https://www.cambridge2000.com/cambridge2000/html/2019/P31116076m.html
    // https://cdcstudio.co.uk/projects/y-house/
    // https://www.woodleycoles.com/projects/y-house/
    [
      'w1050828643',
      'store',
      {
        floors: 2,
        front: 11,
        eaves: 6.3,
        ridge: 6.3,
        parapet: 0.16,
        wall: 'brick:#afa28b',
        upper: 'render:#ddd9ce',
        frame: '#414549',
        trim: '#575a56',
        door: '#8e684e',
        garageDoor: '#745740',
        solar: 6,
        head: 2.65,
        street: ['.'],
        usual: ['.'],
        walls: {
          0: ['.', 'F'],
          1: ['.', 'F'],
          4: ['..', 'XX'],
          5: ['...', 'XXF'],
          7: ['.', 'n'],
          9: ['..', 'nd'],
          11: ['..', 'GG'],
          13: ['.s.', '..n'],
          14: ['.Ww.gg.Ww', 'XFFXggXXX'],
          15: ['W', 'X'],
          16: ['n', 'F'],
          18: ['W', 'X'],
          19: ['FFw', 'XXX'],
          20: ['..', 'Fw'],
        },
        finishes: { t: 'plank:#967351', p: 'render:#e0ddd4' },
        clad: {
          4: ['t', '.'],
          5: ['p', '.'],
          9: ['t', 't'],
          11: ['t', 't'],
          14: ['t..t..t..', '.........'],
          20: ['t', '.'],
        },
      },
    ],
  ],
} satisfies StreetStudy
