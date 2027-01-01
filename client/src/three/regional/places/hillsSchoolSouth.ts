import type { Feature } from '../../../geo'
import { chimney, luardRoad } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement, onFacet } from '../homeFronts'
import type { Place } from '../placePainters'
import { hedge, pave, pitched, sheet } from '../placeParts'
import {
  bayFront,
  extension,
  garageCentre,
  garageDepth,
  garageFront,
  gardens,
  half,
  panel,
  white,
} from './plans/hillsSchoolSouth'

// A shallow hip and dark panel over the door at 274. At 280,
// a much steeper white gable projects ahead of a broad hipped roof.
// Public sales index, 24 June 2020 and 15 July 2008 respectively.
// Exposure dates unknown. Retain the closed private exteriors.
// https://www.rightmove.co.uk/house-prices/cb2-8qe.html
const chalk = 'render:#ebe9df'
const stack = 'brick:#9c6045'
const timber = '#392f27'
const cream = '#eeeadd'
const grey = 'plain:#65564a'

function doorway(k: Kit) {
  const x = 5.662,
    w = 2.873
  const brick = 'brick:#a65f44'
  for (const s of [-1, 1]) {
    k.box(x + s * 1.062, 1.37, 0.025, 0.849, 2.353, 0.083, brick)
    k.box(x + s * 1.371, 4.134, 0.053, 0.127, 3.128, 0.129, 'plank:#3d3533')
  }
  k.box(x, 3.147, 0.047, w, 1.092, 0.116, 'plank:#463835')
  k.box(x, 5.357, 0.047, w, 0.519, 0.114, 'plank:#463835')
  k.box(x, 3.712, 0.048, w, 0.061, 0.112, timber)
  for (let i = 0; i < 6; i++) k.box(x, 2.717 + i * 0.181, 0.116, w, 0.016, 0.012, '#322b2b')
  k.box(x, 2.561, 0.358, 3.145, 0.111, 0.746, 'metal:#534741')
  k.box(x + 0.94, 1.74, 0.077, 0.347, 0.183, 0.044, 'stone:#dbceb4')
  k.box(x + 0.943, 1.181, 0.093, 0.211, 0.117, 0.063, 'metal:#313235')
}

function sideDoor(k: Kit) {
  // Timber door and high triangular light at the end of the lean-to.
  // https://media.onthemarket.com/properties/8351373/1289495081/document-0.pdf
  const x = (extension + 13.724) / 2,
    d = extension - 13.724
  k.box(x, 1.164, -2.369, d, 3.051, 4.291, 'brick:#a7603a')
  k.box(x, 1.187, -0.195, 1.01, 2.344, 0.118, 'weatheredOak:#905f32')
  k.box(x, 2.511, -0.196, 1.008, 0.203, 0.102, 'glass:#546568')
  k.box(extension - 0.129, 1.238, -0.174, 0.119, 2.453, 0.079, 'glass:#637581')
  sheet(
    k,
    [
      [13.732, 2.69, -0.232],
      [extension, 2.69, -0.232],
      [13.732, 3.826, -0.232],
    ],
    'glass:#60717a'
  )
  k.box(x, 2.726, -0.213, d, 0.123, 0.134, timber)
  k.box(x, 3.285, -0.211, 0.083, 1.129, 0.114, timber)
  k.box(x, 3.339, -0.166, 2.037, 0.14, 0.144, timber, 0, 0, -0.674)
  sheet(
    k,
    [
      [13.738, 3.957, -0.119],
      [13.738, 3.957, -4.61],
      [extension + 0.135, 2.714, -4.61],
      [extension + 0.135, 2.714, -0.119],
    ],
    'agedClay:#8b4c31'
  )
  sheet(
    k,
    [
      [13.732, 2.69, -4.512],
      [13.732, 3.826, -4.512],
      [extension, 2.69, -4.512],
    ],
    stack
  )
}

function cladding(k: Kit, b: Feature) {
  const form = { wall: chalk, roof: 'agedClay:#935940', eaves: 5.713, roofRise: 2.032 }
  const { wall, crest } = luardRoad(k, b, form)
  wall(3, 4, {
    trim: timber,
    door: [5.662, 0.044, '#2f2b2a'],
    pipe: 11.387,
    windows: [
      [1.974, 0.94, 2.578, 1.641, 4],
      [9.377, 0.921, 2.656, 1.698, 4],
      [1.974, 3.796, 2.569, 1.324, 4],
      [5.663, 3.746, 2.529, 1.353, 4],
      [9.377, 3.726, 2.656, 1.387, 4],
    ],
    more: () => {
      k.box(2.46, 0.108, 0.022, 4.925, 0.653, 0.073, stack)
      k.box(10.04, 0.108, 0.022, 7.576, 0.653, 0.073, stack)
      doorway(k)
    },
  })
  wall(4, 5, {
    windows: [
      [6.639, 0.992, 1.882, 1.536, 3],
      [6.639, 3.733, 1.816, 1.439, 3],
    ],
  })
  wall(5, 6, {
    pipe: 0.181,
    windows: [
      [2.404, 0.976, 2.722, 1.566, 4],
      [2.404, 3.788, 2.416, 1.344, 3],
    ],
  })
  wall(0, 1)
  wall(1, 2, {
    windows: [
      [2.418, 0.864, 2.671, 1.632, 4],
      [6.708, 0.766, 2.765, 1.741, 3],
      [4.658, 3.736, 2.341, 1.381, 3],
    ],
  })
  wall(2, 3, {
    pipe: 0.183,
    windows: [
      [4.242, 1.054, 1.761, 1.479, 2],
      [4.242, 3.801, 1.72, 1.326, 2],
    ],
  })
  onFacet(k, b.points[3], b.points[4], () => {
    const roof = { wall: chalk, finish: coat(form.roof).tint, eaves: form.eaves, trim: timber }
    k.at(6.891, 0, -4.083, 0, () =>
      pitched(k, { ...roof, w: 6.942, d: 4.112, ridge: crest, hips: [3.62, 3.491] })
    )
    k.at(11.49, 0, -7.915, Math.PI / 2, () =>
      pitched(k, { ...roof, w: 3.598, d: 2.386, ridge: 7.301, hips: [0, 2.276] })
    )
    chimney(k, 1.137, -2.54, 6.079, 7.594, stack)
    sideDoor(k)
  })
}

function porch(k: Kit) {
  // The front comes forward from the rectangular outline. Its
  // projected wall and the freestanding garage have their own guards.
  const centre = 6.047
  k.box(centre, 2.293, bayFront / 2, 9.608, 5.542, bayFront, chalk)
  for (const s of [-1, 1]) {
    const x = centre + s * 2.195
    casement(k, x, 1.209, 1.285, 1.267, bayFront + 0.031, 2, 'bars', cream)
    casement(k, x, 3.859, 1.369, 1.878, bayFront + 0.031, 2, 'bars', cream)
    for (const y of [1.147, 3.791]) k.box(x, y, bayFront + 0.091, 1.517, 0.108, 0.167, '#736455')
    k.box(centre + s * 1.28, 1.446, bayFront + 0.092, 0.113, 2.726, 0.183, cream)
    k.box(centre + s * 1.28, 2.638, bayFront + 0.307, 0.147, 0.192, 0.748, timber)
  }
  k.box(centre, 1.287, bayFront + 0.029, 1.241, 2.519, 0.088, 'plank:#593728')
  k.box(centre + 0.436, 1.16, bayFront + 0.1, 0.076, 0.089, 0.12, 'metal:#937847')
  k.box(centre, 2.824, bayFront + 0.348, 3.574, 0.165, 0.935, timber)
  k.box(centre, 0.058, bayFront + 0.103, 1.644, 0.185, 0.387, 'stone:#a99981')
  casement(k, centre, 4.164, 1.581, 1.89, bayFront + 0.023, 2, 'bars', cream)
  k.at(centre, 0, bayFront - 2.974, Math.PI / 2, () =>
    pitched(k, {
      w: 2.974,
      d: 4.804,
      eaves: 5.064,
      ridge: 9.836,
      hips: [0, 1.96],
      verge: 0.122,
      over: 0.122,
      wall: chalk,
      trim: timber,
      finish: coat(grey).tint,
    })
  )
}

function garage(k: Kit) {
  const x = garageCentre,
    z = garageFront - garageDepth / 2
  k.box(x, 1.244, z, half * 2, 3.188, garageDepth, chalk)
  k.box(x, 1.261, garageFront + 0.046, 2.284, 2.456, 0.112, 'plank:#342e29')
  for (const i of [-2, -1, 0, 1, 2])
    k.box(x + i * 0.44, 1.269, garageFront + 0.108, 0.021, 2.334, 0.026, '#242329')
  k.at(x, 0, z, Math.PI / 2, () =>
    pitched(k, {
      w: garageDepth / 2,
      d: half,
      eaves: 2.835,
      ridge: 4.311,
      over: 0.125,
      verge: 0.106,
      wall: chalk,
      finish: coat(grey).tint,
      trim: timber,
    })
  )
}

function steep(k: Kit, b: Feature) {
  const form = { wall: chalk, roof: grey, eaves: 6.442, roofRise: 2.344 }
  const { wall, crest } = luardRoad(k, b, form)
  wall(1, 2, {
    pipe: 10.956,
    windows: [
      [13.335, 0.817, 2.414, 1.889, 3],
      [13.335, 3.939, 2.451, 1.934, 3],
    ],
  })
  wall(2, 3, {
    pipe: 0.193,
    windows: [
      [5.151, 1.355, 1.39, 0.983, 2],
      [5.151, 4.024, 1.537, 1.737, 2],
    ],
  })
  wall(3, 4, {
    windows: [
      [2.986, 0.875, 2.591, 1.791, 3],
      [7.749, 0.855, 1.821, 1.798, 2],
      [12.687, 0.887, 2.717, 1.755, 3],
      [2.986, 3.919, 2.61, 1.915, 3],
      [7.749, 4.135, 1.515, 1.727, 2],
      [12.687, 3.977, 2.671, 1.774, 3],
    ],
  })
  wall(0, 1, {
    pipe: 0.302,
    windows: [
      [3.815, 1.154, 1.797, 1.33, 2],
      [3.815, 4.17, 1.687, 1.457, 2],
    ],
  })
  onFacet(k, b.points[1], b.points[2], () => {
    k.at(7.962, 0, -3.912, 0, () =>
      pitched(k, {
        w: 7.966,
        d: 3.934,
        eaves: form.eaves,
        ridge: crest,
        hips: [3.287, 3.169],
        wall: chalk,
        finish: coat(grey).tint,
        trim: timber,
      })
    )
    chimney(k, 14.927, -1.419, 6.764, 9.406, stack)
    porch(k)
    garage(k)
  })
}

function* grounds(k: Kit) {
  pave(
    k,
    [
      panel(-2.588, 0.078),
      panel(13.711, 0.072),
      panel(13.715, -0.198),
      panel(15.141, -0.168),
      panel(15.739, 6.922),
      panel(12.869, 9.262),
      panel(12.34, 13.438),
      panel(5.304, 14.629),
      panel(4.947, 11.252),
      panel(-3.03, 11.77),
    ],
    -0.022,
    'looseGravel:#ad8b69'
  )
  hedge(k, gardens[0], 3.285, 1.229, '#495c30')
  hedge(k, gardens[1], 2.193, 1.221, '#545832')
  yield
  pave(
    k,
    [
      white(0.047, 0.048),
      white(16.281, 0.027),
      white(16.712, 4.61),
      white(19.919, 4.599),
      white(19.062, 11.275),
      white(16.74, 16.918),
      white(9.22, 16.869),
      white(8.283, 13.309),
      white(3.815, 9.192),
      white(-0.617, 6.814),
    ],
    -0.025,
    'looseGravel:#b99772'
  )
  hedge(k, gardens[2], 2.443, 0.867, '#425633')
}
export default { homes: { w172138977: cladding, w172138986: steep }, paint: grounds } satisfies Place
