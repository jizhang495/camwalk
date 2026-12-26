import type { Vec2 } from '../../geo'
import { axes } from './quaysidePlan'
import { solidLine, type Solid } from './solidSpans'

// Plan of 15 and 16 Bridge Street at the pavement, and the railings before 13 to
// 15 Round Church Street. Navigation and the models read the same numbers.

/** Ground floor under the jetties, in metres behind the mapped front and along it from the north. */
export const jetty = { shop: 0.62, plinth: 0.49, l: 4.25, r: 6.1, end: 3.17 }
export const timberId = 'w1288750539'
/** Walls of that house where they meet the ground, with the way to Jordan’s Yard. */
export function timberRing(p: Vec2[]): Vec2[] {
  const front = axes(p[5], p[0]),
    side = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => {
      const t = jetty.plinth / Math.hypot(u - x, v - z)
      return [x + (u - x) * t, z + (v - z) * t]
    }
  return [
    side(p[0], p[1]),
    ...p.slice(1, 5),
    side(p[5], p[4]),
    front.map([jetty.l, jetty.plinth]),
    front.map([jetty.l, jetty.end]),
    front.map([jetty.r, jetty.end]),
    front.map([jetty.r, jetty.plinth]),
  ]
}
/** The storeys that stand over it. */
export const timberJetty = (p: Vec2[]): Vec2[] => {
  const front = axes(p[5], p[0])
  return [p[5], p[0], front.map([front.w, jetty.end]), front.map([0, jetty.end])]
}

/** Area railings: the wall they stand before, metres along it, and how far out. */
export const rails = [
  { id: 'round-church-street-15', a: [85.9, -518.4], b: [90.7, -521.6], l: 0.15, r: 5.6, out: 0.42 },
  { id: 'round-church-street-13', a: [90.1, -522.4], b: [98, -528.1], l: 0.2, r: 4.4, out: 0.42 },
] as { id: string; a: Vec2; b: Vec2; l: number; r: number; out: number }[]
export const railHigh = 1.08
export const bridgeRowEdges: Solid[] = rails.flatMap(({ id, a, b, l, r, out }) => {
  const { map } = axes(a, b)
  return solidLine(id, [map([l, -0.02]), map([l, -out]), map([r, -out]), map([r, -0.02])], 0.06, railHigh)
})
