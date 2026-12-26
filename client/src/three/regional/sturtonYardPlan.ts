import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plan of the former builders' yard behind 11 to 21 Sturton Street. U runs
// along the north range from its outer corner towards the street, V runs south
// from there. The measured floor plans in the availability sheet of the letting
// agents give the walls and openings, the map gives the place:
// https://assets.savills.com/properties/GB0405L193320/e13d4da6dc22c20c12b0b13c88cf9528-the-courtyard-sturton-street-availability-sheet.pdf
export const corner: Vec2 = [1533.1, 241.7]
export const turn = Math.atan2(-0.12403, 0.99228)
export const yard = frameAt(corner, turn)
/** Height of the ground floors, the same for every building of the yard. */
export const floor = 8.62

/** The flat white block and its link between the north range and No. 21. Neither is on the map. */
export const block = { west: 31.3, east: 37.42, north: 5.05, south: 12.3, top: 2.87 }
export const link = { west: 34.62, east: 39.55, north: 3.2, south: 5.05, top: 2.8 }
/** Wall across the inner corner of the two ranges. */
export const chamfer: [Vec2, Vec2] = [
  [5.5, 6.6],
  [6.75, 5.05],
]
/** Outside stair along the north range, with its landing at the west end. */
export const stair = { west: 6.7, landing: 7.95, east: 11.1, north: 5.05, south: 5.98, top: 3.15 }
/** Bin stores behind boarded fences beside the two small wings. */
export const stores: { u: Vec2; v: Vec2 }[] = [
  { u: [9.3, 12.35], v: [8.35, 10.12] },
  { u: [9.3, 12.35], v: [20.57, 22.8] },
]
/** Lean-to of No. 19 and the bin store beside it. */
export const annexe = { west: 37.56, east: 41.4, north: 17.1, south: 18.4 }
export const bins = { west: 41.4, east: 45.95, north: 17.15, south: 18.6 }
export const pole: Vec2 = [43.2, 17.75]

/** Gate to the street: two piers, a short wall to No. 19 and two leaves folded inwards. */
export const piers: Vec2[] = [
  [46.05, 18.72],
  [45.65, 23.42],
]
export const gateWall: [Vec2, Vec2] = [
  [46.15, 17.2],
  [46.07, 18.45],
]
export const leaves: [Vec2, Vec2][] = [
  [
    [45.85, 19],
    [43.6, 19.05],
  ],
  [
    [45.4, 23.15],
    [43.1, 23.1],
  ],
]

export const hoops = Array.from({ length: 10 }, (_, i) => 25.55 + i * 0.815)
export const hoopSpan: Vec2 = [17.45, 18.3]
/** Hoops with a bicycle, and the place of its middle beside the tube. */
export const parked = { at: [2, 5, 7], side: 0.12 }
/** Timber seats, as middle, length and width along U and V. */
export const seats: { at: Vec2; size: Vec2 }[] = [
  { at: [31.4, 13.75], size: [0.46, 1.85] },
  { at: [33.95, 12.85], size: [1.85, 0.46] },
  { at: [35.72, 13.7], size: [0.46, 1.85] },
  { at: [35.72, 15.8], size: [0.46, 1.85] },
]

/** Meter cupboards at the end of the south range, and the wall behind the two bays beside No. 11. */
export const cabinets: { u: Vec2; v: Vec2; top: number }[] = [
  { u: [30.68, 31.24], v: [24.75, 26.05], top: 1.5 },
  { u: [30.68, 31.24], v: [27.1, 29.1], top: 1.36 },
]
export const rearWall: [Vec2, Vec2] = [
  [30.7, 30.24],
  [38.6, 30.32],
]
/** A parked car in the bay beside No. 11, as in the brochures. */
const bay: Vec2 = [34, 27.1]
export const yardCar = { centre: yard(...bay), yaw: turn, paint: 3, scale: 0.94, height: 1.03 }

const box = (id: string, u: Vec2, v: Vec2, height: number) =>
  solidBox('sturton-yard-' + id, yard, (u[0] + u[1]) / 2, (v[0] + v[1]) / 2, u[1] - u[0], v[1] - v[0], height)
const line = (id: string, points: Vec2[], depth: number, height: number) =>
  solidLine(
    'sturton-yard-' + id,
    points.map(([u, v]) => yard(u, v)),
    depth,
    height
  )
const half: Vec2 = [(stair.landing + stair.east) / 2, stair.east]

export const sturtonYardSolids: Solid[] = [
  box('block', [block.west, block.east], [block.north, block.south], block.top),
  box('link', [link.west, link.east], [link.north, link.south], link.top),
  ...line(
    'court',
    [
      [34.62, 0.05],
      [39.6, 0.05],
    ],
    0.24,
    2.5
  ),
  solidQuad(
    'sturton-yard-corner',
    [yard(5.4, 5), yard(...chamfer[1]), yard(6.125, 5.825), yard(...chamfer[0])],
    4.8
  ),
  box('landing', [stair.west, half[0]], [stair.north, stair.south], stair.top),
  box('stair', half, [stair.north, stair.south], 1.4),
  ...stores.map(({ u, v }, i) => box('store-' + i, u, v, 1.95)),
  box('annexe', [annexe.west, annexe.east], [annexe.north, annexe.south], 2.4),
  box('bins', [bins.west, bins.east], [bins.north, bins.south], 1.95),
  ...piers.map((p, i) => solidPost('sturton-yard-pier-' + i, yard(...p), 0.5, 2.2, turn)),
  ...line('gate-wall', gateWall, 0.24, 1.95),
  ...leaves.flatMap((leaf, i) => line('gate-' + i, leaf, 0.12, 2)),
  ...hoops.map((u, i) => {
    if (!parked.at.includes(i)) return box('hoop-' + i, [u - 0.03, u + 0.03], hoopSpan, 0.8)
    const v = (hoopSpan[0] + hoopSpan[1]) / 2
    return box('hoop-' + i, [u - 0.03, u + parked.side + 0.1], [v - 0.87, v + 0.87], 1)
  }),
  ...cabinets.map(({ u, v, top }, i) => box('cabinet-' + i, u, v, top)),
  ...line('rear', rearWall, 0.2, 2.2),
  box('car', [bay[0] - 0.87, bay[0] + 0.87], [bay[1] - 2.07, bay[1] + 2.07], 1.45),
  ...seats.map(({ at: [u, v], size: [w, d] }, i) =>
    box('seat-' + i, [u - w / 2, u + w / 2], [v - d / 2, v + d / 2], 0.45)
  ),
]
