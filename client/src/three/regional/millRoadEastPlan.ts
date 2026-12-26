import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { frameOf, solidBox, solidLine, solidQuad, type Frame, type Solid } from './solidSpans'

// Shop fronts, yard rooms and lobbies of the single buildings at the east end of
// Mill Road which stand outside their mapped outlines. The models draw them from
// these numbers and a walker stops at the same places. U runs along the front of
// the building from its left end as seen from outside, V into the building.
export type Front = [left: Vec2, right: Vec2]
const inside = ([a, b]: Front): Frame => {
  const at = frameOf(a, b),
    half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
  return (u, v) => at(u - half, -v)
}
type Room = { u: Vec2; v: Vec2; high: number }
const room = (id: string, front: Front, { u, v, high }: Room): Solid =>
  solidBox(
    id,
    inside(front),
    (u[0] + u[1]) / 2,
    (v[0] + v[1]) / 2,
    Math.abs(u[1] - u[0]),
    Math.abs(v[1] - v[0]),
    high
  )

/** 294 Mill Road, both parts. They share one level, so that their roofs meet. */
export const barbers = {
  front: [
    [2227, 773.2],
    [2222.2, 771.7],
  ] as Front,
  level: 6.36,
  /** Shop before the western part: its corners from the party wall round the cut end. */
  shop: [
    [5.03, 0],
    [7.7, 0],
    [8.4, 0.72],
    [8.4, 1.5],
  ] as Vec2[],
  /** Yard wing which runs on behind the mapped outline. */
  wing: { u: [2.75, 6.85], v: [13.4, 18.4], high: 5.3 } as Room,
  gate: [
    [9.8, 1.5],
    [10.85, 1.42],
  ] as Vec2[],
  fence: [
    [10.85, 1.42],
    [10.95, 13.3],
  ] as Vec2[],
}

/** 297 Mill Road. The shop stands out from the walls above on both streets. */
export const kitchens = {
  front: [
    [2289.1, 773.2],
    [2300.5, 776],
  ] as Front,
  window: { u: [0, 6.05], v: [-0.55, 0], high: 3.4 } as Room,
  side: { u: [11.72, 12.45], v: [0.95, 6.3], high: 3.4 } as Room,
  /** The door stands across the corner between these two points. */
  door: [
    [11.45, 0],
    [12.45, 0.95],
  ] as [Vec2, Vec2],
}

/** Slate lobby at the south end of the Victorian ward. */
export const ward = {
  front: [
    [2489.2, 811.9],
    [2501.7, 785.8],
  ] as Front,
  lobby: { u: [-2.8, 0], v: [4.3, 7.7], high: 2.7 } as Room,
}

/** The Cam Foundry, second rear block: three garden rooms of one storey. */
export const foundryGarden = {
  front: [
    [2446.2, 746.8],
    [2435.35, 783.6],
  ] as Front,
  rooms: ([6.9, 20.2, 33.1] as const).map((u) => ({ u: [u, u + 2.7], v: [10, 15], high: 3.05 }) as Room),
}

const shopAt = inside(barbers.front),
  cornerAt = inside(kitchens.front)
export const millRoadEastSolids: Solid[] = [
  solidQuad(
    'barbers-shop',
    [shopAt(5.03, 0), shopAt(7.7, 0), shopAt(8.4, 0.72), shopAt(8.4, 1.5)],
    3.4
  ),
  solidQuad(
    'barbers-shop-back',
    [shopAt(5.03, 0), shopAt(7.7, 0), shopAt(8.4, 1.5), shopAt(5.03, 1.6)],
    3.4
  ),
  room('barbers-wing', barbers.front, barbers.wing),
  ...solidLine('barbers-gate', barbers.gate.map((p) => shopAt(...p)), 0.08, 1.95),
  ...solidLine('barbers-fence', barbers.fence.map((p) => shopAt(...p)), 0.08, 1.9),
  room('kitchens-window', kitchens.front, kitchens.window),
  room('kitchens-side', kitchens.front, kitchens.side),
  solidQuad(
    'kitchens-door',
    [cornerAt(...kitchens.door[0]), cornerAt(...kitchens.door[1]), cornerAt(11.72, 1), cornerAt(11.4, 0.05)],
    3.4
  ),
  room('ward-lobby', ward.front, ward.lobby),
  ...foundryGarden.rooms.map((r, i) => room('foundry-garden-' + i, foundryGarden.front, r)),
]

/** Porches cut into a front: the first point of its mapped edge, their middle along it, width, depth and height. */
export type Notch = { id: string; edge: number; at: number; w: number; deep: number; high: number }
export const foundryPorch = { at: 1, w: 1.22, deep: 1.15, high: 2.55 }
/** The six bays of the second rear block of the Cam Foundry on its side to the court. */
export const foundryPorches = [38, 42, 46, 50, 54, 58]
/** The way into the low building of Brookfields Hospital. Its front starts at the fourth point. */
export const lowPorch = { at: 1.6, w: 1.25, deep: 1.1, high: 2.2 }
const notches: Notch[] = [
  ...foundryPorches.map((edge) => ({ id: 'w905587742', edge, ...foundryPorch })),
  { id: 'w134014622', edge: 3, ...lowPorch },
]
const corners = (points: Vec2[], { edge, at, w, deep }: Notch): [Vec2, Vec2, Vec2, Vec2] => {
  const from = inside([points[edge], points[(edge + 1) % points.length]])
  return [from(at - w / 2, 0), from(at - w / 2, deep), from(at + w / 2, deep), from(at + w / 2, 0)]
}
/** Outlines with those porches open to a walker. */
export const millRoadEastRings = (points: (id: string) => Vec2[]) =>
  [...new Set(notches.map(({ id }) => id))].map((id): [string, Vec2[]] => {
    const ring = points(id)
    return [
      id,
      ring.flatMap((p, i) => {
        const notch = notches.find((n) => n.id === id && n.edge === i)
        return notch ? [p, ...corners(ring, notch)] : [p]
      }),
    ]
  })
/** The storeys over them. */
export const millRoadEastCeilings = (points: (id: string) => Vec2[]) =>
  [...new Set(notches.map(({ id }) => id))].flatMap((id) => {
    const ring = points(id)
    return notches
      .filter((n) => n.id === id && ring[n.edge])
      .map((notch) => {
        const roof = corners(ring, notch),
          floor = terrainHeight(...roof[0])
        return { roof, low: floor + notch.high, high: floor + notch.high + 2 }
      })
  })
