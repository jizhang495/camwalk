import { boards, gardenEnd } from '../gardenEnd'
import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Perne Avenue between Perne Road and Gisborne Road.
// Two house types of the 1930s line it: pairs with two tall canted bays side by
// side, and two pairs with a hipped wing at each outer end.
//
// Measured: eaves, ridges, hips, gables and rear wings, from the Environment
// Agency 1 m height survey flown on 11 December 2019. Pieces under `add` stand
// beyond the mapped outline or on top of a lower extension. A tall one over a
// low roof keeps to its side and ends 0.27 m behind it, which hides the low
// gutter.
//
// Seen in photographs: colours of walls, frames and tiles from w172791848 to
// w172926422 on the north side and from w172791846 to w172922002 on the south
// side. A single house could be one pair out. The pink w172791753 and the red
// tiles of w172791720 fix the rest.
// https://www.geograph.org.uk/photo/1417438 (July 2009)
// https://www.geograph.org.uk/photo/4278988 (December 2014)
// https://www.geograph.org.uk/photo/5609980 (November 2017)
// https://www.geograph.org.uk/photo/6348119 (December 2019)
// https://www.geograph.org.uk/photo/7518200 (June 2023)
// Window heights and the gap between the bays follow a straight-on view of the
// type further west: https://www.carterjonas.co.uk/house/for-sale/cambridge/cah250249
//
// The west end from w172926428 and from w172922042 onwards was seen in October 2025,
// and the backs at the corner with Gisborne Road in February 2019.
// https://www.geograph.org.uk/photo/8168686 (October 2025)
// https://www.geograph.org.uk/photo/6042107 (February 2019, backs)
// https://www.geograph.org.uk/photo/6042086 (February 2019, corner)
//
// Estimates: the fronts and doors of the houses between these two ends, the open
// front of the brick porch, the recess of the wing-fronted pairs, most rear windows,
// and garden edges which name no year.
//
// Grass islands with silver birches lie at the kerb between the drives in every
// view, with tarmac behind them. The survey gives seven of the birches with
// their heights and their places along the road. Three marked with an E stand
// for those the survey missed. The gaps follow the drawn paths and drives. The width of the footway is the one of Langham Road next door.
//
// The rear gardens of the south side end at the open ground beside the hall. A
// photograph of 2014 has mossy boards with ivy over them behind the building
// there, and one of 2024 a new orange-brown fence further west. The line follows
// low traces in the survey. The other boards along it are estimates.
// https://www.geograph.org.uk/photo/3858537
// https://www.geograph.org.uk/photo/7729869
//
// Cars stand on both sides in the photographs. Their places here are estimates,
// clear of the drives.
const mossy = boards('#79755c'),
  tawny = boards('#9c623e', 2)
// The west end uses the same house. White rendered fronts and a tile-hung bay are
// the common changes.
const west = {
  type: 'baySemi',
  depth: 7.2,
  rear: false,
  cover: 'plain:#5a4b3d',
  crest: '#745c48',
  upper: 'dash:#9d8863',
  gutter: '#3a3836',
  tall: [1.5, 1.25],
  heads: [2.32, 4.88],
  bay: { at: 0.73, lights: 2 },
} satisfies Omit<HomeRow, 'homes'>
const white = 'render:#ecebe6',
  cream = 'render:#e8e3c8',
  tiles = 'tile:#8a5a4c'
/** Two-storey room behind the house under a hipped roof of its own. */
const upstairs = [5.1, 6.1, 'hip'] as [number, number, 'hip']
export default {
  tarmac: true,
  footway: 2.5,
  verges: [
    [0, 1, 7.5, 34],
    [0, 1, 36, 52.4, 5.7, 45.2],
    [0, 1, 54, 62.1],
    [0, 1, 69.4, 74.2],
    [0, -1, 7.5, 28],
    [0, -1, 30, 50.5, 8, 41], // E
    [0, -1, 53.8, 57.4],
    [0, -1, 62.4, 70.1, 5.8, 63.8],
    [1, 1, 0.4, 2.8],
    [1, 1, 11.2, 14.9],
    [1, -1, 10.9, 15, 8.4, 14.1],
    [2, 1, 0.4, 4.3],
    [2, -1, 0.4, 2.1],
    [2, -1, 10.8, 12.9],
    [3, 1, 0.3, 7.5, 7, 2.6],
    [3, 1, 9.1, 11.8],
    [3, 1, 13.4, 21],
    [3, 1, 27.7, 35.3],
    [3, 1, 39.7, 41.8],
    [3, 1, 43.4, 51.6, 6, 45.6],
    [3, 1, 60.5, 67.9, 8, 64.5], // E
    [3, 1, 75.2, 83.3],
    [3, -1, 0.3, 3.7, 5.7, 0.9],
    [3, -1, 12.5, 18.9],
    [3, -1, 27.8, 35.7, 7.2, 29.9],
    [3, -1, 43.7, 52],
    [3, -1, 59.3, 66.9, 7, 62.5], // E
    [3, -1, 76.1, 83.5],
    // West end. Birches from the survey at 110, 124, 139 and 182 m on the north side
    // and at 129, 157 and 190 m on the south side. The one at 166 m stands in the
    // view of 2019, and the young tree at 153 m in the one of 2025.
    [3, 1, 84.8, 86.9],
    [3, 1, 90.8, 94.8],
    [3, 1, 106.7, 114.4, 5.5, 110],
    [3, 1, 115.9, 117.8],
    [3, 1, 121, 129, 5.4, 124],
    [3, 1, 130.5, 132.6],
    [3, 1, 134.1, 142.1, 6.2, 139],
    [3, 1, 148.3, 156.4, 5, 153],
    [3, 1, 162.3, 171.8, 8.4, 166.3],
    [3, 1, 178.3, 185.9, 7.6, 182],
    [3, 1, 190, 195.5],
    [3, 1, 198.2, 204.5],
    [3, -1, 85.1, 88.7],
    [3, -1, 92.2, 98.8],
    [3, -1, 102.9, 104.7],
    [3, -1, 108.2, 114.8],
    [3, -1, 116.3, 120.2],
    [3, -1, 123.7, 130.9, 6, 128.8],
    [3, -1, 132.4, 134.9],
    [3, -1, 138.8, 147],
    [3, -1, 148.5, 150.3],
    [3, -1, 153.7, 161.6, 9.1, 157],
    [3, -1, 165.1, 168],
    [3, -1, 171.5, 177.6],
    [3, -1, 181.1, 183.1],
    [3, -1, 186.6, 194.6, 7.8, 190],
    [3, -1, 196.1, 199.6],
    [3, -1, 203.1, 207.2],
  ],
  // The lamp in the view of 2014 and the pole in the one of 2009, read off
  // against the houses to a few metres.
  posts: [
    [0, 1, 73.2, 'lamp'],
    [2, -1, 1.2, 'pole'],
    // Fitted to the outlines in the view of 2025, to two or three metres.
    [3, 1, 155.4, 'pole'],
    [3, -1, 172.6, 'pole'],
    [3, -1, 197.4, 'lamp'],
  ],
  parking: [
    [0, 58, 1.9, 2],
    [3, 17.2, 1.91, 6],
    [3, 31.6, 1.9, 1],
    [3, 47.8, -1.91, 4],
    [3, 64.2, 1.92, 0],
    [3, 80.6, -1.9, 3],
    [3, 110.6, 1.9, 2],
    [3, 127.2, -1.9, 5],
    [3, 138.2, 1.9, 0],
    [3, 157.4, -1.9, 1],
    [3, 174.8, -1.9, 4],
  ],
  homes: [
    // North side, from the west. Doors stand at the outer ends of each pair.
    {
      type: 'baySemi',
      edge: 3,
      depth: 7.2,
      cover: 'plain:#5a4b3d',
      crest: '#745c48',
      upper: 'dash:#9d8863',
      tall: [1.5, 1.25],
      heads: [2.32, 4.88],
      bay: { at: 0.73, lights: 2 },
      homes: [
        [
          'w172791815',
          'L',
          {
            add: [
              { at: [0.08, 3.3, 7.2, 11.7], wing: [5.1, 6.3, 'hip'] },
              { at: [3.3, 6.15, 7.2, 11.7], wing: 2.7 },
            ],
          },
        ],
        [
          'w172926429',
          'R',
          {
            add: [
              { at: [3.3, 5.85, 7.2, 9.4], wing: [5.1, 6.1, 'hip'] },
              { at: [0, 3.3, 7.2, 11.7], wing: 2.9 },
              { at: [3.3, 5.85, 9.4, 11.7], wing: 2.9 },
            ],
          },
        ],
        [
          'w172791715',
          'L',
          {
            depth: 7.1,
            upper: 'render:#e6dfc9',
            add: [
              { at: [0.1, 2.7, 7.05, 8.7], wing: [5.1, 6.1, 'hip'] },
              { at: [2.7, 6.05, 7.05, 9.4], wing: [2.3, 3.4] },
            ],
          },
        ],
        [
          'w172926444',
          'R',
          {
            depth: 7.1,
            add: [
              { at: [3.5, 5.87, 7.05, 9.4], wing: [5.1, 6.1, 'hip'] },
              { at: [0, 3.5, 7.05, 10], wing: [2.2, 3.4] },
            ],
          },
        ],
        ['w172791827', 'L', { add: [{ at: [0.2, 5.65, 7.25, 8.9], wing: [2.1, 2.8] }] }],
        ['w172926423', 'R', { upper: 'render:#eae7dc', rear: [2.6, 3.4] }],
        // White fronts, 2009 and 2019.
        [
          'w172791848',
          'L',
          {
            depth: 7,
            upper: 'render:#eceae2',
            gutter: '#3a3836',
            rear: { eaves: 2.3, ridge: 3.2, walls: { left: {}, rear: { lower: [[0.25, 1.7, 2]] } } },
            add: [{ at: [-0.03, 2.6, 7, 10.5], wing: [5.1, 6.2, 'hip'] }],
          },
        ],
        [
          'w172926430',
          'R',
          {
            depth: 7,
            upper: 'render:#eceae2',
            gutter: '#3a3836',
            rear: { eaves: 2.3, ridge: 3.2, walls: { right: {}, rear: { lower: [[0.74, 1.7, 2]] } } },
            add: [{ at: [2.7, 5.61, 7, 10.5], wing: [5.1, 6.2, 'hip'] }],
          },
        ],
        // Old pebbledash. The survey draws the two rear wings, with one flat
        // roof between them.
        [
          'w172791727',
          'L',
          {
            edge: 5,
            depth: 6.78,
            rear: { eaves: 2.9, walls: { left: {}, rear: {} } },
            add: [
              { at: [0.03, 3, 6.8, 10.45], wing: [5.1, 6.2, 'hip'] },
              { at: [3.9, 5.6, 6.8, 10.15], wing: 2.9 },
            ],
          },
        ],
        [
          'w172926425',
          'R',
          {
            edge: 5,
            depth: 6.78,
            rear: { eaves: 2.8, walls: { right: {}, rear: {} } },
            add: [
              { at: [2.9, 5.99, 6.8, 11.09], wing: [5.1, 6.2, 'hip'] },
              { at: [0, 1.8, 6.8, 9.9], wing: 2.9 },
            ],
          },
        ],
        // 2023: pale and pebbledash fronts behind open drives.
        [
          'w172791723',
          'L',
          {
            depth: 7,
            upper: 'render:#ded3b8',
            garden: 'open',
            drive: 'side',
            paving: 'tarmac',
            rear: { eaves: 2.3, ridge: 3.3, walls: { left: {}, rear: { lower: [[0.2, 1.5, 2]] } } },
            add: [{ at: [-0.08, 3.1, 7, 10.67], wing: [5.1, 6.2, 'hip'] }],
          },
        ],
        ['w172926446', 'R', { depth: 7, garden: 'open', drive: 'side', paving: 'tarmac' }],
        // The pink house. Its loft is built up to a gable, with a box behind.
        [
          'w172791753',
          'L',
          {
            depth: 7.45,
            roof: 'gable',
            loft: ['box', 'light'],
            upper: 'render:#c4877f',
            frame: '#4b392f',
            trim: '#d9d6cc',
            gutter: '#3a3836',
            bay: { apron: 'tile:#7f5145' },
            porch: 'lean',
            hood: 'plain:#4c4038',
            garden: 'wall',
            drive: 'side',
            rear: [
              [3.1, { eaves: 3.1, walls: { left: {} } }],
              [9, 2.5],
            ],
            add: [{ at: [0.05, 2.9, 7.45, 10.82], wing: [5.1, 6, 'hip'] }],
          },
        ],
        [
          'w172926448',
          'R',
          {
            depth: 7.45,
            upper: 'dash:#9a8057',
            gutter: '#3a3836',
            garden: 'hedge',
            drive: 'side',
            add: [{ at: [0, 5.92, 7.5, 11.1], wing: 3.4 }],
          },
        ],
        // Greenish cream with sage frames. The right-hand house has had white
        // windows since 2019. Its red fence stood there in 2014 and 2019.
        [
          'w172791718',
          'L',
          {
            depth: 7,
            upper: 'render:#dbd9bd',
            frame: '#929a85',
            garden: 'hedge',
            drive: 'side',
            rear: { eaves: 2.4, walls: { left: {}, rear: {} } },
            add: [
              { at: [0.07, 2.6, 7, 8.5], wing: [5.1, 6, 'hip'] },
              { at: [2.6, 5.75, 7, 9.9], wing: 2.8 },
              { at: [0.07, 2.6, 8.5, 9.9], wing: 2.7 },
            ],
          },
        ],
        [
          'w172926439',
          'R',
          {
            edge: 5,
            depth: 7,
            upper: 'render:#e4e0cb',
            garden: 'fence',
            drive: 'side',
            rear: { eaves: 3, walls: { right: {}, rear: {} } },
            add: [
              { at: [2.6, 5.88, 7, 11.54], wing: [5.1, 6.2, 'hip'] },
              { at: [0, 1.65, 7, 9.9], wing: 3 },
            ],
          },
        ],
        // Large hedges, 2014.
        [
          'w172791745',
          'L',
          {
            depth: 7.7,
            upper: 'render:#eeece4',
            bay: { apron: 'tile:#86534a', lights: 3 },
            garden: 'hedge',
            drive: 'side',
          },
        ],
        [
          'w172926422',
          'R',
          {
            depth: 7.7,
            upper: 'render:#e6dcb9',
            garden: 'hedge',
            drive: 'none',
            add: [{ at: [0.5, 3.3, 7.7, 10.6], wing: 2.8 }],
          },
        ],
      ],
    },

    // West end, north side, from the east. The fronts of the first eleven are the
    // type of the street. Of those only roofs, rooms behind and hedges are measured.
    {
      ...west,
      edge: 3,
      homes: [
        ['w172926424', 'R', { garden: 'open', drive: 'side', paving: 'concrete' }],
        ['w172791843', 'L', { garden: 'open', drive: 'full', paving: 'tarmac' }],
        [
          'w172926454',
          'R',
          {
            garden: 'hedge',
            drive: 'side',
            add: [
              { at: [3.6, 5.9, 7.2, 9.9], wing: upstairs },
              { at: [0.6, 3.6, 7.2, 9], wing: [2.2, 3, 'lean'] },
            ],
          },
        ],
        ['w172791811', 'L', { garden: 'hedge', drive: 'none' }],
        ['w172926451', 'R', { garden: 'wall', drive: 'side' }],
        [
          'w172791850',
          'L',
          {
            garden: 'wall',
            drive: 'side',
            paving: 'gravel',
            add: [
              { at: [0.1, 3.1, 7.2, 10], wing: upstairs },
              { at: [3.1, 5.6, 7.2, 10], wing: 2.8 },
            ],
          },
        ],
        // Rooms on both floors right across the left-hand house, with a flat roof.
        [
          'w172926431',
          'R',
          {
            edge: 5,
            garden: 'hedge',
            drive: 'none',
            // The outline leans over the neighbour by 0.25 m.
            main: [0, 6.43],
            side: false,
            add: [
              { at: [0.05, 3.3, 7.2, 11.1], wing: [5.1, 6.2, 'hip'] },
              { at: [3.3, 5.6, 7.2, 11.1], wing: 3 },
            ],
            fill: true,
          },
        ],
        [
          'w172791692',
          'L',
          {
            garden: 'hedge',
            drive: 'none',
            fill: true,
            add: [
              { at: [0.1, 5.2, 7.1, 9], wing: 5.2 },
              { at: [0.1, 5.2, 9, 11], wing: 2.8 },
            ],
          },
        ],
        [
          'w172926434',
          'R',
          {
            garden: 'wall',
            drive: 'side',
            add: [
              { at: [3, 5.8, 7.2, 9.7], wing: upstairs },
              { at: [0.05, 3, 7.2, 13], wing: 2.8 },
              { at: [3, 5.8, 9.7, 12], wing: 2.8 },
            ],
          },
        ],
        [
          'w172791747',
          'L',
          {
            garden: 'wall',
            drive: 'side',
            paving: 'block',
            add: [
              { at: [0.1, 3.2, 7.2, 10], wing: upstairs },
              { at: [0.1, 3.2, 10, 12], wing: 2.8 },
              { at: [3.2, 5.7, 7.2, 13], wing: 2.8 },
            ],
          },
        ],
        // Seen from close by in 2019: white fronts over red brick, dark red tiles on
        // the bay of the first, open fronts of concrete and of slabs.
        [
          'w172926428',
          'R',
          {
            upper: white,
            bay: { apron: tiles },
            garden: 'open',
            drive: 'full',
            paving: 'concrete',
            bins: true,
            add: [{ at: [3.8, 5.7, 7.2, 8.6], wing: [2, 2.7, 'lean'] }],
          },
        ],
        ['w172791733', 'L', { upper: white, bay: { at: 0.7 }, garden: 'open', drive: 'full', paving: 'flags' }],
        // Pale cream. The loft of the first is built up to a gable.
        [
          'w172926440',
          'R',
          {
            upper: cream,
            roof: 'gable',
            loft: ['box'],
            garden: 'beds',
            drive: 'side',
            paving: 'tarmac',
            screen: true,
            add: [
              { at: [3, 6, 7.2, 10.5], wing: [5.1, 6.2, 'hip'] },
              { at: [0.4, 3, 7.2, 12], wing: 3 },
              { at: [3, 6, 10.5, 12.2], wing: 3 },
            ],
          },
        ],
        [
          'w172791741',
          'L',
          {
            upper: cream,
            bay: { at: 0.69 },
            garden: 'beds',
            drive: 'side',
            add: [{ at: [0.2, 2.3, 7.2, 8.7], wing: [2, 2.7, 'lean'] }],
          },
        ],
      ],
    },

    // South side, from the west. Seen from the road the right-hand house of a
    // pair comes first. w172791760 completes the first pair.
    {
      type: 'baySemi',
      edge: 1,
      depth: 7.2,
      cover: 'plain:#5a4b3d',
      crest: '#745c48',
      upper: 'dash:#9d8863',
      tall: [1.5, 1.25],
      heads: [2.32, 4.88],
      bay: { at: 0.73, lights: 2 },
      homes: [
        ['w172791760', 'R', { drive: 'none', rear: 2.8, add: [{ at: [0.4, 5.2, 9.1, 12.5], wing: 2.8 }] }],
        [
          'w172922023',
          'L',
          {
            fences: gardenEnd([-1.2, 36.8], [6.6, 36.8]),
            rear: { eaves: 2.4, ridge: 3.5, walls: { left: {}, rear: { lower: [[0.3, 1.8, 3]] } } },
            add: [{ at: [0.05, 2.8, 7.2, 9.47], wing: [5.1, 6.1, 'hip'] }],
          },
        ],
        [
          'w172791851',
          'R',
          {
            fences: gardenEnd([-0.1, 35.8], [7.3, 35.9]),
            rear: { eaves: 2.7, ridge: 3.5, walls: { right: {}, rear: { lower: [[0.76, 1.5, 2]] } } },
            add: [{ at: [3, 6.03, 7.2, 9.1], wing: [5.1, 6.1, 'hip'] }],
          },
        ],
        [
          'w172922020',
          'L',
          {
            fences: gardenEnd([-2, 35.6], [6.2, 35.8]),
            upper: 'render:#e8e2cf',
            rear: { eaves: 2.6, ridge: 3.5, walls: { left: {}, rear: { lower: [[0.28, 1.6, 2]] } } },
            add: [{ at: [0, 2.8, 7.2, 9.1], wing: [5.1, 6.1, 'hip'] }],
          },
        ],
        [
          'w172791771',
          'R',
          {
            fences: gardenEnd([-0.2, 36.2], [8, 36.2]),
            edge: 3,
            depth: 7.6,
            upper: 'render:#eae7dc',
            rear: [
              [1.4, { eaves: 2.9, walls: { right: {} } }],
              [9, { eaves: 2.9, walls: { rear: { lower: [[0.5, 1.7, 2]] } } }],
            ],
            add: [
              { at: [3.1, 5.88, 7.6, 9.02], wing: [5.1, 6.1, 'hip'] },
              { at: [-0.2, 2.1, 7.6, 9.3], wing: [2.1, 3] },
            ],
          },
        ],
        ['w172922017', 'L', { fences: gardenEnd([-2.4, 36.3], [6.4, 36.2]), depth: 7.6, rear: 3 }],
        [
          'w172791788',
          'R',
          {
            fences: gardenEnd([0.3, 37.6], [8.2, 37.5]),
            depth: 7.8,
            add: [{ at: [0.2, 5, 7.75, 9.3], wing: [1.9, 2.6] }],
          },
        ],
        [
          'w172922012',
          'L',
          { fences: gardenEnd([-1.5, 37.6], [5.5, 37.6]), depth: 7.8, upper: 'render:#ebe8dd' },
        ],
        // Cream pair with a hedge between the drives, 2023. The left-hand loft
        // is built up to a gable.
        [
          'w172791846',
          'R',
          {
            fences: gardenEnd([-0.3, 37.2], [7.3, 37.4]),
            depth: 7.5,
            upper: 'render:#dccfa9',
            gutter: '#3a3836',
            garden: 'open',
            drive: 'front',
            paving: 'gravel',
          },
        ],
        [
          'w172922011',
          'L',
          {
            fences: gardenEnd([-3.1, 37.3], [2.8, 37.2], [5.6, 37.2]),
            depth: 7.5,
            roof: 'gable',
            loft: ['box', 'light'],
            upper: 'render:#e0d6b4',
            frame: '#a4aa98',
            gutter: '#3a3836',
            garden: 'hedge',
            drive: 'side',
            rear: { eaves: 2.3, ridge: 3.3, walls: { left: {}, rear: { lower: [[0.2, 1.3, 2]] } } },
            add: [{ at: [0.03, 3.2, 7.5, 10.78], wing: [5.1, 6, 'hip'] }],
          },
        ],
        // New orange-red tiles, 2019. The roof was still brown in 2009.
        [
          'w172791720',
          'R',
          {
            fences: gardenEnd([0, 37.7], [8.8, 37.2]),
            cover: 'plain:#955744',
            crest: '#9a5a48',
            upper: 'render:#e2dabd',
            garden: 'open',
            drive: 'front',
            rear: { eaves: 2.7, walls: { right: {}, rear: { lower: [[0.76, 1.6, 2]] } } },
            add: [{ at: [2.7, 5.81, 7.2, 10.3], wing: [5.1, 6.2, 'hip'] }],
          },
        ],
        [
          'w172922010',
          'L',
          {
            fences: tawny([-4.5, 38.4], [6.3, 37.7]),
            cover: 'plain:#955744',
            crest: '#9a5a48',
            upper: 'render:#e2dabd',
            bay: { apron: 'tile:#7b4e44' },
            garden: 'open',
            drive: 'front',
            rear: 2.7,
          },
        ],
        // Tiled brick porch at the side, 2009 and 2023.
        [
          'w172791782',
          'R',
          {
            fences: gardenEnd([0.1, 40], [10.3, 38]),
            bay: { apron: 'tile:#77493f' },
            gutter: '#3a3836',
            porch: 'lean',
            hood: 'plain:#5a4b3d',
            garden: 'open',
            drive: 'front',
            paving: 'block',
            rear: { eaves: 2.6, ridge: 3.7, walls: { right: {}, rear: { lower: [[0.76, 1.7, 2]] } } },
            add: [
              { at: [3.7, 5.88, 7.2, 10.06], wing: [5.1, 6, 'hip'] },
              // Brick side walls. Their tops stay inside the porch roof.
              {
                at: [4.17, 4.32, -0.55, 0],
                wing: { eaves: 2.55, ridge: 2.85, walls: { left: {}, right: {}, front: {} } },
              },
              {
                at: [5.39, 5.54, -0.55, 0],
                wing: { eaves: 2.55, ridge: 2.85, walls: { left: {}, right: {}, front: {} } },
              },
            ],
          },
        ],
        // The upper wall beside the bay is painted red, 2019.
        [
          'w172922007',
          'L',
          {
            fences: [...mossy([-0.7, 41.3], [6.5, 40]), ['hedge', [-0.6, 40.9], [6.4, 39.6], 2]],
            upper: 'render:#b06459',
            bay: { apron: 'tile:#6f453c' },
            gutter: '#3a3836',
            garden: 'hedge',
            drive: 'side',
            rear: { eaves: 2.3, ridge: 3.2, walls: { left: {}, rear: { lower: [[0.28, 1.9, 3]] } } },
            add: [{ at: [-0.05, 3, 7.2, 10.06], wing: [5.1, 6, 'hip'] }],
          },
        ],
      ],
    },

    // West end, south side, from the east. The first ten fronts are the type of
    // the street.
    {
      ...west,
      edge: 1,
      homes: [
        [
          'w172922024',
          'L',
          { garden: 'wall', drive: 'front', add: [{ at: [0.1, 6.1, 7.2, 9.4], wing: [2.3, 3.2, 'lean'] }] },
        ],
        [
          'w172791792',
          'R',
          { garden: 'hedge', drive: 'side', add: [{ at: [0, 4.9, 7.2, 9.4], wing: [2.3, 3.2, 'lean'] }] },
        ],
        ['w172922029', 'L', { garden: 'open', drive: 'front', paving: 'tarmac' }],
        [
          'w172791713',
          'R',
          {
            garden: 'hedge',
            drive: 'none',
            add: [
              { at: [2.3, 5.5, 7.2, 9.8], wing: upstairs },
              { at: [0, 2.3, 7.2, 9.6], wing: 3 },
            ],
          },
        ],
        // Two lofts built up to a gable, each with a box behind.
        [
          'w172922032',
          'L',
          {
            bay: { at: 0.75 },
            roof: 'gable',
            loft: ['box'],
            garden: 'open',
            drive: 'front',
            paving: 'block',
            add: [
              { at: [0.2, 6.4, 7.2, 8.4], wing: 2.8 },
              { at: [3.2, 6.4, 8.4, 11.6], wing: [2.1, 2.8, 'lean'] },
            ],
          },
        ],
        [
          'w172791808',
          'R',
          {
            garden: 'hedge',
            drive: 'none',
            add: [
              { at: [0, 4.8, 7.2, 8.4], wing: 2.8 },
              { at: [0, 2.6, 8.4, 11.6], wing: [2.1, 2.8, 'lean'] },
            ],
          },
        ],
        [
          'w172922034',
          'L',
          {
            bay: { at: 0.75 },
            roof: 'gable',
            loft: ['box'],
            garden: 'hedge',
            drive: 'side',
            depth: 6.67,
            add: [{ at: [0.2, 6.4, 6.67, 9.4], wing: [2.6, 3.5, 'lean'] }],
          },
        ],
        [
          'w172791757',
          'R',
          {
            depth: 6.67,
            bay: { at: 0.7 },
            garden: 'hedge',
            drive: 'none',
            add: [
              { at: [0.05, 2.6, 6.67, 9.4], wing: [2.6, 3.5, 'lean'] },
              { at: [2.6, 5.4, 6.67, 9.8], wing: upstairs },
              { at: [2.6, 5.4, 9.8, 12], wing: 3.2 },
            ],
          },
        ],
        [
          'w172922040',
          'L',
          {
            bay: { at: 0.77 },
            garden: 'hedge',
            drive: 'side',
            paving: 'gravel',
            add: [
              { at: [0.05, 2.9, 7.2, 10.2], wing: upstairs },
              { at: [2.9, 6.8, 7.2, 9.9], wing: 2.8 },
            ],
          },
        ],
        [
          'w172791810',
          'R',
          {
            bay: { at: 0.71 },
            garden: 'open',
            drive: 'front',
            paving: 'tarmac',
            add: [{ at: [1.7, 5.4, 7.2, 9.1], wing: upstairs }],
          },
        ],
        // From here on as in October 2025. White, with a pale glazed door and its side
        // light in a flat opening, two roof lights and a box behind the hip.
        [
          'w172922042',
          'L',
          {
            upper: white,
            loft: ['box', 'lights'],
            porch: 'none',
            doorStyle: 'half',
            sideLight: true,
            paint: '#b9b0a0',
            garden: 'hedge',
            drive: 'front',
            paving: 'tarmac',
            add: [
              { at: [0.8, 6.1, 7.2, 8.6], wing: 2.8 },
              { at: [2.4, 5.6, 8.6, 11.2], wing: 2.8 },
            ],
          },
        ],
        // Newer tiles, a tile-hung bay and an end wall painted white.
        [
          'w172791849',
          'R',
          {
            cover: 'plain:#877461',
            crest: '#877461',
            upper: 'render:#e6e1d3',
            sides: 'painted:#e6e1d3',
            bay: { at: 0.71, apron: tiles },
            loft: ['light'],
            paint: '#8d9092',
            garden: 'open',
            drive: 'front',
            paving: 'tarmac',
            bins: false,
            fences: [['fence', [0.2, -4.6], [3.1, -4.6], 0.75, '#5b4336']],
            add: [{ at: [3.2, 5.3, 7.2, 8.5], wing: [2, 2.6, 'lean'] }],
          },
        ],
        // A dark red boarded store fills most of the gap beside the first. The second
        // ends short of its outline.
        [
          'w172921999',
          'L',
          {
            upper: 'render:#e9e6dc',
            bay: { at: 0.78, apron: 'tile:#7b5548' },
            garden: 'open',
            drive: 'front',
            paving: 'concrete',
            add: [
              { at: [0, 7.3, 7.2, 10.7], wing: [5.1, 6.8, 'hip'] },
              {
                at: [-1.7, 0, 0.15, 3.6],
                wing: {
                  eaves: 2.1,
                  ridge: 2.6,
                  roof: 'lean',
                  wall: 'board:#7a3a30',
                  cover: 'felt',
                  garage: true,
                  paint: '#7a3a30',
                },
              },
            ],
          },
        ],
        [
          'w172791695',
          'R',
          {
            stretch: [0, -1.3],
            upper: 'render:#e3dcb8',
            bay: { at: 0.71 },
            garden: 'hedge',
            drive: 'none',
            add: [{ at: [0, 5.5, 7.2, 10.5], wing: [5.1, 6.5, 'hip'] }],
          },
        ],
        // The broad corner pair. In the survey and in the rear view of 2019 the chimney
        // and the last brown window frames stand 2.7 m east of the mapped party wall, so
        // that strip of the first outline belongs to the second house, with its bay.
        // The first is cream, with a tiled lean-to over the side door. The second keeps
        // its dash and dark brown frames.
        [
          'w172922001',
          'LR',
          {
            at: [6],
            garden: 'picket',
            paving: 'tarmac',
            each: {
              0: {
                upper: 'render:#e9e4d0',
                drive: 'front',
                walls: { left: { door: 0.75, upper: [[0.4, 0.6, 1]] } },
                add: [
                  { at: [0.6, 5.9, 7.2, 9.2], wing: [2.3, 3.2, 'lean'] },
                  {
                    at: [-1.2, 0, 0.5, 3.2],
                    wing: { eaves: 2.2, ridge: 2.9, roof: 'lean', open: 2.1, trim: '#eceae4' },
                  },
                ],
              },
              1: {
                upper: 'dash:#8f8069',
                frame: '#45362d',
                porch: 'none',
                doorStyle: 'none',
                stack: 'none',
                quoins: false,
                garden: 'hedge',
                lower: [],
                upperWindows: [],
                bay: false,
                drive: 'none',
                walls: { rear: { lower: [], upper: [[0.4, 1.35, 2]] } },
                // The kit draws no canted bay on a strip as narrow as this.
                add: [
                  {
                    at: [0.2, 2.5, -0.6, 0],
                    wing: {
                      eaves: 5.02,
                      wall: 'dash:#8f8069',
                      walls: {
                        front: { lower: [[0.5, 1.9, 2, 2.32, 1.5]], upper: [[0.5, 1.9, 2, 4.85, 1.25]] },
                        left: {},
                        right: {},
                      },
                    },
                  },
                  {
                    at: [0.05, 2.7, 7.2, 8.8],
                    wing: { eaves: 2.7, paint: '#8c3b30', walls: { rear: { door: 0.5 } } },
                  },
                ],
              },
            },
          },
        ],
        [
          'w172791766',
          'R',
          {
            upper: 'dash:#8f8069',
            frame: '#45362d',
            bay: false,
            stack: 'none',
            lower: [[0.6, 1.5, 2]],
            upperWindows: [
              [0.14, 0.95, 1],
              [0.6, 1.4, 2],
            ],
            garden: 'hedge',
            drive: 'none',
            walls: {
              rear: {
                lower: [],
                upper: [
                  [0.27, 1.25, 2],
                  [0.47, 0.6, 1],
                  [0.75, 1.05, 2],
                ],
              },
            },
            add: [
              { at: [0, 7.3, 7.2, 8.8], wing: { eaves: 2.7, walls: { rear: { lower: [[0.8, 0.7, 1]] } } } },
              {
                at: [3.4, 6, 10, 12.8],
                wing: { eaves: 2, ridge: 2.5, wall: 'board:#7d7263', cover: 'felt' },
              },
            ],
            // The real boards stand 2 to 3 m further out, where the map has the road.
            fences: [['fence', [5.9, 8.9], [9.75, 21.5], 1.8, '#8d8373']],
          },
        ],
      ],
    },

    // Two pairs with wings, 2017, 2019 and 2023. Pale brick over red, red
    // corners, no bays. The windows look narrow in the photographs because
    // they are seen along the wall: about 1.5 m measured from the 2019 one.
    {
      type: 'wingPair',
      depth: 11.15,
      ridgeAt: 6.9,
      cover: 'plain:#5a4b3d',
      crest: '#745c48',
      gutter: '#3a3836',
      stackWall: 'gault:#8d7755',
      homes: [
        [
          'w172791823',
          'L',
          { fences: mossy([0.1, 40.6], [7, 39.5]), edge: [1, 3], garden: 'hedge', drive: 'side' },
        ],
        [
          'w172922003',
          'R',
          {
            fences: [...mossy([-1.2, 41.4], [1.2, 41.3], [6.1, 40.6]), ['hedge', [-1.2, 41], [6, 40.2], 2]],
            edge: [1, 3],
            garden: 'hedge',
            drive: 'side',
          },
        ],
        // The survey shows no stack on this pair.
        [
          'w172791802',
          'L',
          {
            fences: gardenEnd([-0.4, 41.9], [0.9, 41.7], [7.8, 41.4]),
            edge: [1, 3],
            garden: 'wall',
            drive: 'side',
            stack: 'none',
          },
        ],
        [
          'w172922002',
          'R',
          {
            fences: gardenEnd([-1.7, 43.3], [7.2, 41.9]),
            edge: [1, 3],
            garden: 'wall',
            drive: 'side',
            stack: 'none',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
