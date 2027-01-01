import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { sheet } from '../homeFinish'
import { homePlans, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { left, right } from './plans/fontwellAvenue'

function rail(k: Kit, [a, b]: Vec2[], datum: number) {
  const foot = k.ground(...b) + 0.04
  const paint = 'metal:#f2efe1'
  rigid(k, 0, () => {
    for (const t of [0, 0.4, 1]) {
      const x = a[0] + (b[0] - a[0]) * t,
        z = a[1] + (b[1] - a[1]) * t
      const y = datum + (foot - datum) * t
      k.box(x, y + 0.405, z, 0.061, 0.995, 0.061, paint)
    }
    for (const h of [0.068, 0.432, 0.894]) k.rod(a[0], datum + h, a[1], b[0], foot + h, b[1], 0.028, paint, 6)
  })
}

function ramp(k: Kit) {
  const { frame, datum } = homePlans.get('w190444621')![0]
  const head = datum + 0.115
  const foot = k.ground(...left[1]) + 0.042
  rail(k, left, head)
  rail(k, right, head)
  rigid(k, 0, () => {
    const [a, b] = left,
      [c, d] = right
    const plate = '#908a71'
    k.tri([a[0], head, a[1]], [b[0], foot, b[1]], [d[0], foot, d[1]], plate)
    k.tri([a[0], head, a[1]], [d[0], foot, d[1]], [c[0], head, c[1]], plate)
  })
  pave(
    k,
    [
      toWorld(frame, [6.71, -0.15]),
      toWorld(frame, [11.3, -0.15]),
      toWorld(frame, [11.3, 1.31]),
      toWorld(frame, [6.71, 1.31]),
    ],
    0.024,
    'asphalt:#b8a797'
  )
}

// In the listing the garage shutter is vertically ribbed and the
// pale door beside it has two narrow panes. Both stay closed.
function turningHead(k: Kit) {
  const { frame, datum } = homePlans.get('w190444621')![0]
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      const white = '#e9e5d7',
        grey = 'metal:#777985'
      sheet(k, 8.2, 10.45, 0.01, 2.29, -1.203, grey)
      for (let i = 1; i < 17; i++) {
        const x = 8.2 + i * 0.132
        sheet(k, x, x + 0.012, 0.03, 2.26, -1.199, '#525461')
      }
      k.box(9.327, 1.51, -1.18, 0.034, 0.091, 0.062, 'metal:#393838')
      for (const x of [7.18, 7.54]) sheet(k, x - 0.14, x + 0.14, 0.98, 1.95, -1.187, 'glass:#797771')
      k.box(7.36, 0.87, -1.166, 0.28, 0.052, 0.034, 'metal:#755e46')
      k.box(7.99, 1.53, -1.16, 0.074, 3.04, 0.074, white)
      k.box(7.91, 2.37, -1.113, 0.15, 0.165, 0.159, '#f7eee2')
      k.box(1.39, 1.29, 0.016, 1.14, 0.046, 0.049, white)
      k.box(3.33, 0.081, 0.013, 6.63, 0.16, 0.029, 'brick:#885c47')
      k.box(0.44, 5.44, -4.69, 0.029, 1.93, 0.029, 'metal:#797873')
      k.box(-0.14, 6.38, -4.69, 1.18, 0.027, 0.027, 'metal:#797873')
      for (let i = 0; i < 4; i++) k.box(-0.69 + i * 0.14, 6.38, -4.69, 0.019, 0.019, 0.37, 'metal:#797873')
    })
  )
}

function border(k: Kit) {
  const { frame } = homePlans.get('w190444617')![0]
  pave(
    k,
    [
      toWorld(frame, [-2.32, -9.16]),
      toWorld(frame, [0.05, -9.16]),
      toWorld(frame, [0.05, 5.29]),
      toWorld(frame, [-2.21, 5.29]),
    ],
    0.026,
    'herringbone:#b49c87'
  )
  for (const [u, v, w, h] of [
    [-0.04, 4.92, 1.85, 2.18],
    [-0.41, 3.09, 0.84, 2.08],
    [-1.88, 3.17, 0.69, 2.38],
    [-2.17, -2.45, 1.12, 2.66],
    [6.19, 0.88, 0.99, 1.16],
    [6.56, 1.41, 0.82, 0.53],
    [2.97, 5.02, 1.26, 0.82],
    [4.43, 4.78, 2.73, 1.56],
    [6.21, 4.58, 1.44, 1.68],
  ]) {
    const [x, z] = toWorld(frame, [u, -v])
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], w, h, foliage('#5a7539'), { seed: Math.round(u * 83), cards: h > 1 ? 39 : 22 })
    )
  }
  for (let i = 0; i < 24; ++i) {
    const [x, z] = toWorld(frame, [1.23 + 0.217 * i, -5.99 - 0.71 * Math.cos(i * 3.8)])
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, 0.04, z], 0.76 + (i % 4) * 0.193, 1.05, i % 3 === 0 ? '#c9ad72' : '#9d995c', {
        seed: i * 39 + 21,
        cards: 21,
        spikes: true,
      })
    )
  }
}

// The principal wall faces the driveway, at right angles to the end
// which can be seen from the turning head. Keep off the through path.
function forecourt(k: Kit) {
  const drive = homePlans.get('w163036869')![0].frame
  pave(
    k,
    [
      toWorld(drive, [7.74, 0.12]),
      toWorld(drive, [10.05, 0.12]),
      toWorld(drive, [13.73, 6.17]),
      toWorld(drive, [13.73, 8.36]),
      toWorld(drive, [11.04, 8.36]),
      toWorld(drive, [11.04, 6.82]),
    ],
    0.032,
    'asphalt:#c7bbac'
  )
  const { frame } = homePlans.get('w163036859')![0]
  const p = (u: number, v: number) => toWorld(frame, [u, v])
  pave(k, [p(9.19, 0.13), p(11.71, 0.13), p(11.71, -1.79), p(9.19, -1.79)], 0.024, 'asphalt:#d4c5af')
  pave(
    k,
    [p(8.1, -1.72), p(24.12, -1.72), p(27.52, -0.88), p(27.6, -3.32), p(23.86, -4.97), p(8.1, -4.97)],
    0.019,
    'herringbone:#b89378'
  )
}

export default {
  *paint(k) {
    ramp(k)
    turningHead(k)
    yield
    border(k)
    yield
    forecourt(k)
    yield
  },
} satisfies Place
