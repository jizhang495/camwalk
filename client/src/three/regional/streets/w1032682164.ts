import { cream, doors, red, white, yellow } from '../canterburyParts'
import type { StreetStudy } from '../streetStudies'

// The north-east side of Huntingdon Road, from Westfield Road to Richmond
// Road. The axial views are along the main road, even where the nearest edge
// is hard against the side street. These sit behind separately mapped paths.
// The council's Huntingdon Road survey, pp. 15–16, identifies the hipped pair
// with tall bays, the five gabled fronts and the smaller end cottage.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-180/HUNTINGDON%20SAS.pdf
// Also in the April 2009 committee report, pp. 16–17:
// https://democracy.cambridge.gov.uk/Data/West%20Central%20Area%20Committee/20090430/Agenda/Item%208%20-%20PRO-ACTIVE%20CONSERVATION_1.pdf
// OSM outlines, EA composite ranges where available. Nos. 100 and 106–116
// have no height fit, so allow a storey less than the tall pair. Gable
// timbers, sash divisions, individual colours and garden details are estimates.

const east = 'w128541167'
// Carry the paving 35 cm beyond the skirt to the separate Huntingdon Road
// footways. The pair and the corner cottage need more at the bends.
const footpath = 5.78
export default {
  homes: [
    // The line of shorter fronts between Priory Street and Westfield Road.
    {
      type: 'stoneBayRow',
      road: east,
      edge: 7,
      wall: 'gault:#b3a17e',
      paving: 'tiles',
      gardenWall: yellow,
      panes: [2, 1],
      outrigger: false,
      bay: { wide: 2.25, lights: 2, roundels: true },
      rear: [
        [3.05, [4.8, 5.85, 'gable']],
        [4, [2.45, 3.1, 'lean']],
      ],
      homes: [
        // Nos 90–86 have single bays under shallow hipped slates. The
        // pair at the end have their bays through both floors, with a
        // step in the roof and a round arch beside each. Compare the
        // undated exterior views in the individual site record.
        [
          'w158288690',
          'LRLRLR',
          {
            at: [4.66, 9.31, 13.8, 18.06, 22.58],
            depth: 8.6,
            eaves: 5.7,
            ridge: 8.5,
            panes: [1, 1],
            wall: 'gault:#9b896f',
            lintel: 'render:#f4f0e7',
            gardenWall: 'gault:#8f8169',
            garden: 'open',
            bins: false,
            paving: 'flags',
            footway: 10.74,
            crossing: 10.55,
            heads: [2.58, 5.26],
            tall: [1.7, 1.49],
            bay: {
              wide: 2.34,
              out: 0.59,
              at: 0.66,
              top: 'hip',
              hipRise: 0.33,
              roundels: false,
              lights: 1,
              camber: true,
              pier: 0.21,
            },
            upperWindows: [
              [0.17, 0.88, 1],
              [0.66, 1.03, 1],
            ],
            arch: 'segment',
            potColour: '#baa07f',
            each: {
              0: { garden: 'privet', paint: doors[1] },
              1: {
                paint: '#233e80',
                door: 0.79,
                fences: [['wall', [0.02, -1.02], [3.32, -0.96], 0.74]],
                bay: { base: 'painted:#e9e4dd' },
              },
              2: {
                paint: '#37424b',
                door: 0.8,
                fences: [
                  ['wall', [-0.06, -0.96], [0.28, -0.96], 0.62],
                  ['wall', [1.34, -0.94], [4.49, -0.88], 0.42],
                ],
                coat: 'painted:#d6d5bd',
                loft: ['light'],
                piers: 'cap',
                bay: { base: 'painted:#d6d5bd' },
              },
              3: {
                paint: '#236640',
                door: 0.81,
                fences: [['wall', [0, -0.88], [2.91, -0.83], 0.43]],
                doorStyle: 'fan',
                paving: 'tiles',
                coat: 'painted:#e5ddcf',
                bay: { paint: '#dacbb5', base: 'painted:#e5ddcf' },
                ring: 'render:#d8c8ae',
              },
              4: {
                coat: cream,
                fences: [['wall', [1.38, -0.73], [4.5, -0.68], 0.5]],
                paint: '#75202b',
                arch: 'flat',
                lintel: 'painted:#e6dec6',
                door: 0.78,
                ring: 'render:#e9e0cf',
                bay: {
                  storeys: 2,
                  top: 'flat',
                  camber: false,
                  out: 0.46,
                  brick: cream,
                  base: cream,
                  apron: cream,
                  wide: 2.36,
                  at: 0.65,
                },
                upperWindows: [[0.17, 0.84, 1]],
                trim: '#393734',
              },
              5: {
                // A small side gate closes the private passage to the end wall of 80.
                fences: [
                  ['fence', [5.6, 0.2], [6.94, 0.27], 1.8, '#708269'],
                  ['wall', [0.09, -0.68], [3.97, -0.62], 0.46],
                  ['wall', [5.09, -0.6], [7.01, -0.55], 0.46],
                ],
                coat: 'painted:#c9c3bf',
                eaves: 5.99,
                ridge: 8.8,
                paint: '#877972',
                arch: 'flat',
                door: 1.07,
                heads: [2.64, 5.54],
                tall: [1.84, 1.81],
                bay: {
                  storeys: 2,
                  top: 'hip',
                  hipRise: 0.35,
                  camber: false,
                  wide: 2.63,
                  out: 0.48,
                  pier: 0.28,
                  paint: '#eeeae4',
                  base: 'painted:#c9c3bf',
                  apron: 'painted:#c9c3bf',
                },
                upperWindows: [[0.19, 0.93, 1]],
                paving: 'flags',
                trim: '#353336',
              },
            },
          },
        ],
        [
          'w158287644',
          'LR',
          {
            depth: 9.35,
            eaves: 6.8,
            ridge: 8.8,
            heads: [2.75, 5.85],
            raise: 0.32,
            cellar: [[0.68, 0.91]],
            upperWindows: [
              [0.17, 0.95, 1],
              [0.66, 1.57, 2],
            ],
            bay: { wide: 2.75, at: 0.66 },
            band: red,
            bandAt: [3.1],
            each: {
              0: { garden: 'privet', paint: doors[0] },
              1: { garden: 'rail', paint: doors[3] },
            },
          },
        ],
      ],
    },

    // Cottage standing back at the east side of Halifax Road. The narrower
    // street elevation and the hedged plot belong on Huntingdon Road.
    {
      type: 'lintelRow',
      crossing: footpath,
      road: east,
      edge: 5,
      depth: 8.2,
      eaves: 5.65,
      ridge: 7.9,
      rear: [4.8, 5.65, 'gable'],
      wall: 'gault:#bba983',
      stack: 'both',
      panes: [2, 1],
      lower: [
        [0.22, 1.22, 1],
        [0.78, 1.22, 1],
      ],
      upperWindows: [
        [0.22, 1.1, 1],
        [0.5, 0.91, 1],
        [0.78, 1.1, 1],
      ],
      garden: 'privet',
      gardenWall: yellow,
      drive: 'side',
      paving: 'gravel',
      homes: [['w158286345', 'C', { paint: doors[3] }]],
    },

    // 102 and 104 share one hip. The rental images of 104 (listed
    // July 2026) and 102a (April 2022) show the red bands, small
    // pierced parapets and high steps at the outer ends. Keep the
    // Halifax Road return wall and privet in halifaxEntrance.
    {
      type: 'tallTownRow',
      crossing: footpath,
      road: east,
      edge: 3,
      eaves: 11.65,
      ridge: 14.2,
      wall: 'gault:#968568',
      roof: 'hip',
      stack: 'far',
      stackIn: 3.5,
      stackHead: 'corbel',
      bay: {
        shape: 'canted',
        top: 'parapet',
        storeys: 2,
        wide: 3.02,
        out: 1.12,
        at: 0.65,
        lights: 1,
        roundels: true,
        moulded: true,
        pier: 0.24,
        paint: '#c9b38e',
        base: 'render:#bea482',
        apron: 'render:#c5ac89',
      },
      raise: 1.49,
      // The basement sashes wrap the bays as well. See huntingdonHalifax.
      heads: [4.26, 7.55],
      tall: [2.18, 1.9],
      lower: [],
      upperWindows: [
        [0.16, 1.06, 1],
        [0.65, 1.12, 1],
      ],
      porch: 'none',
      trim: '#37332f',
      lintel: 'render:#d8c4a2',
      door: 1.34,
      band: 'brick:#984f36',
      bandAt: [1.58, 4.44, 7.83, 11.36],
      bandHigh: 0.25,
      bandOn: 'front',
      garden: 'privet',
      drive: 'side',
      paving: 'gravel',
      gardenWall: 'gault:#ae9d7e',
      piers: 'cap',
      outrigger: false,
      homes: [
        [
          'w158280924',
          'LR',
          {
            each: {
              0: { paint: '#c73028', garden: 'wall', divider: 'hedge', drive: 'none' },
              1: {
                paint: '#48494a',
                frame: '#e2dfd4',
                // A foot gate beside the Halifax Road return leads to the steps.
                door: 1.96,
                upperWindows: [
                  [0.22, 1.06, 1],
                  [0.65, 1.12, 1],
                ],
                drive: 'none',
                crossing: 5.7,
              },
            },
          },
        ],
      ],
    },
    // 106 to 114. Bare gault gables above the paired bays,
    // a single sash to each attic and red bands under the sills.
    // The stepped rear outline already locates the narrow wings.
    {
      type: 'gabledVilla',
      crossing: footpath,
      road: east,
      edge: 11,
      eaves: 6.31,
      ridge: 9.92,
      depth: 12.5,
      wall: 'gault:#a79473',
      bay: {
        wide: 3.31,
        at: 0.66,
        lights: 1,
        moulded: false,
        hipRise: 0.37,
        paint: '#c9b188',
        apron: 'gault:#ab9876',
        base: 'gault:#a38e6a',
        pier: 0.28,
      },
      door: 0.88,
      porch: 'none',
      arch: 'segment',
      lintel: 'brick:#ac6442',
      upperLintel: 'gault:#a79473',
      doorLintel: true,
      trim: '#383437',
      doorStyle: 'half',
      heads: [2.74, 5.81],
      bandAt: [3.93],
      upperWindows: [[0.15, 1, 1]],
      gables: [{ wide: 4, top: 9.86, window: [1.01, 1, 1.45, 0.52] }],
      piers: 'cap',
      garden: 'privet',
      drive: 'none',
      paving: 'gravel',
      rear: [5.3, 6.35, 'gable'],
      homes: [
        [
          'w158285898',
          'LRLRL',
          {
            each: {
              0: { paint: doors[1], garden: 'wall' },
              1: { paint: '#dfd9ca', drive: 'front' },
              2: { paint: '#eee6d5', frame: '#e6dfcf', garden: 'open' },
              3: {
                paint: '#dfded4',
                garden: 'open',
                leaves: '#799844',
                bins: false,
                // The clipped box beds at 108 stand between two tall hedges.
                // Keep the path and steps on the right clear.
                fences: [
                  ['hedge', [0.25, -1.3], [0.25, -10.7], 1.43],
                  ['hedge', [6.16, -1.2], [6.16, -10.8], 1.67],
                  ['hedge', [1.11, -3.22], [3.82, -3.22], 0.37],
                  ['hedge', [3.65, -3.48], [3.65, -7.87], 0.33],
                  ['hedge', [1.16, -3.48], [1.16, -7.87], 0.33],
                  ['hedge', [1.11, -8.13], [3.82, -8.13], 0.4],
                  ['hedge', [2.4, -3.88], [2.4, -7.4], 0.42],
                  ['hedge', [1.43, -5.72], [3.38, -5.72], 0.43],
                ],
              },
              4: { paint: '#e6e4d9', garden: 'beds', paving: 'shingle', divider: 'beds' },
            },
          },
        ],
      ],
    },
    {
      type: 'cottage',
      edge: 3,
      // The mapped end wall leaves only 42 cm beyond the Richmond Road
      // kerb. Keep the existing turn by the 1.65 m footway. Split out
      // the single-storey addition at the opposite end so the twin
      // bays centre on the door. November 2011 listing, colours uncertain.
      stretch: [-1.25, -4.86],
      setBack: 0.22,
      crossing: 5.24,
      eaves: 5.76,
      flatBacks: true,
      thrift: true,
      ridge: 7.84,
      depth: 9.2,
      wall: 'painted:#ece6dd',
      garden: 'open',
      drive: 'none',
      paving: 'block',
      roof: 'gable',
      stack: 'both',
      stackWall: 'painted:#ece6dd',
      stackIn: 0.47,
      glazing: 'sash',
      panes: [1, 1],
      heads: [2.59, 5.38],
      tall: [1.78, 1.91],
      doorStyle: 'panel',
      trim: '#413e3b',
      bay: {
        shape: 'canted',
        storeys: 2,
        at: 0.222,
        twin: true,
        wide: 2.45,
        out: 0.72,
        pier: 0.21,
        lights: 1,
        top: 'flat',
        base: 'painted:#ece6dd',
        apron: 'painted:#ece6dd',
        paint: '#ebe8df',
        moulded: false,
      },
      lower: [],
      upperWindows: [],
      add: [
        {
          at: [8.2, 13.06, 0, 9.2],
          wing: {
            eaves: 3.12,
            ridge: 3.55,
            roof: 'hip',
            wall: 'painted:#ebe6db',
            walls: {
              left: { lower: [] },
              // A separate single-height bay sits under this roof in huntingdonHalifax.
              front: { lower: [] },
            },
          },
        },
      ],
      fences: [
        ['hedge', [0.89, -1.4], [0.89, -11.2], 1.66],
        ['hedge', [5.26, -1.46], [5.26, -11.5], 0.28],
        ['hedge', [5.5, -1.43], [12.41, -1.43], 0.3],
      ],
      homes: [['w158284473', 'C', { paint: '#a3bdb7' }]],
    },
  ],
} satisfies StreetStudy
