import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Greville Road behind the eastern Argyle terraces. The road override
// keeps these plots facing Greville, alongside the separate street study
// for the rest of that way.
//
// Mill Road History Society, Greville Road (2024), pp. 11–17, especially
// figs. 10–16 and the comparison of the plans to the houses in 2023.
// https://capturingcambridge.org/wp-content/uploads/2024/04/Greville_Road_building_report_2024.pdf
// Crown & Cox used three principal designs. A has a deep downstairs bay,
// B has a shallow one under a tiled verandah. The third carries the bay
// through both floors. Keep the original white render, decorative top
// lights and shared brick stacks across the later changes.
//
// The positions of the four-house blocks, then the nine pairs on each
// side, follow the sequence of plots on the 1935 plan and the current
// OSM map (774e0cc2a). Heights reconcile the EA 1 m samples across each
// roof. The missing heights of w430040934, w430040970 and w430040919
// are estimated from their partners. The central design mix, loft work,
// garden boundaries, brick shades and door colours are estimates.
// The regional composite does not give a flight date for these plots.
const greville = {
  road: 'w101836401',
  thrift: true,
  flatBacks: true,
  roof: 'hip',
  cover: 'plain:#674d41',
  crest: '#814e39',
  wall: 'brick:#945e4b',
  upper: 'render:#e7e3d8',
  sides: 'brick:#9b6852',
  split: 2.73,
  gutter: '#343434',
  trim: '#e6dfd1',
  stack: 'far',
  stackWall: 'brick:#895744',
  stackBand: 'brick:#754435',
  stackHigh: 1.16,
  stackRows: 2,
  pots: 6,
  pipes: 'corner',
  doorStyle: 'stained',
  door: 1.08,
  glazing: 'top',
  screen: false,
  garden: 'wall',
  drive: 'front',
  gardenWall: 'brick:#8a5543',
  paving: 'block',
  sill: '#dbcdbd',
  upperWindows: [
    [0.21, 1.05, 2],
    [0.7, 1.9, 3],
  ],
  bay: { shape: 'canted', storeys: 1, top: 'hip', wide: 2.53, out: 0.7, lights: 3, at: 0.7 },
  porch: 'hood',
} satisfies HomeChange

const verandah = {
  ...greville,
  porch: 'lean',
  hood: 'plain:#844c39',
  bay: { shape: 'canted', storeys: 1, top: 'flat', wide: 2.54, out: 0.43, lights: 3, at: 0.7 },
} satisfies HomeChange

const twoStorey = {
  ...greville,
  quoins: false,
  bay: {
    shape: 'canted',
    storeys: 2,
    top: 'hip',
    wide: 2.66,
    out: 0.63,
    lights: 3,
    at: 0.7,
    apron: 'render:#ede7dc',
  },
  upperWindows: [[0.21, 1.1, 2]],
  porch: 'arch',
} satisfies HomeChange

// A passage between the middle units divides each four. Set the
// entrance back from the party line, with no fence across the opening.
const passage = {
  passage: [0.112, 1.04],
  door: 2.04,
  bay: { wide: 2.24, at: 0.73 },
  porch: 'none',
  garden: 'open',
  drive: 'full',
  paving: 'concrete',
  upperWindows: [
    [0.28, 1.18, 2],
    [0.73, 1.7, 3],
  ],
} satisfies HomeChange

// The ends of the second four have solid, square projections in place
// of the canted windows of the two inner houses.
const flatEnd = {
  bay: {
    shape: 'square',
    storeys: 2,
    wide: 3.18,
    out: 0.64,
    at: 0.685,
    top: 'roof',
    lights: 3,
    walls: 'brick:#955d49',
  },
  upperWindows: [[0.2, 1.06, 2]],
  porch: 'lean',
  hood: 'plain:#81503f',
} satisfies HomeChange

const rearRooms = {
  outrigger: { two: 0, one: 2.65, wide: 3.36, side: 'far', low: 2.35, lowRoof: 'lean', cover: 'plain:#735446' },
} satisfies HomeChange

export default {
  homes: [
    // North side, west to east. The first of the all-bayed four is
    // outside this group. The continuous roof includes the passage.
    {
      ...greville,
      type: 'paleSemi',
      edge: 3,
      eaves: 5.65,
      ridge: 8,
      depth: 8.27,
      wall: 'brick:#935b49',
      homes: [
        ['w430040989', 'R', { ...passage, paint: '#304b49' }],
        ['w430040978', 'L', { paint: '#434d61', garden: 'beds', drive: 'none', paving: 'flags' }],
        ['w133968089', 'R', { paint: '#703e34', loft: ['light'], garden: 'privet', drive: 'side' }],
      ],
    },
    {
      ...greville,
      type: 'paleSemi',
      edge: 3,
      eaves: 5.77,
      ridge: 8,
      depth: 8.16,
      homes: [
        [
          'w430040972',
          'L',
          { ...flatEnd, paint: '#25443d', garden: 'hedge', drive: 'side', paving: 'concrete' },
        ],
        ['w430040962', 'R', { ...passage, paint: '#67372d', loft: ['light'] }],
        ['w430040955', 'L', { paint: '#485969', garden: 'wall', paving: 'gravel', doorStyle: 'half' }],
        ['w133968093', 'R', { ...flatEnd, paint: '#343534', garden: 'beds', paving: 'flags', drive: 'none' }],
      ],
    },
    // First six of the central pairs. Doorways look towards the side
    // drives and each pair shares its ridge and chimney.
    {
      ...verandah,
      type: 'paleSemi',
      edge: 3,
      eaves: 5.34,
      ridge: 8.1,
      depth: 8.04,
      homes: [
        ['w430040934', 'L', { paint: '#6b3532', paving: 'gravel', garden: 'open', loft: ['light'] }],
        ['w133968087', 'R', { paint: '#345045', drive: 'side', garden: 'privet', paving: 'concrete' }],
      ],
    },
    {
      ...greville,
      type: 'paleSemi',
      edge: 3,
      eaves: 5.42,
      ridge: 7.86,
      depth: 7.96,
      cover: 'plain:#5e4b42',
      homes: [
        [
          'w430040922',
          'L',
          { paint: '#32505d', garden: 'beds', paving: 'flags', drive: 'none', doorStyle: 'fan' },
        ],
        [
          'w133968102',
          'R',
          { ...rearRooms, paint: '#313f3f', roof: 'gable', loft: ['lights'], upper: 'render:#eee8d9' },
        ],
      ],
    },
    {
      ...twoStorey,
      type: 'tallBaySemi',
      edge: 3,
      eaves: 5.34,
      ridge: 7.76,
      depth: 7.55,
      homes: [
        ['w430040900', 'L', { paint: '#723b38', garden: 'privet', drive: 'none', paving: 'flags' }],
        ['w133968104', 'R', { paint: '#343e51', garden: 'open', paving: 'gravel', doorStyle: 'half' }],
      ],
    },
    {
      ...verandah,
      type: 'paleSemi',
      edge: 3,
      eaves: 5.68,
      ridge: 7.97,
      depth: 7.92,
      wall: 'brick:#875444',
      homes: [
        [
          'w430040880',
          'L',
          { ...rearRooms, paint: '#313532', garden: 'wall', paving: 'concrete', drive: 'side' },
        ],
        [
          'w133968105',
          'R',
          { paint: '#3f564a', garden: 'hedge', drive: 'front', loft: ['light'], glazing: 'mixed' },
        ],
      ],
    },
    {
      ...greville,
      type: 'paleSemi',
      edge: 3,
      eaves: 5.74,
      ridge: 8.12,
      depth: 8.16,
      cover: 'plain:#6c4d42',
      roof: 'gable',
      homes: [
        ['w430040859', 'L', { paint: '#294955', garden: 'open', paving: 'block', loft: ['lights'] }],
        [
          'w133968106',
          'R',
          { paint: '#804439', garden: 'privet', paving: 'flags', drive: 'none', loft: ['light'] },
        ],
      ],
    },
    {
      ...verandah,
      type: 'paleSemi',
      edge: 3,
      eaves: 5.44,
      ridge: 7.93,
      depth: 7.86,
      homes: [
        ['w430040828', 'L', { paint: '#424639', garden: 'hedge', drive: 'side', paving: 'gravel' }],
        [
          'w133968107',
          'R',
          { ...rearRooms, paint: '#733c34', garden: 'wall', gardenWall: 'brick:#915b44', doorStyle: 'half' },
        ],
      ],
    },
    // South side. The two little WC and coal-store additions survive
    // behind the verandah pair (fig. 13). Both roofs were intact in
    // the 2023 survey. One house retains its original window pattern.
    {
      ...verandah,
      type: 'paleSemi',
      edge: 1,
      eaves: 5.64,
      ridge: 7.74,
      depth: 8.03,
      outrigger: {
        two: 0,
        one: 2.14,
        wide: 2.19,
        side: 'door',
        low: 2.22,
        lowRoof: 'lean',
        wall: 'brick:#95604d',
      },
      homes: [
        [
          'w133973364',
          'L',
          { paint: '#394c58', garden: 'wall', drive: 'side', paving: 'concrete', glazing: 'plain' },
        ],
        [
          'w430040970',
          'R',
          { paint: '#334739', garden: 'privet', drive: 'none', paving: 'flags', panes: [3, 1] },
        ],
      ],
    },
    {
      ...greville,
      type: 'paleSemi',
      edge: 1,
      eaves: 5.48,
      ridge: 7.76,
      depth: 7.92,
      upper: 'render:#e6dfcf',
      homes: [
        [
          'w133973360',
          'L',
          { paint: '#783932', garden: 'open', drive: 'full', paving: 'block', loft: ['light'] },
        ],
        [
          'w430040941',
          'R',
          { paint: '#32454c', garden: 'hedge', drive: 'none', paving: 'flags', doorStyle: 'fan' },
        ],
      ],
    },
    {
      ...twoStorey,
      type: 'tallBaySemi',
      edge: 1,
      eaves: 5.72,
      ridge: 8.1,
      depth: 8.25,
      cover: 'plain:#715143',
      homes: [
        ['w133973401', 'L', { paint: '#2d483e', garden: 'wall', loft: ['lights'], roof: 'gable' }],
        ['w430040930', 'R', { paint: '#465972', garden: 'beds', drive: 'side', paving: 'gravel' }],
      ],
    },
    {
      ...verandah,
      type: 'paleSemi',
      edge: 1,
      eaves: 5.24,
      ridge: 7.7,
      depth: 8.4,
      wall: 'brick:#945f4c',
      homes: [
        ['w133973397', 'L', { paint: '#683830', garden: 'hedge', drive: 'side', paving: 'concrete' }],
        [
          'w430040919',
          'R',
          { ...rearRooms, paint: '#333b41', garden: 'open', glazing: 'mixed', paving: 'block' },
        ],
      ],
    },
    {
      ...greville,
      type: 'paleSemi',
      edge: 1,
      eaves: 5.28,
      ridge: 7.85,
      depth: 7.71,
      cover: 'plain:#644b41',
      homes: [
        [
          'w133973391',
          'L',
          { paint: '#3c5354', garden: 'privet', drive: 'none', paving: 'flags', loft: ['light'] },
        ],
        ['w430040894', 'R', { paint: '#7f443c', garden: 'wall', paving: 'gravel', doorStyle: 'half' }],
      ],
    },
  ],
} satisfies StreetStudy
