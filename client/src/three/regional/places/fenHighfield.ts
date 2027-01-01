import { entrance, stack } from '../../blocks/grantchesterCottages'
import { sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import { gauged } from '../bridgeLaneParts'
import type { Place } from '../placePainters'
import { alongParts, glazed, houseDoor, pitched } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import {
  bungalow,
  bungalowYaw,
  coach,
  gate,
  highfield,
  highYaw,
  pole,
  rail,
  rear,
  rearYaw,
  shed,
  shedYaw,
  yard,
} from './plans/fenHighfield'

// Three rooflines between Wadloes Footpath and the old school. The narrow
// white gable stands in front of the bungalow, with Highfield House set
// far back in the garden. The cart shed to the east hides much of No. 27A.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=8
const turn = Math.PI / 2
const slate = 'slate:#646561'
const iron = 'metal:#353331'
const milk = '#ece8db'
const cream = 'stock:#e2d5b7'
const grey = 'concreteTile:#696660'
const oak = 'weatheredOak:#776752'

function turret(k: Kit) {
  const cap = 'metal:#71695c'
  k.box(0, 5.301, 0, 0.616, 0.601, 0.616, '#49463d')
  for (let j = 0; j < 4; j++)
    k.at(0, 0, 0, j * turn, () => {
      k.box(-0.302, 5.292, 0.306, 0.057, 0.573, 0.058, milk)
      for (let i = 0; i < 5; i++) k.box(0, 5.104 + i * 0.096, 0.313, 0.567, 0.059, 0.074, '#d2cdb8', 0.36)
      k.tri([-0.393, 5.594, 0.393], [0.393, 5.594, 0.393], [0, 5.862, 0], cap)
    })
}

// The street face is lighter than the exposed side. The small upper
// shutter and the closed boarded door share a dark surround.
function whiteGable(k: Kit) {
  const dark = 'weatheredOak:#363630'
  const chalk = 'paintedStock:#f4f1e5'
  k.box(0, 1.111, 0, 3.531, 3.039, 8.851, 'mixedStock:#a89b7c:#b7a17b:0.365')
  k.at(0, 0, 0, turn, () =>
    pitched(k, {
      w: 4.4255,
      d: 1.7655,
      eaves: 2.63,
      ridge: 5.257,
      wall: chalk,
      finish: slate,
      over: 0.149,
      verge: 0.106,
      trim: '#7c796c',
    })
  )
  k.at(0, 0, 4.4255, 0, () => {
    k.box(0, 1.18, -0.062, 3.531, 2.9, 0.135, chalk)
    k.box(0, 0.091, 0.015, 3.545, 0.362, 0.067, 'paintedStock:#bdb8a6')
    k.box(0, 0.937, 0.044, 2.044, 2.111, 0.091, '#242520')
    for (let i = 0; i < 15; i++)
      k.box((i - 7) * 0.129, 0.937, 0.087, 0.122, 1.936, 0.031, i % 3 ? dark : 'weatheredOak:#44423a')
    for (const x of [-1.021, 1.021]) k.box(x, 0.939, 0.072, 0.102, 2.146, 0.127, dark)
    k.box(0, 1.976, 0.074, 2.182, 0.124, 0.143, 'weatheredOak:#464038')
    for (const x of [-0.872, 0.872])
      for (const y of [0.312, 1.569]) k.box(x, y, 0.136, 0.267, 0.041, 0.018, iron)
    k.box(0, 3.037, 0.052, 0.775, 1.119, 0.096, '#5b574c')
    for (let i = -3; i <= 3; i++) k.box(0.099 * i, 3.031, 0.098, 0.093, 1.006, 0.033, dark)
    for (const y of [2.667, 3.368]) k.box(-0.18, y, 0.127, 0.377, 0.037, 0.036, iron)
    k.box(0, 2.432, 0.062, 0.91, 0.09, 0.198, 'stone:#bcb39e')
    for (const s of [-1, 1]) k.rod(0, 5.221, 0.078, s * 1.796, 2.551, 0.078, 0.043, '#a79f90', 6)
  })
  turret(k)
  for (const s of [-1, 1])
    k.at(s * 1.7655, 0, 0, s * turn, () => {
      downpipe(k, 3.89, 0.099, 2.411, iron)
    })
}

function twentyNine(k: Kit) {
  const frame = '#f1eee7'
  k.box(6.866, 1.086, -5.206, 13.732, 3.252, 10.412, cream)
  k.at(6.866, 0, -5.206, 0, () =>
    pitched(k, {
      w: 6.866,
      d: 5.206,
      eaves: 2.712,
      ridge: 4.306,
      wall: cream,
      finish: grey,
      over: 0.297,
      verge: 0.198,
      trim: frame,
    })
  )
  k.box(0.454, 1.216, -10.728, 10.376, 3.212, 9.595, cream)
  k.at(0.454, 0, -10.728, turn, () =>
    pitched(k, {
      w: 4.7975,
      d: 5.188,
      eaves: 2.822,
      ridge: 4.279,
      wall: cream,
      finish: grey,
      over: 0.191,
      verge: 0.118,
      trim: frame,
    })
  )
  k.box(15.802, 0.967, -5.774, 4.141, 2.693, 6.396, cream)
  k.at(15.802, 0, -5.774, 0, () =>
    pitched(k, {
      w: 2.071,
      d: 3.198,
      eaves: 2.313,
      ridge: 3.372,
      wall: cream,
      finish: grey,
      over: 0.201,
      verge: 0.129,
      trim: frame,
    })
  )
  for (const u of [0.136, 13.562]) downpipe(k, u, 0.081, 2.527, iron)
  for (const u of [1.257, 3.186, 5.373, 10.536]) {
    const wide = u === 10.536
    glazed(k, u, 0.826, wide ? 2.893 : 1.44, 1.329, { lights: wide ? 4 : 2, transom: 0.756, frame })
  }
  houseDoor(k, 7.486, 0.106, '#654c36', frame)
  k.at(0, 0, -2.576, 0, () => glazed(k, 15.217, 1.127, 1.427, 1.003, { transom: 0.627, frame }))
  k.at(0, 0, -15.526, Math.PI, () => {
    for (const x of [-3.919, 0.106, 3.279]) glazed(k, x, 0.931, 1.691, 1.154, { lights: 2, frame })
  })
}

function thirtyOne(k: Kit) {
  const gault = 'mixedStock:#d4c19a:#b29a73:0.223'
  const stone = 'stone:#ddd0b5'
  // Only the upper outline is normally visible from High Street.
  k.box(5.709, 3.53, -5.633, 11.418, 8.04, 11.266, gault)
  k.at(5.709, 0, -5.633, 0, () =>
    pitched(k, {
      w: 5.709,
      d: 5.633,
      eaves: 7.55,
      ridge: 10.615,
      hips: [4.166, 4.066],
      wall: gault,
      finish: slate,
      over: 0.214,
    })
  )
  k.box(1.838, 1.474, -12.502, 3.651, 3.779, 2.472, gault)
  k.box(1.838, 3.373, -12.502, 3.789, 0.197, 2.684, '#6f6a61')
  stack(k, 8.27, -5.849, 11.49, 2, gault)
  for (const z of [0, -11.266])
    k.at(5.709, 0, z, z === 0 ? 0 : Math.PI, () => {
      for (const x of [-3.698, 0, 3.698]) {
        for (const sill of [1.026, 4.692]) {
          if (sill < 2 && (x === 0 || (z < 0 && x > 0))) continue
          sashWindow(k, x, sill + 0.884, 0.051, 1.158, 1.768, 3, milk)
          k.box(x, sill - 0.099, 0.054, 1.424, 0.152, 0.214, stone)
          gauged(k, { x, sill, w: 1.239, h: 1.864, arch: 0.046 }, 'stock:#b39369', 0.229)
        }
      }
      entrance(k, 0, 0.139, '#374342')
      k.box(0, 3.853, 0.045, 11.444, 0.148, 0.194, stone)
      k.box(0, 7.331, 0.098, 11.535, 0.293, 0.254, stone)
      for (const s of [-1, 1]) downpipe(k, 5.501 * s, 0.145, 7.34, iron)
    })
}

function twentySevenA(k: Kit) {
  const face = 'stock:#d7b88e'
  const tile = 'agedClay:#956446'
  k.box(2.743, 2.393, -8.004, 5.775, 5.481, 8.631, face)
  k.at(2.743, 0, -8.004, turn, () =>
    pitched(k, {
      w: 4.3155,
      d: 2.8875,
      eaves: 5.133,
      ridge: 8.394,
      wall: face,
      finish: tile,
      over: 0.142,
      verge: 0.113,
    })
  )
  k.box(2.86, 1.276, -1.845, 5.72, 3.342, 3.691, face)
  k.at(2.86, 0, -1.845, turn, () =>
    pitched(k, {
      w: 1.845,
      d: 2.86,
      eaves: 2.947,
      ridge: 5.526,
      wall: face,
      finish: tile,
      over: 0.166,
      verge: 0.138,
    })
  )
  k.at(0, 0, -3.688, 0, () => glazed(k, 2.783, 5.623, 1.037, 1.24, { lights: 2 }))
  k.box(8.592, 1.279, -6.565, 5.924, 3.28, 5.653, face)
  k.at(8.592, 0, -6.565, 0, () =>
    pitched(k, {
      w: 2.962,
      d: 2.8265,
      eaves: 2.919,
      ridge: 5.672,
      wall: face,
      finish: tile,
      over: 0.177,
      verge: 0.113,
    })
  )
  houseDoor(k, 1.381, 0.081, '#536358', milk)
  glazed(k, 3.821, 0.883, 1.81, 1.313, { lights: 3 })
  k.at(0, 0, -3.738, 0, () => {
    for (const x of [7.233, 10.039]) glazed(k, x, 0.861, 1.661, 1.344, { lights: 2 })
  })
  k.box(2.238, 1.168, -16.353, 5.262, 3.093, 8.076, face)
  k.at(2.238, 0, -16.353, turn, () =>
    pitched(k, {
      w: 4.038,
      d: 2.631,
      eaves: 2.714,
      ridge: 4.147,
      wall: face,
      finish: tile,
      over: 0.165,
      verge: 0.107,
    })
  )
  k.at(2.238, 0, -20.391, Math.PI, () => glazed(k, 0, 0.818, 2.512, 1.344, { lights: 3 }))
}

function cartDoor(k: Kit, x: number, width: number) {
  const face = 'weatheredOak:#393734'
  k.box(x, 1.031, 0.045, width + 0.149, 2.341, 0.146, '#292824')
  const n = Math.round(width / 0.196)
  for (let j = 0; j < n; j++) {
    const u = x + ((j + 0.5) / n - 0.5) * width
    k.box(u, 1.031, 0.121, width / n - 0.012, 2.221, 0.047, j % 3 ? face : 'weatheredOak:#44403a')
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (width / 2 + 0.038), 1.029, 0.148, 0.089, 2.311, 0.081, iron)
    k.box(x + s * 0.102, 1.078, 0.172, 0.032, 0.237, 0.044, iron)
  }
  k.box(x, 1.017, 0.145, 0.033, 2.262, 0.021, '#21201f')
  k.box(x, 2.159, 0.149, width + 0.229, 0.082, 0.095, iron)
}

function cartShed(k: Kit) {
  const dark = 'weatheredOak:#343432'
  k.box(7.002, 0.987, -3.705, 14.004, 2.678, 7.41, dark)
  k.at(7.002, 0, -3.705, 0, () =>
    pitched(k, {
      w: 7.002,
      d: 3.705,
      eaves: 2.326,
      ridge: 4.446,
      wall: dark,
      finish: 'pantile:#a67857',
      over: 0.218,
      verge: 0.108,
      trim: '#46413b',
    })
  )
  for (let j = 0; j < 14; j++) {
    const h = 2.232 - j * 0.159
    k.box(7.002, h, 0.027, 14.004, 0.16, 0.035, j % 4 ? dark : 'weatheredOak:#42403a', 0.164)
  }
  for (const u of [0.138, 13.87]) downpipe(k, u, 0.105, 2.084, iron)
  cartDoor(k, 2.247, 3.355)
  cartDoor(k, 6.506, 3.654)
  cartDoor(k, 11.48, 3.547)
}
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    k.at(pole[0], 0, pole[1], 0, () => {
      k.cyl(0, 3.456, 0, 0.071, 0.09, 7.328, 'weatheredOak:#594434', 9)
      for (const h of [2.317, 4.084, 6.788]) k.cyl(0, h, 0, 0.09, 0.09, 0.045, iron, 9)
    })
    yield* alongParts(k, gate, 3, (w) => {
      for (const y of [0.166, 1.238]) k.box(0, y, 0.084, w, 0.109, 0.065, oak)
      k.rod(0.45 * w, 0.166, 0.084, -0.45 * w, 1.238, 0.084, 0.056, oak, 4)
    })
    rigid(k, 6.608, () => k.at(coach[0], 0, coach[1], bungalowYaw, () => whiteGable(k)))
    yield
    yield* alongParts(k, rail, 2.4, (w, _, last) => {
      k.box(0, 0.527, 0, w + 0.022, 0.117, 0.118, oak)
      k.box(-w / 2, 0.176, 0, 0.138, 0.842, 0.137, oak)
      if (last) k.box(w / 2, 0.176, 0, 0.138, 0.842, 0.137, oak)
    })
  },
  homes: {
    w211713407: (k) =>
      rigid(k, 6.608, () => k.at(bungalow[0], 0, bungalow[1], bungalowYaw, () => twentyNine(k))),
    w211713418: (k) => rigid(k, 6.758, () => k.at(highfield[0], 0, highfield[1], highYaw, () => thirtyOne(k))),
    w677150650: (k) => rigid(k, 7.169, () => k.at(rear[0], 0, rear[1], rearYaw, () => twentySevenA(k))),
    w677150651: (k) => rigid(k, 6.949, () => k.at(shed[0], 0, shed[1], shedYaw, () => cartShed(k))),
  },
} satisfies Place
