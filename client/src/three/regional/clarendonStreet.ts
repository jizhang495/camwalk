import type { Vec2 } from '../../geo'
import { behind, edge, ruler, type Offsets, type Pavement } from './laidStreet'

// Clarendon Street between its real fronts, from Jesus Terrace to Parker Street. The map
// draws it 6 m wide with its line close to the east side, so that the usual pavement ends
// inside the railings of 6 to 19. Here the road keeps the width of the photographs:
//   https://www.geograph.org.uk/photo/1182410 (17 February 2009), railings, pavement and cars
//   https://www.geograph.org.uk/photo/5365240 (21 April 2017), at the public house
//   https://www.geograph.org.uk/photo/8450292 (2026), corner of Earl Street
// The west kerb keeps the mapped line, because the side streets are laid out to meet it.
// Widths are estimates within about 0.3 m. Figures only, no drawing.
export const clarendon = ruler([
  [757.4, -178.4],
  [747.1, -161.4],
  [703, -77.8],
  [671.4, -19.6],
  [671.9, -13.9],
])
/** Metres from the north end to the bend, where the other plans of this line begin. */
const bend = Math.hypot(10.3, 17)
export const kerbs = {
  west: [
    [0, 3],
    [200, 3],
  ],
  east: [
    [0, -3],
    [17, -3],
    [27, -2.35],
    [33, -2],
    [90, -2.1],
    [106, -2.2],
    [118, -2.6],
    [130, -3],
    [200, -3],
  ],
} satisfies Record<string, Offsets>
const { west, east } = kerbs
/** Fronts and railings behind the pavements, just inside their faces. */
const back = {
  east: [
    [0, -4.7],
    [30.2, -4.7],
    [30.3, -4.35],
    [80, -4.5],
    [108, -4.65],
    [136, -5],
    [138.6, -5.1],
    [138.7, -5.6],
    [145.2, -5.6],
    [145.3, -5.8],
    // The garden wall of 38 Parkside leads back to the usual line.
    [150.4, -5.8],
    [154, -5.2],
    [158, -4.7],
    [200, -4.7],
  ],
  west: [
    [0, 4.7],
    [26, 5.55],
    [36, 5.5],
    [50.5, 5.45],
    [65, 5.4],
    [109, 5.1],
    [120, 5.1],
    [155, 5.25],
    [157.5, 5.5],
    [165.8, 5.5],
    [166.4, 6.85],
    [175, 6.65],
    [200, 6.65],
  ],
} satisfies Record<string, Offsets>
const long = clarendon.long,
  along = clarendon.yaw(60),
  east0 = (from: number, to: number) => edge(clarendon, east, from, to),
  west0 = (from: number, to: number) => edge(clarendon, west, from, to)
const own = (s: number, right: number) => clarendon.at(bend + s, right)
/** Corners of 27, of the vet, of 34 and of the public house, as [start, end] of each pavement. */
const cut: [Vec2[], Vec2[]][] = [
  [[own(30.6, 4.6), [727.2, -133.9]], []],
  [
    [own(89.4, 4.6), [686.2, -86.3]],
    [
      [721.4, -124.7],
      own(45.4, 4.5),
    ],
  ],
  [
    [own(154.4, 4.6)],
    [
      [695.8, -75.2],
      own(101.4, 4.6),
    ],
  ],
]
/** Pavements between the corners that the side streets draw. */
export const pavements: Pavement[] = [
  {
    kerb: east0(0, long),
    back: edge(clarendon, back.east, 0, long),
    yaw: along,
    // The footpath to Orchard Court and the two garages.
    drops: [bend + 0.6, 142].map((s) => behind(clarendon, east, s, 0)),
  },
  { kerb: west0(13, 0), back: [clarendon.at(13, 4.9), clarendon.at(0, 4.7)], yaw: along },
  ...[
    [bend + 30.6, bend + 7],
    [bend + 89.4, bend + 45.4],
    [bend + 154.4, bend + 101.4],
  ].map(([to, from], i) => ({
    kerb: west0(to, from),
    // Round the corner of each house, up to the pavements of the side streets.
    back: [...cut[i][0], ...edge(clarendon, back.west, to, from), ...cut[i][1]],
    yaw: along,
  })),
]
/** The tar reaches a little under the west kerb, so that no gap shows at the side streets. */
export const road: Vec2[] = [...edge(clarendon, west, 0, long, 0.05), ...east0(long, 0)]
export const lines = { bend, back }
