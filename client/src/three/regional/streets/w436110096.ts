import { gardenEnd } from '../gardenEnd'
import type { HomeChange, Window } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cherry Hinton Road: 265 to 293 and 260 to 276 between Neville Road and Lichfield
// Road, 295 to 317, three rows of four up to the Perne Road roundabout, and the pair
// beside The Gables beyond it. The houses with a model of their own are left out.
//
// Both footways are tarmac from the kerb almost to the garden walls (287 in the
// listing below, and John Sutton's view of 2016 at 311). The map has one narrow path
// on the north side. The width drawn here covers that path. places/cherryHinton.ts lays
// the tarmac behind it and draws the rear gardens, the cars and what stands in the yards.
//
// 260 to 293. Seen in photographs:
// - 287 from the front and the rear, with the east wall and the loft box of 285 on
//   its left, the hedge of 289 and the gables of 291 and 293 on its right, and the
//   west wall of the buff house on Lichfield Road behind its garden (letting
//   particulars, no date, seen in December 2026)
//   https://www.rightmove.co.uk/properties/166527875
// - 279 to 293 from the air in 1946: the gabled pairs, the tiled roof across the
//   ground floor of 279 and 281 and the pale front with flat bays of 283 and 285.
//   The slim stacks at their rear corners are not in the survey of 2019.
//   https://capturingcambridge.org/?p=2953 (Britain from Above EAW002930)
// The pairs 267 to 273 have the plan and the roofs of 287 to 293 in the survey, so
// they share their design. Their colours are estimates.
//
// No photograph shows 265, 275 and 277 or the south side. Their roofs, wings and
// lofts are measured, the fronts are estimates. The gault brick, pale lintels and
// course of blocks under the eaves of 260 to 276 follow 222 to 226 further west (sales
// particulars of 2024 and 2025). Their low bays are a guess from the survey, which has
// something of that height in front of 264.
//   https://www.rightmove.co.uk/properties/152576918
// The party walls inside 266 to 276 are estimates, and so are front doors, garden
// edges and the front of the house on Lichfield Road. The survey has hedges at 262,
// 264, 283 to 289 and 291.
//
// 295 to 317. The rows are on the aerial of 1946. Seen in photographs:
// - 317 and the row behind it: red brick, brown tiles, a stack over each end
//   house, white bays through both floors at the ends and flat windows between
//   them, a white hood over the door of 317 and a wide flat one at 313. 311 and
//   309 are pale. The east wall of 317 has four white windows (John Sutton,
//   11 January 2014).
//   https://www.geograph.org.uk/photo/3813523
// - 311 in pebbledash, with a smooth cream first floor next door (John Sutton,
//   14 November 2016). The photograph does not name them. The places fit the
//   view of 2014.
//   https://www.geograph.org.uk/photo/5193361
// - the west wall of 295 with its white front door, brick heads over the
//   openings, a green gate and the buff garden wall (25 February 2018)
//   https://capturingcambridge.org/?p=2953
// - the red-brown fence of 317 along Perne Road (John Sutton, 17 December 2024)
//   https://www.geograph.org.uk/photo/7941722
// - Looking south between the corners, John Sutton, 28 August 2025. Dark fascia
//   over the buff garage of 295. Opposite it, brown brick on both floors, one
//   small side light and a hipped roof stepping down to a single-storey room.
//   https://www.geograph.org.uk/photo/8136031
//
// Eaves, ridges and extensions are measured in the height survey flown on 11
// December 2019. The council's site plan of 2023 has the extensions, garages
// and garden lines.
// https://democracy.cambridge.gov.uk/documents/s63539/Rooftop%20Development%20with%20associated%20retrofit%20to%20high%20efficiency%20standards%20report.pdf#page=13
// The rear gardens end where they do on that plan. The boards there are estimates.
// Its garden lines stand 8.5 to 9.4 m from the middle of the road. They are
// about 1.2 m less here, because the mapped fronts stand that much further out.
//
// The fronts of 295 to 307 repeat the other two rows. Their doors, paving and
// garden edges are estimates, like the hoods where no photograph is named. The
// door of 295 is at its side, so its front has a small window where the others
// have theirs. No photograph shows that part. The window and the way in along the
// end wall are estimates.

// End houses have a narrow window over the door, beside the tall bay.
const end: HomeChange = {
  bay: { at: 0.6, wide: 2.8 },
  lower: [],
  upperWindows: [[0.15, 0.6, 1]],
  porch: 'hood',
  hood: '#e6e4dc',
  stack: 'far',
}
const middle: HomeChange = {
  bay: false,
  lower: [[0.58, 1.9, 3]],
  upperWindows: [
    [0.17, 0.62, 1],
    [0.53, 1.3, 2],
    [0.88, 0.7, 1],
  ],
  porch: 'hood',
  hood: '#4b4946',
  stack: 'none',
}
// The survey plan shows a passage through each row, just east of the middle of
// the front.
const passage: HomeChange['passage'] = [0.905, 1]
// Paths, drives and open forecourts run on over the grass to the mapped footway.
const crossing = 6.1
const none = {}
const red = '#694a3e'
const blank = { front: none, rear: none, left: none, right: none }
const stackBrown = 'brick:#76564a'

// Houses west of Lichfield Road. The survey has both footways of this stretch wider
// than the mapped path: the gardens start 9 m from the middle of the road on the
// north side and 7.6 m on the south side.
const north: HomeChange = { footway: 8.9, crossing }
const south: HomeChange = { footway: 7.6, crossing }

// 267 to 273 and 287 to 293: four pairs of one design. A gabled part with a bay
// through both floors stands forward at each outer end, and the two doors share a
// recess under a strip of tiles.
type Gabled = {
  edge?: [number, number]
  /** Width of the front, of the gabled part and of the house beyond it. */
  wide: number
  wing: number
  beyond?: number
  /** From the recess to the front of the gabled part. */
  step: number
  change?: HomeChange
}
const roughcast = 'render:#eceae3'
const umber = 'brick:#70574b'
const lichfieldReturn = 'brick:#745e53:#ad9b88:0.81'
const gabled = (
  door: 'L' | 'R',
  { edge = [5, 1], wide, wing, beyond = 0, step, change = {} }: Gabled
): HomeChange => {
  const { bay, add = [], ...rest } = change
  const recess = wide - wing - beyond
  // Places from the party wall, where the door is.
  const from = (metres: number) => metres / wide
  const across = (l: number, r: number): [number, number] => (door === 'L' ? [l, r] : [wide - r, wide - l])
  const roomy = recess > 1.75
  const shaft = across(wide - beyond - 0.62, wide - beyond - 0.24)
  return {
    edge,
    // The kit places bays on the main wall, so this one reaches through the part in front of it.
    bay: { wide: Math.min(4.3, wing - 0.1), out: step + 0.6, at: from(recess + wing / 2), ...bay },
    front: { eaves: 5, ridge: 7.1, roof: 'gable', walls: blank },
    // Brown brick runs up both floors of the recess.
    patches: [[from(recess / 2), recess, 2.6, 4.7, umber]],
    door: 0.62,
    lower: roomy ? [[from(recess - 0.36), 0.42, 1, 2.1, 0.8]] : [],
    upperWindows: [[from(recess - 0.12 - (roomy ? 0.6 : 0.5)), roomy ? 1.2 : 1, 3, 4.5, 0.95]],
    ...rest,
    add: [
      {
        at: [...across(0, recess), -1, 0],
        wing: { eaves: 2.5, ridge: 3.15, roof: 'lean', open: 2.38, walls: blank },
      },
      // Upright slit in the gable.
      {
        at: [...across(recess + wing / 2 - 0.06, recess + wing / 2 + 0.06), -step - 0.03, -step],
        wing: { eaves: 6.25, wall: 'board:#77736c', trim: '#77736c', open: 5.65, walls: blank },
      },
      // Slim stack on the outer slope just behind the gable, with one tall pot.
      { at: [...shaft, 2.2, 2.75], wing: { eaves: 8.3, wall: stackBrown, walls: blank } },
      {
        at: [shaft[0] + 0.05, shaft[1] - 0.05, 2.34, 2.62],
        wing: { eaves: 9.1, wall: 'board:#4d423b', walls: blank },
      },
      ...add,
    ],
  }
}

/** Two floors behind a terraced house, half of a gable shared with next door, and a flat kitchen behind them. */
const backRooms = (
  [left, right]: [number, number],
  from: number,
  to: number,
  kitchen?: [number, number],
  end = 0,
  [eaves, ridge] = [5.8, 7.2]
): HomeChange => ({
  rear: false,
  add: [
    { at: [left, right, from, to], wing: [eaves, ridge, 'shed'] },
    ...(kitchen ? [{ at: [...kitchen, to, end] as [number, number, number, number], wing: 2.85 }] : []),
  ],
})

/** Half of a gable over a party wall. The storeys below it stand a little further out, under a dark beam. */
const gable = (from: number, to: number, at: number): HomeChange['add'] => {
  const windows: Window[] = [[at, 1.9, 3]]
  return [
    { at: [from, to, -0.5, 0], wing: { eaves: 5.2, walls: { front: { lower: windows, upper: windows } } } },
    {
      at: [from, to, -0.35, 0],
      wing: { eaves: 5.4, ridge: 7.7, roof: 'shed', timber: '#2b2a29', walls: { front: {} } },
    },
  ]
}

export default {
  tarmac: true,
  footway: 3.2,
  // Lamps between Lichfield Road and Neville Road, and a pole for the wire in the photograph of
  // 287. Their places are estimates.
  posts: [
    [2, 1, 33.5, 'pole'],
    [2, 1, 21, 'lamp'],
    [2, 1, 58, 'lamp'],
    [3, 1, 21, 'lamp'],
    [3, -1, 41, 'lamp'],
  ],
  homes: [
    // Hinton Avenue return through 286. Measured from the 11 December
    // 2019 EA surface. The two corner plots share one roof and the short
    // room behind them steps down. Their openings are estimates.
    {
      ...south,
      type: 'gaultBay',
      depth: 9.1,
      roof: 'gable',
      eaves: 6,
      ridge: 8.95,
      ridgeAt: 5.52,
      wall: 'gault:#bca683',
      cover: 'slate:#56585a',
      trim: '#dcd4c8',
      gutter: '#383636',
      frame: '#eee9e1',
      stackWall: 'gault:#af9974',
      doorStyle: 'half',
      garden: 'privet',
      drive: 'none',
      homes: [
        [
          'w171778366',
          'R',
          {
            edge: 3,
            side: [5.6, 7.57, 'gable'],
            rear: [5.4, 6.96, 'lean'],
            paint: '#4a4c3b',
            bay: false,
            lower: [[0.69, 1.66, 2]],
            upperWindows: [
              [0.19, 0.85, 1],
              [0.69, 1.56, 2],
            ],
          },
        ],
        [
          'w176980021',
          'L',
          {
            edge: 1,
            bay: { wide: 2.73, out: 0.7, top: 'hip' },
            upperWindows: [
              [0.18, 0.81, 1],
              [0.67, 1.55, 2],
            ],
            paint: '#29474b',
            walls: {
              right: {
                upper: [
                  [0.33, 0.86, 1],
                  [0.7, 0.86, 1],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'infill',
      edge: 2,
      eaves: 5.37,
      ridge: 6.9,
      roof: 'gable',
      wall: 'gault:#baa582',
      cover: 'slate:#5c5d60',
      lower: [[0.56, 1.32, 2]],
      upperWindows: [[0.56, 1.19, 2]],
      doorStyle: 'none',
      stack: 'none',
      garden: 'none',
      drive: 'none',
      homes: [['w176980023']],
    },
    // The last photographed house at 286. See the site record for the
    // replacement proposal. The same view shows the pale side of 284.
    // https://www.onthemarket.com/details/9892326/
    {
      ...south,
      type: 'tallBaySemi',
      edge: [1, 3],
      roof: 'hip',
      depth: 8.34,
      eaves: 5.64,
      ridge: 8.47,
      ridgeAt: 5.28,
      wall: 'dash:#e7e5db',
      plinth: 'brick:#bd7d44',
      quoins: false,
      cover: 'plain:#675147',
      crest: '#69534b',
      gutter: '#413c36',
      trim: '#39312c',
      stackWall: 'brick:#94573f',
      stack: 'right',
      pots: 2,
      glazing: 'top',
      heads: [2.43, 5.36],
      tall: [1.52, 1.29],
      front: {
        eaves: 5.59,
        ridge: 7.41,
        roof: 'gable',
        timber: '#3a2b27',
        walls: blank,
      },
      // The bay passes through the gabled part which stands 1.47 m forward.
      bay: { at: 0.698, wide: 2.98, out: 2.04, lights: 2, base: roughcast, apron: roughcast },
      lower: [],
      upperWindows: [[0.195, 1.41, 2]],
      door: 1.72,
      doorStyle: 'half',
      porch: 'arch',
      porchSize: [1.97, 0.42],
      ring: 'brick:#bc7d44',
      keystone: true,
      paint: '#668d79',
      garden: 'hedge',
      drive: 'side',
      paving: 'concrete',
      leaves: '#63653a',
      homes: [
        [
          'w171778352',
          'R',
          {
            // The white garage at the east boundary is visible behind the hedge.
            add: [
              {
                at: [-5.46, -2.69, 0.48, 8.1],
                wing: { eaves: 2.56, garage: true, paint: '#e6e6df', wall: 'brick:#855346', trim: '#52443d' },
              },
            ],
            // A narrow path leads straight to the green door. The garage
            // drive is on the other side of the hedge.
            garden: 'open',
            drive: 'none',
            fences: [
              ['hedge', [-2.21, -5.971], [5.398, -5.971], 0.83],
              ['hedge', [4.312, -2.141], [4.312, -5.355], 1.74],
            ],
          },
        ],
        [
          'w171778369',
          'R',
          {
            depth: 7.98,
            eaves: 5.36,
            ridge: 7.58,
            ridgeAt: 4.86,
            stack: 'left',
            front: { eaves: 5.28, ridge: 7.19, roof: 'gable', walls: blank },
            bay: { at: 0.655, out: 2.31 },
            upperWindows: [[0.16, 1.03, 2]],
            door: 1.16,
            porch: 'hood',
            paint: '#5d5a4c',
            garden: 'fence',
            drive: 'front',
          },
        ],
      ],
    },
    {
      type: 'rowOfFour',
      road: 'w436110096',
      lintel: 'brick:#80503f',
      gutter: '#2f3030',
      trim: '#dcdbd5',
      cover: 'plain:#66503f',
      crest: '#7a5444',
      doorStyle: 'fan',
      bins: false,
      homes: [
        // 295 to 301. The door in the photograph of 295 is in the wall along
        // Lichfield Road.
        [
          'w171775689',
          'LLRR',
          {
            edge: 7,
            depth: 8.2,
            footway: 7.7,
            crossing,
            rear: [5.4, 6.4, 'hip'],
            each: {
              0: {
                ...end,
                doorStyle: 'none',
                sides: 'brick:#805747:#957666:0.7',
                door: -0.75,
                porch: 'none',
                lower: [[0.15, 0.6, 1]],
                paint: '#eceae4',
                walls: {
                  left: {
                    door: 0.745,
                    lower: [
                      [0.9, 0.9, 1],
                      [0.12, 0.8, 1],
                    ],
                    upper: [
                      [0.34, 1.1, 2],
                      [0.17, 0.45, 1],
                    ],
                  },
                },
                garden: 'open',
                footway: crossing,
                drive: 'none',
                // Green gate across the side path.
                fences: [
                  ['fence', [-2.3, 4.55], [0, 4.55], 1.66, '#2f6240'],
                  ...gardenEnd([0.6, 18.9], [6.4, 19]),
                ],
                add: [
                  { at: [3.9, 6.42, 8.2, 11.4], wing: 3 },
                  // Garage at the end of the garden. The walls beside it come with the
                  // bungalow.
                  {
                    at: [-2.4, 0.5, 13.5, 20.2],
                    wing: { eaves: 2.2, wall: 'gault:#c3a677:#a48b6f:0.55', trim: '#4e4740', walls: blank },
                  },
                ],
              },
              1: {
                ...middle,
                passage,
                fences: gardenEnd([0, 19], [6.4, 19.2]),
                garden: 'hedge',
                drive: 'none',
                add: [{ at: [0, 5.8, 8.2, 11.4], wing: 3 }],
              },
              2: {
                ...middle,
                fences: gardenEnd([0, 19.2], [5.8, 19.3]),
                garden: 'wall',
                drive: 'front',
                paving: 'gravel',
              },
              3: {
                ...end,
                fences: gardenEnd([-0.6, 19.3], [-0.4, 38], [7.9, 38.2]),
                garden: 'hedge',
                drive: 'front',
                paving: 'block',
              },
            },
          },
        ],
        // 303 to 309. A loft conversion has squared off the west end.
        [
          'w171775683',
          'LLRR',
          {
            edge: 1,
            depth: 8.9,
            ridge: 8.3,
            roof: ['gable', 'hip'],
            footway: 8.2,
            crossing,
            each: {
              0: {
                ...end,
                fences: gardenEnd([-1.9, 38.2], [6.4, 38.1]),
                main: [-1.35, 6.42],
                rear: [
                  [1.6, [4.9, 5.9]],
                  [9, 3.5],
                ],
                loft: ['box', 'light'],
                garden: 'wall',
                drive: 'front',
                paving: 'block',
              },
              1: {
                ...middle,
                fences: gardenEnd([0, 38.1], [6.4, 38]),
                passage,
                loft: ['box'],
                garden: 'hedge',
                drive: 'none',
              },
              2: {
                ...middle,
                fences: gardenEnd([0, 38], [6.4, 38]),
                garden: 'open',
                footway: crossing,
                drive: 'front',
                paving: 'gravel',
              },
              3: {
                ...end,
                fences: gardenEnd([0, 38], [9.1, 38]),
                wall: 'render:#ddd3bb',
                rear: [5.4, 6.3, 'hip'],
                garden: 'hedge',
                drive: 'none',
              },
            },
          },
        ],
        // 311 to 317.
        [
          'w171775699',
          'LLRR',
          {
            edge: 7,
            depth: 8.85,
            footway: 8.2,
            crossing,
            each: {
              0: {
                ...end,
                fences: gardenEnd([-1.6, 39.1], [6.1, 39.1]),
                wall: 'dash:#b39f7a',
                rear: [5, 5.9, 'gable'],
                garden: 'hedge',
                drive: 'front',
                paving: 'gravel',
                add: [
                  { at: [0, 3.95, 10.4, 13.6], wing: [5, 5.9, 'hip'] },
                  { at: [3.95, 5.4, 8.85, 13.6], wing: 2.9 },
                  {
                    at: [-2.3, 0, 0.4, 10.3],
                    wing: { eaves: 2, ridge: 2.6, roof: 'lean', walls: { front: { door: 0.55 } } },
                  },
                ],
              },
              1: {
                ...middle,
                fences: gardenEnd([0, 39.1], [6.1, 39.1]),
                passage,
                upper: 'render:#d9d5bb',
                porch: 'canopy',
                hood: '#e6e4dc',
                garden: 'wall',
                drive: 'front',
                paving: 'gravel',
              },
              2: { ...middle, fences: gardenEnd([0, 39.1], [6.1, 39.1]), garden: 'hedge', drive: 'none' },
              3: {
                ...end,
                rear: [5.4, 6.3, 'hip'],
                walls: {
                  right: {
                    lower: [[0.1, 0.95, 1]],
                    upper: [
                      [0.62, 1.1, 2],
                      [0.8, 0.45, 1],
                    ],
                  },
                },
                trim: '#3f3a36',
                gutter: '#2b2a29',
                garden: 'open',
                // The front path only reaches the mapped path across the corner.
                footway: 12.8,
                drive: 'none',
                // The fence along Perne Road keeps clear of the mapped path, so it turns
                // out behind the house.
                fences: [
                  ['fence', [8.56, 2.4], [8.56, 7.46], 1.8, red],
                  ['fence', [8.56, 7.46], [10.54, 7.46], 1.8, red],
                  ['fence', [10.54, 7.46], [10.54, 28.5], 1.8, red],
                  ...gardenEnd([0, 39.1], [6.2, 39.1]),
                  // Shrubs show over the boards all the way.
                  ['hedge', [10.02, 8.1], [10.02, 28.3], 2.5],
                ],
                add: [
                  // The garage has its door to the east.
                  {
                    at: [1.3, 6.8, 29, 34.4],
                    wing: { eaves: 2.6, walls: { ...blank, right: { lower: [[0.5, 2.4, 0]] } } },
                  },
                ],
              },
            },
          },
        ],
      ],
    },
    // 267 to 273 and 287 to 293.
    {
      type: 'tallBaySemi',
      ...north,
      porch: 'none',
      eaves: 4.8,
      ridge: 7.5,
      ridgeAt: 4.2,
      rearEaves: 5.3,
      depth: 7.8,
      roof: 'gable',
      wall: umber,
      upper: roughcast,
      split: 2.6,
      quoins: false,
      cover: 'plain:#6b5141',
      crest: '#6a4a3b',
      trim: '#54473d',
      gutter: '#2a2928',
      stack: 'door',
      stackWall: stackBrown,
      stackBand: stackBrown,
      pots: 4,
      stackHigh: 1.1,
      bay: { shape: 'canted', storeys: 2, top: 'flat', lights: 3 },
      heads: [2.45, 4.75],
      tall: [1.55, 1.2],
      glazing: 'mixed',
      doorStyle: 'half',
      garden: 'wall',
      drive: 'front',
      screen: false,
      homes: [
        [
          'w171775691',
          'R',
          gabled('R', {
            edge: [1, 3],
            wide: 6.02,
            wing: 4.5,
            step: 1.55,
            // The front garden turns the corner. Its hedge stands at the footway of Neville Road.
            change: {
              main: [-2.55, 6.2],
              garden: 'open',
              fences: [
                ['wall', [-3.2, -6.8], [2.83, -6.95], 0.82],
                ['hedge', [-2.95, -6.5], [-2.95, -0.6], 1.45],
              ],
            },
          }),
        ],
        ['w171775686', 'L', gabled('L', { wide: 6.5, wing: 4.44, step: 1.46 })],
        [
          'w171775695',
          'R',
          gabled('R', {
            wide: 6.85,
            wing: 4.73,
            step: 1.11,
            change: {
              rear: false,
              add: [
                { at: [0.1, 4.8, 7.8, 11.5], wing: [5.4, 7.3, 'gable'] },
                { at: [4.8, 6.9, 7.8, 11.5], wing: [2.5, 3.2, 'lean'] },
              ],
            },
          }),
        ],
        ['w171775685', 'L', gabled('L', { wide: 6, wing: 4.41, step: 1.26 })],
        [
          'w171775681',
          'R',
          gabled('R', {
            wide: 6.4,
            wing: 4.24,
            step: 1.01,
            change: {
              frame: '#8b3a32',
              rear: false,
              bins: false,
              bay: { paint: '#ebe8df' },
              garden: 'open',
              drive: 'full',
              paving: 'gravel',
              fences: [
                ['fence', [-1.15, -7.4], [-1.15, 0.6], 1.2, '#b79c7c'],
                ['fence', [-1.95, 2.6], [-0.92, 2.6], 1.8, '#6d4d3a'],
              ],
              add: [
                // Room across the end of the garden, clad in upright metal sheets. It is on the
                // council's plan of 2023. places/cherryHinton.ts draws the dark doors of the
                // room and the rear, and the white window above, because this house has red frames.
                {
                  at: [-0.9, 6.4, 30.2, 37],
                  wing: {
                    eaves: 2.9,
                    wall: 'zinc:#8d8378',
                    trim: '#8f9294',
                    walls: blank,
                  },
                },
                {
                  at: [0, 4.6, 7.8, 11.8],
                  wing: {
                    eaves: 5,
                    ridge: 6.9,
                    roof: 'gable',
                    wall: roughcast,
                    walls: blank,
                  },
                },
                {
                  at: [0, 6.4, 7.8, 12.6],
                  wing: {
                    eaves: 3,
                    wall: 'brick:#b98a72',
                    walls: blank,
                  },
                },
                // places/cherryHinton.ts draws the round window of this side piece.
                {
                  at: [-0.9, 0, 0.9, 7.5],
                  wing: {
                    eaves: 5.3,
                    ridge: 7.5,
                    roof: 'gable',
                    walls: blank,
                  },
                },
              ],
            },
          }),
        ],
        [
          'w171775693',
          'L',
          gabled('L', {
            wide: 6.2,
            wing: 4.73,
            step: 1.07,
            // The tall privet between the two paths hides this door in the photograph.
            change: {
              door: 0.98,
              garden: 'open',
              drive: 'none',
              fences: [
                ['hedge', [0.24, -7], [0.24, -1.6], 2.5],
                ['hedge', [1.55, -7.1], [8, -7], 2.2],
              ],
              // Shed on the plan of 2023 and in the survey.
              add: [
                {
                  at: [5.6, 7.4, 14.4, 19.2],
                  wing: {
                    eaves: 2.1,
                    ridge: 2.7,
                    roof: 'gable',
                    wall: 'board:#75624d',
                    cover: 'felt:#4d4a46',
                    walls: { ...blank, front: { lower: [[0.5, 0.85, 0]] } },
                  },
                },
              ],
            },
          }),
        ],
        [
          'w171775690',
          'R',
          gabled('R', { wide: 6, wing: 4.44, step: 1.28, change: { garden: 'hedge', drive: 'none' } }),
        ],
        [
          'w171775696',
          'L',
          gabled('L', {
            edge: [9, 3],
            wide: 10,
            wing: 4.44,
            beyond: 3.7,
            step: 1.75,
            change: {
              setBack: 0.1,
              rear: false,
              sides: lichfieldReturn,
              walls: { right: {} },
              pipe: '#e2e1db',
              gutter: '#dadad4',
              add: [
                // The 2019 roof returns drop from 6 m to about 3 m over
                // the last two metres. The exact break and sill are estimates.
                {
                  at: [6, 9.95, 7.8, 12.35],
                  wing: {
                    eaves: 5.4,
                    ridge: 6.35,
                    roof: 'hip',
                    cover: 'plain:#554940',
                    wall: lichfieldReturn,
                    trim: '#e5e3d8',
                    walls: { right: { lower: [[0.79, 0.72, 1, 2.34, 0.8]] }, rear: {} },
                  },
                },
                {
                  at: [6, 9.95, 12.35, 14.1],
                  wing: {
                    eaves: 3,
                    ridge: 3.83,
                    roof: 'lean',
                    wall: lichfieldReturn,
                    trim: '#524842',
                    walls: { right: {} },
                  },
                },
                { at: [0.2, 6, 7.8, 11], wing: 3.35 },
              ],
              // Low wall round the corner into Lichfield Road.
              fences: [['wall', [9.76, -7.62], [9.8, -0.3], 0.82]],
            },
          }),
        ],
      ],
    },
    // The hipped pairs between and beside them.
    {
      type: 'baySemi',
      ...north,
      depth: 8.2,
      eaves: 5.5,
      ridge: 8.1,
      cover: 'plain:#66503f',
      garden: 'wall',
      drive: 'front',
      screen: false,
      homes: [
        [
          'w171770874',
          'R',
          {
            edge: 3,
            add: [{ at: [0, 5, 8.2, 11], wing: 3 }],
            // The survey has shrubs beside the front, along Neville Road.
            fences: [['hedge', [8.2, -5.2], [8.05, -0.5], 1.5]],
            walls: {
              rear: {
                lower: [[0.16, 1.2, 2]],
                upper: [
                  [0.25, 1.2, 2],
                  [0.74, 0.8, 1],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'tallBaySemi',
      ...north,
      depth: 8.3,
      eaves: 5.3,
      ridge: 8,
      cover: 'plain:#66503f',
      quoins: false,
      garden: 'wall',
      drive: 'front',
      screen: false,
      homes: [
        ['w171775700', 'L', { edge: 5, rear: false, add: [{ at: [0.1, 7.7, 8.3, 11.6], wing: [2.4, 3.4] }] }],
        [
          'w171775692',
          'R',
          {
            edge: 7,
            main: [0, 5.8],
            door: 2.3,
            roof: 'gable',
            side: 2.4,
            rear: false,
            upperWindows: [[0.31, 0.95, 2]],
            walls: { rear: { lower: [[0.86, 0.9, 1]], upper: [[0.86, 0.8, 1]] } },
            add: [
              { at: [1.6, 5.8, 8.3, 10.9], wing: [4.9, 6.3, 'gable'] },
              { at: [1.6, 5.8, 10.9, 13], wing: 2.9 },
            ],
          },
        ],
      ],
    },
    {
      type: 'tiledSemi',
      ...north,
      depth: 8.3,
      eaves: 5.3,
      ridge: 7.85,
      cover: 'plain:#66503f',
      upper: 'render:#e4e0d4',
      quoins: false,
      porch: 'lean',
      bay: { storeys: 1, wide: 2.7, out: 0.6, top: 'flat', apron: undefined },
      upperWindows: [
        [0.2, 0.8, 1],
        [0.68, 1.9, 3],
      ],
      garden: 'wall',
      drive: 'front',
      screen: false,
      homes: [
        ['w171775684', 'L', { edge: 5, rear: [5.6, 6.4, 'gable'] }],
        ['w171775701', 'R', { edge: 3, add: [{ at: [0, 5.5, 8.3, 10.8], wing: [2.1, 2.7] }] }],
      ],
    },
    {
      type: 'tallBaySemi',
      ...north,
      depth: 8.3,
      eaves: 5.3,
      ridge: 8.3,
      cover: 'plain:#66503f',
      wall: 'render:#eceae3',
      sides: 'gault:#c9ad72',
      quoins: 'brick:#8f4a38',
      gutter: '#2a2928',
      bay: { shape: 'square', wide: 2.5, out: 0.35 },
      garden: 'hedge',
      drive: 'front',
      screen: false,
      homes: [
        ['w171775694', 'L', { edge: 3 }],
        [
          'w171775698',
          'R',
          {
            edge: 3,
            add: [
              // Loft in red hanging tiles behind the hip.
              {
                at: [0.7, 5, 4.35, 8],
                wing: {
                  eaves: 8.2,
                  wall: 'tile:#74443a',
                  trim: '#4a3f38',
                  walls: { ...blank, rear: { upper: [[0.64, 1.7, 3, 7.7, 0.85]] } },
                },
              },
              {
                at: [5.8, 7.4, 1.5, 10],
                wing: { eaves: 2.2, ridge: 2.9, roof: 'lean', wall: 'render:#eceae3' },
              },
            ],
          },
        ],
      ],
    },

    // 260 to 276 on the south side.
    {
      type: 'gaultBay',
      ...south,
      eaves: 6.3,
      ridge: 8.5,
      ridgeAt: 3.6,
      rearEaves: 5.9,
      depth: 7.7,
      dentil: 'gault:#ab9a76',
      garden: 'wall',
      drive: 'none',
      homes: [
        [
          'w171778349',
          'R',
          { edge: 3, garden: 'hedge', ...backRooms([1.55, 5.34], 7.7, 13.1, [3, 5.34], 16.2) },
        ],
        ['w171778359', 'L', { edge: 3, garden: 'hedge', ...backRooms([0, 3.75], 7.7, 13, [0.2, 3], 16) }],
        [
          'w171778355',
          'R',
          { edge: 3, depth: 8.1, ...backRooms([1.4, 5.12], 8.1, 14.7, [1.4, 5.12], 17, [5.5, 8.1]) },
        ],
        // Two homes share each of the three gables behind the row.
        [
          'w171778350',
          'RLRLRL',
          {
            edge: 13,
            ridge: 8.4,
            depth: 8.4,
            at: [5.37, 10.73, 16.1, 21.47, 26.83],
            each: {
              0: backRooms([1.7, 5.37], 8.4, 13.3, [1.7, 5.37], 14.4, [5.4, 7.2]),
              1: backRooms([0, 3.67], 8.4, 13.3, [0, 3], 17, [5.4, 7.2]),
              2: backRooms([2.72, 5.37], 8.4, 13.4, [2.72, 5.37], 14.8, [5.4, 7.2]),
              3: backRooms([0, 3.9], 8.4, 13.4, undefined, 0, [5.4, 7.2]),
              4: { ...backRooms([1.53, 5.36], 8.4, 13.4, undefined, 0, [5.4, 7.2]), loft: ['box'] },
              5: backRooms([0, 3.17], 8.4, 13.4, [0, 2.6], 14.6, [5.4, 7.2]),
            },
          },
        ],
      ],
    },

    // Behind 293, on Lichfield Road.
    {
      type: 'infill',
      road: 'w23911352',
      eaves: 5.6,
      ridge: 6.9,
      ridges: 'across',
      wall: 'gault:#c9a96c',
      stack: 'none',
      lower: [
        [0.18, 1.2, 2],
        [0.8, 2, 3],
      ],
      homes: [
        [
          'w1319843856',
          'R',
          {
            edge: 0,
            setBack: 2.5,
            depth: 9.5,
            // The way in lies opposite the gap in the grass of Lichfield Road, along the north wall.
            doorStyle: 'none',
            door: -1.35,
            drive: 'none',
            bins: false,
            walls: {
              right: { door: 0.7, lower: [], upper: [[0.4, 0.9, 1]] },
              // One low window in the wall towards the garden of 287.
              rear: { lower: [], upper: [[0.66, 1.5, 2, 5, 0.5]] },
            },
            fences: [['hedge', [1, -6.2], [9.8, -6.2], 1.3]],
          },
        ],
      ],
    },
    { type: 'shed', eaves: 2, ridge: 2.6, roof: 'hip', homes: [['w1319843857', 'L', { edge: 3 }]] },
    // Pair with one broad gable over the party wall, half of it on each home.
    // https://www.geograph.org.uk/photo/7941722 (17 December 2024): buff
    // roughcast on the west half and white on the other, black studs above a dark
    // beam, dark barge boards, one window under the gable and one beside it. The
    // ground floor is behind traffic and hedges, so its windows, the doors and
    // the clipped hedge, which follows The Gables next door, are estimates.
    {
      type: 'detached',
      eaves: 5.5,
      ridge: 8,
      depth: 7.9,
      cover: 'plain:#4f433b',
      crest: '#4a3d36',
      trim: '#2b2a29',
      gutter: '#2b2a29',
      stackWall: 'brick:#76564a',
      glazing: 'bars',
      bay: false,
      lower: [],
      upperWindows: [[0.27, 1.05, 2]],
      porch: 'none',
      garden: 'hedge',
      drive: 'none',
      homes: [
        ['w170760355', 'R', { edge: 1, wall: 'dash:#ad9872', add: gable(0, 2.7, 0.54) }],
        ['w430553341', 'L', { edge: 1, wall: 'render:#e6e3d9', add: gable(3.48, 6.18, 0.46) }],
      ],
    },
  ],
} satisfies StreetStudy
