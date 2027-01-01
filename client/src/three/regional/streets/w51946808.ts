import type { StreetStudy } from '../streetStudies'
import { broad, chalk, corner, inset, pair, paving, projecting, red, store, terrace } from '../whitehillRoad'

// 43 and 45 share a roof across the split in Whitehill Road.
// The glazed porch, planted bed inside brick piers and side drive
// at 45 are clearer than the approach on the far side of the road.
// https://www.rightmove.co.uk/house-prices/details/c6430a8e-93c3-4f99-9a45-221dd03aa1a4
export default {
  surface: 'asphalt:#96918c',
  tarmac: true,
  footway: 3.15,
  verges: [
    [0, -1, 6.05, 7.43],
    [0, -1, 12.45, 14.54],
    [0, 1, 6.06, 9.32],
    [0, 1, 13.45, 17.79],
    [1, -1, 1.6, 5.11],
  ],
  posts: [[0, 1, 19.2, 'lamp']],
  homes: [
    {
      ...broad,
      edge: 3,
      homes: [
        [
          'w430080400',
          'L',
          {
            door: 4.16,
            garden: 'open',
            glazing: 'top',
            stack: 'door',
            porch: 'glazed',
            porchBase: red,
            paint: chalk,
            drive: 'side',
            paving: 'block',
            screen: false,
            lower: [
              [0.145, 1.81, 3],
              [0.805, 1.69, 2],
            ],
            upperWindows: [
              [0.175, 1.18, 2],
              [0.374, 0.91, 2],
              [0.813, 1.43, 2],
            ],
            add: store(12.54, 14.91, 0.4),
          },
        ],
      ],
    },
    {
      ...pair,
      edge: 3,
      homes: [
        ['w168711300', 'L', { garden: 'picket', drive: 'side' }],
        ['w430080412', 'R', { garden: 'beds', outrigger: { one: 2.13, lowRoof: 'flat' } }],
        ['w168711276', 'L', { ...corner(8.56, [8.25, 10.57]), garden: 'privet', drive: 'none' }],
        ['w430080001', 'R', { ...corner(8.422, [8.25, 10.57]), garden: 'wall', drive: 'none' }],
      ],
    },
    // The listing associated with 70 shows a house at the right end.
    // The address in the map is one position in from that end. Use the
    // gravel, pickets, shared hood and white casements as row evidence.
    // https://www.rightmove.co.uk/house-prices/details/c3402317-5fae-46b2-b95a-58849c7cec95
    {
      ...terrace,
      edge: 1,
      homes: [
        ['w430080515', 'R', { garden: 'wall', drive: 'front', paint: '#345050' }],
        ['w430080512', 'L', { garden: 'wall', drive: 'front', paint: '#43483a' }],
        [
          'w430080501',
          'R',
          {
            garden: 'picket',
            drive: 'none',
            paving: 'gravel',
            lower: [],
            bay: { shape: 'square', base: red, at: 0.63, wide: 2.27, out: 0.4, top: 'hood' },
            paint: '#714932',
            outrigger: { one: 4.45, low: 2.95, lowRoof: 'flat' },
          },
        ],
        [
          'w168717298',
          'L',
          { garden: 'picket', drive: 'none', paint: chalk, glazing: 'plain', pipes: 'corner' },
        ],
      ],
    },
    {
      ...projecting,
      edge: 1,
      homes: [
        [
          'w168717300',
          'L',
          {
            ...paving,
            walls: {
              left: {
                door: 0.61,
                upper: [
                  [0.41, 0.8, 1],
                  [0.72, 0.7, 1],
                ],
              },
            },
            screen: false,
          },
        ],
      ],
    },
    {
      ...inset,
      edge: 1,
      homes: [
        ['w430080525', 'L', { door: 3.16, porch: 'lean', paint: '#844131', garden: 'wall', drive: 'side' }],
      ],
    },
    // Set back behind the lawn. Keep the front path by the homes, as
    // well as the public footway at the edge of the carriageway.
    {
      ...pair,
      edge: 1,
      plot: 2.74,
      homes: [
        ['w168717315', 'R', { drive: 'none', garden: 'wall' }],
        ['w430080553', 'L', { drive: 'none', garden: 'open', add: store(-2.58, 0, 0.04) }],
      ],
    },
    // 84–90, photographed from the green in two different listings.
    // Centre box windows frame a gate. Keep the pair of hoods and the
    // wall with pierced brick panels in front of the brown door.
    // https://www.rightmove.co.uk/house-prices/details/bf158bec-c6ac-4c9b-aa8f-03267f8730ef
    // https://www.rightmove.co.uk/house-prices/details/5e5e4245-a9f0-4cfe-8447-55ffd58a0ebd
    {
      ...terrace,
      edge: 1,
      plot: 2.47,
      glazing: 'top',
      porchFoot: 'posts',
      cover: 'concrete:#82725e',
      homes: [
        ['w430080569', 'R', { garden: 'open', drive: 'full', paving: 'gravel', paint: '#435647' }],
        [
          'w430080560',
          'L',
          {
            garden: 'picket',
            pickets: '#816e55',
            lower: [],
            bay: { shape: 'square', base: red, at: 0.57, wide: 2.26, out: 0.43, top: 'hood' },
            paint: '#56473a',
            outrigger: { one: 3.02, low: 2.95, lowRoof: 'flat' },
          },
        ],
        [
          'w430080557',
          'R',
          {
            garden: 'open',
            paint: chalk,
            lower: [],
            bay: { shape: 'square', base: red, at: 0.56, wide: 2.25, out: 0.46, top: 'hood' },
            outrigger: { one: 3.23, low: 2.91, lowRoof: 'flat' },
          },
        ],
        [
          'w168717318',
          'L',
          {
            garden: 'open',
            paint: '#42332f',
            pipe: '#443329',
            lower: [[0.623, 2.06, 3]],
            upperWindows: [
              [0.16, 1, 2],
              [0.625, 2.06, 3],
            ],
            add: store(6.73, 9.16, 0.09, false),
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
