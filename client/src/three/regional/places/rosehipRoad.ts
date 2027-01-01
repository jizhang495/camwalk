import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { onGround } from '../brickWalls'
import { coat, panel as masonry, sheet as strip } from '../homeFinish'
import type { Place } from '../placePainters'
import { pave, pitched, sheet, shrub, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { back, clear, court, eave, front, left, ridge, right, upper, yard, yaw } from './plans/rosehipRoad'

const brick = coat('gault:#c4a181')
const cedar = coat('plank:#533528')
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
      // Projecting boards alternate between golden and silvered cedar.
      const count = Math.round(w / 0.16),
        gap = w / count
      for (let j = 0; j < count; j++) {
        const x = -w / 2 + j * gap
        strip(
          k,
          x + 0.008,
          x + gap - 0.008,
          clear + 0.008,
          eave - 0.139,
          0.019,
          ['#895841', '#96634b', '#704c3d', '#a16a4f', '#895943'][j % 5]
        )
      }
      k.box(0, eave - 0.071, 0.047, w, 0.143, 0.104, trim)
      k.box(0, eave + 0.018, 0.113, w, 0.068, 0.106, black)
      k.box(-w / 2 + 0.115, 1.719, 0.067, 0.064, 3.64, 0.074, black)
      dormer(k)
    },
    upper
  )
  const [x, z] = court(1.867, -(front + back) / 2)
  // The surveyed floor narrows towards the back. Its soffit follows
  // those two actual edges, with no projecting rectangular fascia.
  sheet(k, upper.map(([u, v]): P3 => [u, clear, v]).reverse(), '#847769')
  k.at(x, 0, z, yaw, () => {
    pitched(k, {
      w: 2.019,
      d: (back - front) / 2,
      eaves: eave,
      ridge,
      finish: 'plain:#493d35',
      wall: cedar.tint,
      over: 0.089,
      trim,
    })
  })
}

// Contrasting finishes on the facing returns. The narrow boarding
// on 7 runs horizontally as far as the dark casements.
function seventh(k: Kit) {
  const face = yaw - Math.atan2(0.066, 5.64)
  // The board ends continue round the visible side of the house
  // as far as the lower slope of the room above the drive.
  onGround(k, court(0, 0), face + Math.PI / 2, () => {
    for (let i = 0; i < 16; i++) {
      const y = 2.458 + i * 0.17
      const end = front + (Math.max(0, y - eave) * ((back - front) / 2)) / (ridge - eave)
      strip(k, 0, end, y, y + 0.014, 0.022, '#87786a')
    }
  })
  onGround(k, court(0, 0), face, () => {
    for (let i = 0; i < 16; i++) {
      const y = 2.458 + i * 0.17
      const runs =
        y < 3.795
          ? [[-5.631, 0]]
          : [
              [-5.631, -4.636],
              [-3.352, -1.999],
              [-0.946, 0],
            ]
      for (const [l, r] of runs) strip(k, l, r, y, y + 0.014, 0.021, '#857768')
    }
    // Small brass numeral over the letter box and a stepped hood.
    k.box(-2.148, 1.66, 0.069, 0.138, 0.198, 0.044, black)
    k.sign(-2.148, 1.844, 0.104, 0.119, 0.119, '7', '#992a2a', '#e4c38c', 0)
    for (let i = 0; i < 3; i++)
      k.box(-2.148, 2.358 + i * 0.044, 0.258, 1.584 + 0.067 * i, 0.033, 0.571 + 0.046 * i, trim)
    k.box(-0.413, 2.551, 0.061, 0.068, 5.193, 0.079, black)
    k.box(-0.371, 0.084, 0.284, 0.488, 0.201, 0.636, 'castConcrete:#b29b78')
  })
}

// Weathered vertical seams and a Juliet rail on the far side of the
// planting pocket, above the brick plinth on no. 5.
function fifth(k: Kit) {
  onGround(k, [113.1, -3341.2], Math.atan2(0.9, 8.2), () => {
    for (let j = 1; j < 46; j++) {
      const x = j * 0.179
      const high = x > 5.86 && x < 7.683 ? 2.938 : 7.563
      strip(k, x - 0.009, x + 0.009, 2.505, high, 0.027, j % 3 ? '#493c36' : '#897261')
    }
    for (const y of [5.59, 6.584]) k.box(6.761, y, 0.177, 1.573, 0.038, 0.04, black)
    for (let i = -6; i <= 6; i++) k.box(6.761 + i * 0.128, 6.083, 0.178, 0.017, 0.979, 0.025, black)
    for (const x of [5.994, 7.534]) k.box(x, 6.577, 0.081, 0.043, 0.042, 0.199, black)
    k.box(7.876, 3.742, 0.062, 0.076, 7.622, 0.081, black)
  })
}

// The court tapers to the opening. The block paving and planting
// pocket flank the head of the service way.
export default {
  homes: { w206134441: bridge },
  *paint(k) {
    yield* paintYard(k, yard)
    seventh(k)
    fifth(k)
    yield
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
      'pavers:#e3ddcf'
    )
    pave(
      k,
      [court(-0.026, -front), court(3.968, -front), court(3.95, 0.129), court(-0.034, 0.073)],
      -0.013,
      'pavers:#e4decd'
    )
    pave(
      k,
      [court(0.121, -front), court(3.835, -front), court(3.608, -back), court(-0.058, -back)],
      -0.014,
      'pavers:#dfd8c6'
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
