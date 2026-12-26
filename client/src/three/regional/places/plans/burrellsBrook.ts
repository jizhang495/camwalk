import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

/** Metres along w147411992 from its garden end, then to its right. */
const span = Math.hypot(7.6, 9.2)
export const bridgeAt = (s: number, r: number): Vec2 => [
  -628.7 + (-7.6 * s + 9.2 * r) / span,
  -291.1 + (-9.2 * s - 7.6 * r) / span,
]
export const parapets = [-1.12, 1.12].map((r): [Vec2, Vec2] => [bridgeAt(-0.2, r), bridgeAt(12, r)])
export const piers = [-1.26, 1.26].map((r): [Vec2, Vec2] => [bridgeAt(-0.9, r), bridgeAt(-0.2, r)])

// Estimate the western bend from the orchard footbridge w1368332204
// and the low ground between its two paths. The middle reach follows
// the 1 m ground survey. Continue its last bend into the trees on the
// low side of Fellows' Walk. Half widths and bank heights are estimates.
const sections: [x: number, z: number, half: number, rise: number][] = [
  [-715.8, -221.05, 0.74, 0],
  [-715.08, -221.85, 0.78, 0],
  [-711.5, -225.6, 0.92, 0.21],
  [-706, -229.4, 1.02, 0.16],
  [-699.4, -232, 0.85, 0.24],
  [-694.6, -235.2, 0.82, 0.28],
  [-690.3, -239.3, 1.23, 0.25],
  [-683.8, -244.4, 1.08, 0.17],
  [-679.5, -249.5, 0.89, 0.18],
  [-675.4, -254.4, 0.72, 0.24],
  [-669.7, -258.3, 1.05, 0.25],
  [-665.1, -262.7, 1.28, 0.19],
  [-660.5, -268, 1.1, 0.17],
  [-655, -275, 0.85, 0.28],
  [-650, -279.4, 0.98, 0.23],
  [-645.4, -281.8, 0.91, 0.16],
  [-641, -284.6, 1.18, 0.22],
  [-637.4, -287.4, 1.24, 0.28],
  [-634.7, -290.7, 1.06, 0.21],
  [...bridgeAt(4.85, -1.12), 1.1, 0],
  [...bridgeAt(5.03, 1.12), 1.16, 0],
  [-628.6, -297.4, 1.32, 0.24],
  [-622, -298.7, 1.11, 0.25],
  [-614, -299.4, 0.79, 0.2],
  [-606, -300.8, 1.14, 0.18],
  [-601.9, -302.3, 1.02, 0.23],
  [-598.6, -304.8, 0.86, 0.26],
  [-596.1, -308.7, 0.99, 0.17],
  [-592.8, -313.8, 1.14, 0.21],
  [-591.1, -318.2, 0.93, 0.18],
  [-588.9, -321.4, 0.68, 0.16],
  [-585.8, -322.8, 0.52, 0.12],
  [-583.7, -324.1, 0.36, 0.11],
  [-582.4, -325.6, 0.16, 0.06],
]

/** A common cross section for the water, raised banks and walking guard. */
export const brook = sections.map(([x, z, half, rise], i) => {
  const a = sections[Math.max(0, i - 1)],
    b = sections[Math.min(sections.length - 1, i + 1)]
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  // At a deck edge, cut the channel exactly along the parapet.
  const [u, v] = rise
    ? [(a[1] - b[1]) / d, (b[0] - a[0]) / d]
    : i < 2
      ? [3 / Math.hypot(3, 2.7), 2.7 / Math.hypot(3, 2.7)]
      : [7.6 / span, 9.2 / span]
  const at = (r: number): Vec2 => [x + r * u, z + r * v]
  return { at, half, rise }
})

const water: NonNullable<PlacePlan['solids']> = []
for (let i = 1; i < brook.length; i++) {
  const a = brook[i - 1],
    b = brook[i]
  if (!a.rise && !b.rise) continue // the two mapped crossings
  const l = a.half + 0.4,
    r = b.half + 0.4
  water.push(['water-' + i, [a.at(-l), a.at(l), b.at(r), b.at(-r)], 0.35])
}

export default {
  bounds: [-718, -329, -579, -219],
  ways: ['w147411992'],
  walls: [
    ...parapets.map((line, i): [string, Vec2[], number, number] => ['parapet-' + i, line, 0.16, 1.1]),
    ...piers.map((line, i): [string, Vec2[], number, number] => ['pier-' + i, line, 0.5, 1.4]),
  ],
  solids: water,
  trees: [
    [-702.8, -226.9, 8.3, 5.4],
    [-684.5, -239.6, 10.5, 6],
    [-674.8, -260.1, 8.9, 5.7],
    [-592.4, -322.7, 11.3, 7.1],
    [-584.6, -319.1, 8.4, 5.4],
  ],
} satisfies PlacePlan
