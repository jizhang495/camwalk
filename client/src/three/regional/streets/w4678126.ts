import type { StreetStudy } from '../streetStudies'
import { dormers, longBack, townRow } from '../matthewsRow'
import { broadHouse, southHouse, southNarrow } from '../matthewsSouth'

// St Matthew's Gardens, the entrance from York Street and the southern half of
// the town houses: 129 to 153, 90 to 96, 106 to 110, 138 to 142, 152 to 158, 169
// to 175, 203 to 209 and 223 to 233. The northern half and the loop road are in
// w884149320, the flats and the hipped end houses are models of their own.
//
// Seen in photographs:
// - 139 to 143: https://www.rightmove.co.uk/properties/144719444 (February 2024)
// - 145 to 151 and their backs: https://www.rightmove.co.uk/properties/168168293 (February 2026)
// - 90 to 96 from both sides: https://www.rightmove.co.uk/properties/163143530 (June 2025)
// - 209 and 207 from the west: https://www.geograph.org.uk/photo/8287697 (April 2026)
// - backs towards the southern court: https://www.geograph.org.uk/photo/8287746 (April 2026)
//
// Heights follow the Environment Agency survey flown on 11 December 2019, taken
// over the pavement: ridge 9.3 m, front wall 6.5 m. Its bare ground lies in the
// sunk yards here, two metres too low. The back gardens follow the Ordnance
// Survey extract in the first listing.
//
// No photograph shows the fronts of 106 to 110, 138 to 142, 152 to 158, 169 to
// 175 and 223 to 233. Store and sash follow the symmetry of the photographed
// rows there, and front doors not named above are estimates.
//
// w884149339 is 138. The map says 137, which is the number of w884149390.
export default {
  footway: 2,
  // Columns by the footways, placed from https://www.geograph.org.uk/photo/4352984 (February 2015)
  // and https://www.geograph.org.uk/photo/4025583 (April 2014).
  posts: [
    [0, -1, 10, 'lamp'],
    [0, 1, 28, 'lamp'],
  ],
  homes: [
    // 129 to 153 on the east side. 151 and 153 have no lower ground floor.
    {
      ...townRow,
      ...longBack,
      edge: 3,
      dormers: dormers(true),
      yard: { deep: 6.2, kind: 'fence' },
      homes: [
        southHouse('w884149394', 'R', 4.96, { deep: 0.8 }),
        southHouse('w884149393', 'R', 5.09, { deep: 0.8 }),
        southHouse('w884149392', 'R', 4.96, { deep: 0.8 }),
        southHouse('w884149391', 'R', 5, { deep: 0.8 }),
        southHouse('w884149390', 'R', 5.06, { deep: 0.8 }),
        southHouse('w884149389', 'R', 4.96, { deep: 0.8, door: '#2a2d33' }),
        southHouse('w884149388', 'R', 5, { deep: 0.8, door: '#1f2123' }),
        southHouse('w884149387', 'R', 5.06, { deep: 0.8, door: '#232f5e' }),
        southHouse('w884149386', 'R', 5, { deep: 0.8, door: '#26325f' }),
        southHouse('w884149385', 'R', 4.96, { deep: 0.8, door: '#2c7672' }),
        southHouse('w884149384', 'R', 4.96, { deep: 0.8, door: '#223070' }),
        southHouse('w884149383', 'R', 5.09, {
          door: '#1f2123',
          store: '#4a4b4d',
          level: true,
          planted: true,
          change: { dormers: dormers(false) },
        }),
        southHouse('w884149382', 'R', 4.96, {
          level: true,
          planted: true,
          change: { dormers: dormers(false) },
        }),
      ],
    },
    // 90 to 96, with their gardens on the southern court.
    {
      ...townRow,
      ...longBack,
      edge: 1,
      dormers: dormers(false),
      homes: [
        southHouse('w884149330', 'L', 4.96, { door: '#26282a', plot: { deep: 6.2 } }),
        southHouse('w884149331', 'L', 5.06, { door: '#2f6f96', plot: { deep: 6.2 } }),
        southHouse('w884149332', 'L', 4.96, { door: '#83a08f', plot: { deep: 6.2 } }),
        southHouse('w884149333', 'L', 5.09, { plot: { deep: 6.2, last: true } }),
      ],
    },
    // 106 to 110 on the paved walk south of the lawn.
    {
      ...townRow,
      ...longBack,
      road: 'w884149319',
      footway: 0.85,
      edge: 2,
      dormers: dormers(false),
      homes: [
        southHouse('w884149335', 'L', 4.96, { plot: { deep: 6.6, from: 2 } }),
        southHouse('w884149336', 'L', 4.87, { plot: { deep: 8.3 } }),
        southNarrow('w884149337', 'L', 3.89, { deep: 8.3, last: true }),
      ],
    },
    // 138 to 142.
    {
      ...townRow,
      ...longBack,
      road: 'w884149319',
      footway: 0.85,
      edge: 2,
      dormers: dormers(false),
      homes: [
        southNarrow('w884149339', 'R', 3.48, { deep: 8.3 }),
        southHouse('w884149340', 'R', 4.87, { plot: { deep: 8.3 } }),
        southHouse('w884149341', 'R', 4.74, { plot: { deep: 6.6, to: 2.8, last: true } }),
      ],
    },
    // 152 to 158, the mirror image of 90 to 96.
    {
      ...townRow,
      ...longBack,
      edge: 3,
      dormers: dormers(false),
      homes: [
        southHouse('w884149346', 'R', 4.96, { plot: { deep: 6.2 } }),
        southHouse('w884149345', 'R', 5, { plot: { deep: 6.2 } }),
        southHouse('w884149344', 'R', 5.06, { plot: { deep: 6.2 } }),
        southHouse('w884149343', 'R', 4.96, { plot: { deep: 6.2, last: true } }),
      ],
    },
    // 169 to 175. 169 has no lower ground floor.
    {
      ...townRow,
      ...longBack,
      edge: 2,
      dormers: dormers(false),
      yard: { deep: 5.5, kind: 'fence' },
      homes: [
        southHouse('w884149377', 'L', 5.09, { level: true }),
        southHouse('w884149376', 'L', 5),
        southHouse('w884149378', 'L', 5.09),
        southHouse('w884149379', 'L', 5.09),
      ],
    },
    // 203 to 209. 207 has pale blue sills, store and railings' gate. 209 has no lower ground floor.
    {
      ...townRow,
      ...longBack,
      edge: 2,
      dormers: dormers(false),
      yard: { deep: 5.5, kind: 'fence' },
      homes: [
        southHouse('w884149373', 'R', 4.96),
        southHouse('w884149380', 'R', 5.09),
        southHouse('w884149372', 'R', 5.09, {
          door: '#1b3038',
          store: '#8fb2c8',
          change: { sill: '#7fa6c2' },
        }),
        southHouse('w884149374', 'R', 5.09, { door: '#24382c', level: true }),
      ],
    },
    // 223 to 233, seven metres wide. The ridge stands in the middle and both slopes break.
    {
      ...townRow,
      edge: 1,
      ridge: 9.35,
      depth: 5.3,
      crown: 2.65,
      yard: { deep: 5.5, kind: 'fence' },
      homes: [
        broadHouse('w884149369', 7.4, { level: true }),
        broadHouse('w884149368', 6.99, { level: true }),
        broadHouse('w884149367', 7.27),
        broadHouse('w884149366', 6.67),
        broadHouse('w884149365', 7.18),
        broadHouse('w884149364', 6.89),
      ],
    },
    // Substation York Street No. 1 behind the gap between 155 and 157. Its doors are an estimate.
    {
      type: 'garage',
      edge: 3,
      eaves: 2.3,
      ridge: 3.7,
      roof: 'gable',
      wall: 'brick:#8b6552',
      cover: 'concrete:#5a4b43',
      trim: '#5a4434',
      gutter: '#4a3a2f',
      paint: '#3f5a48',
      doorStyle: 'none',
      lower: [[0.5, 1.6, 0]],
      homes: [['w936814443', 'C']],
    },
  ],
} satisfies StreetStudy
