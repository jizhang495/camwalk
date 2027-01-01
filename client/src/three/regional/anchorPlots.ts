import { frameAt } from './solidSpans'
import type { Quad } from './yardPlan'

// Along, then across, the cross street from Deacon Drive. The
// camera sees the back of Nos 1–5 from the other side of the wall.
// https://www.onthemarket.com/details/15996437/#/photos/20
// Two pairs fit 9.05 m across. Keep the 4.491 m house module on
// Deacon Drive. Use the mapped front and party line of each pair,
// except at 1–3 where the corner moves 0.63 m towards the side road.
// OS OpenMap Local, October 2026, used as an independent check.
// Contains OS data © Crown copyright and database rights 2026.
// https://osdatahub.os.uk/downloads/open/OpenMapLocal
export const yaw = Math.atan2(-11.8, 52.6)
export const at = frameAt([-776.9, 4250.1], yaw)
export const width = 4.491
// Bring the kitchen wall one reveal inside the original side
// wall. Keep the rainwater butt wholly inside the corner.
export const kitchenLength = 2.338
export const kitchenInset = 0.089
export const buttInset = 0.757

type Address = [id: string, n: number]
function pair(s: number, d: number, depth: number, first: Address, second: Address) {
  function house([id, n]: Address, right: boolean) {
    const far = d + (right ? width : 0),
      near = far - width
    const ring: Quad = [at(s, far), at(s, near), at(s - depth, near), at(s - depth, far)]
    return { id, n, s, far, near, depth, right, ring }
  }
  return [house(first, true), house(second, false)]
}

export const houses = [
  ...pair(45.269, -12.293, 9.569, ['w1165312206', 1], ['w1165312207', 3]),
  ...pair(46.106, -28.381, 8.843, ['w1165312209', 5], ['w1165312208', 7]),
  ...pair(45.531, -44.649, 9.569, ['w1165312205', 9], ['w1165312204', 11]),
  ...pair(45.753, 12.078, 8.843, ['w1165312211', 4], ['w1165312210', 2]),
  ...pair(46.163, 27.154, 8.843, ['w1165312213', 8], ['w1165312212', 6]),
  ...pair(46.022, 42.968, 8.843, ['w1165312215', 12], ['w1165312214', 10]),
]
export type AnchorHouse = (typeof houses)[number]
export const anchorWalls = Object.fromEntries(
  houses.map(({ id, ring }) => [id, { corners: 4, ring: ring.flat() }])
)
