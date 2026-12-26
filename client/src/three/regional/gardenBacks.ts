import type { gardenBackPlan } from './gardenBackPlan'
import type { Place } from './placePainters'
import { along, boardFence, hedge } from './placeParts'

export function gardenBacks({ walls }: ReturnType<typeof gardenBackPlan>): Place {
  return {
    *paint(k) {
      for (const [name, line, depth, height] of walls) {
        const finish = name.split('-')[0]
        if (finish === 'hedge' || finish === 'privet') {
          hedge(k, line, height, depth, finish === 'privet' ? '#648346' : '#587742')
        } else if (finish === 'gate') {
          // One closed leaf either side of the divider. The fence already
          // supplies the middle post. Hang each leaf at the house wall.
          along(k, line, Infinity, (width, _, last) => {
            const hand = last ? 1 : -1
            const leaf = width - 0.15
            const timber = 'matte:#765b43'
            k.box((hand * width) / 2, height / 2, 0, 0.11, height + 0.16, depth, timber)
            k.box(0, height / 2, 0, leaf, height - 0.1, 0.04, 'matte:#90765a')
            for (const y of [0.3, height - 0.3]) {
              k.box(0, y, 0.039, leaf, 0.09, 0.038, timber)
              k.box(hand * (leaf / 2 - 0.12), y, -0.028, 0.28, 0.042, 0.016, 'matte:#403d38')
            }
            const across = leaf - 0.1,
              rise = height - 0.69
            k.box(
              0,
              height / 2,
              0.039,
              Math.hypot(across, rise),
              0.075,
              0.036,
              timber,
              0,
              0,
              -hand * Math.atan2(rise, across)
            )
          })
        } else {
          const tint = finish === 'stain' ? '#80664f' : finish === 'weathered' ? '#928778' : '#927759'
          boardFence(k, line, height, tint)
        }
        yield
      }
    },
  }
}
