import type { Kit } from '../kit'
import { boardFence, gardenWall, pave, shrub } from './placeParts'
import type { Yards } from './terraceYards'

const bricks = ['stock:#b6b2a4', 'stock:#c1bba8', 'stock:#a9a598'],
  boards = ['#8a7a62', '#7b7263', '#94805f']
/** Paving, walls, fences and bushes of terraceYards.ts. */
export function* layYards(k: Kit, { paved, fences, shrubs }: Yards) {
  for (const { outline, finish } of paved) pave(k, outline, 0.012, finish)
  yield
  for (const [i, { line, kind, high }] of fences.entries()) {
    if (kind === 'brick') gardenWall(k, line, high, bricks[i % 3], 'stock:#8f8b80')
    else boardFence(k, line, high, boards[i % 3])
    if (i % 8 === 7) yield
  }
  yield
  for (const [i, bush] of shrubs.entries()) {
    shrub(k, ...bush)
    if (i % 12 === 11) yield
  }
}
