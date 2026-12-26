import type { Vec2 } from '../../../geo'
import { villaGables } from '../glissonGables'
import type { Place } from '../placePainters'

// 7 and 8 St Paul's Road share one mapped footprint. The w4066407 study
// records clipped gables in the May 2020 Capturing Cambridge photographs.
// October 2024 Street View facing south-east shows straight dark rakes
// and a flat crest roughly two fifths of the width. Slates behind estimated.
const profile: Vec2[] = [
  [1.75, 7.5],
  [0.7, 9.1],
  [0, 9.1],
]

export default {
  *paint(k) {
    yield* villaGables(k, ['w171233687'], {
      profile,
      coping: 'stone:#605957',
      light: [0.9, 7.5, 1.05],
    })
  },
} satisfies Place
