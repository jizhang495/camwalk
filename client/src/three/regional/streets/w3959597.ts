import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Ross Street, the south end of the east side: council houses refurbished in
// white render with brown stacks. The row runs on north with the same settings.
// https://www.geograph.org.uk/photo/8279214 (26 March 2026)
// https://www.geograph.org.uk/photo/8059530
// https://www.geograph.org.uk/photo/8025665 (20 April 2025)
// Eaves, ridges and rear wings are measured on the Environment Agency 1 m height
// survey flown on 11 December 2019. The places and colours of the doors, the
// gardens and the rear windows are estimates where the photographs do not show
// them.
const council = {
  type: 'councilPlain',
  eaves: 5.6,
  ridge: 7.95,
  cover: 'plain:#5c5047',
  crest: '#857465',
  trim: '#f2f2ee',
  paint: '#eceae4',
  tall: [1.5, 1.2],
  lower: [[0.62, 1.25, 2]],
  upperWindows: [
    [0.16, 0.5, 1],
    [0.62, 1.2, 2],
  ],
} satisfies Partial<HomeRow>
/** Mottled gault with a thin course at the first floor and concrete heads below. */
const gault = {
  ...council,
  wall: 'gault:#aea07c',
  band: 'gault:#9d8f6b',
  bandAt: [2.82],
  bandHigh: 0.09,
  heads: [2.1, 5.28],
  lintel: 'render:#9c8f79',
  sill: '#a3937a',
  stackWall: 'gault:#978a68',
} satisfies Partial<HomeRow>
/** Low bay under a small tiled roof. */
const hooded = { shape: 'canted', storeys: 1, wide: 2.1, out: 0.6, top: 'hip', at: 0.6 } as const
const broad: HomeRow['upperWindows'] = [
  [0.22, 1.15, 2],
  [0.72, 1.15, 2],
]
const red = {
  ...council,
  wall: 'brick:#84513f',
  heads: [2.1, 5.28],
  lintel: 'render:#9c8f79',
  sill: '#8d7a63',
  bay: { ...hooded, at: 0.66 },
  stackWall: 'brick:#80503f',
} satisfies Partial<HomeRow>
/** Insulated render of the retrofit since 2024, with a white board under deeper eaves. */
const clad = {
  wall: 'render:#d3d4cf',
  band: 'render:#f6f6f3',
  bandAt: [5.12, 5.27],
  bandHigh: 0.12,
  heads: [2.16, 4.98],
  lintel: 'render:#d3d4cf',
} satisfies Partial<HomeRow>
const redwood = '#7c4236'
const white = { ...council, ...clad, loft: ['solar'], stackWall: 'gault:#978a68' } satisfies Partial<HomeRow>
const oldRender = { wall: 'render:#dcdcd6', bandAt: [], loft: [] } satisfies Partial<HomeRow>

export default {
  // Patched tarmac, 1.7 to 2 m wide.
  footway: 1.8,
  tarmac: true,
  posts: [
    [0, -1, 27, 'lamp'],
    [0, -1, 39.5, 'pole'],
    [0, 1, 92, 'lamp'],
  ],
  parking: [
    [0, 14.2, -1.9, 1],
    [0, 28, -1.9, 4],
    [0, 41, -1.9, 3],
    [0, 52.9, 1.9, 5],
    [0, 73.8, 1.9, 2],
    [0, 93.5, -1.9, 0],
    [0, 55.5, -1.9, 2],
    [0, 67.5, -1.9, 6],
    [0, 81.2, -1.9, 1],
    [0, 7.5, 1.9, 3],
    [0, 22.6, 1.9, 0],
    [0, 45.1, 1.9, 6],
    [0, 65.9, 1.9, 4],
  ],
  homes: [
    // 167 and 169. The outline has the wing behind the left house. 169 has bins on gravel beside the path.
    {
      ...gault,
      edge: 0,
      depth: 7.9,
      homes: [
        [
          'w134061703',
          'LR',
          {
            eaves: 5.7,
            ridge: 8,
            rear: [5, 6.8, 'hip'],
            each: { 0: { garden: 'fence' }, 1: { garden: 'picket', drive: 'front', paving: 'gravel' } },
          },
        ],
      ],
    },
    // 171 has white surrounds. 173 was the first of the pilot, finished in January 2025.
    {
      ...gault,
      edge: 0,
      depth: 7.8,
      homes: [
        [
          'w134061727',
          'L',
          { garden: 'fence', reveals: '#f0efea', add: [{ at: [1.8, 5.2, 7.8, 11.2], wing: 3.1 }] },
        ],
        [
          'w430376308',
          'R',
          {
            ...clad,
            loft: ['solar'],
            garden: 'picket',
            add: [{ at: [3.4, 5.8, 7.8, 11.4], wing: [5, 6.6, 'hip'] }],
          },
        ],
      ],
    },
    // 175 to 181 are of red brick, each with a bay under a small tiled roof.
    {
      ...red,
      edge: 0,
      depth: 7.6,
      homes: [
        ['w134061729', 'L', { garden: 'picket', add: [{ at: [3.9, 5.7, 7.6, 11.9], wing: 3.2 }] }],
        [
          'w430376314',
          'R',
          { garden: 'fence', drive: 'front', paint: '#2b56a0', add: [{ at: [0, 4.2, 7.6, 11.9], wing: 3.5 }] },
        ],
      ],
    },
    {
      ...red,
      edge: 0,
      depth: 7.7,
      homes: [
        [
          'w134061714',
          'L',
          {
            garden: 'fence',
            drive: 'front',
            add: [{ at: [3.2, 5.6, 7.7, 12.6], wing: [5, 6.6, 'hip'], under: [3.2, 9.0] }],
          },
        ],
        [
          'w430376320',
          'R',
          {
            garden: 'hedge',
            paint: '#6f1f22',
            add: [{ at: [0, 3.4, 7.7, 12.6], wing: [5, 6.6, 'hip'], under: [-2.4, 3.4] }],
          },
        ],
      ],
    },
    {
      ...gault,
      edge: 0,
      depth: 7.75,
      homes: [
        [
          'w134061732',
          'L',
          {
            garden: 'hedge',
            paint: '#6f1f22',
            add: [{ at: [2.7, 5.5, 7.75, 11.95], wing: [5, 6.6, 'hip'], under: [2.7, 8.4] }],
          },
        ],
        [
          'w430376326',
          'R',
          {
            garden: 'picket',
            drive: 'front',
            paint: '#6f1f22',
            add: [{ at: [0, 2.9, 7.75, 11.95], wing: [5, 6.6, 'hip'], under: [-2.8, 2.9] }],
          },
        ],
      ],
    },
    // 187 and 189
    {
      ...gault,
      edge: 0,
      depth: 7.1,
      homes: [
        ['w134061713', 'L', { garden: 'picket', add: [{ at: [0.5, 3.6, 7.1, 11.1], wing: 3.2 }] }],
        ['w430376332', 'R', { garden: 'picket', add: [{ at: [1.8, 5.3, 7.1, 11.3], wing: 3.3 }] }],
      ],
    },
    // 191 and 193, clad in December 2024
    {
      ...white,
      edge: 0,
      depth: 7.3,
      homes: [
        ['w134061720', 'L', { garden: 'picket', add: [{ at: [1, 3.8, 7.3, 11.3], wing: [5, 6.6, 'hip'] }] }],
        ['w430376340', 'R', { garden: 'picket', add: [{ at: [2.7, 5.7, 7.3, 11.3], wing: [5, 6.6, 'hip'] }] }],
      ],
    },
    // 195 to 201, between gables
    {
      ...gault,
      edge: 0,
      depth: 7.5,
      roof: 'gable',
      homes: [
        ['w134061687', 'L', { garden: 'hedge', add: [{ at: [0.6, 3.4, 7.5, 11.5], wing: 3.1 }] }],
        [
          'w430755296',
          'R',
          { garden: 'hedge', drive: 'front', add: [{ at: [2, 5.4, 7.5, 11.5], wing: [5, 6.6, 'hip'] }] },
        ],
        ['w430755298', 'L', { garden: 'fence', drive: 'front' }],
        ['w430755305', 'R', { garden: 'hedge', add: [{ at: [0.8, 4.4, 7.5, 13.1], wing: [5.4, 7.2, 'hip'] }] }],
      ],
    },
    // 203 to 209, between gables on brick kneelers. 207 is painted cream. 209 stood in
    // scaffolding with its panels already up in February 2025. Its white coat is an estimate.
    // The stained fence of 203 goes round the corner (24 September 2020).
    {
      ...gault,
      edge: 0,
      depth: 7.6,
      roof: 'gable',
      homes: [
        [
          'w134061715',
          'L',
          {
            garden: 'open',
            fences: [
              ['fence', [-1.64, -4.8], [0.42, -5.3], 1.45, redwood],
              ['fence', [1.48, -5.6], [5.3, -6.5], 1.45, redwood],
              ['fence', [-1.64, -4.8], [-1.64, 7.6], 1.65, redwood],
            ],
            add: [{ at: [2.6, 5.4, 7.6, 11.5], wing: [5, 6.6, 'hip'], under: [2.6, 8.4] }],
          },
        ],
        [
          'w430755310',
          'R',
          {
            garden: 'picket',
            loft: ['lights'],
            add: [{ at: [0, 3, 7.6, 11.5], wing: [5, 6.6, 'hip'], under: [-2.8, 3] }],
          },
        ],
        [
          'w430755313',
          'L',
          {
            garden: 'fence',
            wall: 'painted:#ddd1a6',
            band: 'painted:#ddd1a6',
            lintel: 'render:#ddd1a6',
            paint: '#1f5148',
            add: [{ at: [2.6, 5.4, 7.6, 11.7], wing: [5, 6.6, 'hip'], under: [2.6, 8.5] }],
          },
        ],
        [
          'w430755316',
          'R',
          {
            ...clad,
            loft: ['solar'],
            garden: 'fence',
            add: [{ at: [0, 3.1, 7.6, 11.7], wing: [5, 6.6, 'hip'], under: [-2.8, 3.1] }],
          },
        ],
      ],
    },
    // 211 to 221
    {
      ...gault,
      edge: 0,
      depth: 7.7,
      homes: [
        [
          'w134061709',
          'L',
          { garden: 'picket', add: [{ at: [2.3, 5.7, 7.7, 11.8], wing: [5, 6.6, 'hip'], under: [2.3, 10.4] }] },
        ],
        [
          'w430376362',
          'R',
          {
            garden: 'hedge',
            drive: 'front',
            add: [{ at: [0, 4.7, 7.7, 11.8], wing: [5, 6.6, 'hip'], under: [-3.4, 4.7] }],
          },
        ],
      ],
    },
    {
      ...gault,
      edge: 0,
      depth: 6.9,
      homes: [
        ['w134061695', 'L', { garden: 'hedge', add: [{ at: [0, 3.2, 6.9, 11.1], wing: [5, 6.6, 'hip'] }] }],
        ['w430376365', 'R', { garden: 'fence', drive: 'front', add: [{ at: [0, 4.7, 6.9, 10.9], wing: 2.8 }] }],
      ],
    },
    {
      ...gault,
      edge: 0,
      depth: 7.3,
      homes: [
        [
          'w134061725',
          'L',
          { garden: 'hedge', drive: 'front', add: [{ at: [0, 2.8, 7.3, 11.7], wing: [5, 6.6, 'hip'] }] },
        ],
        ['w430376371', 'R', { garden: 'fence', add: [{ at: [1.9, 4.7, 7.3, 11.3], wing: [5, 6.6, 'hip'] }] }],
      ],
    },
    // 223 to 233. The bays of 227 and 233 and the end of the panels at 229 are seen in
    // March 2026. 231 and 233 have an older plain render.
    {
      ...white,
      edge: 0,
      depth: 7.8,
      stackWall: 'brick:#7e5847',
      homes: [
        [
          'w134061731',
          'L',
          { garden: 'hedge', add: [{ at: [2.4, 6, 7.8, 11.6], wing: [5, 6.6, 'hip'], under: [2.4, 8.6] }] },
        ],
        [
          'w430755327',
          'R',
          {
            garden: 'hedge',
            drive: 'front',
            add: [{ at: [0, 2.6, 7.8, 11.6], wing: [5, 6.6, 'hip'], under: [-3.6, 2.6] }],
          },
        ],
        [
          'w430755328',
          'L',
          {
            garden: 'hedge',
            drive: 'front',
            bay: hooded,
            upperWindows: broad,
            add: [{ at: [2.4, 6, 7.8, 11.6], wing: [5, 6.6, 'hip'], under: [2.4, 8.2] }],
          },
        ],
        [
          'w430755330',
          'R',
          {
            garden: 'fence',
            add: [
              { at: [0, 2.2, 7.8, 11.6], wing: [5, 6.6, 'hip'], under: [-3.6, 2.2] },
              { at: [0, 3.6, 11.6, 15.8], wing: 3.3 },
            ],
          },
        ],
        [
          'w430755332',
          'L',
          {
            garden: 'hedge',
            drive: 'front',
            ...oldRender,
            add: [{ at: [2, 6, 7.8, 11.6], wing: [5, 6.6, 'hip'], under: [2, 8.6] }],
          },
        ],
        [
          'w430755334',
          'R',
          {
            garden: 'hedge',
            ...oldRender,
            bay: hooded,
            upperWindows: broad,
            add: [{ at: [0, 2.6, 7.8, 11.6], wing: [5, 6.6, 'hip'], under: [-4, 2.6] }],
          },
        ],
      ],
    },
    // 166 and 168
    {
      ...gault,
      edge: 2,
      depth: 7.9,
      homes: [
        ['w430376298', 'L', { garden: 'picket', add: [{ at: [0, 2, 7.9, 12.2], wing: 3.1 }] }],
        [
          'w134061721',
          'R',
          {
            garden: 'picket',
            drive: 'front',
            paving: 'concrete',
            add: [{ at: [2, 4.8, 7.9, 11.6], wing: [5, 6.2, 'hip'] }],
          },
        ],
      ],
    },
    // 170 and 172
    {
      ...gault,
      edge: 2,
      depth: 7.45,
      homes: [
        [
          'w430376306',
          'L',
          {
            garden: 'picket',
            drive: 'front',
            paving: 'gravel',
            add: [
              { at: [4.2, 5.7, 7.45, 11.35], wing: [5, 6.6, 'hip'], under: [4.2, 7.3] },
              { at: [1.8, 4.2, 7.45, 11.25], wing: 3.1 },
            ],
          },
        ],
        [
          'w134066278',
          'R',
          { garden: 'picket', add: [{ at: [0, 1.6, 7.45, 11.35], wing: [5, 6.6, 'hip'], under: [-1.5, 1.6] }] },
        ],
      ],
    },
    // 174 to 180, red brick again
    {
      ...red,
      edge: 2,
      depth: 7.25,
      homes: [
        [
          'w430376312',
          'L',
          { garden: 'picket', drive: 'front', add: [{ at: [0, 2.4, 7.25, 11.45], wing: [5, 6, 'hip'] }] },
        ],
        ['w134066280', 'R', { garden: 'fence', add: [{ at: [1.4, 4.8, 7.25, 10.85], wing: 3.2 }] }],
      ],
    },
    {
      ...red,
      edge: 2,
      depth: 7.6,
      homes: [
        ['w430376318', 'L', { garden: 'hedge', add: [{ at: [2.5, 5.5, 7.6, 10.6], wing: [5, 6.6, 'hip'] }] }],
        ['w134066270', 'R', { garden: 'picket', add: [{ at: [0, 2.8, 7.6, 11.6], wing: 3.4 }] }],
      ],
    },
    // 182 to 196
    {
      ...gault,
      edge: 2,
      depth: 7.15,
      homes: [
        [
          'w430376324',
          'L',
          { garden: 'fence', drive: 'front', add: [{ at: [0, 2.8, 7.15, 11.15], wing: [5, 6.6, 'hip'] }] },
        ],
        [
          'w134066263',
          'R',
          { garden: 'picket', add: [{ at: [1.6, 4.8, 7.15, 11.45], wing: [5, 6.6, 'hip'] }] },
        ],
      ],
    },
    {
      ...gault,
      edge: 2,
      depth: 7.7,
      homes: [
        ['w430376330', 'L', { garden: 'picket', add: [{ at: [2.2, 5.5, 7.7, 12.1], wing: 3.4 }] }],
        ['w134066273', 'R', { garden: 'picket', add: [{ at: [0, 2.8, 7.7, 11.9], wing: 3.4 }] }],
      ],
    },
    {
      ...gault,
      edge: 2,
      depth: 7.25,
      homes: [
        [
          'w430376338',
          'L',
          {
            garden: 'picket',
            drive: 'front',
            add: [{ at: [2.2, 5.5, 7.25, 11.65], wing: [5, 6.6, 'hip'], under: [2.2, 10.5] }],
          },
        ],
        [
          'w134066286',
          'R',
          {
            garden: 'picket',
            paint: '#2d7d80',
            add: [{ at: [0, 5, 7.25, 11.65], wing: [5, 6.6, 'hip'], under: [-3.3, 5] }],
          },
        ],
      ],
    },
    // 194 has a tiled roof across door and window.
    {
      ...gault,
      edge: 2,
      depth: 7.5,
      homes: [
        [
          'w430376342',
          'L',
          {
            garden: 'wall',
            drive: 'front',
            paving: 'tarmac',
            add: [{ at: [2.4, 5.6, 7.5, 12.1], wing: [5, 6.6, 'hip'], under: [2.4, 11.1] }],
          },
        ],
        [
          'w134066288',
          'R',
          {
            garden: 'picket',
            porch: 'lean',
            porchSize: [3.9, 0.8],
            porchAt: 0.41,
            hood: 'plain:#6b5246',
            add: [{ at: [0, 5.5, 7.5, 12.1], wing: [5, 6.6, 'hip'], under: [-3.2, 5.5] }],
          },
        ],
      ],
    },
    // 198 to 208. In April 2025 they stood in scaffolding, with new white barge boards on
    // both gables. The white coat they got after that is an estimate.
    {
      ...white,
      edge: 2,
      depth: 8.1,
      roof: 'gable',
      loft: [],
      homes: [
        [
          'w430755315',
          'L',
          { garden: 'hedge', add: [{ at: [2.6, 5.9, 8.1, 12.3], wing: [5, 6.6, 'hip'], under: [2.6, 8.9] }] },
        ],
        [
          'w430755312',
          'R',
          {
            garden: 'hedge',
            drive: 'front',
            add: [{ at: [0, 3, 8.1, 12.3], wing: [5, 6.6, 'hip'], under: [-3.3, 3] }],
          },
        ],
        [
          'w430755309',
          'L',
          { garden: 'hedge', add: [{ at: [2.8, 5.9, 8.1, 12.3], wing: [5, 6.6, 'hip'], under: [2.8, 8.9] }] },
        ],
        [
          'w430755307',
          'R',
          { garden: 'hedge', add: [{ at: [0, 3, 8.1, 12.3], wing: [5, 6.6, 'hip'], under: [-3.1, 3] }] },
        ],
        [
          'w430755304',
          'L',
          { garden: 'fence', add: [{ at: [3, 5.9, 8.1, 12.3], wing: [5, 6.6, 'hip'], under: [3, 9.1] }] },
        ],
        [
          'w134061702',
          'R',
          { garden: 'picket', add: [{ at: [0, 3.2, 8.1, 12.3], wing: [5, 6.6, 'hip'], under: [-2.9, 3.2] }] },
        ],
      ],
    },
    // 210 to 216
    {
      ...gault,
      edge: 2,
      depth: 7.5,
      homes: [
        ['w430376360', 'L', { garden: 'picket', add: [{ at: [0.9, 4, 7.5, 11.8], wing: 3.3 }] }],
        [
          'w134061726',
          'R',
          {
            garden: 'hedge',
            drive: 'front',
            paint: '#a5282a',
            add: [{ at: [2.6, 5.6, 7.5, 11.7], wing: [5, 6.6, 'hip'] }],
          },
        ],
      ],
    },
    {
      ...gault,
      edge: 2,
      depth: 7.55,
      homes: [
        [
          'w430376363',
          'L',
          { garden: 'hedge', add: [{ at: [2.7, 5.5, 7.55, 11.85], wing: [5, 6.6, 'hip'], under: [2.7, 8.7] }] },
        ],
        [
          'w134061688',
          'R',
          {
            garden: 'picket',
            drive: 'front',
            add: [{ at: [0, 3.2, 7.55, 11.85], wing: [5, 6.6, 'hip'], under: [-2.8, 3.2] }],
          },
        ],
      ],
    },
    {
      type: 'councilPlain',
      edge: 2,
      eaves: 5.6,
      ridge: 7.95,
      depth: 7.45,
      wall: 'render:#d3d4cf',
      band: 'render:#f6f6f3',
      bandAt: [5.12, 5.27],
      heads: [2.16, 4.98],
      cover: 'plain:#5c5047',
      crest: '#857465',
      trim: '#f2f2ee',
      stackWall: 'brick:#7e5847',
      lower: [[0.62, 1.4, 2]],
      upperWindows: [
        [0.16, 0.55, 1],
        [0.62, 1.2, 2],
      ],
      homes: [
        // The other half of the pair. The row bends beside it, and the survey has the
        // next two houses in another place than the map.
        [
          'w430755333',
          'R',
          {
            garden: 'fence',
            add: [
              { at: [2.9, 6, 7.45, 12], wing: [5, 6.3, 'hip'] },
              { at: [1.5, 5.2, 12, 13.8], wing: 3.5 },
            ],
          },
        ],
        ['w430755331', 'L', { garden: 'fence', add: [{ at: [0, 3.2, 7.45, 11.4], wing: 2.6 }] }],
        [
          'w430755329',
          'R',
          {
            garden: 'hedge',
            bay: { shape: 'canted', storeys: 1, wide: 2.1, out: 0.6, top: 'hip', at: 0.56 },
            upperWindows: [
              [0.22, 1.15, 2],
              [0.72, 1.15, 2],
            ],
            add: [{ at: [1.5, 5.2, 7.45, 12], wing: [5, 6.3, 'hip'] }],
          },
        ],
        [
          'w134061685',
          'R',
          { garden: 'picket', walls: { right: {} }, add: [{ at: [0, 2.8, 7.45, 11.6], wing: 2.6 }] },
        ],
      ],
    },
    {
      type: 'councilPlain',
      edge: 2,
      eaves: 5.6,
      ridge: 7.95,
      depth: 7.2,
      wall: 'render:#d3d4cf',
      band: 'render:#f6f6f3',
      bandAt: [5.12, 5.27],
      heads: [2.16, 4.98],
      cover: 'plain:#5c5047',
      crest: '#857465',
      trim: '#f2f2ee',
      stackWall: 'brick:#7e5847',
      lower: [[0.62, 1.4, 2]],
      upperWindows: [
        [0.16, 0.55, 1],
        [0.62, 1.2, 2],
      ],
      homes: [
        [
          'w430376374',
          'L',
          {
            garden: 'fence',
            walls: { left: { upper: [[0.76, 0.5, 1]] } },
            add: [{ at: [2.8, 8.4, 7.2, 12], wing: [5.1, 6.6, 'gable'] }],
          },
        ],
        [
          'w134061693',
          'R',
          {
            garden: 'hedge',
            walls: {
              right: { upper: [[0.24, 0.5, 1]] },
              rear: { lower: [[0.25, 1.6, 2]], upper: [[0.25, 1.2, 2]] },
            },
          },
        ],
        [
          'w430376369',
          'L',
          {
            garden: 'hedge',
            walls: { left: { upper: [[0.76, 0.5, 1]] } },
            add: [{ at: [0, 3, 7.2, 11.8], wing: [4.7, 5.8, 'gable'] }],
          },
        ],
        [
          'w134061684',
          'R',
          {
            garden: 'open',
            drive: 'front',
            walls: { right: { upper: [[0.24, 0.5, 1]] } },
            add: [{ at: [1.4, 4.4, 7.2, 10.8], wing: 2.5 }],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
