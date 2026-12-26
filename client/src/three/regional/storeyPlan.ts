import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'

// Lower walls of 21 to 25 Northampton Street where they leave the mapped outline.
// The models in blocks/ and the walking outlines in openings.ts share these numbers.

/** Bowed shop windows of the former almshouses, from left to right along the street. */
export const bays: Vec2[] = [
  [1.02, 3.38],
  [4.62, 6.78],
  [7.9, 10.26],
  [11.3, 13.44],
]
export const bulge = 0.17

const mertonWide = 9.57
/** Radius of the rounded corner of number 25. */
export const mertonRadius = 1.5
/** The curve from the street to the lane. The door stands on the straight line between its ends. */
export const bend = Array.from({ length: 9 }, (_, i): Vec2 => {
  const a = (i / 8) * (Math.PI / 2)
  return [mertonWide - mertonRadius + mertonRadius * Math.sin(a), -mertonRadius + mertonRadius * Math.cos(a)]
})

const points = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []
/** Places in the frame of one wall: metres along it from its first corner, then out. */
function onWall(ring: Vec2[], edge: number) {
  const a = ring[edge],
    b = ring[(edge + 1) % ring.length],
    d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [c, s] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return ([u, out]: Vec2): Vec2 => [a[0] + u * c - out * s, a[1] + u * s + out * c]
}
const shops = points('w175103914'),
  arms = points('w175103916')

/** Walking outlines by building. A resurvey of the map falls back to its own outline. */
export const storeyRings: [string, Vec2[]][] = []
if (shops.length === 6) {
  const at = onWall(shops, 4),
    out = bulge + 0.05
  const fronts = bays.flatMap(([l, r]) => [
    at([l, 0]),
    at([l + 0.45, out]),
    at([r - 0.45, out]),
    at([r, 0]),
  ])
  storeyRings.push(['w175103914', [...shops.slice(0, 5), ...fronts, shops[5]]])
}
if (arms.length === 8) {
  const at = onWall(arms, 6)
  storeyRings.push(['w175103916', [...arms.slice(0, 7), at(bend[0]), at(bend[bend.length - 1])]])
}
