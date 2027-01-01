import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { beds, yard, yaw } from './plans/hurstGarage'

// Six frosted lights run across the old pair of boarded garage doors.
function garage(k: Kit) {
  const x = 16.036,
    frame = 'enamel:#2d312e'
  for (let i = 0; i < 16; i++) {
    const colour = i % 3 === 1 ? 'weatheredOak:#39302b' : 'weatheredOak:#302b27'
    k.box(x + (i - 7.5) * 0.145, 0.95, -0.026, 0.143, 2.09, 0.094, colour)
  }
  for (const end of [-1, 1]) k.box(x + end * 1.178, 1.218, 0.016, 0.077, 2.698, 0.123, frame)
  for (let i = 0; i < 6; i++) {
    const u = x + (i - 2.5) * 0.382
    k.box(u, 2.29, -0.023, 0.368, 0.494, 0.069, 'glass:#75858a')
    if (i) k.box(u - 0.191, 2.284, 0.029, 0.021, 0.537, 0.03, frame)
  }
  k.box(x, 2.015, 0.012, 2.38, 0.071, 0.083, frame)
  k.box(x, 2.634, 0.006, 2.415, 0.187, 0.111, frame)
  k.box(x, 1.015, 0.026, 0.04, 2.002, 0.052, 'enamel:#25231f')
  k.box(x - 0.06, 0.917, 0.067, 0.043, 0.034, 0.015, 'metal:#ab9163')
}

// Five uprights run straight to the rake, with only the low tie beam.
// The return beside the shared porch has brick teeth like the outer corner.
function timber(k: Kit, x: number, sign: number) {
  const paint = 'enamel:#293544'
  k.box(x, 5.372, 0.642, 4.245, 0.182, 0.061, paint)
  for (let i = -2; i <= 2; i++) {
    const h = 1.876 - 0.592 * Math.abs(i)
    k.box(x + 0.635 * i, 5.46 + h / 2, 0.639, 0.127, h, 0.058, paint)
  }
  const jamb = x + 2.156 * sign,
    red = masonry('brick:#954e39')
  k.box(jamb, 2.974, 0.041, 0.24, 4.788, 0.084, red)
  for (let j = 0; j < 10; j++) k.box(jamb - 0.179 * sign, 1.008 + 0.45 * j, 0.039, 0.117, 0.221, 0.087, red)
  k.box(jamb + 0.157 * sign, 3.876, 0.076, 0.067, 2.949, 0.072, 'enamel:#35383a')
}

function porch(k: Kit) {
  const beam = 'enamel:#42433e'
  k.box(7.591, 1.083, 0.663, 0.318, 2.391, 0.294, masonry('brick:#934e36'))
  k.box(7.541, 2.332, 0.415, 5.061, 0.095, 0.849, 'ribbedMetal:#797d75')
  k.box(7.541, 2.236, 0.765, 5.077, 0.138, 0.086, beam)
}

function planting(k: Kit) {
  const wood = 'weatheredOak:#695339'
  const leaves = ['#809555', '#9b9e63', '#8f974e', '#748745'].map((t) => foliage(t))
  beds.forEach(({ centre: [x, z], wide, deep }, j) => {
    k.at(x, terrainHeight(x, z), z, yaw, () => {
      for (let row = 0; row < 3; row++) {
        const h = 0.032 + row * 0.151
        for (const side of [-1, 1]) {
          k.box(0, h, (side * (deep - 0.097)) / 2, wide, 0.149, 0.097, wood)
          k.box((side * (wide - 0.096)) / 2, h, 0, 0.098, 0.149, deep - 0.184, wood)
        }
      }
      k.box(0, 0.303, 0, wide - 0.166, 0.123, deep - 0.158, 'matte:#4c3f31')
      for (let i = 0; i < 7; i++) {
        const u = (i - 3) * 0.393,
          h = 0.526 + 0.131 * Math.sin(i * 1.857) + (j ? 0 : 0.184)
        leafyShrub(k, [u, 0.324, 0.189 * Math.cos(i * 2.2)], 0.889, h, leaves[(i + 2 * j) % 4], {
          seed: i * 3.13 + j,
          size: 0.259,
          cards: 26,
          sides: 5,
        })
        if (j) clump(k, [u, 0.339, 0.276], h * 0.876, 0.478, '#929263', { seed: i + 0.4, cards: 8 })
      }
    })
  })
}

export default {
  *paint(k) {
    const [home] = homePlans.get('w170739015')!
    const {
      frame: { x, z, dx, dz },
      datum,
    } = home
    k.at(x, datum, z, Math.atan2(-dz, dx), () => {
      timber(k, 2.34, 1)
      timber(k, 12.42, -1)
      porch(k)
      garage(k)
    })
    yield
    yield* paintYard(k, yard)
    planting(k)
  },
} satisfies Place
