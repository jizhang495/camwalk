import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pitched } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { end, pole, yaw, yard } from './plans/fenGreenBend'

// The right wing of this house stands down the slope. The main
// casements step up above the red garage door in the white gable.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=22
const turn = Math.PI / 2
const tile = 'concreteTile:#5d5954'
const fascia = '#443f3a'
const pipe = 'metal:#393733'
const white = 'render:#eae5d7'
const buff = 'stock:#a98d73'
const timber = '#513e34'

// Keep the flight within the original closed outline. The front door is
// halfway up the drop to the garage, behind the left side of the gable.
function stair(k: Kit) {
  k.at(0, 0, 0.217, 0, () => {
    houseDoor(k, 6.146, 1.788, timber, '#3c342a')
    glazed(k, 5.241, 2.032, 0.608, 1.716, { frame: timber, lights: 1 })
    k.box(5.851, 3.948, 0.051, 2.46, 0.143, 0.162, timber)
  })
  const pale = 'stone:#bdb096'
  for (let i = 0; i < 7; i++) {
    const top = 1.689 - 0.162 * i,
      z = 0.563 + i * 0.241
    k.box(5.98, (top + 0.134) / 2, z, 1.937, top - 0.134, 0.244, buff)
    k.box(5.98, top + 0.044, z, 2.028, 0.088, 0.259, pale)
  }
  k.box(5.972, 0.884, 0.319, 2.072, 1.68, 0.227, buff)
  k.box(4.331, 1.861, 2.043, 0.263, 4.49, 0.281, timber)
  for (const x of [4.949, 7.036]) {
    for (const z of [0.657, 1.982]) {
      const start = 1.721 - 0.67 * (z - 0.633)
      k.box(x, start + 0.406, z, 0.071, 0.946, 0.067, timber)
    }
    k.rod(x, 2.651, 0.546, x, 1.592, 2.155, 0.048, 'metal:#745341', 6)
  }
}

function upper(k: Kit) {
  k.box(8.633, 1.016, -4.539, 8.996, 2.682, 9.51, buff)
  k.box(8.633, 3.662, -4.539, 8.996, 2.61, 9.51, white)
  k.box(10.202, 1.016, 1.201, 5.853, 2.682, 2.002, buff)
  k.box(10.202, 3.221, 1.201, 5.853, 1.728, 2.002, white)
  k.box(8.633, 4.526, 1.209, 8.996, 0.882, 1.986, white)
  k.at(8.633, 0, -3.545, turn, () =>
    pitched(k, {
      w: 5.745,
      d: 4.498,
      eaves: 4.967,
      ridge: 6.603,
      wall: white,
      finish: tile,
      over: 0.244,
      verge: 0.235,
      trim: fascia,
    })
  )
  stair(k)
  k.at(0, 0, 2.204, 0, () => {
    k.box(5.719, 4.127, 0.047, 3.154, 0.191, 0.109, timber)
    glazed(k, 8.341, 3.804, 0.937, 0.771, { frame: timber, lights: 1 })
    glazed(k, 11.383, 3.242, 2.57, 1.336, { frame: timber, lights: 3 })
    garageDoor(k, 10.152, 0.134, 5.201, '#933d37', '#493631')
    k.box(10.146, 2.369, 0.049, 5.524, 0.131, 0.141, timber)
    k.box(8.681, 5.609, 0.026, 0.288, 0.335, 0.061, pipe)
    for (let i = 0; i < 4; i++) k.box(8.681, 5.506 + 0.061 * i, 0.059, 0.257, 0.023, 0.03, '#7e766e')
    downpipe(k, 13.027, 0.088, 4.673, pipe)
  })
}

function wings(k: Kit) {
  k.box(2.081, 1.626, -4.677, 4.123, 4.074, 9.354, white)
  k.at(2.081, 0, -4.677, 0, () =>
    pitched(k, {
      w: 2.0615,
      d: 4.677,
      eaves: 3.663,
      ridge: 5.589,
      finish: tile,
      wall: white,
      over: 0.252,
      verge: 0.089,
      trim: fascia,
    })
  )
  for (const u of [1.339, 2.918])
    glazed(k, u, 2.219, 0.966, 1.172, { frame: timber, lights: 1, transom: 0.723 })
  downpipe(k, 0.217, 0.082, 3.488, pipe)
  k.at(0.021, 0, 0, -turn, () => {
    glazed(k, -4.852, 1.786, 1.668, 1.321, { frame: timber, lights: 2 })
  })
  k.box(16.344, 0.883, -4.119, 6.429, 3.476, 8.238, white)
  k.at(16.344, 0, -4.119, 0, () =>
    pitched(k, {
      w: 3.2145,
      d: 4.119,
      eaves: 2.621,
      ridge: 4.389,
      wall: white,
      finish: tile,
      over: 0.298,
      verge: 0.126,
      trim: fascia,
    })
  )
  glazed(k, 17.619, 0.666, 1.997, 1.347, { frame: timber, lights: 2, transom: 0.663 })
  glazed(k, 15.149, 0.869, 0.659, 1.173, { frame: timber, lights: 1 })
  const stack = 'brick:#844f38'
  k.box(13.984, 5.079, -3.912, 0.613, 3.118, 0.807, stack)
  k.box(13.984, 6.564, -3.912, 0.694, 0.153, 0.881, stack)
  k.cyl(13.984, 6.831, -3.785, 0.136, 0.138, 0.411, '#995b3f', 8)
  downpipe(k, 19.322, 0.084, 2.495, pipe)
}

function rear(k: Kit) {
  k.box(10.024, 1.938, -10.728, 7.615, 5.224, 2.958, white)
  k.at(10.024, 0, -10.05, turn, () =>
    pitched(k, {
      w: 2.157,
      d: 3.8075,
      eaves: 4.55,
      ridge: 5.96,
      finish: tile,
      wall: white,
      over: 0.18,
      verge: 0.136,
      trim: fascia,
    })
  )
  k.at(10.024, 0, -12.207, Math.PI, () => {
    for (const u of [-2.063, 2.19]) glazed(k, u, 2.983, 2.081, 1.221, { frame: timber, lights: 3 })
    glazed(k, 0, 0.328, 2.79, 1.96, { frame: timber, lights: 3 })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    k.at(pole[0], 0, pole[1], yaw, () => {
      k.cyl(0, 3.182, 0, 0.067, 0.091, 6.696, 'weatheredOak:#625441', 9)
      for (const y of [0.632, 2.441, 4.389, 6.159]) k.cyl(0, y, 0, 0.093, 0.093, 0.045, 'metal:#484542', 9)
    })
  },
  homes: {
    w211724307: (k) =>
      rigid(k, 5.089, () =>
        k.at(end[0], 0, end[1], yaw, () => {
          upper(k)
          wings(k)
          rear(k)
        })
      ),
  },
} satisfies Place
