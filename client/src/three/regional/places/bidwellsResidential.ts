import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { board, corner, end, front, sales, screen, turn, wing } from './plans/bidwellsResidential'

function lettering(k: Kit) {
  const [x, z] = board
  k.at(x, 0, z, sales.yaw, () => {
    const metal = 'metal:#89918f'
    for (const s of [-1, 1]) k.box(s * 0.851, 0.028, 0, 0.068, 0.229, 0.083, metal)
    k.box(0, 0.254, 0, 1.883, 0.421, 0.134, metal)
    k.box(0, 0.785, 0, 1.924, 0.772, 0.184, 'enamel:#112758')
    k.box(0.947, 0.785, 0, 0.03, 0.772, 0.189, 'enamel:#409cc4')
    k.sign(0, 0.662, 0.104, 1.456, 0.216, 'BIDWELLS', 'transparent', '#f4f5f4', 0, {
      border: false,
      tracking: 0.19,
      font: 'Arial,sans-serif',
      weight: 500,
    })
    for (const [u, y, w, a] of [
      [0, 0.216, 0.37, 0.26],
      [0.099, 0.168, 0.32, 1.05],
      [-0.092, 0.118, 0.234, -0.63],
    ])
      k.box(u, 0.785 + y, 0.112, w, 0.031, 0.024, '#5cd3ed', 0, 0, a)
  })
}

export default {
  *paint(k) {
    const p = sales.at
    // Keep the service road continuous and leave the drive to the north open.
    pave(
      k,
      [
        screen[0],
        screen[1],
        p(0, 0),
        p(corner, front(corner)),
        p(end, front(end)),
        p(end, turn),
        p(wing, turn),
        p(21.147, -6.992),
        p(22.891, 8.816),
        p(15.212, 10.011),
        p(9.721, 7.003),
        p(-7.755, 7.004),
      ],
      0.006,
      'asphalt:#777376'
    )
    const kerb = [
      p(-0.667, -7.588),
      p(-0.667, 0.128),
      p(-0.517, 0.827),
      p(-0.166, 1.217),
      p(0.313, 1.443),
      p(corner, front(corner) + 1.333),
      p(14.371, 4.182),
      p(16.984, 4.182),
      p(17.615, 3.997),
      p(17.867, 3.569),
      p(17.867, turn),
    ]
    pave(
      k,
      [...kerb, p(end, turn), p(end, front(end)), p(corner, front(corner)), p(0, 0), p(0, -7.588)],
      0.03,
      'pavers:#e7ecf4'
    )
    along(k, kerb, 1.623, (w) => k.box(0, 0.009, 0, w - 0.008, 0.074, 0.147, 'castConcrete:#cdc8c0'))
    rigid(k, k.ground(...board), () => lettering(k))
    yield
    along(k, screen, 1.6, (w, _, last) => {
      k.box(0, 0.899, 0, w, 1.875, 0.071, 'weatheredOak:#675040')
      for (const x of last ? [-w / 2, w / 2] : [-w / 2])
        k.box(x, 0.889, 0, 0.094, 1.897, 0.11, 'weatheredOak:#88705b')
      const n = Math.round(w / 0.125)
      for (let i = 0; i < n; i++)
        k.box(w * ((i + 0.5) / n - 0.5), 0.891, 0.05, 0.051, 1.929, 0.057, 'weatheredOak:#a5805f')
    })
  },
} satisfies Place
