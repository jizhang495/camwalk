import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { masonry } from '../ansteyOutbuildings'
import { cottage, terrace } from '../churchLanePairs'
import type { Place } from '../placePainters'
import { along, boardFence, pave } from '../placeParts'
import { wheeledBin } from '../yardParts'
import { lane, garage, store, gate, fence, bins, row, cedar, elm } from './plans/churchLanePairs'

const p = lane.at
const tar = 'asphalt:#928d87'

// The brown door is in a small red brick return. Its way through and
// the green boarded doors beside it remain private.
function yard(k: Kit) {
  const [l, r, b, f] = garage
  const brick = 'brick:#d69b7a:#b39981:0.8'
  masonry(k, garage, 2.48, brick)
  k.box((l + r) / 2, 2.492, (b + f) / 2, r - l + 0.097, 0.079, f - b + 0.163, '#473e37')
  k.box((l + r) / 2, 2.556, b + 0.081, r - l, 0.21, 0.197, brick)
  k.at(0, 0, b, Math.PI, () => {
    const x = -17.164
    k.box(x, 1.112, 0.024, 2.809, 2.269, 0.122, 'weatheredOak:#44372e')
    for (let j = 0; j < 26; j++)
      k.box(x + (j - 12.5) * 0.104, 1.101, 0.088, 0.097, 2.141, 0.025, 'weatheredOak:#5b4537')
    k.box(x, 1.037, 0.114, 0.073, 0.127, 0.033, 'metal:#8e866f')
  })
  const [a, c, d, g] = store
  const white = 'paintedStock:#dfd9cd'
  masonry(k, store, 2.931, white)
  k.box((a + c) / 2, 2.938, (d + g) / 2, c - a + 0.12, 0.092, g - d + 0.17, '#655f55')
  k.at((a + c) / 2, 0, d, Math.PI, () => {
    k.box(0, 1.094, 0.054, 1.971, 2.199, 0.088, 'weatheredOak:#1d503a')
    k.box(0, 2.172, 0.089, 2.128, 0.154, 0.161, 'weatheredOak:#635849')
    for (const s of [-1, 1]) {
      k.box(s * 0.474, 1.177, 0.117, 0.841, 1.762, 0.043, 'weatheredOak:#245540')
      k.box(s * 0.474, 1.139, 0.169, 1.921, 0.097, 0.065, '#255640', 0, 0, s * 1.118)
    }
  })
}

export default {
  homes: {
    w150907258(k) {
      k.at(lane.origin[0], 0, lane.origin[1], lane.yaw, () => terrace(k))
    },
    w430553221(k) {
      k.at(lane.origin[0], 0, lane.origin[1], lane.yaw, () => cottage(k, false))
    },
    w150907267(k) {
      k.at(lane.origin[0], -0.0354, lane.origin[1], lane.yaw, () => cottage(k, true))
    },
  },
  *paint(k) {
    // Keep the raised walk and kerb. Darker patches follow the edges of
    // the private threshold strip where it meets the pavement.
    pave(
      k,
      [
        p(-3.287, -1.838),
        p(elm[1], 0.299),
        p(elm[1], elm[2]),
        p(cedar[0], cedar[2]),
        ...fence.slice().reverse(),
        p(store[0], store[2]),
        p(garage[1], garage[2]),
        p(garage[0], garage[2]),
        gate[0],
        p(row[1], row[2]),
        p(row[0], row[2]),
        p(-3.467, -0.814),
      ],
      0.025,
      tar
    )
    for (const [x, w] of [
      [-1.429, 1.794],
      [3.883, 2.271],
      [8.085, 1.892],
      [11.371, 2.439],
    ]) {
      pave(k, [p(x, 1.112), p(x + w, 1.143), p(x + w, 2.511), p(x, 2.51)], 0.031, 'asphalt:#898683')
    }
    for (const [x, z] of bins) wheeledBin(k, x, z, lane.yaw + Math.PI, '#203455')
    yield
    const [x, z] = p(18.541, 4.165)
    rigid(k, k.ground(x, z), () => k.at(lane.origin[0], 0, lane.origin[1], lane.yaw, () => yard(k)))
    along(k, gate, 2, (w) => {
      const aged = 'weatheredOak:#817d5e'
      for (const h of [0.258, 0.818]) k.box(0, h, 0.029, w, 0.088, 0.048, aged)
      for (let i = 0; i < 13; i++) k.box(w * ((i + 0.5) / 13 - 0.5), 0.542, -0.027, 0.078, 1.031, 0.057, aged)
    })
    boardFence(k, fence, 1.866, '#876f59')
    for (const [i, [u, v, size]] of [
      [14.181, 3.144, 0.822],
      [15.383, 2.69, 0.509],
      [23.39, 4.475, 1.119],
      [15.387, 3.473, 0.978],
      [19.097, 7.173, 1.716],
    ].entries()) {
      const [x, z] = p(u, v)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.01, z], size, size * (i === 4 ? 1.822 : 1.143), foliage('#617333'), {
          seed: 761 + i,
          size: 0.195,
          cards: 68,
        })
      )
    }
  },
} satisfies Place
