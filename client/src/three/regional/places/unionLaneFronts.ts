import { foliage, leafyShrub } from '../../plants'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { arch, grounds } from './plans/unionLaneFronts'

export default {
  *paint(k) {
    yield* paintYard(k, grounds)
    onGround(k, arch.at, arch.yaw, () => {
      const leaves = foliage('#667d36')
      for (const side of [-1, 1])
        leafyShrub(k, [side * arch.half, -0.022, 0], 0.537, 2.569, leaves, {
          seed: 3 + side,
          size: 0.19,
          cards: 42,
        })
      // The underside rises slightly towards the middle. Keep well
      // above the path, with a level top cut.
      for (let i = -2; i <= 2; i++) {
        const y = 2.218 - i * i * 0.046
        leafyShrub(k, [(i * arch.half) / 2, y, 0], 0.648, 2.916 - y, leaves, {
          seed: 7 + i,
          size: 0.182,
          cards: 22,
        })
      }
    })
  },
} satisfies Place
