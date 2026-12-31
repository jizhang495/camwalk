import { rigid } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { edge, paintYard } from '../yardParts'
import { angle, plaque, yard } from './plans/marfieldCourt'

export default {
  *paint(k) {
    const { edges, ...grounds } = yard
    yield* paintYard(k, grounds)
    for (const wall of edges) {
      if (wall.kind === 'hedge') clippedHedge(k, wall.line, wall.height, wall.depth, wall.tint)
      else edge(k, wall)
      yield
    }
    const [x, z] = plaque
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, angle, () => {
        k.box(0, 0.762, 0, 2.587, 0.263, 0.066, 'honedStone:#c6b291')
        k.sign(0, 0.762, 0.047, 2.495, 0.239, 'MARFIELD COURT', '#d5c39f', '#2d211b', 0, {
          font: 'Georgia,serif',
          weight: 700,
          height: 0.827,
          border: false,
        })
      })
    )
    yield
  },
} satisfies Place
