import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { tuft } from '../ruralParts'
import { paintYard, stripe } from '../yardParts'
import {
  benches,
  board,
  borders,
  campus,
  curb,
  gate,
  onCampus,
  planting,
  visitors,
} from './plans/regionalCollege'

const steel = 'metal:#c3c3bb',
  stone = 'castConcrete:#9e9587'

// The board stands in the shallows, apart from the bridge. The recent
// handbook shows a teal face in place of the former white panel.
function campusBoard(k: Kit) {
  const [x, z, yaw] = board
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, -0.047, 0, 3.187, 0.307, 0.315, 'castConcrete:#8e785c')
      k.box(0, 0.97, 0, 3.239, 1.768, 0.266, 'enamel:#32959d')
      k.box(-0.556, 0.97, 0.137, 0.008, 1.769, 0.013, 'metal:#1d8087')
      const opts = { font: 'Arial,sans-serif', border: false, height: 1.21 }
      k.sign(0.397, 1.455, 0.146, 1.996, 0.269, 'CAMBRIDGE', 'transparent', '#f8f6ef', 0, opts)
      k.sign(0.397, 1.224, 0.146, 1.996, 0.176, 'REGIONAL COLLEGE', 'transparent', '#f8f6ef', 0, opts)
      k.sign(0.397, 1.046, 0.146, 1.996, 0.126, 'GREAT CAREERS START HERE', 'transparent', '#f8f6ef', 0, {
        ...opts,
        weight: 400,
      })
      const enamel = 'enamel:#f1eee6'
      k.box(-0.699, 1.269, 0.142, 0.026, 0.579, 0.014, enamel)
      // Shallow sweep of white pages to the left of the name.
      for (let i = 0; i < 10; i++) {
        const x = -1.291 + i * 0.038
        const a = 1.268 - 0.023 * Math.sin(i * 0.637),
          b = 1.268 - 0.023 * Math.sin((i + 1) * 0.637)
        for (const [dx, dy, h] of [
          [0, 0, 0.397],
          [0.043, 0.255, 0.047],
          [0.012, -0.249, 0.044],
        ]) {
          const l = x + dx,
            r = l + 0.038,
            lo = a + dy - h / 2,
            hi = b + dy - h / 2
          k.tri([l, lo, 0.147], [r, hi, 0.147], [r, hi + h, 0.147], enamel)
          k.tri([l, lo, 0.147], [r, hi + h, 0.147], [l, lo + h, 0.147], enamel)
        }
      }
      k.box(-0.887, 1.306, 0.143, 0.038, 0.428, 0.014, enamel)
    })
  )
}

function pond(k: Kit) {
  for (const line of planting) clippedHedge(k, line, 1.358, 1.081, '#637637')
  // Short concrete slabs and dark masonry along the pond rim.
  for (let i = 1; i < curb.length; i++) {
    const [x, z] = curb[i - 1],
      [u, v] = curb[i],
      w = Math.hypot(u - x, v - z)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
        k.box(w / 2, 0.044, 0, w, 0.378, 0.408, 'brick:#806f5e')
        const n = Math.ceil(w / 2.3)
        for (let j = 0; j < n; j++) {
          const x = ((j + 0.5) * w) / n
          k.box(x, 0.516, 0, w / n - 0.019, 0.179, 0.472, stone)
          for (const s of [-1, 1])
            k.box(x + ((s * w) / n) * 0.355, 0.342, 0, 0.189, 0.271, 0.293, 'concreteBlock:#a79880')
        }
      })
    )
  }
  campusBoard(k)
}

function paving(k: Kit) {
  // Buff strips run through the darker block paving between the seats.
  pave(
    k,
    [
      [-1.534, 14.807],
      [9.121, 14.196],
      [10.818, 24.559],
      [9.452, 31.587],
      [-3.084, 30.535],
    ],
    0.034,
    'pavers:#968172'
  )
  pave(
    k,
    [
      [2.017, 22.841],
      [3.533, 10.224],
      [4.276, 10.295],
      [2.745, 22.925],
    ],
    0.054,
    'flags:#d7bc91'
  )
  pave(
    k,
    [
      [2.94, 20.441],
      [3.038, 19.656],
      [8.905, 18.756],
      [9.104, 19.654],
    ],
    0.055,
    'flags:#d7bc91'
  )
}

function seating(k: Kit) {
  clippedHedge(
    k,
    [
      [-3.322, 26.571],
      [-1.917, 13.248],
    ],
    1.412,
    1.52,
    '#56762b'
  )
  borders.forEach((line, i) => clippedHedge(k, line, i ? 0.984 : 1.318, 1.201, i ? '#878043' : '#617831'))
  // Large concrete seats on a dark inset base, with yellow end markers.
  for (const [[x, z], [u, v]] of benches) {
    const w = Math.hypot(u - x, v - z),
      n = Math.ceil(w / 2.79),
      b = w / n
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      for (let i = 0; i < n; i++) {
        const m = b * (i + 0.5)
        rigid(k, k.ground(m, 0), () => {
          k.box(m, 0.107, 0, b - 0.018, 0.328, 0.348, 'brick:#463932')
          k.box(m, 0.392, 0, b - 0.021, 0.251, 0.517, 'castConcrete:#827970')
          for (const s of [-1, 1]) {
            k.box(m + s * (b / 2 - 0.227), 0.391, 0.267, 0.334, 0.146, 0.021, 'enamel:#e5a723')
            k.box(m + s * (b / 2 - 0.227), 0.391, -0.267, 0.334, 0.146, 0.021, 'enamel:#e5a723')
          }
        })
      }
    })
  }
}

function forecourt(k: Kit) {
  paving(k)
  seating(k)
  pave(
    k,
    [
      [0.02, -0.005],
      [55.469, -0.005],
      [55.579, 7.918],
      [15.034, 8.965],
      [10.068, 17.273],
      [-1.517, 16.614],
      [-0.046, 3.531],
    ],
    0.042,
    'flags:#c5bcb0'
  )
  for (const [x, z] of gate)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.493, z, 0.063, 0.061, 0.937, steel, 8)
      k.cyl(x, 0.9, z, 0.063, 0.066, 0.034, 'metal:#a8a294', 8)
    })
  // Visitor bays face across the drive, clear of the diagonal walk.
  pave(
    k,
    [
      [12.947, 8.888],
      [54.846, 7.955],
      [55.549, 42.394],
      [48.279, 46.088],
      [39.492, 45.158],
      [12.646, 16.877],
    ],
    0.027,
    'asphalt:#777577'
  )
  for (let i = 0; i <= 8; i++) {
    const x = 19.077 + 2.562 * i
    stripe(
      k,
      [
        [x, 16.784],
        [x, 21.987],
      ],
      [0, 5.203],
      0,
      { y: 0.046, wide: 0.083 }
    )
  }
}

export default {
  *paint(k) {
    k.at(...campus, () => forecourt(k))
    yield* paintYard(k, visitors)
    k.at(...campus, () => pond(k))
    for (let j = 0; j < 49; j++) {
      const h = 0.257 + 0.516 * (0.5 + 0.5 * Math.cos(j * 4.368))
      const dx = j < 23 ? 52.114 + 0.366 * Math.sin(j * 1.616) : 44.085 + (j - 23) * 0.159
      const dz = j < 23 ? 50.827 + j * 0.116 : 51.066 + 0.543 * Math.cos(j * 1.704)
      const [x, z] = onCampus(dx, dz)
      tuft(k, x, z, h, j % 3 ? 'foliage:#76833b' : 'foliage:#95824f')
    }
  },
} satisfies Place
