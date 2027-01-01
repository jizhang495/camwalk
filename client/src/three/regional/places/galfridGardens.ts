import { climber } from '../../climber'
import { rigid, type Kit } from '../../kit'
import { kerbside, type Kerbside } from '../kerbside'
import { along } from '../placeParts'
import type { Place } from '../placePainters'
import {
  blue,
  sage,
  gravel,
  circle,
  hip,
  corner,
  gable,
  south,
  north,
  panels,
  pickets,
  rail,
  school,
  brick,
  houses,
  island,
  oval,
  lampPost,
  yard,
} from './plans/galfridGardens'
import { kerbOf } from '../sturtonKerb'
import { column, masonry, paintYard, stand, stripe, yellow } from '../yardParts'

const chalk = '#eeece5'
const left = kerbOf(south, [[0, 4.64]], [])
const right = kerbOf(
  north,
  [
    [0, 4.64],
    [25.03, 27.22],
  ],
  []
)

const frontWalk: Kerbside = {
  line: houses.map(([s, kerb, back]) => [s, kerb, Math.max(kerb, back - 1.91), back]),
  drives: [
    [2.02, 6.44],
    [33.81, 36.73],
  ],
  open: [[55.16, 59.73]],
}
const greenWalk: Kerbside = {
  line: island.map(([s, kerb, back]) => [s, kerb, s > 5 && s < 56 ? back - 0.06 : kerb, back]),
  drives: [],
  open: [[0, 4.68]],
}

// Mortar shows between the end faces of the red bricks. A narrow
// white liner separates them from the circular pane at 35.
function porthole(k: Kit) {
  stand(k, circle(5.01, 1.6), circle.yaw, () => {
    const clay = ['#b65c35', '#974024', '#b77547', '#bd5935']
    k.cyl(0, 1.81, 0.021, 0.391, 0.391, 0.051, '#b39880', 28, Math.PI / 2)
    k.cyl(0, 1.81, 0.058, 0.299, 0.299, 0.043, chalk, 28, Math.PI / 2)
    k.cyl(0, 1.81, 0.085, 0.254, 0.254, 0.021, 'glass:#566165', 28, Math.PI / 2)
    for (let j = 0; j < 24; j++) {
      const a = (j * Math.PI) / 12
      k.box(0.354 * Math.cos(a), 1.81 + 0.354 * Math.sin(a), 0.063, 0.131, 0.078, 0.079, clay[j % 4], 0, 0, a)
    }
    k.cyl(0.414, 1.2, 0.111, 0.046, 0.046, 2.45, chalk, 7)
  })
}

// The white fence has a short return along the side path. The dark
// end wall on the low store is pierced with narrow vents.
function sidePath(k: Kit) {
  const white = 'enamel:#e5e4df'
  along(k, rail, 1.66, (span, _, last) => {
    k.box(-span / 2, 0.45, 0, 0.052, 0.998, 0.054, white)
    if (last) k.box(span / 2, 0.45, 0, 0.052, 0.998, 0.054, white)
    for (const y of [0.35, 0.92]) k.box(0, y, 0, span, 0.033, 0.035, white)
    for (const s of [-1, 1]) k.box(s * span * 0.23, 0.637, 0, 0.028, 0.565, 0.03, white)
    for (let j = 0; j < 10; j++) {
      const a = (Math.PI * j) / 5
      k.box(0.128 * Math.cos(a), 0.625 + 0.128 * Math.sin(a), 0, 0.022, 0.082, 0.022, white, 0, 0, a)
    }
  })
  stand(k, gable(13.37, -6.57), gable.yaw, () => {
    for (const side of [-1, 1])
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 4; i++) {
          k.box(side * (0.61 + j * 0.226), 1.58 + i * 0.137, 0, 0.101, 0.074, 0.025, '#574734')
        }
  })
}
// Horizontal panels slot between pale concrete posts. Use the
// photographed heights, stepping the final panel up at the return.
function fence(k: Kit) {
  for (const [a, b, h, tint] of pickets) {
    along(k, [a, b], 1.83, (w, _, last) => {
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, h / 2, 0, 0.084, h + 0.06, 0.09, tint)
      for (const y of [0.18, h - 0.24]) k.box(0, y, 0, w, 0.077, 0.04, tint)
      const n = Math.round(w / 0.17)
      for (let j = 0; j < n; j++) k.box(w * ((j + 0.5) / n - 0.5), h / 2, 0.032, 0.096, h, 0.024, tint)
    })
  }
  for (const [a, b, h] of panels) {
    along(k, [a, b], 1.83, (span, _, last) => {
      k.box(-span / 2, h / 2, 0, 0.096, h + 0.17, 0.151, '#968c7b')
      if (last) k.box(span / 2, h / 2, 0, 0.096, h + 0.17, 0.151, '#968c7b')
      const n = Math.round(h / 0.175)
      for (let i = 0; i < n; i++)
        k.box(
          0,
          ((i + 0.5) * h) / n - 0.018,
          0,
          span - 0.091,
          h / n - 0.008,
          0.097,
          i % 3 ? '#948e76' : '#a09981'
        )
    })
  }
}
function details(k: Kit) {
  // The garage beside 4 has four small, divided lights above the panels.
  stand(k, blue(0.085, -0.47), blue.yaw, () => {
    for (const x of [-0.81, -0.27, 0.27, 0.81]) {
      k.box(x, 1.76, 0, 0.25, 0.425, 0.028, 'glass:#526375')
      k.box(x, 1.76, 0.019, 0.021, 0.43, 0.022, chalk)
      k.box(x, 1.76, 0.019, 0.25, 0.022, 0.022, chalk)
    }
  })
  // A full-height boarded leaf closes the narrow side entry at 16.
  stand(k, sage(-0.595, -1.071), sage.yaw, () => {
    for (let j = 0; j < 8; j++) k.box((j - 3.5) * 0.109, 1.07, 0, 0.105, 1.94, 0.039, 'matte:#89493e')
    k.box(0.32, 1.1, 0.029, 0.085, 0.03, 0.043, '#3a3433')
  })
  // The end gables at 11a stand over short white projecting window hoods.
  for (const side of [-1, 1]) {
    stand(k, gable(side * 7.61, 0), gable.yaw, () => {
      k.box(0, 2.29, 0.11, 2.77, 0.116, 0.39, chalk)
      k.box(0, 2.37, 0.12, 2.82, 0.038, 0.43, '#696158')
      k.box(0, 0.832, 0.08, 2.71, 0.078, 0.24, '#7d4935')
      k.box(0, 7.63, -3.66, 0.67, 1.54, 0.48, masonry('gault:#d3b688'))
      k.box(0, 8.38, -3.66, 0.75, 0.09, 0.56, '#c7a680')
      for (const x of [-0.16, 0.16]) k.cyl(x, 8.55, -3.66, 0.089, 0.1, 0.31, '#8a503d', 8)
    })
  }
  const [x, z] = blue(0, 0.01)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, blue.yaw, () => {
      climber(k, [
        [4.37, 0.1],
        [4.48, 1.29],
        [5.06, 2.37],
        [6.31, 2.49],
      ])
      climber(k, [
        [7.84, 0.14],
        [7.81, 1.23],
        [7.55, 2.23],
        [6.32, 2.49],
      ])
    })
  )
  stand(k, sage(0.56, 0.113), sage.yaw, () => {
    k.box(0, 0.76, 0, 0.44, 0.54, 0.19, 'enamel:#d4d2ca')
    k.cyl(-0.15, 0.224, 0.03, 0.026, 0.026, 0.49, '#c3afa1', 6)
  })
  // Louvered shutters are visible behind both rows of glass.
  stand(k, gravel(0, 0.009), gravel.yaw, () => {
    for (const [x, y, w, h] of [
      [1.49, 3.76, 0.9, 1.04],
      [3.99, 3.76, 1.81, 1.04],
      [4, 0.82, 1.86, 1.39],
    ]) {
      const steps = Math.round(h / 0.092)
      for (let j = 0; j < steps; j++) k.box(x, y + ((j + 0.5) * h) / steps, 0, w, 0.036, 0.022, '#d7d7d2')
    }
  })
  // At 26 the timber fascia bridges the open carport. The enclosed
  // rear store, side and short boarded return are solid in the plan.
  const [cx, cz] = brick(-2.42, 0)
  rigid(k, k.ground(cx, cz), () =>
    k.at(cx, 0, cz, brick.yaw, () => {
      k.box(0, 2.48, -2.18, 4.89, 0.15, 4.77, '#514b45')
      k.box(0, 2.27, 0.117, 4.84, 0.354, 0.078, '#603729')
      for (let n = 0; n < 30; n++)
        k.box(-2.337 + n * 0.161, 2.27, 0.159, 0.149, 0.346, 0.013, n % 3 ? '#764832' : '#7a4d38')
      k.box(0, 2.531, 0.134, 4.93, 0.117, 0.12, '#38373a')
    })
  )
  // Two decorative vent blocks interrupt the wall at 32.
  for (const [u, v] of [
    [5.26, 5.264],
    [6.91, 5.24],
  ]) {
    stand(k, hip(u, v), hip.yaw, () => {
      k.box(0, 0.53, 0, 0.287, 0.294, 0.033, '#595140')
      for (const s of [-1, 1]) k.box(0, 0.53, 0.023, 0.347, 0.037, 0.033, '#d2c9b9', 0, 0, (s * Math.PI) / 4)
    })
  }
  stand(k, corner(5.89, 0.076), corner.yaw, () => {
    for (let i = 0; i < 5; i++) {
      k.rod(-0.26, 0.48 + i * 0.24, 0, 0.26, 1 + i * 0.24, 0, 0.015, '#b69778', 5)
      k.rod(0.26, 0.48 + i * 0.24, 0.017, -0.26, 1 + i * 0.24, 0.017, 0.015, '#a58b70', 5)
    }
  })
}

// From the public approach, a low blue and white board behind the
// wall and yellow zigzags identify the entrance. Retain the step-free
// route and keep the sign clear of the footway. The logo and small
// lettering are omitted.
// https://www.thegalfridschool.org.uk/contact-us
// https://www.geograph.org.uk/photo/6518384
function approach(k: Kit) {
  stand(k, school(52.76, -6.89), school.yaw - Math.PI / 2, () => {
    const blue = '#254d7a'
    const enamel = 'enamel:#e2e6e1'
    for (const end of [-1, 1]) {
      k.box(end * 0.57, 1.29, 0, 0.069, 1.17, 0.073, '#646e71')
    }
    k.box(0, 1.739, 0.061, 1.63, 0.84, 0.08, enamel)
    k.box(-0.769, 1.739, 0.11, 0.09, 0.84, 0.026, blue)
    k.sign(0, 1.84, 0.137, 1.49, 0.287, 'GALFRID', '#e2e6e1', blue, 0, { weight: 700 })
    k.sign(0, 1.57, 0.137, 1.49, 0.154, 'SCHOOL', '#e2e6e1', blue, 0, { tracking: 0.1 })
    k.box(0, 1.127, 0.06, 1.63, 0.259, 0.08, blue)
    k.box(-0.16, 1.127, 0.109, 1.02, 0.045, 0.021, chalk)
    for (const s of [-1, 1]) k.box(-0.596, 1.127 + s * 0.04, 0.108, 0.17, 0.044, 0.025, chalk, 0, 0, s * 0.55)
  })
  for (const s of [36.6, 42.08, 48.82]) {
    stand(k, school(s, -5.85), school.yaw, () => {
      k.box(0, 0.48, 0, 0.34, 1.16, 0.34, 'brick:#9b6242')
      k.box(0, 1.086, 0, 0.39, 0.065, 0.39, 'stone:#978571')
    })
  }
  // Short sloping stripes keep the road crown under each tooth.
  const point = (j: number) => school(36.11 + j * 1.37, j % 2 ? -1.64 : -2.77)
  for (let j = 0; j < 11; j++) {
    const a = point(j),
      b = point(j + 1)
    stripe(k, [a, b], [0, Math.hypot(b[0] - a[0], b[1] - a[1])], 0, { finish: yellow, wide: 0.103 })
  }
}

export default {
  ribbon(k, f, index, section) {
    if (f.id === oval) {
      kerbside(k, f, index, section, -1, frontWalk)
      kerbside(k, f, index, section, 1, greenWalk)
      return
    }
    kerbside(k, f, index, section, -1, left)
    kerbside(k, f, index, section, 1, right)
  },
  *paint(k) {
    approach(k)
    yield
    details(k)
    porthole(k)
    yield
    stand(k, lampPost.at, lampPost.yaw, () => column(k, 5.52, '#898b89'))
    fence(k)
    sidePath(k)
    yield* paintYard(k, yard)
  },
} satisfies Place
