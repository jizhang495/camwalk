import type { Feature, Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'
import { before } from './sturtonCornersPlan'

// Walls of the corner buildings of Thoday Street that leave their mapped outlines: the low
// end of The Empress and its yard fence, the cut corner of 191 Mill Road, and the flats at
// 4A to 4C, whose long range the map leaves out. The models in blocks/ draw the same lines.

type Front = readonly [Vec2, Vec2]
/** Fronts from left to right as seen from the street. */
export const empressFront: Front = [
  [2033.4, 534.2],
  [2028.6, 546.4],
]
export const flatsFront: Front = [
  [1963.4, 709.1],
  [1955.4, 728.7],
]

/** Metres along the front to Thoday Street and out from it. */
export const empress = {
  /** Front to St Philip's Road, north wall of the range behind it, and its far end. */
  south: 14.25,
  north: 6.9,
  end: -8.92,
  /** The low room with the curved top beside it. */
  low: { x: 10, z: -10.92 },
  /** Back of the range on Thoday Street and of the room behind it. */
  rear: -6.7,
  room: -8.3,
  /** Boards of the yard, behind the pavement that the map has beside the street, and across the yard. */
  fence: [
    [11.3, -10.92],
    [11.3, -20.4],
    [5, -20.4],
  ] as Vec2[],
}
const pub = (x: number, z: number) => before(empressFront, [x, z])

/** Telegraph pole at the kerb before the pipe between 72 and 74. */
export const pole = pub(6.5, 1.28)

/** The long range on Thoday Street, and the wing of 191 that joins it. */
export const flats = { end: 16.3, deep: 7.3, wing: 5.9 }
const flat = (x: number, z: number) => before(flatsFront, [x, z])

/** Distance of the cut of 191 from the corner, on Thoday Street and on Mill Road. */
export const cut = { thoday: 0.9, mill: 0.75 }

export const thodayRings: [string, Vec2[]][] = [
  [
    'w133626688',
    [
      [2029, 547.8],
      pub(empress.south, empress.end),
      pub(empress.south, empress.low.z),
      pub(empress.low.x, empress.low.z),
      pub(empress.low.x, empress.end),
      pub(empress.north, empress.end),
      pub(empress.north, empress.room),
      [2040.2, 539.6],
      [2043, 540.7],
      [2044, 538.3],
      ...empressFront,
    ],
  ],
  [
    'w129700122',
    [
      [1963.7, 741],
      [1968.2, 729.4],
      [1962.4, 727.1],
      [1961, 730.8],
      [1955.4, 728.7],
      before(
        [
          [1952.4, 736.6],
          [1955.4, 728.7],
        ],
        [cut.thoday, 0]
      ),
      before(
        [
          [1952.4, 736.6],
          [1963.7, 741],
        ],
        [cut.mill, 0]
      ),
    ],
  ],
  [
    'w133631864',
    [
      [1972.5, 718.3],
      [1970.2, 724.4],
      [1975.7, 726.5],
      [1980, 715.4],
      ...flatsFront,
      [1961, 730.8],
      [1962.4, 727.1],
      flat(flats.end, -flats.wing),
      flat(flats.end, -flats.deep),
      flat(5.2, -flats.deep),
    ],
  ],
]

/** Cycle hoops with bicycles for sale before 195 Mill Road, in metres along its front and out from it. */
export const hoops: Vec2[] = [
  [-1.6, 2.6],
  [0.4, 2.6],
  [2.4, 2.6],
]
/** Printed pillars beside them, as in the picture of 31 August 2021. Their places are estimates. */
export const pillars: { at: Vec2; wide: number; high: number; tint: string; text: string[] }[] = [
  { at: [-2.55, 2.75], wide: 0.36, high: 1.1, tint: '#b8243a', text: ['OPEN', 'NOW'] },
  { at: [3.4, 2.75], wide: 0.36, high: 1.1, tint: '#4e9a3d', text: ['SAME DAY', 'REPAIRS'] },
  { at: [4.35, 2.75], wide: 0.36, high: 1.1, tint: '#2f8fc4', text: ['EXPERT', 'ADVICE'] },
]
export const millFront: Front = [
  [1963.7, 741],
  [1970.4, 743.2],
]

export const thodayCornerEdges: (Feature & { height: number })[] = [
  ...empress.fence.slice(1).map((to, i) => ({
    ...boundarySpan(pub(...empress.fence[i]), pub(...to), 0.08),
    id: `thoday-yard-${i}`,
    height: 1.8,
  })),
  {
    ...boundarySpan([pole[0] - 0.12, pole[1]], [pole[0] + 0.12, pole[1]], 'square'),
    id: 'thoday-pole',
    height: 3,
  },
  ...hoops.map(([x, z], i) => ({
    // A hoop with a bicycle on either side.
    ...boundarySpan(before(millFront, [x, z - 0.86]), before(millFront, [x, z + 0.86]), 1.06),
    id: `thoday-hoop-${i}`,
    height: 1,
  })),
  ...pillars.map(({ at: [x, z], wide, high }, i) => ({
    ...boundarySpan(before(millFront, [x - wide / 2, z]), before(millFront, [x + wide / 2, z]), 'square'),
    id: `thoday-pillar-${i}`,
    height: high,
  })),
]
