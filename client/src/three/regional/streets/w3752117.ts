import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Natal Road, between Montreal Road and Perne Road. Municipal approvals
// 5807 (28 Oct 1926) and 5937 (7 Apr 1927) document pairs on this street.
// https://capturingcambridge.org/wp-content/uploads/2017/02/Planning_permissions_MR_and_side-roads.pdf#page=25
// Dec 2026 OSM and 2022 EA composite. No reliable heights on the south
// side. Estimate the ridge from the pair opposite. Several mapped fronts
// are only 1.2–2.1 m from the axis of w4196821. Set them behind the
// footway, reducing their depth where necessary. Door positions, tiles,
// mortar shades and the smaller divisions of a long outline are inferred.
const street = 'w4196821'
const red = 'brick:#986755'
const pale = 'render:#dedace'
const row = {
  road: street,
  edge: 1,
  wall: 'gault:#c0a47b',
  eaves: 5.72,
  ridge: 7.82,
  roof: 'gable',
  cover: 'slate:#525356',
  stackWall: red,
  trim: '#ebe6d7',
  stack: 'far',
  pots: 3,
  porch: 'recess',
  garden: 'paved',
  bins: false,
  drive: 'none',
  screen: false,
  doorStyle: 'half',
  glazing: 'top',
  lower: [[0.68, 1.74, 3]],
  upperWindows: [
    [0.225, 0.83, 1],
    [0.685, 1.48, 2],
  ],
} satisfies HomeChange
export default {
  homes: [
    // Northern frontage, west to east. Two small dwellings under one
    // ridge followed by the low, wide single outlines with hipped ends.
    {
      type: 'councilPlain',
      edge: 3,
      road: street,
      eaves: 5.9,
      ridge: 7.9,
      depth: 8.5,
      cover: 'plain:#564639',
      wall: red,
      porch: 'recess',
      screen: false,
      drive: 'none',
      garden: 'paved',
      homes: [
        ['w132851011', 'LR', { each: { 0: { paint: '#40525b' }, 1: { paint: '#754336', upper: pale } } }],
      ],
    },
    {
      type: 'bungalow',
      edge: 3,
      road: street,
      cover: 'plain:#745341',
      wall: 'brick:#94614b',
      glazing: 'top',
      stack: 'middle',
      garden: 'beds',
      eaves: 3.38,
      ridge: 5.3,
      depth: 8.1,
      lower: [
        [0.1, 1.24, 2],
        [0.29, 2.05, 3],
        [0.71, 2.05, 3],
        [0.9, 1.24, 2],
      ],
      homes: [
        ['w132851015', 'C', { porch: 'gable', paint: '#35533e', paving: 'gravel' }],
        [
          'w132851023',
          'C',
          { porch: 'glazed', wall: pale, paint: '#584135', paving: 'block', garden: 'hedge' },
        ],
        [
          'w132851027',
          'C',
          {
            eaves: 3.6,
            ridge: 5.6,
            depth: 9.1,
            lower: [
              [0.2, 2, 3],
              [0.8, 2, 3],
            ],
            garden: 'open',
            rear: [2.58, 3.24, 'lean'],
            paint: '#315762',
            walls: {
              right: {
                lower: [
                  [0.3, 1.64, 2],
                  [0.69, 1.17, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    // The first three gables to the south sit nearest Montreal Road.
    {
      type: 'councilPlain',
      ...row,
      depth: 6.82,
      wall: 'brick:#984f40',
      lintel: 'gault:#d1bd97',
      homes: [
        [
          'w132846121',
          'LRL',
          {
            setBack: 3.99,
            each: {
              0: { paint: '#233e46' },
              1: { paint: '#773d31' },
              2: { wall: 'painted:#e6e1d9', paint: '#254939' },
            },
          },
        ],
        [
          'w132846107',
          'R',
          { depth: 8.5, setBack: 1.15, wall: 'brick:#9b684e', paint: '#713e37', porch: 'arch' },
        ],
        ['w430755177', 'L', { depth: 8.5, setBack: 1.15, paint: '#2b444e', porch: 'arch', upper: pale }],
        [
          'w132846109',
          'RL',
          {
            setBack: 3.9,
            roof: 'hip',
            cover: 'plain:#6a5746',
            each: { 0: { paint: '#53493a' }, 1: { paint: '#2e4141' } },
          },
        ],
      ],
    },
    {
      type: 'councilPlain',
      ...row,
      depth: 6.46,
      setBack: 4.1,
      stackBand: red,
      homes: [
        [
          'w132846112',
          'RLLR',
          {
            each: {
              0: { paint: '#37534e' },
              1: { paint: '#7e4336', wall: pale },
              2: { paint: '#242f39', porch: 'round' },
              3: { paint: '#414e50' },
            },
          },
        ],
      ],
    },
    {
      type: 'councilPlain',
      ...row,
      depth: 6.42,
      setBack: 3.64,
      wall: red,
      band: 'gault:#c5ae81',
      bandAt: [2.72],
      lintel: 'gault:#dcc799',
      homes: [
        ['w1050517943', 'R', { depth: 7.8, wall: 'brick:#916249', paint: '#2d4138' }],
        ['w1050517942', 'L', { depth: 7.8, paint: '#844638' }],
        ['w132846102', 'R', { setBack: 3.42, depth: 6.15, paint: '#353d42', frame: '#d7d7cd' }],
        ['w430755353', 'L', { setBack: 3.42, depth: 6.15, paint: '#423936', wall: 'painted:#dacfc2' }],
        ['w132846104', 'R', { paint: '#3d5356', roof: 'hip', cover: 'plain:#664e3d' }],
        ['w430755362', 'L', { paint: '#693f36', roof: 'hip', cover: 'plain:#664e3d', upper: 'dash:#bbaf96' }],
      ],
    },
  ],
  blocks: [
    // Opposite edge of the green by the separately mapped Perne Road footpath.
    [
      'w132851016',
      'courtFlats',
      {
        front: 0,
        eaves: 6.3,
        ridge: 8.6,
        floors: 2,
        wall: 'brick:#a27b60',
        roof: 'hip',
        cover: 'plain:#64463c',
        walls: { 0: ['WnwwWnww', 'WDwwWDww'], 2: ['wwWwwWww', 'wwWwwWww'], 1: ['s', 's'], 3: ['w', 'w'] },
        frame: '#f0eee4',
        door: '#283e42',
        glazing: 'top',
        canopy: 'hood',
      },
    ],
  ],
} satisfies StreetStudy
