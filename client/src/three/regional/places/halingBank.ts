import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { fringe } from '../grantchesterFringe'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import { bench, bush, frontage, gate, notice, stake, west, yaw } from './plans/halingBank'

// Cambridge FP 13 on the north bank of The Reach. The June 2026 view
// shows the low retaining boards, private gate, clipped hedge and seats.
// The January 2022 photographs predate completion of the housing.
// https://www.geograph.org.uk/photo/8344613
// https://www.geograph.org.uk/photo/7064995
// https://www.geograph.org.uk/photo/7844169
const iron = 'metal:#26272a'
const zinc = 'metal:#b6bcba'
const north: Vec2[] = [
  [2751.4, -1825.8],
  [2730, -1822.1],
  [2723.9, -1821.4],
  [2699.2, -1818.4],
  [2692.8, -1817.4],
]

// Black metal memorial bench n9044405559. Keep the small plaque on
// the backrest. Its dimensions are estimates from across the river.
function memorial(k: Kit) {
  stand(k, bench, yaw, () => {
    for (const x of [-0.88, 0.88]) {
      k.box(x, 0.19, 0.185, 0.056, 0.51, 0.065, iron)
      k.box(x, 0.42, -0.194, 0.056, 0.97, 0.065, iron, -0.134)
      k.box(x, 0.382, 0, 0.06, 0.086, 0.48, iron)
      k.rod(x, 0.4, 0.18, x, 0.645, 0.143, 0.026, iron, 6)
      k.rod(x, 0.645, 0.143, x, 0.645, -0.22, 0.026, iron, 6)
    }
    for (let j = 0; j < 7; j++) {
      k.box(0, 0.44, -0.16 + 0.063 * j, 1.94, 0.034, 0.056, 'metal:#393a3c')
      k.box(0, 0.527 + 0.056 * j, -0.179 - 0.007 * j, 1.94, 0.05, 0.03, iron, -0.134)
    }
    k.box(0, 0.772, -0.188, 0.21, 0.076, 0.013, zinc, -0.134)
  })
}

function frontageGate(k: Kit) {
  stand(k, gate.centre, gate.yaw, () => {
    for (const x of [-gate.width / 2, gate.width / 2]) {
      k.box(x, 0.5, 0, 0.092, 1.21, 0.092, iron)
      k.box(x, 1.115, 0, 0.109, 0.034, 0.109, iron)
    }
    for (const h of [0.12, 0.95]) k.box(0, h, 0, gate.width - 0.095, 0.046, 0.054, iron)
    for (let i = 1; i < 13; i++) k.box((i / 13 - 0.5) * gate.width, 0.535, 0, 0.019, 0.82, 0.019, iron)
    k.box(gate.width * 0.38, 0.847, 0.013, 0.136, 0.161, 0.042, iron)
    k.box(gate.width * 0.365, 0.874, 0.057, 0.117, 0.023, 0.035, zinc)
  })
}

// The sign stands between the towpath and the low timber edge.
// The green board, circular blue badge and two lines below it are
// visible in Sutton's June view. The lettering is indistinct.
function marker(k: Kit) {
  stand(k, notice, 1.15, () => {
    k.cyl(0, 1.47, 0, 0.041, 0.043, 3.16, zinc, 7)
    k.box(0, 2.713, 0.052, 0.76, 0.836, 0.031, zinc)
    k.box(0, 2.713, 0.071, 0.713, 0.788, 0.011, 'enamel:#206044')
    k.cyl(0, 2.89, 0.083, 0.187, 0.187, 0.01, 'enamel:#2266a8', 16, Math.PI / 2)
    const white = 'enamel:#ecebe0'
    k.cyl(0, 2.979, 0.093, 0.029, 0.029, 0.012, white, 7, Math.PI / 2)
    k.box(0, 2.891, 0.094, 0.055, 0.107, 0.009, white)
    for (const sign of [-1, 1]) {
      k.rod(0, 2.852, 0.094, sign * 0.038, 2.763, 0.094, 0.013, white, 5)
      k.rod(0, 2.93, 0.094, sign * 0.07, 2.881, 0.094, 0.013, white, 5)
    }
    for (const y of [2.42, 2.548, 2.665]) k.box(0, y, 0.081, y > 2.64 ? 0.71 : 0.48, 0.022, 0.009, white)
  })
  stand(k, stake, 0, () => {
    k.cyl(0, 0.203, 0, 0.05, 0.055, 0.587, iron, 7)
    k.cyl(0, 0.425, 0, 0.052, 0.052, 0.062, 'enamel:#a44334', 7)
  })
}

function* riverside(k: Kit) {
  const rand = rng(8344613)
  yield* fringe(k, north, false)
  yield* alongParts(k, north, 2.38, (w) => {
    // Recess the boards below the worn turf. The south face looks out
    // across the Cam, just in front of the regular stone river wall.
    k.box(0, -0.224, -0.209, w + 0.013, 0.19, 0.109, 'weatheredOak:#5d4c3d')
    k.box(-w / 2, -0.36, -0.27, 0.092, 0.635, 0.085, 'weatheredOak:#413b31')
    for (let j = 0; j < 14; j++) {
      const x = rand(w) - w / 2,
        z = 0.06 + rand(0.73)
      const spike = rand() < 0.07
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, -0.06, z], 0.16 + rand(spike ? 0.37 : 0.13), 0.26, spike ? '#ac925a' : '#979150', {
          cards: 2,
          seed: rand(6.28),
          spikes: spike,
        })
      )
    }
  })
  absolute(k, () => {
    const [x, z] = bush
    leafyShrub(k, [x, k.ground(x, z) - 0.15, z], 2.68, 1.56, foliage('#687e42'), { seed: 5.2, cards: 128 })
    for (const [x, z] of [north[0], north.at(-1)!]) {
      clump(k, [x, k.ground(x, z) - 0.15, z], 0.55, 0.68, '#819043', { cards: 16 })
    }
  })
}

export default {
  *paint(k) {
    clippedHedge(k, frontage, 1.16, 0.65, '#3b602d')
    yield
    clippedHedge(k, west, 1.18, 0.46, '#466535')
    yield
    frontageGate(k)
    memorial(k)
    marker(k)
    yield
    yield* riverside(k)
    // Keep the basin outlet and w1324475015 free. The intermittent
    // basin w1015911337 occupies the hollow inside the north ramp.
    const rand = rng(1015911337)
    yield* alongParts(
      k,
      [
        [2707.8, -1834.15],
        [2710.53, -1830.87],
        [2714.21, -1830.25],
        [2717, -1832.14],
      ],
      1.32,
      (w) => {
        for (let i = 0; i < 14; i++) {
          const x = rand(w) - w / 2,
            z = rand(1.14) - 0.23
          const spikes = rand() < 0.24
          rigid(k, k.ground(x, z), () =>
            clump(k, [x, -0.12, z], 0.48 + rand(0.62), 0.42, spikes ? '#b1996a' : '#818342', {
              seed: rand(6.28),
              cards: 3,
              spikes,
            })
          )
        }
      }
    )
  },
} satisfies Place
