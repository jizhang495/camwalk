import { rigid, terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { along, gardenWall, lampColumn, pave } from '../placeParts'
import { broadTree } from '../castleEndTrees'
import { bench } from '../wychfieldParts'
import { street } from './plans/sloaneCourt'
import {
  binYaw,
  bins,
  column,
  enclosure,
  first,
  glass,
  main,
  outward,
  seat,
  sign,
  stem,
} from './plans/stoneCross'

// Low red brick piers and a rounded cap break up the flint facing along Church Lane.
function boundary(k: Kit) {
  const brick = 'brick:#964c34:#a78c74:0.77'
  gardenWall(k, enclosure, 1.542, 'flint:#b3aa99', brick, 0.321)
  along(k, enclosure, 2.818, (d, _, last) => {
    for (const u of last ? [-d / 2, d / 2] : [-d / 2]) k.box(u, 0.752, 0, 0.309, 1.792, 0.395, brick)
    k.box(0, 1.612, 0, d + 0.017, 0.168, 0.358, brick)
    k.rod(-d / 2 - 0.042, 1.632, 0, d / 2 + 0.042, 1.632, 0, 0.173, brick, 10)
  })
  k.at(sign[0], 0, sign[1], outward, () => {
    for (const x of [-0.489, 0.488]) k.box(x, 0.638, 0, 0.046, 1.368, 0.053, 'metal:#373431')
    k.box(0, 1.311, 0, 1.179, 0.189, 0.064, 'enamel:#eee9da')
    k.sign(0, 1.311, 0.044, 1.163, 0.178, 'CHURCH LANE', 'transparent', '#27252a', 0, {
      font: 'Georgia,serif',
      weight: 500,
      tracking: 0.011,
      height: 0.832,
      border: false,
    })
  })
}

// Two separate apertures. On the recycling bin blue bands continue
// around the sides and under the black hood.
function collection(k: Kit) {
  const black = '#20282a'
  k.at(bins[0], 0, bins[1], binYaw, () => {
    for (const s of [-1, 1]) {
      const x = s * 0.273
      const tint = s > 0 ? '#2173b2' : '#6e9857'
      k.box(x, 0.474, 0, 0.534, 0.994, 0.606, black)
      k.box(x, 0.865, 0, 0.543, 0.036, 0.614, tint)
      k.box(x, 0.119, 0, 0.537, 0.043, 0.612, tint)
      k.box(x, 1.045, 0, 0.522, 0.253, 0.584, black)
      k.box(x, 1.198, 0, 0.545, 0.064, 0.635, '#384244')
      k.box(x, 1.248, 0, 0.431, 0.057, 0.492, '#41494a')
      k.box(x, 1.042, 0.301, 0.436, 0.184, 0.052, tint)
      panel(k, x, 1.041, 0.331, 0.372, 0.114, '#13171b')
      panel(k, x, 0.604, 0.305, 0.212, 0.302, tint)
      for (const y of [0.534, 0.503]) panel(k, x, y, 0.308, 0.159, 0.011, '#d5dfd7')
    }
  })
}

export default {
  *paint(k) {
    const p = street.at
    pave(
      k,
      [
        p(first[0], first[3]),
        p(main[0], first[3]),
        p(main[0], main[3]),
        p(glass[1], glass[3]),
        p(glass[1], glass[2]),
        p(glass[0], glass[2]),
        p(glass[0], -6.781),
        p(58.113, -6.781),
        // Meet the turn of cycleway w1067405206 at its southern edge.
        p(60.556, -6.781),
        p(62.671, -4.379),
        p(62.813, 3.111),
        p(62.467, 7.761),
        p(first[0], 6.338),
      ],
      0.011,
      'asphalt:#94877b'
    )
    // Flush rectangular access cover in the asphalt in front of the bench.
    pave(k, [p(60.577, -0.912), p(61.522, -0.912), p(61.522, 2.367), p(60.577, 2.367)], 0.018, 'metal:#524d48')
    pave(
      k,
      [p(60.609, -0.879), p(61.489, -0.879), p(61.489, 2.334), p(60.609, 2.334)],
      0.022,
      'asphalt:#9a9385'
    )
    for (let i = 0; i < 3; i++) {
      const x = 29.162 + i * 1.418
      pave(k, [p(x, 3.649), p(x + 1.413, 3.649), p(x + 1.413, 6.472), p(x, 6.472)], 0.02, 'flags:#c5b9a1')
    }
    terrain(k, () => {
      boundary(k)
      collection(k)
      k.at(seat[0], 0, seat[1], outward, () => bench(k, 2.246, 'enamel:#35413a'))
    })
    yield
    lampColumn(k, ...column, street.yaw, 10.726, 'metal:#939998')
    // A broad low fork stands above the flint wall. The March photograph
    // shows the pollard with bare branches. Use the summer leaf cover here.
    broadTree(k, {
      at: stem,
      h: 9.532,
      r: 4.538,
      girth: 0.193,
      clear: 3.274,
      stems: 3,
      bark: 'bark:#4d4437',
      tints: ['#64804a', '#658040', '#739354', '#789154'],
      limbs: 16,
      sprays: 46,
      size: 0.507,
      tight: 0.84,
    })
  },
} satisfies Place
