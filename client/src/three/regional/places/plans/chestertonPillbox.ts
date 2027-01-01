import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// n5071069021. EA TL4560 first and last returns put the flat roof about
// 4.6 m east of the point marker. Estimate its outline from the two
// opposed views on the Abbey–Chesterton Bridge. Keep the entry sealed.
export const side = 3.36
export const corners = Array.from({ length: 6 }, (_, i): Vec2 => {
  const a = -0.45 + ((i + 0.5) * Math.PI) / 3
  return [2685.5 + side * Math.cos(a), -1832.86 + side * Math.sin(a)]
})
const [a, b, c, d, e, f] = corners

export default {
  bounds: [2677, -1846, 2692, -1825],
  solids: [
    ['river', [a, b, c, d], 3.38, 'ground'],
    ['inland', [d, e, f, a], 3.16, 'ground'],
  ],
  trees: [[2680.61, -1835.27, 6.45, 5.4]],
} satisfies PlacePlan
