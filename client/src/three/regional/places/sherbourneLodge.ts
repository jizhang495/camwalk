import type { Kit } from '../../kit'
import { leafyShrub } from '../../plants'
import { panel } from '../../wallPanel'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { at, boxes, seats, yaw } from './plans/sherbourneLodge'

const gravel = 'aggregate:#c3a98d',
  stone = 'flags:#decec2',
  cane = 'matte:#797674',
  timber = 'weatheredOak:#dfb48a'

function settee(k: Kit) {
  k.box(0, 0.171, 0, 2.29, 0.393, 0.686, cane)
  k.box(0, 0.584, -0.29, 2.314, 0.454, 0.117, cane)
  for (const s of [-1, 1]) {
    k.box(1.107 * s, 0.504, 0.031, 0.108, 0.312, 0.648, cane)
    k.box(0.524 * s, 0.406, 0.037, 1.041, 0.078, 0.579, 'matte:#b0aaa5')
  }
  k.box(0, 0.175, 1.269, 1.008, 0.395, 0.549, cane)
  k.box(0, 0.384, 1.269, 1.011, 0.021, 0.558, 'glass:#a49e97')
  for (let i = 0; i < 11; i++) {
    const y = 0.068 + i * 0.026
    panel(k, 0, y, 0.347, 2.289, 0.009, '#575452')
    panel(k, 0, y, 1.547, 1.007, 0.009, '#575452')
    panel(k, 0, y + 0.413, -0.226, 2.111, 0.009, '#575452')
  }
}

function planter(k: Kit, seat: boolean) {
  const rim = 'stone:#f3d9ac'
  k.box(0, 0.329, 0, 0.928, 0.738, 0.928, 'render:#d6c2b3')
  k.box(0, 0.689, 0, 0.811, 0.032, 0.811, 'aggregate:#69503e')
  for (const s of [-1, 1]) {
    k.box(0, 0.723, s * 0.422, 0.991, 0.072, 0.15, rim)
    k.box(s * 0.422, 0.723, 0, 0.15, 0.072, 0.692, rim)
  }
  if (!seat) {
    leafyShrub(
      k,
      [0, 0.677, 0],
      0.646,
      0.142,
      {
        core: '#738338',
        tints: ['#678034', '#78953f', '#96ac51'],
      },
      { size: 0.108, cards: 17 }
    )
  } else {
    for (const z of [-0.154, 0, 0.154]) k.box(1.418, 0.421, z, 1.925, 0.087, 0.147, timber)
    k.box(1.418, 0.621, -0.246, 1.914, 0.354, 0.118, timber)
  }
}

export default {
  *paint(k) {
    // The garden route leads to the narrow glazed door on the return.
    // Leave the lawn and the front of each seat open.
    pave(
      k,
      [at(0, 0), at(0, 0.352), at(15.78, 0.352), at(15.78, 13.07), at(16.15, 13.07), at(16.15, 0)],
      0.011,
      gravel
    )
    pave(
      k,
      [
        at(0, 0.345),
        at(0, 1.547),
        at(14.581, 1.547),
        at(14.581, 10.023),
        at(9.722, 10.023),
        at(9.722, 11.072),
        at(-1.412, 11.072),
        at(-1.412, 12.471),
        at(12.557, 12.471),
        at(15.785, 11.461),
        at(15.785, 0.345),
      ],
      0.015,
      stone
    )
    // A short apron to the existing loop off Sherbourne Close.
    pave(k, [at(36.95, -11.051), at(37.309, -17.918), at(41.273, -17.381), at(40.126, -11.051)], 0.011, stone)
    yield
    onGround(k, at(-0.573, 4.422), yaw, () => {
      k.cyl(0, 0.16, 0, 1.354, 1.354, 0.45, 'render:#efebe7', 24)
      k.cyl(0, 0.387, 0, 1.261, 1.261, 0.012, 'aggregate:#6f5643', 24)
    })
    for (const { x, z, angle } of seats) onGround(k, at(x, z), yaw + angle, () => settee(k))
    yield
    boxes.forEach((x, i) => onGround(k, at(x, 10.532), yaw, () => planter(k, i < boxes.length - 1)))
  },
} satisfies Place
