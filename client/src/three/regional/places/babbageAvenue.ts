import { streetLamp } from '../eddingtonGround'
import type { Place } from '../placePainters'
import { lampHeight, lamps } from './plans/babbageAvenue'

export default {
  *paint(k) {
    for (const { at, yaw } of lamps) {
      streetLamp(k, ...at, yaw, lampHeight)
      yield
    }
  },
} satisfies Place
