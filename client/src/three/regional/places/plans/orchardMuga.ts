import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// w191274822, the free-access games area beyond the padel courts.
// Preserve the gap between benches halfway down the east side.
export const yaw = Math.atan2(-6.5, 19.4)
export const game = frameAt([-231.1, -3398.1], yaw)
export const width = 20.45,
  deep = 26.785
export const clip = 1.18,
  gate = 1.267
export const half = width / 2,
  postGap = 1.542,
  wing = 5.623
export const boards: Vec2[][] = [
  [game(width, deep / 2 - gate), game(width, clip), game(width - clip, 0), game(half + wing, 0)],
  [game(width, deep / 2 + gate), game(width, deep - clip), game(width - clip, deep), game(half + wing, deep)],
  [
    game(half - wing, 0),
    game(clip, 0),
    game(0, clip),
    game(0, deep - clip),
    game(clip, deep),
    game(half - wing, deep),
  ],
]
export const baskets = [0, deep].map((z, i) => {
  const p = game(half, z),
    angle = yaw + i * Math.PI
  const at = frameAt(p, angle)
  return {
    p,
    angle,
    at,
    goal: [
      at(-wing, 0),
      at(-postGap, 0),
      at(-postGap, -1.055),
      at(postGap, -1.055),
      at(postGap, 0),
      at(wing, 0),
    ],
  }
})
export const lights = [game(-1.225, 1.009), game(-1.134, 25.451)]
export const seats = [game(width + 0.605, 9.814), game(width + 0.605, deep - 9.814)]
export const scrub = [
  game(-3.759, 0.216),
  game(-3.805, 25.572),
  game(-2.397, deep + 2.857),
  game(half + 3.311, deep + 3.346),
]
type Guard = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [-250, -3409, -205, -3361],
  walls: [
    ['scrub', scrub, 2.375, 2.756],
    ...boards.map((line, i): [string, Vec2[], number, number] => ['boards-' + i, line, 0.082, 1.207]),
    ...baskets.map(({ goal }, i): [string, Vec2[], number, number] => ['goal-' + i, goal, 0.099, 2.532]),
  ],
  solids: [
    ...lights.map((p, i): Guard => ['light-' + i, post(p, 0.17), 8.706]),
    ...seats.map((p, i): Guard => ['bench-' + i, plot(p, yaw, 0.543, 2.482), 0.893]),
  ],
  // Crown bands shared by the council aerial and EA first returns.
  trees: [
    [-220, -3402, 5.22, 3.728],
    [-224.17, -3402.59, 6.28, 4.65],
    [-229, -3404, 5.94, 4.147],
    [-233, -3406, 8.46, 3.264],
    [-239, -3398, 5.91, 3.361],
    [-241, -3393, 6.41, 4.483],
    [-241, -3389, 5.673, 4.014],
    [-242, -3385, 6.751, 4.234],
    [-248, -3388, 8.153, 4.037],
    [-245, -3380, 4.859, 3.447],
    [-246, -3375, 6.089, 4.118],
  ],
} satisfies PlacePlan
