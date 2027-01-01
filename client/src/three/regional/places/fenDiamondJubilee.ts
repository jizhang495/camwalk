import { sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pitched } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { first, yaw, yard } from './plans/fenDiamondJubilee'

// Diamond Jubilee Cottages, on Horningsea Road. The windows in
// No. 5 have been altered. The original opening above the larger
// ground-floor light can still be followed in the brickwork.
// https://www.onthemarket.com/details/15520241/
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=23
const brick = 'mixedStock:#e4d4aa:#bcad88:0.263'
const patch = 'mixedStock:#c7ad83:#b6906f:0.212'
const cream = '#efe9db'
const sill = 'stone:#c5b18f'
const slate = 'slate:#73726c'
const pipe = 'metal:#353a37'

function tablet(k: Kit) {
  const x = 3.976,
    y = 3.924
  k.box(x, y, 0.028, 0.465, 0.708, 0.089, 'stone:#bea584')
  k.box(x, y, 0.088, 0.39, 0.39, 0.048, '#b89b78', 0, 0, Math.PI / 4)
  k.box(x, y, 0.116, 0.353, 0.353, 0.024, '#d9c7ab', 0, 0, Math.PI / 4)
  const detail = { font: 'Georgia,serif', weight: 500, border: false, pixelsPerMetre: 1250 }
  for (const [i, label] of ['DIAMOND', 'JUBILEE', 'COTTAGES', '1897'].entries())
    k.sign(
      x,
      y + 0.093 - 0.061 * i,
      0.132,
      i === 3 ? 0.126 : 0.238,
      0.061,
      label,
      'transparent',
      '#82694d',
      0,
      detail
    )
}

// The smaller opening has a single straight division and a top light
// on just one side. The larger opening repeats it in reverse.
function altered(k: Kit, x: number, y: number, w: number, h: number, upper: boolean) {
  const t = upper ? -0.013 : 0.194
  k.box(x, y + h / 2, 0.028, w + 0.094, h + 0.065, 0.096, '#6c6350')
  panel(k, x, y + h / 2, 0.078, w, h, cream)
  const l = (w / 2 + t - 0.053) * 0.5,
    r = (w / 2 - t - 0.053) * 0.5
  const U = x - w / 2 + 0.036 + l
  const V = x + w / 2 - 0.036 - r
  const large = upper ? V : U,
    small = upper ? U : V
  const wide = upper ? r : l,
    narrow = upper ? l : r
  windowGlass(k, large, y + h / 2, 0.081, wide * 2 - 0.05, h - 0.091, 34)
  windowGlass(k, small, y + 0.391 * h, 0.081, narrow * 2 - 0.05, 0.692 * h, 18)
  windowGlass(k, small, y + 0.858 * h, 0.081, narrow * 2 - 0.05, 0.187 * h, 11)
  k.box(x + t, y + h / 2, 0.093, 0.05, h, 0.052, cream)
  k.box(small, y + 0.751 * h, 0.092, narrow * 2, 0.051, 0.042, cream)
  k.box(x, y - 0.039, 0.048, w + 0.184, 0.079, 0.251, sill)
}

function five(k: Kit) {
  // A small patch of mixed brick occupies the old heads and sill.
  panel(k, 1.897, 3.244, 0.012, 1.087, 0.467, patch)
  panel(k, 1.594, 2.349, 0.011, 0.894, 0.382, patch)
  for (let j = -6; j <= 6; j++) k.box(1.676 + j * 0.117, 2.142, 0.053, 0.111, 0.192, 0.072, 'stock:#d6be95')
  altered(k, 1.674, 0.817, 1.366, 1.225, false)
  altered(k, 1.921, 3.464, 0.914, 1.144, true)
  k.box(1.918, 4.738, 0.048, 1.223, 0.189, 0.162, sill)
  const oak = '#684b3c'
  houseDoor(k, 3.207, 0.029, oak, '#906747')
  k.box(3.207, 2.231, 0.057, 0.941, 0.241, 0.158, sill)
  for (const s of [-1, 1]) k.rod(3.207, 1.341, 0.094, 3.207 + s * 0.237, 1.853, 0.094, 0.02, oak, 4)
  downpipe(k, 0.182, 0.104, 4.874, pipe)
  k.at(0, 0, 0, -Math.PI / 2, () => {
    for (const x of [-8.016, -6.988]) glazed(k, x, 0.912, 0.577, 1.221, { frame: cream, transom: 0.707 })
    // A thin aerial on the gable below the old stack.
    k.rod(-4.145, 5.042, 0.117, -4.145, 8.829, 0.117, 0.017, pipe, 5)
    for (const y of [5.716, 7.117]) k.rod(-4.145, y, 0.117, -3.543, y, 0.009, 0.016, pipe, 5)
    for (let j = 0; j < 4; j++)
      k.rod(-4.759 + j * 0.14, 8.672, 0.018, -4.759 + j * 0.14, 8.672, 0.359, 0.008, pipe, 4)
    k.rod(-4.821, 8.672, 0.174, -4.145, 8.672, 0.174, 0.009, pipe, 5)
  })
  tablet(k)
}
function seven(k: Kit) {
  const x = 6.195
  for (const y of [0.792, 3.166]) {
    k.box(x, y + 0.748, 0.007, 0.9, 1.593, 0.065, '#716750')
    sashWindow(k, x, y + 0.739, 0.064, 0.768, 1.481, 3, cream)
    k.box(x, y - 0.063, 0.059, 0.957, 0.094, 0.226, sill)
    k.box(x, y + 1.598, 0.054, 1.062, 0.2, 0.157, sill)
  }
  houseDoor(k, 4.889, 0.074, cream, '#d2c6b1', false)
  for (const s of [-1, 1]) panel(k, 4.889 + s * 0.126, 1.497, 0.088, 0.168, 0.86, 'glass:#6f7674')
  k.box(4.889, 2.296, 0.045, 0.978, 0.219, 0.144, sill)
  downpipe(k, 7.764, 0.09, 4.918, pipe)
}
function endStack(k: Kit, x: number) {
  const y = 8.937
  k.box(x, 7.981, -4.618, 0.528, 1.912, 1.086, patch)
  k.box(x, 8.81, -4.618, 0.625, 0.194, 1.157, brick)
  for (const z of [-4.917, -4.479]) {
    k.cyl(x, y + 0.186, z, 0.144, 0.14, 0.438, '#ceb994', 9)
    for (let i = 0; i < 3; i++) k.cyl(x, y + 0.33 + i * 0.076, z, 0.162, 0.164, 0.048, '#ae9873', 9)
  }
}
function cottage(k: Kit, left: number, right: number, firstHome: boolean) {
  const x = (left + right) / 2,
    w = right - left
  k.box(x, 2.327, -4.329, w, 5.594, 8.658, brick)
  k.at(x, 0, -4.329, 0, () =>
    pitched(k, {
      w: w / 2,
      d: 4.329,
      eaves: 5.124,
      ridge: 7.818,
      wall: brick,
      finish: slate,
      over: 0.121,
      verge: 0,
      trim: '#695847',
    })
  )
  k.box(x, 1.133, -9.187, w, 3.192, 1.058, brick)
  k.box(x, 2.761, -9.187, w, 0.148, 1.173, '#686157')
  k.at(x, 0, -9.716, Math.PI, () => {
    houseDoor(k, -0.936, 0.082, firstHome ? '#615041' : '#626957', cream)
    glazed(k, 0.589, 0.878, 1.326, 1.328, { frame: cream, lights: 2, transom: 0.714 })
  })
  k.at(x, 0, -8.658, Math.PI, () => glazed(k, 0, 3.345, 1.101, 1.287, { frame: cream, lights: 2 }))
  endStack(k, firstHome ? 0.309 : 7.451)
  if (firstHome) {
    k.at(0, 0, 0, -Math.PI / 2, () => glazed(k, -9.143, 0.816, 0.642, 1.241, { frame: cream, transom: 0.753 }))
    five(k)
  } else seven(k)
}
function home(left: number, right: number) {
  return (k: Kit) =>
    rigid(k, 8.244, () => k.at(first[0], 0, first[1], yaw, () => cottage(k, left, right, left === 0)))
}
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w610892174: home(0, 3.9),
    w610892175: home(3.9, 7.916),
  },
} satisfies Place
