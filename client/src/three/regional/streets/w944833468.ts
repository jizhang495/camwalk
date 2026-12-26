import type { StreetStudy } from '../streetStudies'

// Church Street, north side towards High Street. Finish the row starting
// with w135695848 in w513369695. Mansfield Almshouses are one storey
// beneath the steep tiled roof. The map tags two levels on one outline.
// Nos. 22 and the coach house follow the May 2022 appraisal §§4.4.31–32.
// https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=21
// https://historicengland.org.uk/listing/the-list/list-entry/1126210
// EA composite range for the larger houses. Carry over the ridge at
// the first party line. The bay widths and paint are estimated. The
// coach house's small gable opening is simplified to a square light.
const gault = 'gault:#b2a183'
const slate = 'slate:#60666c'
const red = 'brick:#9e5843'
export default {
  homes: [
    {
      type: 'lowBungalow',
      edge: 0,
      road: 'w513369695',
      depth: 7.19,
      eaves: 3.22,
      ridge: 7.55,
      wall: gault,
      cover: 'plain:#966046',
      roof: 'gable',
      rear: [2.52, 3.48, 'lean'],
      porch: 'none',
      doorStyle: 'panel',
      stack: 'far',
      pots: 1,
      lower: [],
      bay: { shape: 'square', wide: 1.691, out: 0.44, storeys: 1, top: 'flat', lights: 3, at: 0.696 },
      garden: 'rail',
      paving: 'flags',
      gardenWall: gault,
      bins: false,
      homes: [
        ['w878027603', 'R', { paint: '#344c42' }],
        ['w878027602', 'L', { paint: '#45544b', frame: '#e7e3d6' }],
        ['w878027601', 'R', { paint: '#35493e' }],
      ],
    },
    {
      type: 'detached',
      edge: 0,
      road: 'w513369695',
      eaves: 7.1,
      ridge: 8.5,
      roof: 'gable',
      wall: gault,
      cover: slate,
      stackWall: gault,
      stack: 'both',
      pots: 3,
      stackHead: 'corbel',
      doorStyle: 'panel',
      porch: 'round',
      keystone: true,
      paint: '#263d37',
      glazing: 'sash',
      panes: [3, 3],
      frame: '#efede0',
      gutter: '#343637',
      heads: [2.99, 6.31],
      tall: [2.07, 1.92],
      lower: [[0.22, 2.99, 3]],
      bay: { at: 0.78, wide: 3.43, out: 0.93, top: 'flat', lights: 3, base: gault, paint: '#dcd3bc' },
      upperWindows: [
        [0.21, 1.78, 2],
        [0.5, 1.58, 2],
        [0.79, 1.78, 2],
      ],
      walls: {
        rear: {
          lower: [
            [0.2, 1.67, 2],
            [0.74, 1.84, 2],
          ],
          upper: [
            [0.25, 1.37, 2],
            [0.69, 1.52, 2],
          ],
          door: 0.48,
        },
      },
      garden: 'rail',
      gardenWall: gault,
      divider: 'wall',
      drive: 'none',
      paving: 'tiles',
      bins: false,
      homes: [['w135695836', 'C']],
    },
    {
      type: 'flatFront',
      edge: 0,
      road: 'w513369695',
      eaves: 4.7,
      ridge: 7,
      roof: 'gable',
      ridges: 'across',
      wall: gault,
      cover: slate,
      quoins: red,
      lintel: red,
      stack: 'none',
      glazing: 'sash',
      heads: [2.12, 4.28],
      tall: [1.32, 1.11],
      lower: [[0.68, 1.54, 2]],
      upperWindows: [[0.53, 1.32, 2]],
      gableWindows: [[0.5, 0.58, 1, 5.92, 0.58]],
      porch: 'none',
      doorStyle: 'plank',
      paint: '#405144',
      garden: 'open',
      drive: 'none',
      paving: 'gravel',
      bins: false,
      homes: [['w135695829', 'L']],
    },
  ],
} satisfies StreetStudy
