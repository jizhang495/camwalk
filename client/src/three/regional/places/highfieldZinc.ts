import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, both, near, posts, sideYaw, yaw, yard } from './plans/highfieldZinc'

const lead = 'metal:#46474a'
const pane = 'glass:#46575d'

// Both garages have two leaves with four high lights.
function leaves(k: Kit, x: number, y: number, z: number, w: number, colour: string) {
  for (const sign of [-1, 1]) {
    const u = x + (sign * w) / 4
    k.box(u, y / 2, z, w / 2 - 0.017, y, 0.033, colour)
    for (const i of [-1, 1]) {
      const mid = u + i * w * 0.103
      k.box(mid, y - 0.299, z + 0.021, w * 0.182, 0.369, 0.018, pane)
      k.box(mid, y - 0.299, z + 0.036, 0.018, 0.372, 0.022, colour)
    }
    for (let i = 1; i < 7; i++)
      k.box(x + (sign * w * i) / 14, (y - 0.572) / 2, z + 0.017, 0.009, y - 0.604, 0.009, '#343433')
    k.box(x + sign * 0.079, y * 0.494, z + 0.041, 0.031, 0.148, 0.048, lead)
  }
}

function oval(k: Kit) {
  const x = 4.546,
    y = 1.593
  for (const [rx, ry, z, tint] of [
    [0.319, 0.214, -1.467, '#bd976b'],
    [0.287, 0.184, -1.461, pane],
  ] as const) {
    const point = (i: number): [number, number, number] => [
      x + rx * Math.cos((i * Math.PI) / 8),
      y + ry * Math.sin((i * Math.PI) / 8),
      z,
    ]
    for (let i = 0; i < 16; i++) k.tri([x, y, z], point(i), point(i + 1), tint)
  }
  k.box(x, y, -1.454, 0.024, 0.377, 0.009, '#916748')
  k.box(x, y, -1.454, 0.57, 0.019, 0.009, '#916748')
}

// In the overhead view one array sits on each step of No. 28.
function solar(k: Kit, x: number, y: number, z: number, w: number, d: number) {
  k.box(x, y, z, w, 0.079, d, 'metal:#929393')
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      k.box(
        x + ((i - 1.5) * w) / 4,
        y + 0.044,
        z + ((j - 0.5) * d) / 2,
        w / 4 - 0.043,
        0.02,
        d / 2 - 0.041,
        'glass:#2c353e'
      )
    }
}
function zinc(k: Kit) {
  for (let i = 0; i < 13; i++) k.box(7.988, 4.318, -7.636 - i * 0.491, 0.053, 2.957, 0.028, lead)
  for (let i = 0; i < 10; i++) {
    const x = 3.285 + i * 0.501
    const low = x > 4.593 && x < 7.141 ? 5.309 : 3.207
    k.box(x, (low + 5.808) / 2, -13.829, 0.024, 5.808 - low, 0.041, lead)
  }
  k.box(8.02, 5.846, -10.63, 0.081, 0.124, 6.464, lead)
  k.box(5.531, 5.846, -13.841, 4.908, 0.124, 0.096, lead)
  solar(k, 5.559, 5.931, -12.168, 4.338, 2.263)
  solar(k, 2.707, 3.273, -15.319, 4.568, 2.221)
}

// Black studs only on the triangular head above the wide white
// casement. No timber runs down the rendered cheeks of this gable.
function blue(k: Kit) {
  const black = 'matte:#282629',
    paint = 'enamel:#486979'
  k.box(6.618, 5.342, -1.197, 3.775, 0.173, 0.111, black)
  for (let i = -2; i <= 2; i++) {
    const high = 2.032 - Math.abs(i) * 0.669
    k.box(6.618 + i * 0.563, 5.427 + high / 2, -1.226, 0.092, high, 0.054, black)
  }
  k.box(8.091, 4.108, -1.147, 0.142, 0.167, 0.193, 'enamel:#cf953c')
  leaves(k, 1.549, 2.306, -1.561, 1.986, paint)
  for (const s of [-1, 1]) {
    k.box(3.792 + s * 0.584, 1.415, -1.521, 0.209, 1.378, 0.043, paint)
    k.box(3.792 + s * 0.584, 1.403, -1.492, 0.164, 1.081, 0.023, pane)
    k.box(3.792 + s * 0.584, 1.796, -1.465, 0.193, 0.043, 0.032, paint)
  }
  // A boarded side gate fills the gap beside the updated garage.
  k.box(-1.189, 1.488, -1.461, 2.347, 3.332, 0.117, paint)
  for (let i = 0; i < 17; i++) k.box(-2.275 + i * 0.136, 1.55, -1.397, 0.009, 3.141, 0.015, '#34515c')
  k.box(-1.189, 2.059, -1.374, 2.354, 0.104, 0.09, paint)
  k.box(-0.246, 1.036, -1.345, 0.168, 0.044, 0.068, lead)
}

// Roof lights and the triangular glazed head over the sliding doors.
function gardenRoom(k: Kit) {
  const peak = 4.332
  k.tri([1.049, 2.787, -14.261], [peak, 3.831, -14.261], [7.615, 2.787, -14.261], pane)
  k.box(peak, 2.675, -14.299, 7.409, 0.194, 0.117, lead)
  for (const sign of [-1, 1]) {
    k.rod(peak, 3.914, -14.319, peak + sign * 3.808, 2.738, -14.319, 0.055, '#cbb583', 5)
    const u = peak + sign * 1.936,
      tilt = -sign * Math.atan2(1.235, 3.918)
    k.box(u, 3.546, -11.876, 1.217, 0.112, 0.897, lead, 0, 0, tilt)
    k.box(u, 3.608, -11.876, 1.072, 0.029, 0.755, pane, 0, 0, tilt)
  }
}

function pergola(k: Kit) {
  const oak = 'weatheredOak:#74604c'
  for (const { u, v } of posts) {
    k.box(u, 1.166, v, 0.117, 2.562, 0.117, oak)
    k.rod(u, 1.918, v, u + (u < 0 ? 0.449 : -0.449), 2.391, v, 0.056, oak, 4)
  }
  for (const x of [-1.768, 0.663]) k.box(x, 2.393, -17.108, 0.132, 0.144, 4.537, oak)
  for (let i = 0; i < 7; i++) {
    const v = -15.072 - i * 0.679
    k.box(-0.553, 2.508, v, 2.802, 0.104, 0.091, oak)
    leafyShrub(k, [-1.067 + i * 0.183, 2.551, v], 1.648, 0.491, foliage(i % 2 ? '#829a37' : '#667c39'), {
      seed: 2.234 + v,
      cards: 14,
      size: 0.141,
    })
  }
  k.box(-1.283, 0.161, -17.123, 0.817, 0.586, 3.064, 'matte:#4c4038')
  k.box(-1.621, 0.537, -17.123, 0.172, 0.601, 3.058, 'matte:#50453c')
  for (let i = 0; i < 3; i++) {
    const v = -16.114 - i * 1.01
    k.box(-1.208, 0.487, v, 0.716, 0.119, 0.996, '#c7b89d')
    k.box(-1.391, 0.708, v, 0.153, 0.449, 0.941, '#bfae92', 0, 0, 0.227)
  }
}

export default {
  *paint(k) {
    const [a] = homePlans.get('w430531499')!
    const [x, z] = near(0, 0)
    k.at(x, a.datum, z, sideYaw, () => {
      oval(k)
      leaves(k, 7.561, 2.082, -1.447, 2.473, 'enamel:#788568')
      zinc(k)
    })
    const [b] = homePlans.get('w170756146')!
    const [u, v] = both(0, 0)
    k.at(u, b.datum, v, sideYaw, () => {
      // The neighbouring pale deck carries roof lights. Both dark
      // photovoltaic arrays are on the stepped roof at No. 28.
      for (const [x, z, w, d] of [
        [4.938, -13.427, 2.218, 1.116],
        [6.979, -11.833, 0.991, 0.716],
        [6.954, -13.818, 0.975, 0.705],
      ]) {
        k.box(x, 3.238, z, w, 0.137, d, 'metal:#a09e96')
        k.box(x, 3.314, z, w - 0.123, 0.033, d - 0.118, pane)
      }
    })
    const [c] = homePlans.get('w170756167')!
    const [ax, az] = at(0, 0)
    k.at(ax, c.datum, az, yaw, () => {
      blue(k)
      gardenRoom(k)
    })
    const [tx, tz] = at(-0.553, -17.108)
    k.at(ax, k.ground(tx, tz), az, yaw, () => pergola(k))
    yield* paintYard(k, yard)
  },
} satisfies Place
