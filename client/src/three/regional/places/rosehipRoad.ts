import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { onGround } from '../brickWalls'
import { coat, panel as masonry } from '../homeFinish'
import type { Place } from '../placePainters'
import { pave, pitched, shrub, walls } from '../placeParts'
import { back, clear, court, eave, front, left, ridge, right, upper, yaw } from './plans/rosehipRoad'

const brick = coat('gault:#c4a181')
const cedar = coat('plank:#966c50')
const black = 'metal:#323331'
const trim = 'enamel:#e2dbca'

function dormer(k: Kit) {
  k.box(0, 4.457, -1.372, 1.386, 1.429, 2.102, '#a8a092')
  k.box(0, 5.184, -1.354, 1.473, 0.094, 2.213, trim)
  k.box(0, 5.245, -1.354, 1.553, 0.043, 2.291, 'metal:#696758')
  k.box(0, 4.437, -0.284, 1.102, 1.246, 0.117, black)
  for (const s of [-1, 1]) windowGlass(k, 0.259 * s, 4.436, -0.219, 0.446, 1.112, 19)
  k.box(0, 3.784, -0.281, 1.522, 0.048, 0.266, 'metal:#9b9382')
}

// The red door of no. 7 is at ground level in the adjoining study.
// This narrow outline is only its upper room over the through drive.
function bridge(k: Kit, site: Feature) {
  for (const pier of [left, right])
    walls(k, site, clear, ({ w }, base) => masonry(k, -w / 2, w / 2, base, clear, 0, brick), pier)
  walls(
    k,
    site,
    eave,
    ({ w }, _, i) => {
      masonry(k, -w / 2, w / 2, clear, eave, 0, cedar)
      if (i % 2) return
      k.box(0, eave - 0.071, 0.047, w, 0.143, 0.104, trim)
      k.box(0, eave + 0.018, 0.113, w, 0.068, 0.106, black)
      k.box(-w / 2 + 0.115, 1.719, 0.067, 0.064, 3.64, 0.074, black)
      dormer(k)
    },
    upper
  )
  const [x, z] = court(1.867, -(front + back) / 2)
  k.at(x, 0, z, yaw, () => {
    k.box(0, clear + 0.063, 0, 3.754, 0.126, back - front, '#847769')
    pitched(k, {
      w: 2.019,
      d: (back - front) / 2,
      eaves: eave,
      ridge,
      finish: 'plain:#5b4d40',
      wall: cedar.tint,
      over: 0.089,
      trim,
    })
  })
}

// The court tapers to the opening. The block paving and planting
// pocket flank the head of the service way.
export default {
  homes: { w206134441: bridge },
  *paint(k) {
    pave(
      k,
      [court(-5.669, 0.098), court(-3.18, 0.047), court(-3.159, 1.093), court(-5.484, 1.317)],
      -0.009,
      '#685746'
    )
    pave(
      k,
      [
        court(-3.158, 0.079),
        court(8.944, 0.123),
        court(8.739, 2.896),
        court(-5.814, 3.824),
        court(-5.638, 1.284),
        court(-3.14, 1.115),
      ],
      -0.011,
      'flags:#b1a594'
    )
    pave(
      k,
      [court(-0.026, -front), court(3.968, -front), court(3.95, 0.129), court(-0.034, 0.073)],
      -0.013,
      'flags:#b4a794'
    )
    pave(
      k,
      [court(0.121, -front), court(3.835, -front), court(3.608, -back), court(-0.058, -back)],
      -0.014,
      'flags:#b3a28b'
    )
    for (const [u, h] of [
      [-5.146, 0.921],
      [-4.818, 0.716],
      [-3.862, 0.372],
    ])
      shrub(k, ...court(u, 0.615), h, u < -4 ? '#785942' : '#637448')
    yield
    onGround(k, court(0, 0), yaw, () => {
      // Utility boxes and the folded metal light either side of the red door.
      k.box(-1.229, 2.066, 0.087, 0.123, 0.236, 0.134, 'metal:#afa78c')
      k.box(-1.229, 2.065, 0.166, 0.106, 0.128, 0.057, '#e6dfc9')
      k.box(-5.258, 2.527, 0.13, 0.194, 0.199, 0.139, black)
      k.box(-4.383, 0.22, 0.167, 0.057, 0.438, 0.076, 'metal:#afa597')
      k.box(4.316, 0.98, 0.075, 0.413, 0.542, 0.166, 'enamel:#e1d8c5')
    })
  },
} satisfies Place
