import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// The two forecourts between the shops and Newmarket Road. Local axes
// follow the mapped doors at 230 and 228, then the long street wall.
// https://cambridgeretailpark-future.com/wp-content/uploads/2024/06/230-NMR-Banners-June-2024.pdf#page=3
function frontage(x: number, z: number, yaw: number) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return { yaw, at: (u: number, v: number): Vec2 => [x + c * u + s * v, z - s * u + c * v] }
}
export const court = frontage(1840.4, -608.6, Math.atan2(11.5, -10))
export const store = frontage(1803.2, -575.4, Math.atan2(10.2, -8.2))
export const street = frontage(1830.4, -620.1, Math.atan2(-12.8, -15.6))

export const lamp = street.at(11.72, 0.646)
export const blocks = Array.from({ length: 4 }, (_, i) => court.at(14.694, 4.614 + 2.414 * i))
export const low = [1.28, 2.97, 4.66, 6.35, 8.04, 9.73, 13.11, 14.8, 16.49, 18.18].map((x) =>
  street.at(x, 0.279)
)
export const posts = [2.33, 5.549, 6.912, 10.137, 11.573].map((x) => store.at(x, 0.861))

type Solid = [string, Quad, number]
export default {
  bounds: [1793, -631, 1852, -574],
  solids: [
    ['column', post(lamp, 0.171), 9.581],
    ...blocks.map((p, i): Solid => ['block-' + i, plot(p, court.yaw, 0.407, 2.403), 0.773]),
    ...[-1, 1].map(
      (side): Solid => [
        'rail-' + side,
        plot(court.at(11.893 + 1.019 * side, 1.137), court.yaw, 0.051, 2.131),
        1.025,
      ]
    ),
    ...low.map((p, i): Solid => ['short-' + i, post(p, 0.12), 0.428]),
    ...posts.map((p, i): Solid => ['bollard-' + i, post(p, 0.16), 0.976]),
  ],
} satisfies PlacePlan
