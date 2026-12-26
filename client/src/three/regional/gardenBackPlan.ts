import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'

// Stretten Avenue, Garden Walk and Selwyn Gardens. Each run has one
// finish and height, followed by the posts at the ends and each turn.
// A double gate has a third post where the garden divider meets it.
const depth = { board: 0.1, stain: 0.1, weathered: 0.1, gate: 0.12, privet: 0.62, hedge: 0.72 }
type Run = [finish: keyof typeof depth, height: number, start: Vec2, end: Vec2, ...turns: Vec2[]]
type Wall = NonNullable<PlacePlan['walls']>[number]

export function gardenBackPlan(bounds: NonNullable<PlacePlan['bounds']>, runs: Run[]) {
  const walls = runs.map(
    ([finish, height, ...line], i): Wall => [finish + '-' + i, line, depth[finish], height]
  )
  return { bounds, walls } satisfies PlacePlan
}
