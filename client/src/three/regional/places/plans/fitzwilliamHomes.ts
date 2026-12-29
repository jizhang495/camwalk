import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The two street faces run east from corner 0. Use the same cell shares,
// door order and canted widths as the painter, without loading its roofs.
function front([x, z]: Vec2, [u, v]: Vec2, row: string, shares: number[], bay: Vec2) {
  const length = Math.hypot(u - x, v - z)
  const dx = (u - x) / length,
    dz = (v - z) / length
  const point = ([a, b]: Vec2): Vec2 => [x + dx * a + dz * b, z + dz * a - dx * b]
  const unit = length / shares.reduce((s, n) => s + n, 0)
  const [width, out] = bay
  const guards: NonNullable<PlacePlan['solids']> = []
  let at = 0
  shares.forEach((n, i) => {
    if (row[i] === 'C') {
      // Both bay sizes take the standard 0.6 m splay of homeBlockPlan.
      const mid = at + (n * unit) / 2,
        l = mid - width / 2,
        r = mid + width / 2
      guards.push([
        'bay-' + x + '-' + i,
        [point([l, 0]), point([l + 0.6, -out]), point([r - 0.6, -out]), point([r, 0])],
        2.6,
      ])
    }
    at += n * unit
  })
  return { point, row, shares, bay, guards }
}

export const pair = front(
  [949.7, 1551.3],
  [970.1, 1542.5],
  '.WdCCd',
  [3.2, 4.8, 2.34, 4.39, 4.39, 3.1],
  [3.06, 0.86]
)
export const east = front([971.7, 1539.3], [998.3, 1529], 'CddCCddC', [4, 3, 3, 4, 4, 3, 3, 4], [3.18, 0.88])
export const rail: [Vec2, Vec2, number] = [[3.72, -0.42], [7.78, -0.42], 1.19]

export default {
  homes: ['w171046410', 'w171045220'],
  walls: [['area-rail', [pair.point(rail[0]), pair.point(rail[1])], 0.08, rail[2]]],
  solids: [...pair.guards, ...east.guards],
} satisfies PlacePlan
