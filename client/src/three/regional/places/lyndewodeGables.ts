import type { Vec2 } from '../../../geo'
import { roundHead, villaGables } from '../glissonGables'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'

// 12 and 10 Lyndewode Road. The April–May 2020 house photos in the w3241048
// study and p.33 of the 2012 New Town and Glisson Road appraisal identify
// Dutch gables and red dressings. April 2026 Street View looking south
// shows concave shoulders stepping up to a round head over a white sash.
// The radii and roof behind are estimates within the 2019 survey heights.
const profile: Vec2[] = [
  [1.5, 7.9],
  ...Array.from({ length: 6 }, (_, i): Vec2 => {
    const a = (i * Math.PI) / 10
    return [1.32 - 0.46 * Math.sin(a), 8.575 - 0.675 * Math.cos(a)]
  }),
  ...roundHead(0.675, 9.25),
]

export default {
  *paint(k) {
    // Come down onto the flat caps of the two projecting brick bays.
    yield* villaGables(k, ['w430553189', 'w134700803'], {
      profile,
      base: 6.16,
      out: 0.6,
      coping: coat('brick:#94604c').tint,
      light: [0.86, 7.15, 1.1],
    })
  },
} satisfies Place
