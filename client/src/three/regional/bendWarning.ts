import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

/** Standard double bend triangle, centred at y and facing local +Z. */
export function bendWarning(k: Kit, y: number) {
  for (const [r, depth, finish] of [
    [0.43, 0.04, 'enamel:#af2623'],
    [0.309, 0.045, '#f1f0e8'],
  ] as const)
    k.tri([-0.866 * r, y - r / 2, depth], [0.866 * r, y - r / 2, depth], [0, y + r, depth], finish)
  const line: Vec2[] = [
    [-0.06, y - 0.123],
    [-0.06, y - 0.065],
    [0.061, y + 0.012],
    [-0.021, y + 0.086],
    [-0.021, y + 0.136],
  ]
  for (let i = 1; i < line.length; i++) k.rod(...line[i - 1], 0.051, ...line[i], 0.051, 0.018, '#1d2021', 5)
}
