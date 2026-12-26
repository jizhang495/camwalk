import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coleridge Road, from the telephone exchange lane to the junction.
// The last west-side address contains six flats. Its 18.6 m front and
// the 8.7 m level EA roof make room for two flats on each of three
// floors. Other heights from the EA 1 m survey, averaging attached
// eaves. No return on the short east-side frontage near the crossing.
// https://www.bricksandlogic.co.uk/place/building/164-coleridge-road-cambridge-cb1
// https://capturingcambridge.org/coleridge/coleridge-road/coleridge-road/
// Checked 26 December 2026. Render, tiles, doors, the sizes of the bays,
// balcony rails and the mix of gravel and block forecourts are inferred.
const west = {
  road: 'w3301612',
  edge: 0,
  flatBacks: true,
  gutter: '#423f3e',
  drive: 'front',
  garden: 'wall',
  gardenWall: 'brick:#955a43',
  paving: 'gravel',
} satisfies HomeChange
export default {
  homes: [
    {
      ...west,
      type: 'paleSemi',
      eaves: 5.5,
      ridge: 7.35,
      depth: 7.44,
      cover: 'plain:#735140',
      wall: 'render:#dfd8c4',
      sides: 'brick:#a46e55',
      homes: [
        ['w170443952', 'R', { paint: '#4c5145', paving: 'block', porch: 'glazed', garden: 'open' }],
        ['w430755272', 'L', { paint: '#663833', porch: 'arch', glazing: 'top', garden: 'privet' }],
      ],
    },
    {
      ...west,
      type: 'detached',
      roof: 'gable',
      eaves: 5.6,
      ridge: 7.6,
      depth: 5.98,
      rear: [4.95, 6.18, 'hip'],
      wall: 'brick:#965b44',
      upper: 'render:#e4d9c4',
      porch: 'lean',
      cover: 'plain:#6a4536',
      garden: 'hedge',
      screen: true,
      homes: [['w170443953', 'R', { paint: '#445764', bay: { shape: 'square', wide: 2.51, lights: 4 } }]],
    },
    {
      ...west,
      type: 'tallBaySemi',
      roof: 'gable',
      depth: 7.5,
      eaves: 6.54,
      ridge: 8.03,
      wall: 'gault:#bea77e',
      quoins: false,
      stackWall: 'gault:#a48d67',
      cover: 'slate:#60616a',
      lintel: 'brick:#9a604b',
      paving: 'block',
      homes: [
        ['w170443942', 'R', { paint: '#344d45', doorStyle: 'fan', porch: 'round', bay: { moulded: true } }],
        [
          'w430755277',
          'L',
          { paint: '#414753', porch: 'hood', garden: 'open', wall: 'painted:#e4ded0', glazing: 'top' },
        ],
      ],
    },
    {
      ...west,
      type: 'detached',
      roof: 'gable',
      eaves: 5.4,
      ridge: 7.4,
      depth: 10.89,
      crown: 3.8,
      wall: 'brick:#a77052',
      porch: 'gable',
      garden: 'beds',
      paving: 'concrete',
      cover: 'concrete:#664e43',
      homes: [['w170443948', 'L', { paint: '#734737', bay: { top: 'hip', base: 'render:#e5dbc6' } }]],
    },
    // Across Coleridge Road, close to the pedestrian refuge.
    {
      ...west,
      type: 'detached',
      edge: 2,
      depth: 5.89,
      eaves: 5.45,
      ridge: 7.51,
      roof: 'gable',
      wall: 'gault:#baa883',
      porch: 'hood',
      garden: 'wall',
      drive: 'none',
      paving: 'flags',
      homes: [['w171762844', 'L', { paint: '#484f56', stack: 'middle', bay: { top: 'flat' } }]],
    },
  ],
  blocks: [
    [
      'w172294555',
      'cityFlats',
      {
        front: 0,
        floors: 3,
        eaves: 8.48,
        parapet: 0.22,
        roof: 'flat',
        wall: 'gault:#bea888',
        upper: 'render:#e5decd',
        canopy: 'slab',
        frame: '#565659',
        door: '#41474b',
        panel: 'zinc:#625d5a',
        slab: '#67615e',
        rail: 'bars',
        walls: {
          0: ['wJPgPJw', 'wWwDwWw'],
          1: ['wn..n', 'ws..s'],
          2: ['WJwwJW', 'WFwwFW'],
          3: ['n..nw', 's..sw'],
        },
        widths: { 0: [1.9, 3, 2.4, 2.15, 2.4, 3, 1.9] },
        clad: { 0: ['..a.a..', '.......'] },
        finishes: { a: 'board:#88654d' },
        paths: [
          [
            [9.29, 0],
            [9.29, -6.42],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
