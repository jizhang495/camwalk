import type { Finish, HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Lichfield Road from Coleridge Road to Cowper Road: twenty pairs of one builder,
// built just before the Second World War by the captions of
// https://www.geograph.org.uk/photo/1400745 and
// https://www.geograph.org.uk/photo/7990608 (March 2025, which also names the Art
// Deco bays of 37 and 39). Dark red-brown brick, hipped brown tiles, one thick
// stack for each pair, a tall splayed bay beside the party wall and the door in a
// round brick arch at the outer end. Half of the pairs have a small steep gable
// over each bay.
//
// Measured in the Environment Agency survey flown on 11 December 2019: eaves,
// ridges, hips and gables, box dormers, side and rear rooms. Seen in Geograph
// views by John Sutton: bays, panels, board colours, porches and front gardens.
// North side: 8002828 (March 2025), 7767425, 5130460, 7125296, 7088657, 2801794,
// 6816386, 6864373, 6911155 (July 2021), 6820557, 7990608, 7386123, 7815384,
// 6031131 (January 2019), 7982556 and 8097869 (July 2025).
// South side: 7177708 (May 2022), 8287163, 2973573 (June 2012), 8233257, 5673628,
// 7956530 (January 2025), 7940721, 5251988 (January 2017), 7786134, 6194155,
// 2613563 (the wing of 34 going up in 1989), 2613575 and 7291361 (September 2022).
// Houses were matched by their place in the row. Later than the survey and taken
// from the views: the side wing of 3 and the loft rooms of 15, 31 and 51.
//
// Estimates: brick and tile tints, the bays of 11 and 15, most door colours, end
// and rear windows, the depth of low rear rooms, and the gardens of 7 to 11, 15,
// 18, 20, 39 and 47. Cars on the drives are left out.
const brick = 'brick:#84604f'
const pointedRed = 'brick:#83513f:#b39980:0.94'
const white = 'render:#eceae1'
const cream = 'render:#e2d8bf'
const pebbles = 'dash:#b5a68a'
const black = '#26282a'
const scarlet = '#9c2e25'

const pair = {
  wall: brick,
  upper: brick,
  sides: brick,
  quoins: false,
  cover: 'plain:#5a4a40',
  crest: '#6b5145',
  stack: 'far',
  stackWall: 'brick:#7c5a4b',
  stackBand: 'brick:#7c5a4b',
  pots: 4,
  upperWindows: [[0.17, 0.75, 1]],
  screen: 'some',
  divider: 'fence',
  gardenWall: 'brick:#8a6352',
  bins: false,
} satisfies HomeChange
// Splayed bay with a panel between its windows, and the face of the gable over it.
const panel = (apron: Finish, gable: Finish = apron): HomeChange => ({ bay: { base: brick, apron, gable } })
/** Two centimetres in front of the gable next door, where black boards meet white ones. */
const proud = ({ bay }: HomeChange): HomeChange => ({ bay: { ...bay, out: 0.62 } })
const flat = (apron: Finish): HomeChange => ({ bay: { base: brick, apron } })
type Add = NonNullable<HomeChange['add']>[number]
// Low room behind the house, leaning on it.
const behind = (left: number, right: number, from: number, deep: number): Add => ({
  at: [left, right, from, from + deep],
  wing: [2.3, 2.9, 'lean'],
})
const garage = (left: number, right: number, front: number, back: number, change = {}): Add => ({
  at: [left, right, front, back],
  wing: { eaves: 2.6, garage: true, ...change },
})
const three = [0.24, 0.5, 0.76]

// Close-boarded fences behind the houses. Their lines follow the gaps between the
// pairs. How far the gardens run, 20 m on the north side and 17 m on the south side
// counted from the fronts, is an estimate.
type Fences = NonNullable<HomeChange['fences']>
const boards = '#857a69'
const back = (end: number, right: number, left?: number, from = 8): Fences => {
  const across: Fences[number] = ['fence', [left ?? 0, end], [right, end], 1.8, boards]
  if (left === undefined) return [across]
  return [
    ['fence', [left, from], [left, end], 1.8, boards],
    ['fence', [right, from], [right, end], 1.8, boards],
    across,
  ]
}

export default {
  tarmac: true,
  // Verge and footway together, as wide as the road beyond Cowper Road. The garden
  // walls stand 6 to 6.5 m from the axis in the views.
  footway: 2.8,
  // Broken strips of grass at the kerb, open in front of every drive. Which house
  // has a strip is seen in most views, their ends follow the drawn drives. The trees
  // in them are in places/plans/lichfieldRoadTrees.ts. The birch beside 30a stands
  // in the view 7037310 of December 2021.
  verges: [
    [4, -1, 1.4, 9.2],
    [5, -1, 3.2, 11.9],
    [7, -1, 1.9, 5.8],
    [7, -1, 18, 27.6],
    [7, -1, 35.2, 45.2],
    [7, -1, 51.9, 60.8],
    [7, -1, 68.5, 72.2],
    [7, -1, 84, 91.3],
    [7, -1, 94.9, 97.3],
    [7, -1, 101, 104.7],
    [9, -1, 0.5, 4],
    [11, -1, 0.4, 5.5],
    [11, -1, 14.1, 16.7],
    [4, 1, 1.5, 9.5],
    [5, 1, 1, 11.8],
    [6, 1, 2.6, 10.9],
    [7, 1, 0.4, 3.6],
    [7, 1, 11.6, 18.3],
    [7, 1, 26.9, 34.7],
    [7, 1, 42.7, 50.3],
    [7, 1, 59.5, 64.6],
    [7, 1, 68.9, 72],
    [7, 1, 80.1, 84.5],
    [7, 1, 88.4, 92.6],
    [11, 1, 0.4, 11.9, 7.2, 11.2],
  ],
  // Read off against the houses in the views, to a few metres.
  posts: [
    [4, -1, 14.15, 'pole'],
    [7, -1, 14.35, 'pole'],
    [7, -1, 60.2, 'pole'],
    [7, -1, 104.3, 'pole'],
    [4, 1, 2.2, 'lamp'],
    [7, 1, 12.2, 'lamp'],
    [7, 1, 43.3, 'lamp'],
    [7, -1, 84.6, 'limit'],
    [9, -1, 1.2, 'lamp'],
    [11, -1, 9.4, 'lamp'],
  ],
  // Cars at the kerb on both sides in every view. Their places are examples.
  parking: [
    [4, 5.4, -2.2, 1],
    [5, 6.2, 2.2, 4],
    [7, 22.8, -2.2, 0],
    [7, 14.9, 2.2, 5],
    [7, 30.7, 2.2, 2],
    [7, 40, -2.2, 6],
    [7, 47.4, 2.2, 3],
    [7, 56.3, -2.2, 1],
    [7, 62.3, 2.2, 0],
    [7, 87.6, -2.2, 4],
    [11, 3, -2.2, 6],
  ],
  homes: [
    // North side, from the west.
    {
      ...pair,
      type: 'gabletSemi',
      edge: 0,
      eaves: 5.25,
      ridge: 7.95,
      depth: 7.1,
      homes: [
        [
          'w173043296',
          'L',
          {
            fences: back(20, 5.7, -1.5),
            ...panel(pebbles),
            glazing: 'bars',
            // The hedge on its wall is in places/lichfieldWest.ts, with the way in beside the party wall.
            garden: 'open',
            drive: 'full',
            paving: 'gravel',
            // Side wing of the winter of 2024 to 2025, in newer tiles.
            add: [
              {
                at: [-2.6, 0, 0.3, 7],
                wing: {
                  eaves: 5.1,
                  ridge: 6.5,
                  roof: 'hip',
                  cover: 'plain:#8d4b3c',
                  walls: { front: { lower: [[0.5, 1.2, 2]], upper: [[0.5, 1.2, 3]] }, left: {} },
                },
              },
              behind(0.3, 5.5, 7.1, 1.5),
            ],
          },
        ],
        [
          'w172660679',
          'R',
          { fences: back(20, 8.7), ...panel(pebbles), garden: 'wall', add: [behind(0.3, 5.9, 7.1, 1.5)] },
        ],
      ],
    },
    {
      ...pair,
      type: 'gabletSemi',
      edge: 0,
      eaves: 5.2,
      ridge: 8,
      depth: 7.1,
      homes: [
        [
          'w172660674',
          'L',
          {
            fences: back(20, 6.2, -2.5, 10.5),
            ...panel(white),
            roof: ['gable', 'hip'],
            loft: ['box'],
            rear: [2.8, 3.3, 'lean'],
            garden: 'wall',
          },
        ],
        ['w173043297', 'R', { fences: back(20, 8.9), ...panel(white), rear: [4.9, 6, 'hip'], garden: 'fence' }],
      ],
    },
    {
      ...pair,
      type: 'baySemi',
      edge: 0,
      eaves: 5.2,
      ridge: 7.95,
      depth: 7.6,
      homes: [
        // Two storeys in place of the garage and a room across the whole back slope,
        // by the consent 15/1728/FUL of January 2016.
        [
          'w172660677',
          'L',
          {
            fences: back(20, 8.3, -1.3, 8),
            ...flat(white),
            stretch: [2.2, 0],
            door: 3.3,
            roof: ['gable', 'hip'],
            loft: ['box'],
            upperWindows: [
              [0.13, 1.1, 2],
              [0.41, 0.75, 1],
            ],
            lower: [[0.13, 1.1, 2]],
            add: [{ at: [-1.2, 3, 7.6, 11.2], wing: [5, 6.1, 'hip'] }, behind(3.1, 5.9, 7.6, 2.6)],
            garden: 'wall',
          },
        ],
        [
          'w173043299',
          'R',
          {
            fences: back(20, 7.9),
            ...flat(white),
            roof: ['hip', 'gable'],
            loft: ['box'],
            add: [{ at: [0.2, 6.3, 7.6, 11], wing: 3 }],
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
          },
        ],
      ],
    },
    // John Sutton, 22 March 2022, https://www.geograph.org.uk/photo/7125296.
    // Separate tiled caps, fixed panes below paired vents and an ochre panel
    // on the right. Leave the brickwork and downpipe visible between the bays.
    // Bay dimensions are estimates. One ring stands for the two around each door.
    {
      ...pair,
      type: 'baySemi',
      edge: 0,
      eaves: 5.25,
      ridge: 8.1,
      depth: 8.2,
      cover: 'plain:#4e3d35',
      crest: '#604d41',
      wall: pointedRed,
      upper: pointedRed,
      sides: pointedRed,
      ring: 'brick:#865141:#b99e85:0.96',
      heads: [2.36, 4.98],
      tall: [1.48, 1.23],
      upperWindows: [[0.17, 1.02, 2, 4.98, 1.31]],
      panes: [2, 1],
      bay: { top: 'hip', lights: 1, at: 0.65, wide: 2.64, out: 0.54, base: pointedRed },
      homes: [
        ['w172660692', 'L', { fences: back(20, 6.7, -1.5), bay: { apron: white }, garden: 'fence' }],
        [
          'w173043303',
          'R',
          {
            fences: back(20, 8.4),
            bay: { apron: 'render:#c4ac7f', fascia: '#593e34' },
            trim: '#d4c1a8',
            gutter: '#533b32',
            garden: 'beds',
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'gabletSemi',
      eaves: 5.25,
      ridge: 8.1,
      depth: 7.9,
      cover: 'plain:#6e5041',
      crest: '#7d5746',
      wall: 'brick:#96684f',
      upper: 'brick:#96684f',
      homes: [
        // The wall over the door is painted white up to the eaves.
        [
          'w172660666',
          'L',
          {
            fences: back(20, 6.8, -1.9, 8),
            ...panel(white),
            edge: 0,
            patches: [[0.29, 3.7, 2.75, 5.12, 'render:#eeebe3']],
            garden: 'fence',
            add: [behind(3.4, 6.5, 7.9, 2)],
          },
        ],
        [
          'w173043307',
          'R',
          {
            fences: back(20, 8.2),
            ...panel(pebbles),
            edge: 2,
            roof: ['hip', 'gable'],
            loft: ['box'],
            rear: 3.1,
            garden: 'hedge',
            leaves: '#8d8a4a',
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'baySemi',
      edge: 0,
      eaves: 5.2,
      ridge: 8.1,
      depth: 9.15,
      piers: 'cap',
      garden: 'wall',
      homes: [
        ['w172660697', 'L', { ...flat(pebbles), fences: back(20, 6.3, -1.3, 9.2) }],
        ['w173043286', 'R', { ...flat(white), fences: back(20, 8.3) }],
      ],
    },
    {
      ...pair,
      type: 'baySemi',
      edge: 0,
      eaves: 5.35,
      ridge: 8,
      depth: 7.5,
      homes: [
        [
          'w172660671',
          'L',
          {
            fences: back(20, 5.9, -1.9, 9.3),
            ...flat(white),
            porch: 'none',
            doorStyle: 'half',
            sideLight: true,
            paint: '#e9e8e2',
            garden: 'hedge',
          },
        ],
        // The hip gave way to a brick gable in July 2021.
        [
          'w173043304',
          'R',
          {
            fences: back(20, 8.1),
            ...flat(white),
            roof: ['hip', 'gable'],
            loft: ['box'],
            roofLights: three,
            porch: 'none',
            doorStyle: 'half',
            paint: '#e9e8e2',
            rear: [2.5, 3.1, 'lean'],
            garden: 'open',
            drive: 'full',
            paving: 'block',
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'baySemi',
      edge: 0,
      eaves: 5.3,
      ridge: 8,
      depth: 8.1,
      cover: 'plain:#86583f',
      crest: '#8f5c45',
      wall: 'brick:#96684f',
      upper: 'brick:#96684f',
      sides: 'brick:#96684f',
      homes: [
        ['w172660686', 'L', { fences: back(20, 5.7, -2), ...flat(pebbles), garden: 'wall', piers: 'cap' }],
        [
          'w173043302',
          'R',
          {
            fences: back(20, 7.6),
            ...flat(pebbles),
            paint: '#24392f',
            garden: 'wall',
            drive: 'front',
            paving: 'tarmac',
          },
        ],
      ],
    },
    // The Art Deco pair: curved bays with the eaves carried round them, and small panes.
    {
      ...pair,
      type: 'baySemi',
      edge: 0,
      eaves: 5.25,
      ridge: 8,
      depth: 7.6,
      glazing: 'bars',
      homes: [
        [
          'w172660685',
          'L',
          {
            flatBacks: true,
            fences: [
              ['fence', [-1.5, 8], [-1.5, 20], 1.8, boards],
              ['fence', [-1.5, 20], [6.5, 20], 1.8, boards],
            ],
            bay: { shape: 'bow', base: brick, apron: pebbles },
            roof: ['gable', 'hip'],
            loft: ['box'],
            roofLights: [0.22, 0.38, 0.54, 0.7],
            porch: 'canopy',
            porchSize: [2.3, 0.75],
            porchFoot: 'posts',
            hood: '#e8e6de',

            paint: '#84302b',
            add: [garage(-2.4, 0, 1.4, 6.4, { paint: '#583c32' })],
            garden: 'fence',
            drive: 'front',
            paving: 'gravel',
          },
        ],
        [
          'w173043305',
          'R',
          {
            // The fence on the party line is here, since 37 is the costliest home of the row.
            fences: [...back(20, 7.2), ['fence', [0, 8], [0, 20], 1.8, boards]],
            edge: 1,
            bay: { shape: 'bow', base: brick, apron: cream },
            loft: ['solar'],
            porch: 'none',
            main: [0, 5.15],
            side: false,
            rear: false,
            // Flat-roofed side wing in cream render, up to the garage of 41.
            // The survey of 2019 shows a low lean-to across the back.
            add: [
              { at: [5.15, 8.4, 2.3, 8.4], wing: { eaves: 5.4, wall: cream, walls: { front: {} } } },
              behind(0.2, 5.1, 7.6, 1.8),
            ],
            garden: 'fence',
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'gabletSemi',
      edge: 0,
      eaves: 5.2,
      ridge: 8,
      depth: 7.8,
      // Keeps the front fences behind the footway round the bend.
      footway: 6.25,
      homes: [
        [
          'w172660655',
          'L',
          {
            fences: back(20, 6.3, -1.9, 9.2),
            ...panel(pebbles, white),
            add: [garage(-2.35, 0, 1, 8.4, { eaves: 2.75, paint: '#2b4335' }), behind(0.4, 5, 7.8, 1.3)],
            garden: 'fence',
          },
        ],
        [
          'w173043291',
          'R',
          {
            fences: back(20, 9.5),
            ...proud(panel(white)),
            trim: black,
            garden: 'fence',
            drive: 'front',
            paving: 'gravel',
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'baySemi',
      edge: 3,
      eaves: 5.25,
      ridge: 8.05,
      depth: 7.7,
      footway: 6.25,
      homes: [
        [
          'w172660702',
          'L',
          {
            fences: back(20, 6.7, -3, 11.2),
            ...flat(white),
            porch: 'lean',
            porchSize: [3.2, 1.3],
            porchFoot: 'both',
            porchBase: 'gault:#b7a172',
            hood: 'plain:#6b4a40',
            paint: '#6e2524',
            rear: [
              [2, [5, 6, 'hip']],
              [1.3, 2.5],
              [9, false],
            ],
            add: [garage(-2.5, 0, 0.9, 9.4, { eaves: 2.9, paint: '#e4e2da' })],
            garden: 'wall',
            drive: 'front',
            paving: 'gravel',
          },
        ],
        [
          'w173043292',
          'R',
          {
            fences: back(20, 7.3),
            ...flat(white),
            glazing: 'bars',
            porch: 'none',
            paint: '#e9e8e2',
            garden: 'wall',
            drive: 'front',
            paving: 'concrete',
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'gabletSemi',
      edge: 3,
      eaves: 5.25,
      ridge: 8,
      depth: 7.7,
      homes: [
        [
          'w172660668',
          'L',
          { fences: back(20, 6.2, -2.2), ...panel(cream), garden: 'fence', add: [behind(0.3, 3.4, 7.7, 1.5)] },
        ],
        // Gable, new tiles and the box dormer behind of spring 2025.
        [
          'w173043300',
          'R',
          {
            fences: back(20, 8.3),
            ...proud(panel('render:#c9cac8', white)),
            trim: black,
            cover: 'plain:#6d5347',
            roof: ['hip', 'gable'],
            loft: ['box'],
            roofLights: three,
            paint: '#8fa394',
            sideLight: true,
            garden: 'fence',
            drive: 'front',
            paving: 'flags',
          },
        ],
      ],
    },
    // South side, from the west. The higher number stands on the left.
    {
      ...pair,
      type: 'gabletSemi',
      eaves: 5.2,
      ridge: 8.1,
      depth: 7.9,
      homes: [
        [
          'w173048096',
          'L',
          {
            flatBacks: true,
            fences: back(19, 6.7, -3, 13.2),
            ...panel(white),
            edge: 3,
            frame: '#4b372e',
            rear: 3.2,
            // Upper part in brown boards beside the low house next door.
            add: [{ at: [-1.9, 0, 1.2, 7.6], wing: { eaves: 5, wall: 'board:#5d473a' } }],
            garden: 'beds',
            drive: 'front',
            paving: 'gravel',
          },
        ],
        [
          'w172664186',
          'R',
          {
            fences: back(17, 9.5),
            ...panel(white),
            edge: 1,
            glazing: 'bars',
            rear: false,
            doorStyle: 'none',
            porch: 'none',
            add: [
              {
                at: [3.75, 6.5, -1.5, 0],
                wing: {
                  eaves: 2.25,
                  ridge: 3.1,
                  roof: 'lean',
                  paint: '#eceae3',
                  walls: { front: { door: 0.22, lower: [[0.68, 1.3, 2, 2.1, 1.15]] } },
                },
              },
              garage(6.5, 9.9, -0.3, 8, { eaves: 2.75, paint: '#5d2325' }),
            ],
            garden: 'open',
            drive: 'full',
            paving: 'block',
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'gabletSemi',
      edge: 2,
      eaves: 5.25,
      ridge: 8.1,
      depth: 8,
      trim: scarlet,
      gutter: scarlet,
      garden: 'wall',
      homes: [
        [
          'w173048091',
          'L',
          {
            fences: back(17, 7.3, -1.9, 12.7),
            ...panel(pebbles),
            rear: [2.8, 3.3, 'lean'],
            add: [{ at: [2.7, 6.6, 9.1, 12.6], wing: { eaves: 2.9, trim: '#e6e4dc' } }],
          },
        ],
        // The outline runs half a metre past the end wall which the survey shows.
        [
          'w172664189',
          'R',
          {
            fences: back(17, 11.3),
            ...panel(pebbles),
            main: [0, 9.1],
            side: false,
            rear: false,
            upperWindows: [
              [0.12, 0.75, 1],
              [0.46, 0.9, 2],
            ],
            lower: [[0.46, 1.2, 2]],
            add: [{ at: [4.6, 9, 8, 9.7], wing: [5, 6.1, 'hip'] }, behind(0.2, 4.5, 8, 1.2)],
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'gabletSemi',
      edge: 2,
      eaves: 5.3,
      ridge: 8.2,
      depth: 7.7,
      trim: black,
      gutter: black,
      homes: [
        [
          'w173048100',
          'L',
          {
            fences: back(17, 5.7, -2.3, 10.8),
            ...panel(white),
            roof: ['gable', 'hip'],
            loft: ['box'],
            roofLights: [0.42],
            walls: { left: { gable: [[0.62, 0.7, 1]], upper: [[0.55, 0.7, 1]], lower: [[0.5, 0.8, 1]] } },
            rear: 3.1,
            garden: 'hedge',
          },
        ],
        [
          'w172664149',
          'R',
          {
            fences: back(17, 7.5),
            ...panel(white),
            rear: [5, 6.3, 'hip'],
            roofLights: [0.25, 0.62],
            garden: 'wall',
            drive: 'front',
            paving: 'block',
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'baySemi',
      edge: 2,
      eaves: 5.4,
      ridge: 8.05,
      depth: 7.8,
      homes: [
        // Widened at the left, with a wing of two storeys behind.
        [
          'w173048098',
          'L',
          {
            fences: back(17, 7.8, -1.6, 10.9),
            ...flat(white),
            stretch: [0.9, 0],
            door: 2,
            add: [{ at: [-0.8, 2.6, 7.8, 10.8], wing: [5.2, 6.4, 'hip'] }, behind(2.8, 6.6, 7.8, 1.8)],
            garden: 'fence',
          },
        ],
        [
          'w172664153',
          'R',
          {
            fences: back(17, 7.6),
            ...flat(white),
            glazing: 'bars',
            add: [behind(0.3, 5.1, 7.8, 1.7)],
            garden: 'wall',
            drive: 'front',
            paving: 'concrete',
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'baySemi',
      edge: 2,
      eaves: 5.4,
      ridge: 8.05,
      depth: 7.8,
      loft: ['box'],
      homes: [
        [
          'w173048093',
          'L',
          {
            fences: back(17, 6.9, -2.1, 10.5),
            ...flat(white),
            roof: ['gable', 'hip'],
            add: [{ at: [0.05, 4.1, 7.8, 10.4], wing: 5.4 }],
            garden: 'wall',
            drive: 'front',
            paving: 'block',
          },
        ],
        ['w172664198', 'R', { fences: back(17, 7.9), ...flat(white), roof: ['hip', 'gable'], garden: 'hedge' }],
      ],
    },
    {
      ...pair,
      type: 'baySemi',
      edge: 2,
      eaves: 5.1,
      ridge: 7.75,
      depth: 7.5,
      glazing: 'bars',
      garden: 'wall',
      piers: 'cap',
      homes: [
        // White side wing over a dark store, and a lean-to in the gap beside it.
        [
          'w173048094',
          'L',
          {
            fences: back(17, 8.5, -1),
            ...flat(white),
            main: [2.05, 8.5],
            door: 3.15,
            upperWindows: [[0.37, 0.75, 1]],
            side: { eaves: 4.7, ridge: 5.3, roof: 'lean', wall: white, garage: true, paint: '#2f3032' },
            add: [
              { at: [-1.6, 0, 1.2, 7], wing: { eaves: 2.2, ridge: 2.8, roof: 'lean', wall: 'board:#35332f' } },
              behind(4.2, 8.2, 7.5, 2),
            ],
          },
        ],
        [
          'w172664201',
          'R',
          {
            fences: back(17, 7.4),
            ...flat(white),
            add: [
              garage(5.5, 8.2, 0.05, 5.6, {
                ridge: 3.6,
                roof: 'hip',
                wall: 'brick:#6d4a3d',
                cover: 'plain:#57493f',
                paint: '#33302d',
              }),
              behind(0.3, 5.1, 7.5, 2.3),
            ],
          },
        ],
      ],
    },
    {
      ...pair,
      type: 'gabletSemi',
      edge: 2,
      eaves: 5.3,
      ridge: 8,
      depth: 7.4,
      homes: [
        [
          'w173048097',
          'L',
          {
            fences: back(17, 6.7, -1.7),
            ...panel(white),
            paint: '#d5dadb',
            add: [garage(-2.5, 0, 0.5, 5.8, { eaves: 2.5, paint: '#e9e7e0' }), behind(0.3, 6.4, 7.4, 1.5)],
            garden: 'fence',
          },
        ],
        [
          'w172664141',
          'R',
          {
            fences: back(17, 7.4),
            ...panel(pebbles),
            add: [behind(0.3, 6.1, 7.4, 1.6)],
            garden: 'open',
            drive: 'full',
            paving: 'gravel',
          },
        ],
      ],
    },
    // 34 has a wing of 1989 in paler brick, up to the footway of Cowper Road.
    {
      ...pair,
      type: 'gabletSemi',
      eaves: 5.25,
      ridge: 8.05,
      depth: 7.95,
      homes: [
        [
          'w173048102',
          'L',
          {
            ...panel(pebbles, 'dash:#b9ab8d'),
            edge: 3,
            gutter: black,
            door: 4.2,
            glazing: 'plain',
            sides: 'brick:#a27a66',
            patches: [[0.165, 3, 0, 5.2, 'brick:#a27a66']],
            upperWindows: [
              [0.165, 1.25, 2],
              [0.46, 0.8, 1],
            ],
            lower: [[0.165, 1.25, 2]],
            walls: { left: { lower: [], upper: [[0.22, 0.6, 1]] } },
            rear: [2.4, 3.2, 'lean'],
            garden: 'fence',
            flank: 'fence',
            fences: [
              ['fence', [0.06, 8.2], [0.06, 19], 1.9, boards],
              ['fence', [0.06, 19], [9.1, 19], 1.8, boards],
              ['fence', [9.1, 9.9], [9.1, 19], 1.8, boards],
            ],
          },
        ],
        [
          'w172664160',
          'R',
          { fences: back(19, 7), ...panel(white), edge: 1, rear: [2.4, 3.2, 'lean'], garden: 'hedge' },
        ],
      ],
    },
    // Store in the garden behind 30a.
    {
      type: 'shed',
      eaves: 2.55,
      ridge: 3.1,
      roof: 'hip',
      wall: brick,
      cover: 'plain:#5f4c41',
      garden: 'none',
      homes: [['w172664176', 'C', { edge: 0 }]],
    },
  ] satisfies HomeRow[],
} satisfies StreetStudy
