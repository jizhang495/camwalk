import type { Vec2 } from './index'

// On Sidgwick Avenue several of the imported tree points fall in
// the traffic lane. Keep the along-street spacing and the original seed,
// estimating stem positions on the verge beyond the 1.88 m footways.
// Each row is the source X and Z, optionally followed by the stem Z and the stem X.
const positions: [number, number, number?, number?][] = [
  // w3997769 between the college buildings. The planes stand at the kerb here, with the pavement
  // between them and the wall of the library, https://www.geograph.org.uk/photo/5525372 (2017).
  // The kerb follows residentialKerbs.ts.
  [-736.8, 400.2, 400.35],
  [-717.2, 400.2, 400.47],
  [-697.5, 400.3, 400.5],
  [-677.7, 400.6, 401.05],
  [-664, 400.8, 401.62],
  [-647, 400.8, 401.99],
  [-630.5, 401.3, 402.31],
  [-603.8, 401.8, 402.37],
  // w3997769, then w1590428804, west to east
  [-601, 393.6],
  [-593.9, 402.1, 405.8],
  [-575.3, 401.5, 405.97],
  [-557.6, 401.7, 406.07],
  [-548.8, 394.8],
  [-539.1, 403.6, 405.8],
  [-529.8, 394.3],
  [-521.6, 402.2, 405.41],
  [-512.7, 393.6],
  [-506.2, 402.4, 405.07],
  [-497, 393.3],
  [-485.8, 403.8, 404.61],
  [-477.5, 394, 393.22],
  [-468.8, 403.2, 404.23],
  [-461.7, 392.4],
  [-452.5, 402.4, 403.69],
  [-442.2, 393.5, 392.09],
  [-433.3, 402.5, 402.95],
  [-424.8, 393, 391.42],
  [-415.8, 401.4, 402.28],
  [-400, 401.4, 401.67],
  // w134757107, in the pedestrian paving on Burleigh Street
  [1050, -217.3],
  [1077, -196.7],
  // w4040907. The mapped points fall in the traffic lane of Perne Road. The
  // stems are estimated on the verge behind its west footway.
  [2450.2, 1661.9, 1661.1, 2446.2],
  [2454.1, 1644, 1643.1, 2449.6],
  // Mill Road at Romsey Mill Centre. The mapped point falls on the steps of the entrance w132852503.
  // The stem is estimated at the edge of its forecourt.
  [2111.3, 754.4, 754.3, 2109.2],
  // w3959599. Likewise at the north end of Vinery Road, behind the east footway.
  [2432, 138.3, 139.75, 2434.1],
  // w3128389. Planes of Sturton Street, behind the bollards of the park.
  // See places/plans/sturtonNorth.ts.
  [1505.5, -248.1, -250.22, 1506.51],
  [1480.8, -299.1, -301.06, 1484.59],
  [1476.4, -311, -310.39, 1481.01],
  [1473.9, -318.5, -319.14, 1477.55],
  // w1558096022. Planes along the raised walk of Maids' Causeway. The mapped points stand in the
  // middle of it. The stems are estimated beside its rails, on the outer side where the bank has room.
  [702.8, -413.8, -414.65],
  [716.6, -414.9, -415.65],
  [728.2, -415.8, -417.6],
  [742.5, -416.3, -418.7],
  [765.5, -419.2, -420.5],
  [780.5, -420.8, -421.6],
]

const key = (x: number, z: number) => Math.round(x * 10) * 131072 + Math.round(z * 10)
export const streetTrees = new Map<number, Vec2>(
  positions.map(([x, z, stem, across]) => [key(x, z), [across ?? x, stem ?? z]])
)
export function streetTree(x: number, z: number) {
  return streetTrees.get(key(x, z))
}
