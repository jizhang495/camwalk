import type { Kit } from '../kit'
import { lights, opening } from '../regional/gwydirParts'
import { bays } from '../regional/helmoreParts'
import { coat, sheet } from '../regional/homeFinish'
import { clearPane } from './norfolkJoinery'

const dark = 'metal:#48494b'
const frame = 'metal:#70716e'

// Match the East Road corner on w135077620. Two horizontal rails
// break the repeated columns of narrow bronze-framed upper lights.
// https://www.geograph.org.uk/photo/8389178
export function southLights(k: Kit, w: number, base: number, plain: number[], dy: number) {
  bays(k, w, base, 13.474 + dy, {
    plain,
    wide: 1.034,
    rows: [
      [2.286 + dy, 2.724, [0.35, 0.676]],
      [5.693 + dy, 2.722, [0.35, 0.676]],
      [9.047 + dy, 2.728, [0.35, 0.676]],
    ],
  })
  k.box(w / 2, 13.842 + dy, -0.118, w + 0.028, 0.751, 0.254, 'metal:#5f6263')
  const count = Math.round(w / 0.58)
  for (let j = 1; j < count; j++) k.box((w * j) / count, 13.801 + dy, 0.014, 0.034, 0.678, 0.033, '#898681')
  k.box(w / 2, 14.191 + dy, -0.082, w + 0.06, 0.093, 0.29, 'metal:#afa89b')
}

// Behind the high glazed strip only the top of the corridor can be
// seen from the road. Continue its ceiling and back wall past the jambs.
function corridor(k: Kit, w: number) {
  k.box(w / 2, 1.962, -3.449, w + 0.05, 4.298, 0.129, '#77766d')
  for (const d of [0, w]) k.box(d, 1.927, -1.758, 0.083, 4.255, 3.461, '#959287')
  k.box(w / 2, 3.174, -1.804, w, 0.109, 3.681, '#b2b0a4')
  k.box(w / 2, 1.277, -1.761, w, 0.171, 3.542, '#716963')
  for (let x = 1.146; x < w; x += 3.376) {
    k.box(x, 3.08, -1.787, 0.96, 0.051, 0.248, 'light:#ebe4ce')
    if (x < w - 0.718) {
      k.box(x, 1.862, -3.308, 1.343, 2.021, 0.142, '#594e40')
      k.box(x, 2.346, -3.226, 1.124, 0.826, 0.036, 'glass:#435254')
    }
  }
}

// A continuous low range in front of both blocks. The last bay has a
// bank of vents in place of the ribbon window.
export function ribbon(k: Kit, w: number, depth: number, end: boolean) {
  const glass = end ? 0.64 : w - 0.329
  const band = opening(0.146 + glass / 2, glass, 1.913, 2.962, 0.071)
  const finish = coat('render:#a59e8a')
  corridor(k, w)
  for (const x of [0, w]) {
    if (end ? x === 0 : x === w) continue
    k.box(x, 1.296, -depth / 2, 0.085, 3.39, depth, finish.tint)
    k.box(x, 3.486, -depth / 2, 0.119, 1.124, depth, dark)
    if (end)
      for (let j = 0; j < 8; j++)
        k.box(
          x + 0.078,
          2.031 + 0.127 * j,
          -depth * 0.481,
          0.123,
          0.069,
          depth * 0.92,
          'metal:#646363',
          0,
          0,
          -0.17
        )
  }
  const strips = Math.round(glass / 1.154)
  lights(k, band, { frame, parts: strips, glass: clearPane })
  sheet(k, 0, 0.146, 1.911, 2.967, 0, frame)
  sheet(k, glass + 0.146, w, 1.911, 2.967, 0, end ? '#262929' : frame)
  k.box(w / 2, 0.767, -0.071, w, 2.303, 0.142, finish.tint)
  k.box(w / 2, 0.227, 0.009, w, 0.117, 0.042, '#625f56')
  k.box(w / 2, 2.997, -0.064, w, 0.121, 0.153, frame)
  k.box(w / 2, 3.536, -0.409, w, 0.984, 0.872, 'metal:#646d72')
  for (let x = w - 0.91; x > 0; x -= 1.27) k.box(x, 3.536, 0.032, 0.018, 0.934, 0.014, dark)
  k.box(w / 2, 4.006, -depth / 2, w, 0.091, depth + 0.048, dark)
  k.box(w / 2, 1.919, 0.022, w, 0.049, 0.093, frame)
  if (end) {
    for (let j = 0; j < 8; j++)
      k.box((w + 0.87) / 2, 2.032 + 0.125 * j, 0.053, w - 0.901, 0.061, 0.145, 'metal:#696966', 0.19)
  } else {
    for (let j = 1; j < strips; j++) {
      const x = 0.146 + (j * glass) / strips
      if (j % 3 === 1) k.box(x, 1.639, 0.042, 0.097, 0.379, 0.095, '#dad8cc')
      if (j % 4 === 2) {
        k.box(x, 3.358, 0.041, 0.476, 0.262, 0.046, frame)
        for (let i = -1; i <= 1; i++)
          sheet(k, x - 0.191, x + 0.191, 3.342 + i * 0.063, 3.384 + i * 0.063, 0.067, '#282b2b')
      }
      k.box(x, 3.534, 0.031, 0.012, 0.917, 0.021, '#434645')
    }
  }
}
