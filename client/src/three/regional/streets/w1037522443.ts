import type { StreetStudy } from '../streetStudies'

// South-west of Huntingdon Road opposite the college. The large plots run
// back to the Ridgeway. The fronts face the diagonal section w53166350,
// then turn with the fork. The last one opens on the short service drive.
// The 2025 Greater Cambridge HELAA, site 40325, records the large single
// houses here and development behind them on Bunkers Hill. Compare the
// road survey, area 2, pp. 17–18 for the brick, roughcast and casements.
// https://consultations.greatercambridgeplanning.org/sites/gcp/files/2025-11/SDGCLPDGCLPHELAAA1GiP3Dec25.pdf#page=26
// https://www.cambridge.gov.uk/media/2944/suburbs-and-approaches-huntingdon-road.pdf
// OSM plots and EA 1 m roof ranges at b4224293. The direction of each
// ridge, wing levels, door and bay positions, planting and finishes are
// estimates. Surveyed setbacks from frontage to road axis reach 42 m.
// On long approaches set back the hedge from the bend but let the gravel
// reach the back of the footway.

const russet = 'brick:#8e5643'
const chalk = 'dash:#e4dac7'
const tile = 'plain:#674a3a'
const green = '#34443c'

export default {
  homes: [
    {
      type: 'detached',
      edge: 5,
      flatBacks: true,
      footway: 6.7,
      crossing: 5.76,
      eaves: 6.1,
      ridge: 9,
      wall: russet,
      upper: chalk,
      split: 3.15,
      side: [5.8, 8.35, 'hip'],
      cover: tile,
      stack: 'both',
      stackWall: russet,
      gutter: '#504439',
      porch: 'round',
      glazing: 'bars',
      bay: { shape: 'square', wide: 2.64, out: 0.74, at: 0.79, top: 'hip', base: russet },
      lower: [[0.2, 2.18, 3]],
      upperWindows: [
        [0.2, 2.18, 3],
        [0.5, 1.15, 2],
        [0.79, 2.25, 3],
      ],
      garden: 'hedge',
      drive: 'front',
      paving: 'gravel',
      homes: [['w171764961', 'C', { paint: green }]],
    },
    {
      type: 'detached',
      edge: 1,
      eaves: 6.1,
      ridge: 8.7,
      wall: 'brick:#9a684c',
      side: [3.1, 5.3, 'hip'],
      cover: 'plain:#73503e',
      gutter: '#463931',
      porch: 'gable',
      glazing: 'bars',
      doorStyle: 'stained',
      stack: 'far',
      bay: { shape: 'canted', wide: 3.14, out: 0.85, at: 0.82, top: 'hip' },
      lower: [
        [0.14, 1.88, 3],
        [0.31, 1.88, 3],
        [0.65, 1.18, 2],
      ],
      upperWindows: [
        [0.17, 2.12, 3],
        [0.37, 1.34, 2],
        [0.6, 1.84, 3],
        [0.82, 2.51, 4],
      ],
      footway: 8.6,
      crossing: 5.75,
      garden: 'privet',
      drive: 'front',
      paving: 'gravel',
      homes: [['w171764959', 'C', { plot: 30.05, paint: '#5c302b' }]],
    },
    {
      // The deepest straight plots have long, shallow plans. Set a
      // pair of chimney stacks and tall paired lights over the entrance.
      type: 'detached',
      edge: 1,
      eaves: 6.3,
      ridge: 9.1,
      wall: 'brick:#895544',
      cover: 'plain:#5d4037',
      stack: 'both',
      stackWall: 'brick:#794834',
      stackIn: 1.74,
      pots: 4,
      gutter: '#403b34',
      frame: '#ede4d1',
      glazing: 'bars',
      porch: 'arch',
      doorStyle: 'panel',
      bay: { twin: true, shape: 'square', wide: 3.4, at: 0.855, out: 0.85, top: 'hip' },
      lower: [
        [0.32, 2.3, 3],
        [0.68, 2.3, 3],
      ],
      upperWindows: [
        [0.145, 2.72, 4],
        [0.32, 2.12, 3],
        [0.5, 1.89, 2],
        [0.68, 2.12, 3],
        [0.855, 2.72, 4],
      ],
      walls: {
        rear: {
          lower: [
            [0.12, 2.24, 3],
            [0.3, 2.15, 3],
            [0.5, 2.6, 4, 2.32, 2.18],
            [0.7, 2.15, 3],
            [0.88, 2.24, 3],
          ],
          upper: [
            [0.12, 2.2, 3],
            [0.3, 1.91, 3],
            [0.5, 1.34, 2],
            [0.7, 1.91, 3],
            [0.88, 2.2, 3],
          ],
        },
      },
      footway: 9.5,
      crossing: 5.65,
      garden: 'hedge',
      drive: 'front',
      paving: 'gravel',
      homes: [
        ['w171764973', 'C', { plot: 32.3, paint: '#444236' }],
        [
          'w171764974',
          'C',
          {
            plot: 32.9,
            eaves: 6.2,
            ridge: 8.7,
            wall: chalk,
            paint: green,
            bay: { shape: 'canted', wide: 2.86, base: russet },
            porch: 'recess',
            stackWall: russet,
            cover: tile,
            trim: '#d9ccaf',
          },
        ],
      ],
    },
    {
      // The footprint records the skewed rear projection and the wing
      // behind the western end. Keep the broad north elevation unbroken.
      type: 'detached',
      edge: 8,
      flatBacks: true,
      eaves: 6.2,
      ridge: 8.5,
      depth: 6.9,
      side: [5.85, 8.1, 'hip'],
      rear: [5.7, 7.85, 'gable'],
      wall: 'brick:#935e49',
      upper: 'render:#e1d7c4',
      cover: tile,
      stack: 'far',
      stackWall: russet,
      porch: 'round',
      doorStyle: 'fan',
      bay: false,
      lower: [
        [0.135, 2.56, 4],
        [0.34, 1.56, 2],
        [0.66, 1.56, 2],
        [0.865, 2.56, 4],
      ],
      upperWindows: [
        [0.16, 2.22, 3],
        [0.39, 1.77, 3],
        [0.61, 1.77, 3],
        [0.84, 2.22, 3],
      ],
      glazing: 'top',
      garden: 'beds',
      drive: 'front',
      paving: 'gravel',
      footway: 8.6,
      crossing: 2.85,
      homes: [['w171764976', 'C', { plot: 19.65, paint: '#56412e' }]],
    },
    {
      // Short drive off the split carriageway. The north projection
      // flanks the 11.2 m east range, facing the straight part of the drive.
      type: 'detached',
      road: 'w1278163808',
      edge: 7,
      flatBacks: true,
      eaves: 6.1,
      ridge: 9,
      depth: 11.23,
      side: [5.9, 8.55, 'hip'],
      front: [5.95, 8.05, 'gable'],
      rear: [3.2, 4.04, 'lean'],
      wall: russet,
      upper: chalk,
      stack: 'door',
      stackWall: russet,
      gutter: '#383a36',
      cover: 'plain:#67463d',
      bay: false,
      glazing: 'bars',
      porch: 'hood',
      lower: [
        [0.19, 2.25, 3],
        [0.81, 2.25, 3],
      ],
      upperWindows: [
        [0.19, 2.18, 3],
        [0.5, 1.27, 2],
        [0.81, 2.18, 3],
      ],
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      homes: [['w171764956', 'C', { paint: green }]],
    },
  ],
} satisfies StreetStudy
