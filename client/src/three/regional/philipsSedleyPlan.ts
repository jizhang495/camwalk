import type { Vec2 } from '../../geo'
import type { Row } from './romseyShopsPlan'
import { solidBox, solidLine, solidPost, frameAt, type Solid } from './solidSpans'

// Sedley Court and the single buildings of St Philip's Road, Belgrave Road, Marmora Road and Malta
// Road: where each front stands and what stands outside the mapped outlines. Each frame starts at
// the left end of a front as seen from outside. U runs along the front and D into the building.
const row = ([x, z]: Vec2, [u, v]: Vec2, level: number): Row => ({
  origin: [x, z],
  yaw: Math.atan2(z - v, u - x),
  level,
})
/** The entrance front, from the link on its left. */
export const sedley = row([2139.8, 1016.7], [2154.3, 1044.3], 9.69)
/** The south wall of the long range, from the west. */
export const centre = row([2135.9, 985.9], [2149.5, 988.5], 9.4)
/** The wall towards Cyprus Road, from the north. */
export const scouts = row([2211, 915.3], [2208, 929], 7.45)
/** The gable on St Philip's Road, from Hemingford Road. */
export const alfred = row([2166.8, 589.8], [2172.5, 591.9], 8.32)
export const kelly = row([2227.9, 608.8], [2234.1, 610.6], 7.5)
/** The south wall of the west range, at the head of the lane. */
export const carving = row([2223.1, 565.1], [2227.9, 566.5], 7.36)
/** The north wall, from the east. */
export const patioHouse = row([2211, 638.4], [2200.5, 635.3], 7.58)

export const at = ({ origin, yaw }: Row, [u, d]: Vec2): Vec2 => frameAt(origin, yaw)(u, -d)
/** Place [u, d] of a map position. */
export function within({ origin, yaw }: Row, [x, z]: Vec2): Vec2 {
  const [dx, dz] = [x - origin[0], z - origin[1]],
    [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  return [dx * c - dz * s, -(dx * s + dz * c)]
}

/** Low range before the entrance front with a door at each end, under one lean-to roof. */
export const lobby = { box: [8.9, 21.9] as Vec2, roof: [6.4, 24.6] as Vec2, out: 2.3, eaves: 3 }
/** Flat-roofed store between the two north blocks. */
export const store = { from: -21.2, to: -12.8, front: -7.25, back: -1.5, high: 3.3 }
/** Brick beds with a lawn and a tree, behind the two cycle shelters of the forecourt. */
export const beds: { u: Vec2; d: Vec2; tree: Vec2 }[] = [
  { u: [7.4, 13], d: [-11.3, -5], tree: [10.9, -8.6] },
  { u: [17.5, 23.3], d: [-11.3, -5], tree: [18.7, -8.4] },
]
export const bedHeight = 0.55
/** Middle and turn of each cycle shelter. Two stand on the forecourt, three along the garden fence. */
export type Shelter = { place: Vec2; yaw: number; long: number; bikes: number[] }
export const shelterDeep = 2
export const shelters: Shelter[] = [
  { place: at(sedley, [10.05, -12.6]), yaw: sedley.yaw, long: 5.6, bikes: [1, 2, 1, 2, 1] },
  { place: at(sedley, [20.4, -12.6]), yaw: sedley.yaw, long: 5.6, bikes: [1, 1, 2, 1, 1] },
  { place: [2114, 1033], yaw: 0, long: 3.9, bikes: [1, 1, 0] },
  { place: [2118.7, 1033], yaw: 0, long: 3.9, bikes: [2, 0, 1] },
  { place: [2123.6, 1031.7], yaw: 0.28, long: 3.9, bikes: [1, 1, 1] },
]
/** Board fence round the garden of the ground floor, from the west corner of the building. */
export const gardenFence: Vec2[] = [
  [2115.9, 1009.2],
  [2114.2, 1015.5],
  [2112.2, 1021],
  [2110.8, 1030.2],
  [2111.5, 1031.6],
  [2120.6, 1031.6],
  [2126.8, 1029.8],
]
export const fenceHeight = 1.8
export const lampAt: Vec2 = at(sedley, [6.6, -20.4])

/** The open yard behind the carving workshop. */
export const workYard = { from: 5.6, to: 9.9, front: 6.8, back: 12.6, high: 2.1 }

const box = (id: string, [a, b]: Vec2, [c, d]: Vec2, high: number) =>
  solidBox(id, frameAt(sedley.origin, sedley.yaw), (a + b) / 2, -(c + d) / 2, b - a, d - c, high)
export const philipsSedleySolids: Solid[] = [
  box('sedley-lobby', lobby.box, [-lobby.out, 0.1], 3.2),
  box('sedley-store', [store.from, store.to], [store.front, store.back], 3.5),
  ...beds.map(({ u, d }, i) => box('sedley-bed-' + i, u, d, 0.8)),
  ...shelters.flatMap(({ place, yaw, long, bikes }, i): Solid[] => {
    const f = frameAt(place, yaw)
    return [
      ...[-1, 0, 1].flatMap((s) =>
        [-1, 1].map((t) =>
          solidPost(
            `sedley-shelter-${i}-${s}-${t}`,
            f(s * (long / 2 - 0.15), t * (shelterDeep / 2 - 0.15)),
            0.12,
            2.1,
            yaw
          )
        )
      ),
      ...bikes.flatMap((n, j) =>
        n ? [solidBox(`sedley-cycle-${i}-${j}`, f, cycleAt(long, bikes.length, j), 0, 0.75, 1.5, 1)] : []
      ),
    ]
  }),
  ...solidLine('sedley-fence', gardenFence, 0.12, fenceHeight, 2),
  solidPost('sedley-lamp', lampAt, 0.16, 5),
]
/** Where a hoop stands along its shelter. */
export function cycleAt(long: number, count: number, i: number) {
  return ((i + 0.5) / count - 0.5) * (long - 0.5)
}
