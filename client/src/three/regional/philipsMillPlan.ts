import type { Vec2 } from '../../geo'
import type { Row } from './romseyShopsPlan'
import { frameAt, solidLine, solidQuad, type Solid } from './solidSpans'

// Mill Road at the corners of Malta Road and Cyprus Road, the yards behind and the Old Bakery:
// where each front stands and what stands outside the mapped outlines. Each frame starts at the
// left end of a front as seen from its street. U runs along the front and D into the building.
const row = ([x, z]: Vec2, [u, v]: Vec2, level: number): Row => ({
  origin: [x, z],
  yaw: Math.atan2(z - v, u - x),
  level,
})
/** Mill Road, from the corner of Malta Road to the west. */
export const maltaCorner = row([2179, 770.9], [2163.9, 770.5], 7.12)
export const lowShop = row([2232.7, 773.5], [2227.3, 772.5], 6.25)
/** Both corners of Cyprus Road, from their east ends. */
export const cyprusWest = row([2237.9, 774.2], [2232.9, 772.7], 6.2)
export const cyprusEast = row([2257.6, 778.9], [2246.7, 775.8], 6.07)
/** Seen from Malta Road, from the north end. */
export const beechwood = row([2198.6, 787.6], [2195.1, 797.8], 6.48)
/** Seen from Cyprus Road, from their south ends. */
export const flats24 = row([2222.3, 806.5], [2224.1, 800.4], 6.23)
export const houseSix = row([2217.7, 821.7], [2222.1, 807.3], 6.26)
/** The long south wall, from its west end. */
export const bakery = row([2182.2, 682.2], [2204.4, 690], 7.42)

export const at = ({ origin, yaw }: Row, [u, d]: Vec2): Vec2 => frameAt(origin, yaw)(u, -d)
const ring = (frame: Row, points: Vec2[]) => points.map((p) => at(frame, p))

/**
 * 286 Mill Road. Its mapped outline is that of the two upper floors. The shop on the corner, the
 * window beside it and the store reach out over the forecourt, and flat-roofed stores stand behind.
 */
export const malta = {
  /** The shop: its foot at the corner, the end of the splay, its front and its west end. */
  shop: [
    [0.02, 0.05],
    [0.02, -0.14],
    [1.65, -0.87],
    [5.15, -0.87],
    [5.15, 0.05],
  ] as Vec2[],
  bay: { from: 5.15, to: 8.05, out: 0.52 },
  store: { from: 10.72, to: 14.82, out: 1.7 },
  /** Low wall before the window, then the gap at the path and a pier beside the store. */
  wall: { from: 5.15, to: 9.35, face: -0.87, thick: 0.24, high: 1.06 },
  pier: { from: 10.2, to: 10.72, high: 0.98 },
  /** Stores behind, from the wall on Malta Road round to the west. */
  yard: [
    [3.95, 7.86],
    [3.95, 14.4],
    [12.3, 14.4],
    [12.3, 11.4],
    [6.2, 11.4],
    [6.2, 7.86],
  ] as Vec2[],
  /** Garden wall along the pavement of Malta Road, 1.25 m from the kerb, with its gate. */
  garden: [
    [1.19, 6.45],
    [2.74, 11.75],
  ] as Vec2[],
  gate: [
    [2.74, 11.75],
    [3.03, 12.75],
  ] as Vec2[],
  end: [
    [3.03, 12.75],
    [3.5, 14.35],
    [3.95, 14.35],
  ] as Vec2[],
}

/** 298 Mill Road: the open yard between its rear wing and the block at the end. */
export const yard298 = { from: 14.4, to: 17.35 }
/** East and west sides of 298, D metres behind the front. */
export const side298 = {
  east: (d: number) => 0.0174 * d,
  west: (d: number) => 5.22 + 0.0186 * d,
}
/** 300 Mill Road: two flat wings run on behind the outline. */
export const wings300 = { back: 13.3, near: [1.2, 6.2] as Vec2, far: [7.6, 11.36] as Vec2 }
/** Beechwood House ends 4.3 m short of its outline. A low store stands in the yard. */
export const beech = { south: 6.5, deep: 8, store: [8.1, 4.2, 10.5, 7.7] as const }

const box = (id: string, frame: Row, [a, b]: Vec2, [c, d]: Vec2, high: number): Solid =>
  solidQuad(
    id,
    ring(frame, [
      [a, c],
      [b, c],
      [b, d],
      [a, d],
    ]) as [Vec2, Vec2, Vec2, Vec2],
    high
  )
const { shop, bay, store, wall, pier, yard, garden, gate, end } = malta
export const philipsMillSolids: Solid[] = [
  solidQuad('malta-shop-splay', ring(maltaCorner, [shop[0], shop[1], shop[2], [1.65, 0.05]]) as never, 3.6),
  box('malta-shop', maltaCorner, [1.65, 5.15], [-0.87, 0.05], 3.6),
  box('malta-bay', maltaCorner, [bay.from, bay.to], [-bay.out, 0.05], 3.3),
  box('malta-store', maltaCorner, [store.from, store.to], [-store.out, 0.05], 3.6),
  box('malta-wall', maltaCorner, [wall.from, wall.to], [wall.face, wall.face + wall.thick], 1.3),
  box('malta-wall-return', maltaCorner, [wall.to - wall.thick, wall.to], [wall.face, -0.35], 1.3),
  box('malta-pier', maltaCorner, [pier.from, pier.to], [wall.face, wall.face + 0.3], 1.3),
  box('malta-yard-side', maltaCorner, [3.95, 6.2], [yard[0][1], 14.4], 3.4),
  box('malta-yard-back', maltaCorner, [6.2, 12.3], [11.4, 14.4], 3.4),
  ...solidLine('malta-garden', ring(maltaCorner, garden), 0.24, 1.4, 2),
  ...solidLine('malta-gate', ring(maltaCorner, gate), 0.08, 1.7),
  ...solidLine('malta-end', ring(maltaCorner, end), 0.24, 1.4, 2),
  box('cyprus-wing-near', cyprusEast, wings300.near, [11.4, wings300.back], 5.4),
  box('cyprus-wing-far', cyprusEast, wings300.far, [11.4, wings300.back], 5.4),
  box('cyprus-wing-link', cyprusEast, [wings300.near[1], wings300.far[0]], [11.4, 12.4], 3.6),
  box('beechwood-store', beechwood, [beech.store[0], beech.store[2]], [beech.store[1], beech.store[3]], 2.2),
]

/** Outlines at the height of a walker, where the map draws more than stands there. */
export const philipsMillRings = new Map<string, Vec2[]>([
  [
    'w134111533',
    ring(cyprusWest, [
      [0, 0],
      [5.22, 0],
      [side298.west(26.9), 26.9],
      [side298.east(26.95), 26.95],
      [side298.east(yard298.to), yard298.to],
      [side298.west(yard298.to) - 0.1, yard298.to],
      [side298.west(yard298.from) - 0.1, yard298.from],
      [side298.east(yard298.from), yard298.from],
    ]),
  ],
  [
    'w134111543',
    ring(cyprusEast, [
      [0, 0],
      [3.62, 0],
      [3.62, 0.9],
      [5.48, 0.9],
      [5.48, 0],
      [11.33, 0],
      [11.37, 11.5],
      [wings300.near[0], 11.5],
      [wings300.near[0], 10.42],
      [0, 10.42],
    ]),
  ],
  [
    'w653215702',
    ring(beechwood, [
      [0, 0],
      [beech.south, 0],
      [beech.south, beech.deep],
      [0, beech.deep],
    ]),
  ],
])
