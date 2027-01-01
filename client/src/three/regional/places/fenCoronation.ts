import { entrance } from '../../blocks/grantchesterCottages'
import { sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import { pickets } from '../bramptonGarden'
import { gauged } from '../bridgeLaneParts'
import type { Place } from '../placePainters'
import { along, garageDoor, glazed, houseDoor, pitched, stack } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import {
  crown,
  crownYaw,
  gate,
  middle,
  middleYaw,
  near,
  nearYaw,
  picket,
  villa,
  villaYaw,
  yard,
} from './plans/fenCoronation'

// The highway works near the last two houses postdate the
// council photographs. Keep the gate at Coronation House and the gap
// through the white pickets at 106 clear of the current footway.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=22
const turn = Math.PI / 2
const cream = '#ebe6da'
const black = 'metal:#393534'
const buff = 'stock:#d7b78f'
const pale = 'mixedStock:#cfbb9a:#b29a71:0.2'
const sill = 'stone:#d4ccb7'
const cement = 'concreteTile:#61574c'
const tile = 'agedClay:#8e604b'

function laneHouse(k: Kit) {
  // No. 100 has a low garage under the upper floor. The ordinary
  // walking terrain here falls too gently for a sunken ramp.
  const aluminium = 'metal:#aaa49a'
  k.box(3.023, 2.559, -3.383, 6.098, 5.907, 6.786, buff)
  k.at(3.023, 0, -3.383, turn, () =>
    pitched(k, {
      w: 3.393,
      d: 3.049,
      eaves: 5.513,
      ridge: 7.713,
      wall: buff,
      finish: cement,
      hips: [0, 2.221],
      over: 0.227,
      verge: 0.244,
      trim: '#574d41',
    })
  )
  k.box(8.694, 2.242, -4.297, 6.918, 5.804, 8.525, buff)
  k.at(8.694, 0, -4.297, 0, () =>
    pitched(k, {
      w: 3.459,
      d: 4.2625,
      eaves: 5.144,
      ridge: 6.872,
      wall: buff,
      finish: cement,
      over: 0.208,
      verge: 0.143,
      trim: '#534d46',
    })
  )
  k.at(0, 0, 0.012, 0, () => {
    garageDoor(k, 2.677, 0.035, 4.373, '#645c52', aluminium)
    k.box(2.683, 2.317, 0.074, 4.761, 0.186, 0.183, aluminium)
    glazed(k, 2.926, 3.106, 3.87, 1.588, { frame: aluminium, transom: 0.779, lights: 4 })
    downpipe(k, 0.237, 0.074, 5.301, black)
  })
  k.at(0, 0, -0.034, 0, () => {
    houseDoor(k, 6.84, 0.337, '#474137', aluminium)
    glazed(k, 6.966, 3.422, 1.079, 1.071, { frame: aluminium })
    for (const y of [0.802, 3.071])
      glazed(k, 9.882, y, 2.754, 1.431, { frame: aluminium, lights: 3, transom: 0.793 })
    downpipe(k, 11.913, 0.075, 4.935, black)
  })
  k.at(12.156, 0, -4.254, turn, () => {
    glazed(k, 0.786, 3.447, 1.811, 1.084, { frame: aluminium, lights: 2 })
    glazed(k, 0.786, 1.273, 1.814, 0.941, { frame: aluminium })
  })
  k.at(8.689, 0, -8.562, Math.PI, () => {
    for (const x of [-1.588, 1.557])
      for (const y of [0.837, 3.134]) glazed(k, x, y, 2.172, 1.36, { lights: 3, frame: aluminium })
  })
  k.at(2.661, 0, -6.779, Math.PI, () => {
    glazed(k, 0, 1.017, 3.402, 1.482, { lights: 4, frame: aluminium })
    glazed(k, 0, 3.291, 2.493, 1.339, { lights: 3, frame: aluminium })
  })
}

function coronationHouse(k: Kit) {
  const face = 'mixedStock:#d4bc96:#ae8a65:0.23'
  const f = -2.362
  k.box(4.316, 2.558, f, 8.632, 5.998, 4.724, face)
  k.at(4.316, 0, f, 0, () =>
    pitched(k, {
      w: 4.316,
      d: 2.362,
      eaves: 5.557,
      ridge: 7.552,
      wall: face,
      finish: tile,
      over: 0.193,
      verge: 0.078,
      trim: '#724b39',
    })
  )
  for (let i = 0; i < 21; i++) {
    const x = 0.205 + 0.407 * i
    if (x <= 3.748 || x >= 4.816) k.box(x, 7.559, f, 0.396, 0.164, 0.231, i % 3 ? '#ab6746' : '#af7359')
  }
  const stackBrick = 'stock:#b89c78'
  k.box(4.278, 7.779, f, 0.831, 1.391, 0.697, stackBrick)
  for (const y of [8.247, 8.439]) k.box(4.278, y, f, 0.959, 0.104, 0.829, stackBrick)
  for (const x of [3.998, 4.276, 4.554]) {
    k.cyl(x, 8.658, f, 0.103, 0.122, 0.363, '#b57557', 8)
    k.cyl(x, 8.827, f, 0.122, 0.125, 0.069, '#a35d41', 8)
  }
  for (const x of [2.228, 6.358]) {
    glazed(k, x, 3.611, 1.383, 1.574, { frame: cream, transom: 0.79, lights: 2 })
    glazed(k, x, 0.812, 1.597, 1.643, { frame: cream, lights: 2, transom: 0.789 })
    for (const y of [2.516, 5.234]) k.box(x, y, 0.025, 1.65, 0.111, 0.076, 'stock:#ba9777')
  }
  houseDoor(k, 4.161, 0.133, '#3b4542')
  for (const x of [0.11, 8.496]) downpipe(k, x, 0.094, 5.337, black)
  // The survey resolves a pitched range across the back and a lower
  // shelter on either side within the mapped rectangular footprint.
  k.box(3.822, 2.39, -6.978, 6.512, 5.693, 5.976, face)
  k.at(3.822, 0, -6.201, turn, () =>
    pitched(k, {
      w: 3.765,
      d: 3.256,
      eaves: 5.2365,
      ridge: 7.432,
      wall: face,
      finish: tile,
      over: 0.169,
      verge: 0.083,
    })
  )
  for (const [x, w] of [
    [0.287, 0.56],
    [7.851, 1.545],
  ]) {
    k.box(x, 1.061, -7.338, w, 2.958, 5.23, face)
    k.box(x, 2.58, -7.343, w + 0.042, 0.113, 5.327, '#69615b')
  }
  k.at(3.822, 0, -9.967, Math.PI, () => {
    for (const x of [-1.628, 1.628])
      for (const y of [0.904, 3.337]) glazed(k, x, y, 1.451, 1.334, { frame: cream, lights: 2 })
  })
  k.at(8.634, 0, -2.334, turn, () => glazed(k, 0.411, 0.995, 0.959, 1.181, { lights: 1 }))
  k.at(0, 0, -2.334, -turn, () => glazed(k, 0.218, 3.517, 0.831, 1.413, { lights: 1 }))
}

function middleHouse(k: Kit) {
  // The two concrete-tiled slopes stop above the long, lower garage.
  const face = 'stock:#bd9b72'
  k.box(4.613, 2.055, -2.544, 9.226, 4.946, 5.088, face)
  k.at(4.613, 0, -2.544, 0, () =>
    pitched(k, {
      w: 4.613,
      d: 2.544,
      eaves: 4.528,
      ridge: 6.568,
      wall: face,
      finish: cement,
      over: 0.193,
      verge: 0.113,
      trim: cream,
    })
  )
  for (const x of [2.119, 7.212]) {
    glazed(k, x, 0.772, 2.42, 1.418, { frame: cream, lights: 3, transom: 0.827 })
    glazed(k, x, 2.929, 2.137, 1.229, { frame: cream, lights: 3 })
  }
  houseDoor(k, 4.748, 0.112, '#555e5e', cream)
  glazed(k, 4.754, 3.15, 0.894, 1.01, { frame: cream, lights: 1 })
  for (const x of [0.116, 9.097]) downpipe(k, x, 0.116, 4.33, black)
  k.at(0, 0, -2.619, -turn, () => glazed(k, 0.39, 1.331, 1.038, 0.814, { frame: cream }))
  k.at(4.613, 0, -5.089, Math.PI, () => {
    for (const x of [-2.304, 2.117])
      for (const h of [0.773, 2.855]) glazed(k, x, h, 2.442, 1.333, { frame: cream, lights: 3 })
  })
  k.box(11.151, 0.975, -3.125, 3.849, 2.762, 6.25, face)
  k.box(11.15, 2.404, -3.08, 4.062, 0.148, 6.392, '#685e52')
  garageDoor(k, 11.192, 0.064, 2.961, '#cecfca', cream)
  k.box(11.158, 1.122, -10.738, 3.844, 3.064, 9.016, buff)
  k.at(11.158, 0, -10.738, turn, () =>
    pitched(k, {
      w: 4.508,
      d: 1.922,
      eaves: 2.654,
      ridge: 3.682,
      wall: buff,
      finish: cement,
      over: 0.13,
      verge: 0.146,
    })
  )
  k.at(13.078, 0, -10.691, turn, () => {
    for (const x of [-2.586, 1.537]) glazed(k, x, 1.335, 1.761, 0.774, { lights: 2 })
  })
}

function villaWindow(k: Kit, x: number, foot: number, h: number) {
  sashWindow(k, x, foot + h * 0.5, 0.046, 1.126, h, 2, cream)
  k.box(x, foot - 0.063, 0.067, 1.365, 0.122, 0.178, sill)
  gauged(k, { x, sill: foot, w: 1.229, h: h + 0.069, arch: 0.037 }, 'stock:#bfa57a', 0.192)
}

function squareBay(k: Kit) {
  k.box(10.581, 0.303, 0.496, 2.73, 0.883, 0.968, pale)
  k.box(10.581, 1.593, 0.496, 2.723, 1.723, 0.966, cream)
  k.box(10.581, 0.708, 0.504, 2.806, 0.096, 1.047, sill)
  k.at(10.581, 0, 0.979, 0, () => {
    for (const x of [-0.824, 0, 0.824]) sashWindow(k, x, 1.585, 0.026, 0.799, 1.597, 2, cream)
  })
  for (const s of [-1, 1])
    k.at(10.581 + s * 1.362, 0, 0.493, s * turn, () => {
      sashWindow(k, 0, 1.585, 0.034, 0.753, 1.597, 2, cream)
    })
  k.box(10.581, 2.504, 0.527, 2.913, 0.164, 1.114, sill)
  k.box(10.581, 2.642, 0.536, 3.037, 0.093, 1.157, cream)
  k.box(10.581, 2.72, 0.524, 3.015, 0.088, 1.176, 'metal:#6f7374')
}

function largeVilla(k: Kit) {
  const slateRed = 'agedClay:#81564c'
  k.box(6.76, 2.841, -2.951, 13.52, 6.222, 5.902, pale)
  k.at(6.76, 0, -2.951, 0, () =>
    pitched(k, {
      w: 6.76,
      d: 2.951,
      eaves: 5.952,
      ridge: 9.014,
      wall: pale,
      finish: slateRed,
      over: 0.141,
      verge: 0.117,
      trim: cream,
    })
  )
  k.box(5.279, 2.814, 0.523, 3.414, 6.273, 1.05, pale)
  k.at(5.279, 0, -0.611, turn, () =>
    pitched(k, {
      w: 1.659,
      d: 1.707,
      eaves: 5.951,
      ridge: 7.699,
      wall: pale,
      finish: slateRed,
      over: 0.142,
      verge: 0.127,
      trim: cream,
    })
  )
  k.at(5.279, 0, 1.05, 0, () => {
    for (const x of [-0.679, 0.679]) for (const y of [0.849, 3.552]) villaWindow(k, x, y, 1.742)
    k.box(0, 3.012, 0.052, 3.433, 0.106, 0.118, sill)
  })
  for (const y of [0.838, 3.534]) villaWindow(k, 1.824, y, 1.763)
  entrance(k, 7.887, 0.158, '#424c47')
  for (const x of [7.914, 10.581, 12.412]) villaWindow(k, x, 3.563, 1.719)
  for (const x of [0.168, 3.202, 7.112, 13.318]) downpipe(k, x, 0.079, 5.749, black)
  squareBay(k)
  stack(k, 11.782, -3.565, 7.941, 10.126, pale, 3)
  k.at(6.76, 0, -5.903, Math.PI, () => {
    for (const x of [-4.566, -1.721, 1.436, 4.421])
      for (const y of [0.902, 3.577]) glazed(k, x, y, 1.313, 1.701, { frame: cream, lights: 2, transom: 0.74 })
  })
  k.at(0, 0, -3.191, -turn, () => {
    villaWindow(k, -0.232, 3.601, 1.617)
    glazed(k, -0.137, 1.368, 1.61, 1.168, { frame: cream, lights: 2 })
  })
  // A low, partly flat range runs into the back of the plot.
  k.box(15.873, 1.212, -3.593, 4.694, 3.266, 5.328, pale)
  k.at(15.873, 0, -3.593, 0, () =>
    pitched(k, {
      w: 2.347,
      d: 2.664,
      eaves: 2.845,
      ridge: 4.331,
      wall: pale,
      finish: slateRed,
      over: 0.174,
      verge: 0.113,
      trim: '#5b483e',
    })
  )
  k.at(15.873, 0, -0.928, 0, () => {
    houseDoor(k, -1.097, 0.139, '#514c3d')
    glazed(k, 0.759, 1.001, 1.727, 1.203, { frame: cream, lights: 2 })
  })
  k.box(15.874, 1.143, -10.433, 4.693, 3.015, 8.35, pale)
  k.box(15.893, 2.702, -10.441, 4.789, 0.114, 8.406, '#615b50')
  k.at(18.221, 0, -8.087, turn, () => {
    for (const x of [-5.144, -2.004, 2.005, 4.362]) glazed(k, x, 1.197, 1.334, 1.096, { lights: 2 })
  })
}

function gateRails(k: Kit, w: number) {
  for (const s of [-1, 1]) {
    k.box((s * w) / 2, 0.633, 0, 0.069, 1.429, 0.076, black)
    k.ball((s * w) / 2, 1.401, 0, 0.051, 0.051, 0.051, black)
    k.box(0, 0.674 + s * 0.535, 0, w, 0.039, 0.042, black)
  }
  for (let i = 1; i < 11; i++) k.box(w * (i / 11 - 0.5), 0.729, 0, 0.019, 1.219, 0.023, black)
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    yield* pickets(k, picket)
    along(k, gate, 2, (w) => gateRails(k, w))
  },
  homes: {
    w211734003: (k) => rigid(k, 7.93, () => k.at(near[0], 0, near[1], nearYaw, () => laneHouse(k))),
    w211733994: (k) => rigid(k, 8.102, () => k.at(crown[0], 0, crown[1], crownYaw, () => coronationHouse(k))),
    w211734004: (k) => rigid(k, 8.052, () => k.at(middle[0], 0, middle[1], middleYaw, () => middleHouse(k))),
    w211734006: (k) => rigid(k, 8.113, () => k.at(villa[0], 0, villa[1], villaYaw, () => largeVilla(k))),
  },
} satisfies Place
