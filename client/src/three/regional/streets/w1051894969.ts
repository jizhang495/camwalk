import type { HomeChange, Window } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Barton Road, north side. Five detached houses set well back behind
// the cycleway, split by the dirt track w27102467. In the Dec 2026
// OSM extract the drive west of the track crosses on its own short bridge.
// The private drive and its bridge already have their own surfaces.
// EA TL4055 1 m survey, 11 Dec 2019, for the eaves and ridges except
// w175888451 (no return, interpolated from w175888428 and w175888416).
// South Newnham Evidence Base B.2–B.3, especially the two-storey
// houses in brick, painted walls, bays, slate and deep front gardens.
// https://www.greatercambridgeplanning.org/media/qmdhk1wj/south-newnham-evidence-base-for-development-policies.pdf#page=52
// Roof axes, the rear wings and garages follow the steps in plan.
// Individual styles, glazing, doors, hedges and paths are estimates.
// No house numbers confirmed.
const brick = 'brick:#965e49'
const cream = 'render:#e0dac8'
const white = '#eeeadf'
const casements: Window[] = [
  [0.17, 1.72, 3],
  [0.47, 1.32, 2],
  [0.79, 2.17, 3],
]
const frontage: HomeChange = {
  road: 'w357124670',
  wall: brick,
  cover: 'slate:#636469',
  crest: '#605953',
  trim: white,
  frame: white,
  gutter: '#444549',
  stack: 'far',
  pots: 3,
  doorStyle: 'panel',
  garden: 'hedge',
  paving: 'gravel',
  drive: 'front',
  bins: false,
  thrift: true,
  flatBacks: true,
  glazing: 'top',
  upperWindows: casements,
}

export default {
  homes: [
    {
      type: 'detached',
      ...frontage,
      homes: [
        // Broad hipped roof with a narrower, deeper room at the west end.
        [
          'w175888410',
          'C',
          {
            edge: 0,
            depth: 9.44,
            eaves: 5.8,
            ridge: 9.4,
            door: 8.07,
            paint: '#334f49',
            rear: [5.46, 7.86, 'hip'],
            porch: 'arch',
            wall: cream,
            bay: { at: 0.2, wide: 3.24, out: 0.8, shape: 'square', top: 'hip', twin: true },
            lower: [
              [0.355, 1.16, 2],
              [0.645, 1.16, 2],
            ],
            upperWindows: [
              [0.2, 2.19, 3],
              [0.377, 1.17, 2],
              [0.5, 1.13, 2],
              [0.623, 1.17, 2],
              [0.8, 2.19, 3],
            ],
            stack: 'both',
            stackIn: 2.6,
            drive: 'side',
          },
        ],
        // The drive turns in from the south-east. Keep the forecourt
        // short so its gravel ends at the mapped private lane.
        [
          'w175888417',
          'R',
          {
            edge: 0,
            depth: 8.67,
            eaves: 5.6,
            ridge: 9.3,
            door: 4.8,
            paint: '#424c57',
            side: { eaves: 2.64, garage: true, paint: '#575d5c' },
            rear: [5.1, 7.84, 'gable'],
            bay: { wide: 3.2, out: 0.77, at: 0.78, top: 'hip' },
            cover: 'plain:#695041',
            lower: [
              [0.153, 1.85, 3],
              [0.53, 1.43, 2],
            ],
            upperWindows: [
              [0.157, 2.03, 3],
              [0.349, 1.25, 2],
              [0.53, 1.86, 3],
              [0.78, 2.22, 3],
            ],
            garden: 'open',
            plot: 3.35,
            drive: 'none',
            stackIn: 2,
          },
        ],
        [
          'w175888428',
          'C',
          {
            edge: 5,
            depth: 9.09,
            eaves: 5.4,
            ridge: 8.1,
            paint: '#504036',
            wall: 'brick:#a07457',
            porch: 'lean',
            rear: [2.64, 3.66, 'lean'],
            bay: false,
            lower: [
              [0.205, 2.62, 4],
              [0.795, 2.54, 4],
            ],
            upperWindows: [
              [0.168, 1.89, 3],
              [0.369, 1.45, 2],
              [0.631, 1.45, 2],
              [0.832, 1.89, 3],
            ],
            stack: 'both',
            stackIn: 2,
            paving: 'block',
          },
        ],
        [
          'w175888451',
          'L',
          {
            edge: 5,
            depth: 10.18,
            eaves: 5.46,
            ridge: 8,
            door: 2.13,
            paint: '#394b60',
            bay: { at: 0.74, storeys: 2, wide: 2.89, top: 'hip' },
            lower: [[0.455, 1.41, 2]],
            upperWindows: [
              [0.213, 1.72, 3],
              [0.455, 1.41, 2],
            ],
            rear: [5.38, 7.56, 'gable'],
            garden: 'beds',
            paving: 'flags',
            stackIn: 1.72,
          },
        ],
        // Last plot extends into w11s4. Face the continuation of the
        // cycleway and retain the deep north wing and shorter west gable.
        [
          'w175888416',
          'L',
          {
            road: 'w1580780539',
            edge: 1,
            main: [-5.76, 6.9],
            depth: 9.61,
            eaves: 5.5,
            ridge: 7.9,
            front: [5.25, 7.75, 'gable'],
            rear: [5.22, 7.6, 'hip'],
            door: 1.68,
            paint: '#813f38',
            wall: cream,
            porch: 'hood',
            bay: false,
            lower: [[0.691, 2.31, 3]],
            upperWindows: [
              [0.234, 1.31, 2],
              [0.691, 2.31, 3],
            ],
            stack: 'door',
            stackIn: 1.64,
            garden: 'open',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
