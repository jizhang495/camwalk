import type { HomeChange } from './homeTypes'

// Hill's Athena final phase, pp 26–27 and 42–47. Eight Bennett houses
// west of the path, six Brookner houses on its other side. Both groups
// have integral parking, covered doors and three storeys.
// https://www.knightspark-eddington.co.uk/wp-content/uploads/2021/10/Knights_Park_Athena_brochure_FINAL-Phase-LR.pdf
const gildenhowe = {
  // The loggias have their own ironwork. A glass Juliet would float across them.
  type: 'flushRow',
  edge: 0,
  road: 'w585442405',
  floors: 3,
  parapet: 0,
  cover: 'zinc:#817c74',
  overhang: 0.04,
  frame: '#393738',
  trim: '#8b795a',
  sill: '#75644f',
  gutter: '#665f55',
  drive: 'full',
  paving: 'block',
  garden: 'paved',
  flatBacks: true,
  porch: 'none',
  doorStyle: 'tall',
  heads: [2.54, 6.04],
  tall: [1.76, 2.4],
} satisfies HomeChange & { type: 'flushRow' }

// On No. 1 the garage is on the left, with a full-width loggia over it.
// The next houses have the same handing. gildenhoweFronts details the
// folded zinc crown, dark metal entrance alcove and balcony recess.
// https://www.onthemarket.com/details/17778159/
export const bennett = {
  ...gildenhowe,
  depth: 11.65,
  eaves: 9.78,
  ridge: 10.36,
  mono: 'rear',
  wall: 'brick:#bba48b',
  paint: '#393533',
  door: 3.63,
  lower: [
    [0.168, 0.83, 1],
    [0.766, 3.29, 0, 2.42],
  ],
  upperWindows: [
    [0.134, 1.23, 2],
    [0.399, 0.81, 1, 6.07, 1.75],
    [0.77, 3.37, 3, 6.03, 2.56],
  ],
  walls: {
    rear: {
      lower: [
        [0.33, 3.74, 3, 2.55, 2.42],
        [0.79, 1.72, 2],
      ],
      upper: [
        [0.24, 2.3, 2],
        [0.76, 2.3, 2],
      ],
    },
    // A wide light on the middle floor beside the narrow two-storey stack.
    left: {
      lower: [
        [0.22, 1.4, 1, 2.26, 1.42],
        [0.51, 1.41, 1, 6.04, 2.56],
      ],
      upper: [[0.69, 0.91, 1, 6.05, 2.34]],
    },
    right: { upper: [[0.46, 1.36, 1]] },
  },
} satisfies HomeChange & { type: 'flushRow' }

// In Savills' front photograph of No. 17, each tall brick bay sits beside
// the low roof over a garage. Preserve the six drives and garden gates.
// https://www.onthemarket.com/details/20988386/
// https://bennettconstruction.co.uk/resources/projects/project-present-made-of-eddington/Eddington0030.jpg
export const brookner = {
  ...gildenhowe,
  // The gutters return on the low wings, below the brick parapets.
  pipes: 'stack',
  eaves: 9.36,
  ridge: 9.78,
  mono: 'front',
  depth: 10.88,
  wall: 'brick:#b09a81',
  cover: 'zinc:#938e85',
  paint: '#3c3132',
  door: 3.12,
  main: [2.52, 8.65],
  side: {
    eaves: 6.55,
    roof: 'flat',
    wall: 'zinc:#463c3b',
    cover: 'felt:#867f70',
    paint: '#3e3031',
    trim: '#665745',
    walls: {
      front: { lower: [[0.5, 2.19, 0]], upper: [[0.445, 1.71, 2, 4.84, 1.01]] },
      rear: { lower: [[0.5, 1.82, 2, 2.5, 2.4]], upper: [[0.5, 1.74, 2, 5.62, 2.25]] },
      left: {},
      right: {},
    },
  },
  lower: [[0.186, 0.72, 1, 2.24, 1.61]],
  upperWindows: [[0.286, 1.92, 2, 5.05, 1.65]],
  walls: {
    rear: {
      lower: [[0.5, 4.93, 4, 2.56, 2.45]],
      upper: [
        [0.25, 2.14, 2],
        [0.74, 2.05, 2],
      ],
    },
    left: { lower: [[0.74, 1.19, 1, 7.96, 1.52]] },
    right: {},
  },
} satisfies HomeChange & { type: 'flushRow' }
