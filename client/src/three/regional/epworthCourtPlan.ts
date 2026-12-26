import type { Vec2 } from '../../geo'
import { bayRing, frameOf, solidLine, solidQuad, solidShrub, type Solid } from './solidSpans'

// Epworth Court, King Street: sheltered flats of 1995 between the Wesley Methodist Church and the path
// along Christ's Pieces. The frame lies on the long south front, X to the east and Z to the park.
export const courtId = 'w100355821'
export const southFront: [Vec2, Vec2] = [
  [595.4, -346],
  [618.8, -347.2],
]
export const courtAt = frameOf(...southFront)

/** Corners of the outline in this frame, every wall from left to right as seen from outside. */
export const corners: Vec2[] = [
  [-27.87, -15.05],
  [-25.96, -15.05],
  [-25.92, -8.04],
  [-11.71, -8.01],
  [-11.72, 0],
  [11.72, 0],
  [11.72, -17.62],
  [-6.81, -17.57],
  [-6.83, -19.17],
  [-4.92, -19.18],
  [-4.88, -27.89],
  [-12.99, -27.9],
  [-12.97, -26.3],
  [-19.28, -26.32],
  [-19.28, -24.32],
  [-27.89, -24.36],
]
export type Column = {
  /** Middle from the left end of the wall. */
  x: number
  /** Three flush windows, a canted bay under a balcony, an oriel on the first floor, or the entrance. */
  kind: 'flush' | 'bay' | 'oriel' | 'door' | 'terrace'
  w?: number
  n?: number
}
export const canted = { half: 1.3, front: 0.78, out: 0.85 }
/** Windows by wall. The south front is in the photograph of 2013, the north walls in those of 2015 to 2025. */
export const columns: Record<number, Column[]> = {
  1: [{ x: 3.5, kind: 'flush', w: 1.2, n: 2 }],
  2: [
    { x: 1.5, kind: 'flush', w: 1.2, n: 2 },
    { x: 8.6, kind: 'terrace', w: 7.8 },
    { x: 13.2, kind: 'flush', w: 0.95, n: 1 },
  ],
  4: [
    { x: 2.3, kind: 'flush', w: 2.1, n: 3 },
    { x: 6.4, kind: 'bay' },
    { x: 10.4, kind: 'bay' },
    { x: 13.4, kind: 'flush', w: 1.6, n: 3 },
    { x: 15.8, kind: 'flush', w: 1.05, n: 2 },
    { x: 18.5, kind: 'bay' },
    { x: 21.6, kind: 'flush', w: 1.5, n: 2 },
  ],
  5: [
    { x: 4.2, kind: 'flush', w: 1.2, n: 2 },
    { x: 8.4, kind: 'flush', w: 1.2, n: 2 },
  ],
  6: [
    { x: 1.9, kind: 'flush', w: 1.05, n: 2 },
    { x: 5.2, kind: 'bay' },
    { x: 9, kind: 'bay' },
    { x: 12.2, kind: 'flush', w: 1.5, n: 2 },
    { x: 15.4, kind: 'flush', w: 1.05, n: 2 },
  ],
  9: [
    { x: 1.6, kind: 'flush', w: 1.05, n: 2 },
    { x: 4.4, kind: 'door', w: 2.2, n: 3 },
    { x: 7.2, kind: 'flush', w: 1.05, n: 2 },
  ],
  10: [
    { x: 2.2, kind: 'flush', w: 1.5, n: 2 },
    { x: 5.9, kind: 'bay' },
  ],
  12: [{ x: 3.1, kind: 'flush', w: 1.5, n: 2 }],
  14: [
    { x: 2.2, kind: 'flush', w: 1.5, n: 2 },
    { x: 5.9, kind: 'oriel' },
  ],
  15: [{ x: 6.4, kind: 'flush', w: 1.2, n: 2 }],
}
/** Depth of the low room under the terrace on the south side. */
export const terrace = { deep: 1.6, high: 2.95 }

const wallPoint = (i: number, x: number, out: number): Vec2 => {
  const a = corners[i],
    b = corners[(i + 1) % corners.length],
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    d: Vec2 = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return courtAt(a[0] + x * d[0] - out * d[1], a[1] + x * d[1] + out * d[0])
}
/** Green railings on a brick kerb: beside the park, and along King Street. */
export const parkRail: Vec2[] = [
  [577.4, -344.6],
  [590, -343.9],
  [604, -344.5],
  [619, -345.4],
  [631.9, -346.6],
  [631.9, -347.4],
]
export const streetRail: Vec2[] = [
  [577.6, -371.4],
  [584.6, -374.2],
  [591.4, -377],
  [600.6, -380.8],
  [610, -384.7],
  [619.2, -388.3],
]
/** End wall of the planted bed at the way into the car park. It climbs away from the street. */
export const bedWall: Vec2[] = [
  [619.2, -388.3],
  [618.2, -383.4],
]
/** Edge of that bed towards the paving. */
export const bedEdge: Vec2[] = [
  [618.2, -383.4],
  [617.6, -379.6],
  [602.3, -378],
]
/** Shrubs of the bed on King Street and of the strip beside the park: place and size. */
export const bedShrubs: [Vec2, number][] = [
  [[617, -385.4], 2.1],
  [[614.9, -384], 1.7],
  [[615.4, -386], 1.3],
  [[612.6, -384.2], 1.5],
  [[610.4, -382.9], 1.2],
  [[608, -382], 1.4],
  [[605.6, -381.2], 1.1],
  [[603.2, -380.1], 1.2],
  [[616.6, -382.3], 1.2],
  [[613.4, -381.6], 1],
  [[616, -380.6], 0.8],
  [[611.2, -380.6], 0.85],
  [[609, -379.9], 0.8],
  [[605.3, -379.3], 0.8],
  [[612.2, -385.1], 0.8],
  [[606.6, -382.6], 0.8],
  [[614.6, -380.2], 0.75],
]
export const parkShrubs: [Vec2, number][] = [
  [[595.6, -344.9], 0.9],
  [[598.3, -345.1], 0.8],
  [[603.6, -345.5], 1.1],
  [[606.9, -345.5], 0.9],
  [[609.6, -345.8], 1],
  [[616.6, -346.1], 0.9],
]
export const courtSolids: Solid[] = [
  ...Object.entries(columns).flatMap(([key, list]) => {
    const i = Number(key)
    return list.flatMap((c, j): Solid[] => {
      const id = `epworth-${i}-${j}`
      if (c.kind === 'bay') {
        const ring = bayRing(c.x, canted).map(([x, z]) => wallPoint(i, x, -z)) as [Vec2, Vec2, Vec2, Vec2]
        return [solidQuad(id, ring, 5.9)]
      }
      if (c.kind !== 'terrace') return []
      const h = c.w! / 2
      return [
        solidQuad(
          id,
          [
            wallPoint(i, c.x - h, 0),
            wallPoint(i, c.x - h, terrace.deep),
            wallPoint(i, c.x + h, terrace.deep),
            wallPoint(i, c.x + h, 0),
          ],
          terrace.high
        ),
      ]
    })
  }),
  ...solidLine('epworth-park-rail', parkRail, 0.2, 1.2),
  ...solidLine(
    'epworth-wisteria',
    [
      [588.2, -344.5],
      [592.4, -344.4],
    ],
    0.6,
    1.2
  ),
  ...solidLine('epworth-street-rail', streetRail, 0.3, 1.3),
  ...solidLine('epworth-bed-wall', bedWall, 0.3, 1.2),
  ...bedShrubs.flatMap(([p, size], i) => solidShrub('epworth-shrub-' + i, p, 1.2 * size, 0.95 * size)),
]
