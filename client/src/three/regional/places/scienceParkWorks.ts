import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { marker } from '../scienceParkParts'
import { x010, x011 } from './plans/scienceParkWorks'

function verge(k: Kit) {
  // First long bay of unit 28. Retain the path w1254005617 at the
  // junction with w237378904 and keep the planted bed on the wall side.
  k.at(1784.1, 0, -3122.4, Math.atan2(12.7, -22.9), () => {
    pave(
      k,
      [
        [2.16, 0.025],
        [4.664, 0.025],
        [4.677, 2.805],
        [2.145, 2.802],
      ],
      0.015,
      'flags:#aba89f'
    )
    pave(
      k,
      [
        [4.721, 0.19],
        [26.212, 0.198],
        [26.207, 4.349],
        [8.214, 2.839],
        [4.703, 2.825],
      ],
      0.016,
      'aggregate:#92806c',
      gravelUV
    )
    for (let j = 0; j < 21; j++) {
      const x = 5.13 + j * 1.029,
        z = 0.792 + 0.037 * Math.cos(j)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.024, z], 1.286, 0.786 + (j % 3) * 0.068, foliage(j % 2 ? '#c9d657' : '#b3c04c'), {
          seed: x,
          size: 0.241,
          cards: 75,
        })
      )
    }
    for (let j = 0; j < 15; j++) {
      const x = 8.329 + 1.202 * j,
        z = 1.923 + 0.051 * j
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.029, z], 1.767, 0.956 + 0.111 * Math.sin(x), foliage('#567438'), {
          seed: x,
          size: 0.264,
          cards: 92,
        })
      )
    }
    for (let i = 0; i < 4; i++) {
      const x = 4.973 + i * 0.355
      rigid(k, k.ground(x, 2.078), () =>
        clump(k, [x, 0.019, 2.078], 0.527, 0.632, '#809368', { seed: i, cards: 67 })
      )
    }
  })
}

export default {
  *paint(k) {
    marker(k, x010, '28', true)
    marker(k, x011, '34')
    rigid(k, k.ground(1751.766, -3136.935), () =>
      leafyShrub(k, [1751.766, -0.068, -3136.935], 0.472, 0.419, foliage('#4d672e'), {
        seed: 34,
        size: 0.117,
        cards: 67,
      })
    )
    yield
    verge(k)
  },
} satisfies Place
