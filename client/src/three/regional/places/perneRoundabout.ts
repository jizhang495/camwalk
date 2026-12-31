import { perneRoundabout, splitterIslands } from '../perneRoundabout'
import type { Place } from '../placePainters'

export default {
  *paint(k) {
    perneRoundabout(k)
    yield
    splitterIslands(k)
  },
} satisfies Place
