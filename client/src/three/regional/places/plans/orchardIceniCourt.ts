import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// No. 10 and its neighbour carry first-floor rooms over separate drives.
// The photo fixes the left pier and the garage seen beyond the soffit.
// Use the outer roof returns to estimate the smaller opening at No. 8.
export const angle = Math.atan2(9.2, 1.7)
export const f = frameAt([-44.4, -3171.7], angle)
export const clearance = 2.383
function house(ring: Vec2[], floor: Vec2[], pier: Vec2[], corners: number) {
  return {
    ring,
    floor,
    pier,
    cut: {
      corners,
      ring: ring.flat(),
      parts: [pier.flat()],
      above: [[clearance, 7.739, floor.flat()]] as [number, number, number[]][],
    },
  }
}
const ten = house(
  [f(0, 0), f(9.136, 0), f(9.281, -9.551), f(4.951, -9.56), f(4.93, -7.426), f(0.446, -7.406), f(0.052, -5.68)],
  [f(-2.424, -0.981), f(0.014, -1.017), f(0.052, -5.68), f(-2.387, -5.761)],
  [f(-2.424, -0.981), f(-2.112, -0.987), f(-2.073, -5.75), f(-2.387, -5.761)],
  10
)
const eight = house(
  [
    f(11.607, -0.228),
    f(20.834, -0.089),
    f(20.969, -7.034),
    f(19.851, -7.02),
    f(19.944, -9.79),
    f(15.58, -9.787),
    f(15.532, -7.853),
    f(11.562, -7.929),
  ],
  [f(9.15, -0.812), f(11.603, -0.827), f(11.568, -6.717), f(9.252, -6.724)],
  [f(9.15, -0.812), f(9.396, -0.816), f(9.493, -6.723), f(9.252, -6.724)],
  12
)
export const houses: Record<string, typeof ten> = { w262226511: eight, w262226512: ten }
export const orchardIceniDrives = { w262226511: eight.cut, w262226512: ten.cut }

export const rails = [
  [f(0.077, -0.006), f(0.076, 0.678), f(3.531, 0.81)],
  [f(5.173, 0.856), f(8.977, 0.867), f(9.005, 0.005)],
  [f(11.646, -0.205), f(11.636, 0.95), f(15.034, 0.958)],
  [f(16.722, 0.969), f(19.967, 0.963), f(19.977, -0.101)],
]
export const garden: Yard = {
  paving: [
    {
      ring: [
        f(-3.234, -1.093),
        f(0, 0),
        f(9.136, 0),
        f(11.607, -0.228),
        f(20.834, -0.089),
        f(20.86, 2.988),
        f(-3.189, 1.834),
      ],
      finish: 'herringbone:#b8826a',
      y: -0.019,
    },
    {
      ring: [ten.floor[0], ten.floor[1], f(0.463, -7.405), [-53.9, -3174.3], [-54.6, -3170.8]],
      finish: 'castConcrete:#ada38c',
      y: -0.009,
    },
    {
      ring: [eight.floor[0], eight.floor[1], [-52.3, -3185.1], f(9.303, -10.215)],
      finish: 'pavement:#a29781',
      y: -0.009,
    },
    ...[4.382, 15.884].map((x) => ({
      ring: [f(x - 0.646, -0.181), f(x + 0.658, -0.18), f(x + 0.668, 1.023), f(x - 0.633, 1.027)],
      finish: 'flags:#beaa8b',
      y: -0.007,
    })),
  ],
  edges: [
    { kind: 'board', line: [f(-3.592, -1.413), ten.floor[0]], height: 1.788, tint: '#8a755a' },
    { kind: 'board', line: [ten.floor[3], [-54.6, -3170.8]], height: 1.793, tint: '#836a4d' },
    { kind: 'board', line: [ten.ring[5], [-53.9, -3174.3]], height: 1.741, tint: '#685548' },
    { kind: 'board', line: [ten.ring[2], f(9.264, -10.216)], height: 1.813, tint: '#785c4d' },
    { kind: 'board', line: [eight.ring[7], [-52.3, -3185.1]], height: 1.77, tint: '#785c4d' },
    {
      kind: 'board',
      line: [[-60.3, -3175.5], f(0.882, -18.809), f(8.106, -18.821), [-59.1, -3182.7]],
      height: 1.82,
      tint: '#74604c',
    },
    {
      kind: 'board',
      line: [[-58.4, -3186.3], f(11.723, -18.821), f(19.589, -18.861)],
      height: 1.808,
      tint: '#7f6051',
    },
    {
      kind: 'privet',
      line: [f(-3.412, -0.382), f(-2.842, -0.381)],
      depth: 0.6,
      height: 0.908,
      tint: '#758337',
    },
    { kind: 'leaves', line: [f(1.196, 0.322), f(2.766, 0.336)], depth: 0.613, height: 0.771, tint: '#6d813d' },
    { kind: 'privet', line: [f(7.249, 0.498), f(8.547, 0.501)], depth: 0.564, height: 0.821, tint: '#55602f' },
    {
      kind: 'privet',
      line: [f(17.681, 0.456), f(19.186, 0.462)],
      depth: 0.609,
      height: 0.716,
      tint: '#525e29',
    },
  ],
}
const { walls, solids } = guards(garden)
for (const [i, p] of rails.entries()) walls.push(['rail-' + i, p, 0.059, 1.071])
export default {
  homes: ['w262226511', 'w262226512', 'w262296068', 'w262296069'],
  bounds: [-66, -3198, -36, -3166],
  walls,
  solids,
} satisfies PlacePlan
