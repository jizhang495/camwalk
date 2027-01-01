import type { Kit } from '../kit'
import { entrance } from '../regional/chieftainJoinery'
import { dove, doveDoor } from '../regional/places/plans/kestrelRise'
import { panel } from './botolphMasonry'
import { cafe, unitTwo } from './kestrelRiseCafe'
import { buff, coping, edge, flatWindow, parapet, plinth } from './kestrelRiseFlats'
import { coveredWalk } from './kestrelRisePassages'
import { flatRoof } from './sidneyCourts'
import type { BuildingDetail } from './types'

const high = 11.294,
  low = 10.067,
  band = 3.502,
  clear = 2.48
const light = 'castConcrete:#e4dfd2'

function upper(k: Kit, w: number, top: number) {
  panel(k, w / 2, (band + top) / 2, 0, w, top - band, buff)
  parapet(k, w, top)
}

function wall(k: Kit, l: number, r: number, top = band) {
  k.box((l + r) / 2, (top - 0.347) / 2, -0.189, r - l, top + 0.347, 0.378, plinth)
}

// From the school corner to the supermarket the two glazed units
// flank a shared hall, the public walk and a private cycle store.
function square(k: Kit, w: number) {
  upper(k, 9.704, high)
  k.at(9.704, 0, 0, 0, () => upper(k, w - 9.704, low))
  wall(k, 0, 0.864)
  wall(k, 7.323, 16.182)
  wall(k, 18.552, 21.735)
  wall(k, 27.466, w)
  for (const [l, r] of [
    [0.864, 7.323],
    [21.735, 27.466],
  ]) {
    k.box((l + r) / 2, 3.241, -0.139, r - l, 0.523, 0.287, plinth)
    k.box((l + r) / 2, -0.198, -0.143, r - l, l < 1 ? 0.718 : 0.273, 0.3, plinth)
  }
  k.at(4.0935, 0.165, -0.108, 0, () => cafe(k, 6.459))
  k.at(24.6005, -0.061, -0.104, 0, () => unitTwo(k, 5.731))
  k.box(17.367, (band + clear) / 2, -0.097, 2.37, band - clear, 0.194, plinth)
  k.box(17.367, 2.611, 0.325, 3.296, 0.268, 0.899, light)
  for (const x of [16.007, 18.727]) k.box(x, 1.085, 0.082, 0.348, 2.802, 0.199, light)
  // Tall framed opening in the slightly higher end pavilion.
  panel(k, 2.178, 6.972, 0.013, 2.066, 5.862, 'ribbedMetal:#545757')
  for (const s of [-1, 1]) {
    k.box(2.178 + s * 1.029, 6.992, 0.064, 0.068, 5.958, 0.136, coping)
    k.box(6.442 + s * 0.803, 7.077, 0.023, 0.047, 5.552, 0.103, buff)
  }
  for (const [i, x] of [2.178, 6.442, 10.643, 13.726, 16.521, 19.593, 22.95, 26.367].entries()) {
    for (const [floor, y] of [4.147, 6.828].entries()) {
      const h = i === 0 ? 2.321 : 1.393
      flatWindow(k, x, y + (i === 0 ? 0.086 : 0), i === 0 ? 1.184 : i % 3 === 2 ? 0.783 : 1.021, h, i + floor)
    }
  }
}

function rear(k: Kit, w: number) {
  upper(k, 18.652, low)
  k.at(18.652, 0, 0, 0, () => upper(k, w - 18.652, high))
  wall(k, 0, 9.358)
  wall(k, 11.728, w)
  k.box(10.543, (band + clear) / 2, -0.097, 2.37, band - clear, 0.194, plinth)
  for (const x of [1.623, 4.266, 7.546, 12.856, 16.085, 19.447, 22.641, 26.228]) {
    for (const y of [4.337, 7.142]) flatWindow(k, x, y, 1.229, 1.584, Math.round(x + y))
  }
  for (const x of [8.043, 13.08]) {
    k.box(x, 1.042, 0.024, 1.566, 2.318, 0.104, coping)
    panel(k, x, 1.034, 0.083, 1.421, 2.195, 'ribbedMetal:#6b6d6c')
  }
  entrance(k, 15.846)
}

// The ten-metre roof steps up a little over a metre at the end facing
// the school. Keep the flats and staff exits closed off from the walk.
const model: BuildingDetail = {
  id: 'w653651366',
  name: 'Cafe Trumpington',
  view: [-864.229, 3866.113, -868.377, 3871.081, 1.793],
  wall: buff,
  roof: coping,
  eaves: low,
  roofRise: high - low,
  mass(k, { points }) {
    if (points.length !== 4) return false
    const [a, b, c, d] = points
    coveredWalk(k, doveDoor, clear, 'render:#ded4bf')
    edge(k, b, c, (w) => {
      square(k, w)
      k.box(9.657, (low + high) / 2, -6.017, 0.094, high - low + 0.182, 12.034, buff)
    })
    flatRoof(k, points, low - 0.106, 'metal:#767775')
    flatRoof(k, [a, b, dove(9.704, 0), dove(9.704, -12.009)], high - 0.108, 'metal:#7e8180')
    edge(k, a, b, (w) => {
      wall(k, 0, w)
      upper(k, w, high)
      for (const x of [1.569, 4.263, 7.257, 10.286]) {
        for (const y of [4.307, 7.221]) flatWindow(k, x, y, 1.174, 1.618, Math.round(x + y))
      }
    })
    edge(k, c, d, (w) => panel(k, w / 2, low / 2, 0, w, low, buff))
    edge(k, d, a, (w) => rear(k, w))
    return true
  },
}
export default model
