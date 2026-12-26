import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Hope Street at the gravel access and the turn into Argyle Street.
// The Mill Road Conservation Area Appraisal (2011) describes the district's
// narrow plots and the change from small flat-fronted houses to bayed
// parlours. Compare the bayed terrace on Hope Street at
// https://www.rightmove.co.uk/properties/92754942 and the nearby survey
// https://capturingcambridge.org/wp-content/uploads/2024/02/51-53_DAS-191019.pdf (2019).
//
// OSM outlines at 774e0cc2a show just how different the two sides are.
// The west side hugs the pavement. The east has small forecourts. Only
// one actual bay is traced. Other bays, glazing, paint and the heights
// of back additions are estimates. Use the local EA 1 m ridge samples
// for each group. Keep the side lane clear all the way to the kerb.
// The regional composite does not give a flight date for these plots.
const hope = {
  road: 'w4196789',
  cover: 'slate:#63666b',
  wall: 'gault:#b9a886',
  stackWall: 'gault:#a08d6d',
  stackBand: 'brick:#905842',
  panes: [2, 1],
  doorStyle: 'long',
  outrigger: false,
} satisfies HomeChange

// The rear kitchens on the west side follow the alternating L plans.
// Short pairs of lean-tos meet high on the party line, with lower tails
// where the original outline continues further back.
const kitchens = {
  rear: [
    [3.02, [4.65, 5.58, 'shed']],
    [4, { eaves: 2.28, ridge: 2.92, roof: 'lean', cover: 'slate:#68696b' }],
  ],
} satisfies HomeChange

const forecourt = {
  ...hope,
  garden: 'wall',
  divider: 'wall',
  gardenWall: 'gault:#a89977',
  paving: 'tiles',
  drive: 'none',
  door: 0.85,
  lintel: 'render:#e2dbcd',
  heads: [2.34, 4.78],
  tall: [1.55, 1.36],
  pots: 6,
} satisfies HomeChange

export default {
  homes: [
    // From the corner northwards. The two-storey portion of each
    // rear return shares the slope of its neighbour. The wall line
    // turns a few degrees in the middle. Keep the ridge 3.86 m back
    // from each section of the front.
    {
      ...hope,
      ...kitchens,
      type: 'plainRow',
      edge: 2,
      depth: 7.72,
      ridgeAt: 3.86,
      eaves: 5.3,
      ridge: 7.55,
      door: 0.75,
      lower: [[0.67, 0.98, 1]],
      upperWindows: [[0.67, 0.96, 1]],
      heads: [2.3, 4.78],
      dentil: 'gault:#bba780',
      yard: false,
      homes: [
        [
          'w133148757',
          'R',
          {
            paint: '#2e4940',
            scraper: true,
            walls: { left: { upper: [[0.42, 0.85, 1]], lower: [[0.42, 0.9, 1]] } },
          },
        ],
        ['w1427203668', 'L', { edge: 0, paint: '#444e63', frame: '#ebe4d8', plinth: 'painted:#61594e' }],
        ['w1427203667', 'R', { paint: '#873e34', coat: 'painted:#e8e1d5', doorStyle: 'fan' }],
        [
          'w1427203666',
          'L',
          {
            edge: 0,
            paint: '#353d41',
            door: 0.7,
            lower: [[0.68, 0.88, 1]],
            upperWindows: [[0.68, 0.88, 1]],
            loft: ['light'],
          },
        ],
        ['w1427203665', 'R', { paint: '#3e5d5c', scraper: true, panes: [1, 1] }],
        ['w1427203664', 'L', { edge: 0, paint: '#693130', coat: 'render:#e4d7bf', doorStyle: 'panel' }],
        [
          'w1427203663',
          'R',
          {
            paint: '#36404d',
            // The short return ends under one slope, without a lean-to.
            rear: [4.65, 5.58, 'shed'],
            upperWindows: [
              [0.2, 0.78, 1],
              [0.68, 1, 1],
            ],
            door: 0.89,
            loft: ['light'],
          },
        ],
      ],
    },
    // South of the lane. The long wall of the end house also faces
    // Argyle Street. The sashes continue around its gable and the
    // side of its kitchen, facing passers-by on the second street.
    {
      ...forecourt,
      type: 'stoneBayRow',
      eaves: 5.3,
      ridge: 7,
      depth: 7.68,
      edge: 4,
      bay: { wide: 2.03, out: 0.52, top: 'flat', paint: '#ebe4d9' },
      upperWindows: [
        [0.2, 0.72, 1],
        [0.71, 0.97, 1],
      ],
      rear: [
        [3.1, [4.52, 5.45, 'shed']],
        [4, [2.35, 3.02, 'lean']],
      ],
      homes: [
        [
          'w133148762',
          'L',
          {
            edge: 2,
            paint: '#244941',
            garden: 'rail',
            walls: {
              left: {
                lower: [[0.34, 0.92, 1]],
                upper: [
                  [0.34, 0.92, 1],
                  [0.77, 0.86, 1],
                ],
              },
            },
            rear: [
              [3.3, [4.58, 5.42, 'lean']],
              [3.3, 2.55],
            ],
          },
        ],
        ['w1427203671', 'L', { paint: '#713c34', scraper: true, coat: 'painted:#e5dfd2' }],
        [
          'w1427203670',
          'R',
          {
            paint: '#294353',
            bay: false,
            lower: [[0.67, 1.22, 1]],
            doorStyle: 'panel',
            garden: 'rail',
            paving: 'flags',
            walls: {
              right: {
                lower: [
                  [0.36, 1.02, 1],
                  [0.76, 0.91, 1],
                ],
                upper: [
                  [0.36, 0.96, 1],
                  [0.76, 0.91, 1],
                ],
                gable: [[0.5, 0.55, 1]],
              },
            },
            rear: [
              [
                3.12,
                {
                  eaves: 4.47,
                  ridge: 5.41,
                  roof: 'shed',
                  walls: { right: { lower: [[0.53, 0.84, 1]], upper: [[0.53, 0.82, 1]] } },
                },
              ],
              [3.6, { eaves: 2.36, ridge: 2.95, roof: 'lean', walls: { right: { lower: [[0.44, 1, 2]] } } }],
            ],
          },
        ],
      ],
    },
    // North of the lane. The first three are set slightly apart.
    // The fourth has the shallow, three-sided projection already drawn
    // in the map. Keep it as a wing to avoid adding a second bay.
    {
      ...forecourt,
      type: 'redBayRow',
      edge: 2,
      depth: 7.38,
      eaves: 5.18,
      ridge: 7.65,
      bay: { wide: 2.04, out: 0.56, top: 'flat' },
      rear: [2.32, 2.96, 'lean'],
      upperWindows: [
        [0.21, 0.73, 1],
        [0.7, 0.97, 1],
      ],
      homes: [
        ['w133148769', 'R', { paint: '#673630', loft: ['light'], paving: 'flags' }],
        [
          'w133148755',
          'L',
          {
            paint: '#424f51',
            door: 0.76,
            coat: 'painted:#e9e4d8',
            bay: { wide: 1.82, out: 0.46 },
            garden: 'rail',
          },
        ],
        // This frontage steps out 22 cm at the party wall. Its lower
        // eaves and higher ridge follow the separate EA profile.
        ['w133148754', 'R', { eaves: 4.98, ridge: 7.8, paint: '#234839', doorStyle: 'fan', garden: 'privet' }],
      ],
    },
    {
      ...forecourt,
      type: 'lintelRow',
      edge: [7, 0],
      depth: 7.36,
      eaves: 5.18,
      ridge: 7.55,
      lower: [],
      upperWindows: [
        [0.16, 0.71, 1],
        [0.59, 1.06, 1],
      ],
      front: {
        eaves: 2.54,
        roof: 'flat',
        wall: 'painted:#e8e1d3',
        trim: '#ebe8dd',
        walls: { front: { lower: [[0.5, 1.03, 1]] } },
      },
      rear: [3.9, 4.96, 'shed'],
      homes: [
        [
          'w133148760',
          'R',
          {
            paint: '#394454',
            door: 0.72,
            garden: 'rail',
            plinth: 'painted:#635b54',
            walls: {
              right: {
                lower: [
                  [0.34, 0.98, 1],
                  [0.78, 0.84, 1],
                ],
                upper: [
                  [0.34, 0.98, 1],
                  [0.78, 0.84, 1],
                ],
              },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
