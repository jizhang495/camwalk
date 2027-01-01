import { boardedDoor, entrance, lights, ridge, slope, stack } from '../../blocks/grantchesterCottages'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pitched, sheet } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { cottages, school, slateYaw, strawYaw, yard } from './plans/fenSchoolCottages'

// High Street, Fen Ditton. The two addresses under thatch share a single
// steep ridge and only the western cottage has a front dormer.
// https://historicengland.org.uk/listing/the-list/list-entry/1127397
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=9
const turn = Math.PI / 2
const lime = 'render:#f7f5eb'
const wash = 'paintedStock:#ece7da'
const tar = 'paintedStock:#2a2926'
const iron = 'metal:#33322d'
const clay = 'pantile:#b4825b'
const slate = 'slate:#797875'
const ink = '#383431'
const gault = 'stock:#d6c7a7'
const straw = 'thatch:#9c8969'

function roof(k: Kit) {
  const high: [number, number] = [7.051, -3.346]
  const low: [number, number] = [2.614, 0.486]
  const left = 1.722,
    right = 10.981
  slope(k, left, right, low, high, straw, [
    { x: 7.925, width: 1.366, head: 4.169, face: -0.982, peak: 0.133, frame: ink },
  ])
  ridge(k, left, right, low, high, 6.323, true)
  k.at(0, 0, -6.692, Math.PI, () => {
    slope(k, -right, -left, low, high, straw)
    ridge(k, -right, -left, low, high, -6.323, false)
  })
  // A broad rolled edge and a dark return close the thatch on both gables.
  for (const x of [left, right]) {
    for (const z of [0.486, -7.178]) {
      sheet(
        k,
        [
          [x, 2.614, z],
          [x, 7.051, -3.346],
          [x, 6.669, -3.346],
          [x, 2.284, z],
        ],
        'thatch:#584c3c'
      )
      k.rod(x, 2.627, z, x, 7.048, -3.346, 0.084, '#6e5e44', 6)
    }
  }
  stack(k, 6.323, -3.346, 7.766, 2, 'stock:#968169')
}

function leanTo(k: Kit, west: boolean) {
  const w = west ? 1.837 : 1.968
  k.at(west ? 10.681 : 1.968, 0, -3.346, west ? turn : -turn, () => {
    k.box(0, 0.906, w / 2, 6.69, 2.796, w, wash)
    k.box(0, -0.045, w / 2, 6.718, 0.582, w + 0.028, tar)
    for (const x of [-3.345, 3.345]) k.tri([x, 2.301, 0], [x, 2.301, w], [x, 3.19, 0], wash)
    slope(k, -3.468, 3.468, [2.275, w + 0.117], [3.229, -0.046], clay)
    k.box(0, 2.22, w + 0.114, 6.963, 0.083, 0.122, iron)
    k.at(0, 0, w, 0, () => {
      glazed(k, -0.673, 1.356, 1.164, 0.657, { frame: ink, transom: 0.463 })
      glazed(k, 1.997, 1.397, 0.743, 0.617, { frame: ink })
      downpipe(k, 2.939, 0.116, 2.193, iron)
    })
  })
}

function thatchedPair(k: Kit) {
  k.box(6.3245, 1.226, -3.346, 8.713, 3.246, 6.692, lime)
  k.box(6.3245, -0.044, -3.346, 8.731, 0.596, 6.713, tar)
  for (const x of [1.968, 10.681]) {
    k.box(x === 1.968 ? x + 0.051 : x - 0.051, 2.997, -3.346, 0.102, 0.336, 6.692, lime)
    k.tri([x, 3.165, 0], [x, 3.165, -6.692], [x, 7.051, -3.346], lime)
    k.at(x, 0, -3.346, x > 5 ? turn : -turn, () => {
      glazed(k, 0, 3.237, 0.878, 1.294, { frame: ink, transom: 0.641 })
      k.box(0, 4.968, 0.024, 0.136, 0.22, 0.052, ink)
    })
  }
  for (const west of [false, true]) leanTo(k, west)
  roof(k)
  boardedDoor(k, 3.176)
  lights(k, 4.765, 1.918, 1.063, 0.981)
  for (const s of [-1, 1]) {
    const x = 4.765 + s * 0.824
    k.box(x, 1.425, 0.041, 0.446, 1.032, 0.068, '#bec0ae')
    for (const y of [1.134, 1.713]) k.box(x, y, 0.08, 0.436, 0.071, 0.037, '#a9aa97')
  }
  entrance(k, 9.615, 0.078, '#2c3531')
  glazed(k, 7.925, 0.872, 1.107, 1.197, { frame: ink, transom: 0.513 })
  k.box(10.331, 1.891, 0.064, 0.104, 0.187, 0.124, iron)
  // The 2022 height profile drops sharply behind the thatch. Keep
  // the long single-storey rear additions distinct from the main roof.
  k.box(6.275, 1.033, -10.152, 12.52, 2.851, 6.92, wash)
  k.at(6.275, 0, -10.15, 0, () =>
    pitched(k, {
      w: 6.26,
      d: 3.46,
      eaves: 2.458,
      ridge: 3.168,
      wall: wash,
      finish: clay,
      over: 0.114,
      verge: 0.081,
    })
  )
  k.box(3.244, 1.016, -15.251, 6.168, 2.803, 3.278, wash)
  k.box(3.244, 2.419, -15.251, 6.317, 0.161, 3.503, '#696354')
  k.at(0, 0, -16.89, Math.PI, () => glazed(k, -3.104, 0.956, 2.327, 1.133, { lights: 3 }))
  k.at(0, 0, -13.614, Math.PI, () => glazed(k, -9.684, 0.876, 2.128, 1.247, { lights: 3 }))
}

// The ridge spans both entries in the photograph but lies over just the
// one mapped outline. The eastern outline is the lower brick return.
function eastReturn(k: Kit) {
  k.box(-3.091, 0.966, -10.598, 6.412, 2.734, 16.852, wash)
  k.at(-3.091, 0, -10.598, turn, () =>
    pitched(k, {
      w: 8.426,
      d: 3.206,
      eaves: 2.333,
      ridge: 3.494,
      wall: wash,
      finish: clay,
      over: 0.128,
      verge: 0.101,
    })
  )
  k.at(0, 0, -2.171, 0, () => {
    glazed(k, -4.218, 0.932, 1.633, 1.123, { frame: ink, transom: 0.576 })
    glazed(k, -1.508, 1.041, 1.269, 1.02, { frame: ink, transom: 0.594 })
  })
  k.at(0, 0, -19.024, Math.PI, () => glazed(k, 3.091, 0.81, 2.571, 1.361, { lights: 3 }))
}

function schoolHalf(k: Kit, west: boolean) {
  const a = west ? 6.287 : 0,
    b = west ? 11.974 : 6.287
  const x = (a + b) / 2,
    w = b - a,
    depth = west ? 14.21 : 17.04
  const face = west ? 'stock:#d5c4a4' : 'paintedStock:#f5f3e9'
  k.box(x, 2.513, -3.781, w, 5.752, 7.562, face)
  k.at(x, 0, -3.781, 0, () =>
    pitched(k, {
      w: w / 2,
      d: 3.781,
      eaves: 5.389,
      ridge: 6.882,
      wall: face,
      finish: slate,
      trim: '#645c51',
      over: 0.158,
      verge: 0,
    })
  )
  k.box(x, 5.293, 0.155, w, 0.102, 0.13, iron)
  downpipe(k, west ? 11.846 : 0.129, 0.136, 5.29, iron)
  if (west) downpipe(k, 6.302, 0.133, 5.29, iron)
  const door = west ? 10.839 : 1.184
  houseDoor(k, door, 0.098, west ? '#344737' : '#494b4a')
  for (const u of [door, west ? 8.421 : 4.167]) {
    for (const y of u === door ? [3.419] : [0.761, 3.419]) {
      glazed(k, u, y, 1.226, 1.41, { transom: west ? 0.563 : 0.732, lintel: gault })
    }
  }
  stack(k, west ? 11.596 : 0.414, -3.781, 7.494, 1, gault)
  if (!west) {
    k.box(0.486, 4.702, 0.067, 0.194, 0.391, 0.148, '#ddd2b9')
    k.at(0, 0, 0, -turn, () =>
      glazed(k, -1.305, 0.947, 1.357, 1.243, { frame: ink, lights: 1, transom: 0.812 })
    )
  }
  const middle = -(depth + 7.562) / 2
  k.box(x, 1.146, middle, w, 3.094, depth - 7.562, face)
  k.at(x, 0, middle, turn, () =>
    pitched(k, {
      w: (depth - 7.562) / 2,
      d: w / 2,
      eaves: 2.693,
      ridge: 3.826,
      wall: face,
      finish: slate,
      over: 0.089,
      verge: 0.127,
    })
  )
  k.at(0, 0, -depth, Math.PI, () => glazed(k, -x, 0.954, 2.431, 1.24, { lights: 3, transom: 0.663 }))
  k.at(west ? b : a, 0, 0, west ? turn : -turn, () => {
    const side = west ? 1 : -1
    for (const u of [9.737, 12.093]) glazed(k, side * u, 0.972, 1.386, 1.217, { transom: 0.686 })
  })
}

function strawHome(paint: (k: Kit) => void) {
  return (k: Kit) => rigid(k, 7.135, () => k.at(cottages[0], 0, cottages[1], strawYaw, () => paint(k)))
}
function slateHome(west: boolean) {
  return (k: Kit) => rigid(k, 6.985, () => k.at(school[0], 0, school[1], slateYaw, () => schoolHalf(k, west)))
}
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w309196002: strawHome(eastReturn),
    w211713415: strawHome(thatchedPair),
    w677150653: slateHome(false),
    w677150652: slateHome(true),
  },
} satisfies Place
