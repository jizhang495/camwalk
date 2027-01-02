import { absolute, terrain, type Kit } from '../../kit'
import { twinLamp } from '../huntingdonBridge'
import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import { approachYaw, at, centre, hedgeLine, lamp, supports, yaw } from './plans/huntingdonBridge'

// Follow the surveyed axes through the bend. The green median covers
// overlapping paving returns. Leave the service entrance unpainted.
function approach(k: Kit) {
  const inbound = (s: number) => {
    if (s < 173.48) return -6.98 + (s - 173.48) * 0.02
    if (s < 227.41) return -6.98 + (s - 173.48) * 0.0434
    if (s < 245.36) return -4.64 - (s - 227.41) * 0.09415
    return -6.33 + (s - 245.36) * 0.0157
  }
  const outbound = (s: number) => (s - 88.87) * 0.03056
  function band(start: number, end: number, axis: (s: number) => number, offset: number, width: number) {
    const side = (s: number, d: number) => at(s, axis(s) + offset - width / 2 + d)
    k.convexGround(
      [side(start, 0), side(start, width), side(end, width), side(end, 0)],
      -0.003,
      'marking:#e2dfce'
    )
  }
  const stations = [161.55, 173.48, 227.41, 245.36, 268.87]
  for (let i = 1; i < stations.length; i++) {
    const a = stations[i - 1],
      b = stations[i]
    const verge = (s: number, side: number) => at(s, (inbound(s) + outbound(s)) / 2 + 1.46 * side)
    k.convexGround([verge(a, -1), verge(a, 1), verge(b, 1), verge(b, -1)], 0.077, 'grass:#969d67')
    for (const side of [-1, 1]) {
      const [x, z] = verge(a, side),
        [u, v] = verge(b, side)
      k.groundWall([x, -0.015, z], [x, 0.077, z], [u, 0.077, v], [u, -0.015, v], 'castConcrete:#a49f93')
    }
    if (b <= 227.41) band(a, Math.min(224.5, b), inbound, -3.5, 0.095)
    else band(Math.max(230.5, a), b, inbound, -3.5, 0.095)
    band(a, b, outbound, 3.5, 0.095)
  }
  for (let s = 163.86; s < 268; s += 6)
    for (const axis of [inbound, outbound]) band(s, Math.min(268.87, s + 1.985), axis, 0, 0.11)
  k.at(lamp[0], 0, lamp[1], approachYaw, () => twinLamp(k, 0, 0.05))
  thicket(k, hedgeLine, 1.2, 1.45, { rough: 0.26, sprays: 1.4 })
}

export default {
  paint(k) {
    terrain(k, () => approach(k))
    absolute(k, () =>
      k.at(centre[0], 0, centre[1], yaw, () => {
        for (const [u, v, width, depth, base, top] of supports) {
          const height = top - base
          k.box(u, base + height / 2, v, width, height, depth, 'castConcrete:#958d7f')
          k.box(u, base + 0.51, v, width + 0.05, 1.02, depth + 0.05, 'castConcrete:#736e64')
          k.box(u, top - 0.19, v, width + 0.22, 0.38, depth + 0.18, 'castConcrete:#766e62')
        }
      })
    )
  },
} satisfies Place
