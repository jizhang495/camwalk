import { rng } from '../../../art/pixel'
import { absolute } from '../../kit'
import { clump } from '../../plants'
import { streetLamp } from '../eddingtonGround'
import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import { offset } from '../yardPlan'
import { walk } from './plans/longRoadBusway'
import { hedges, lamps } from './plans/longRoadVerge'

export default {
  *paint(k) {
    for (const { at, yaw } of lamps) streetLamp(k, ...at, yaw, 6)
    yield
    for (const { line, height, depth } of hedges) {
      thicket(k, line, depth, height, { sprays: 4.1, rough: 0.18 })
      yield
    }
    // A taller green verge by the junction gives way to a broken line
    // of dry stems on the field edge, back from the walking surface.
    const rand = rng(7741151)
    for (let u = 35; u < 315; u += 10) {
      const lush = u >= 65 && u < 125
      absolute(k, () => {
        for (let i = 0; i < (lush ? 106 : 37); i++) {
          const [x, z] = offset(walk, u + rand(10), lush ? -1.74 - rand(1.37) : -3.74 - rand(1.08))
          const hue = lush ? (i % 3 ? '#518035' : '#76943e') : i % 3 ? '#aaa372' : '#727e3d'
          clump(k, [x, k.ground(x, z) - 0.038, z], 0.23 + rand(0.48), 0.36 + rand(0.31), hue, {
            seed: i + u,
            cards: 3,
            spikes: i % 3 !== 0,
          })
        }
      })
      yield
    }
  },
} satisfies Place
