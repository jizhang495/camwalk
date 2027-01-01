import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { alongParts, garageDoor, glazed, houseDoor, pitched, sheet } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { corner, cornerYaw, kerb, pair, pairYaw, rowYaw, terrace, yard } from './plans/fenStanbury'

// Stanbury Close, Fen Ditton. The short side street ends between the small
// yellow gable at No. 27 and the roughcast terrace on its southern side.
// https://fenditton-pc.gov.uk/wp-content/uploads/simple-file-list/Other-Documents/Exception-Site/Exception_Site_visit_Finding-140321_RevA.pdf#page=4
const turn = Math.PI / 2
const cream = 'stock:#e4cf9d'
const ivory = 'render:#e7dfbf'
const frame = '#e9e6de'
const oak = '#623f35'
const roof = 'concreteTile:#655b4c'
const tile = 'pantile:#80705e'
const water = 'metal:#423b36'

function porch(k: Kit, x: number, paint: string, trim = oak, narrow = false) {
  houseDoor(k, x, 0.137, paint, frame, !narrow)
  if (narrow) k.box(x, 1.69, 0.089, 0.114, 0.397, 0.023, 'glass:#87846d')
  k.box(x, 1.056, 0.09, 0.254, 0.051, 0.021, 'metal:#9a8259')
  sheet(
    k,
    [
      [x - 0.789, 2.255, 0.952],
      [x + 0.789, 2.255, 0.952],
      [x + 0.789, 2.873, 0],
      [x - 0.789, 2.873, 0],
    ],
    roof
  )
  k.box(x, 2.223, 0.938, 1.611, 0.127, 0.091, trim)
  for (const s of [-1, 1]) {
    const u = x + s * 0.746
    k.box(u, 2.533, 0.456, 0.084, 0.132, 1.113, trim, 0.568)
    k.box(u, 1.919, 0.074, 0.072, 0.726, 0.091, trim)
    k.rod(u, 1.739, 0.104, u, 2.257, 0.76, 0.041, trim, 5)
  }
}

// The two sales and rental photographs agree on the staggered
// window sizes and brick courses. Use the pale green door at No. 29
// and blue-grey door at No. 33 from the letting view.
// https://www.onthemarket.com/details/11654110/
// https://www.onthemarket.com/details/18404184/
function terraceHouse(k: Kit, left: number, right: number, door: number, paint: string) {
  const x = (left + right) * 0.5,
    w = right - left
  const first = left === 0,
    last = right > 12
  const lower = first ? 2.881 : last ? 10.687 : 6.936
  const upper = first ? 2.625 : last ? 10.444 : 6.682
  const finish = first ? ivory : 'render:#e8e0c7'
  const brick = 'stock:#cab28b'
  k.box(x, 2.319, -4.537, w, 5.452, 9.074, finish)
  k.box(x, 0.964, 0.008, w, 2.694, 0.054, brick)
  k.at(0, 0, 0.038, 0, () => {
    porch(k, door, paint, first ? frame : oak, !first)
    glazed(k, lower, 1.161, 1.176, 1.116, { frame, lights: 2, transom: 0.544 })
    k.box(door + 0.908, 0.974, 0.062, 0.381, 0.573, 0.116, '#dad6c9')
    k.box(door + 0.899, 0.367, 0.068, 0.043, 0.664, 0.039, '#b4aa9e')
    if (!first) k.box(door - 1.091, 2.201, 0.082, 0.098, 0.111, 0.061, water)
  })
  // The little triangular heads stand above the render. A strip of
  // upright headers separates the upper casements from the lower wall.
  k.at(upper, 0, -1.206, turn, () =>
    pitched(k, {
      w: 1.349,
      d: 0.904,
      eaves: 4.893,
      ridge: 5.829,
      wall: finish,
      finish: roof,
      over: 0.093,
      verge: 0.109,
      trim: water,
    })
  )
  k.box(upper, 4.227, 0.033, 1.808, 1.334, 0.219, finish)
  k.box(upper, 3.507, 0.034, 1.758, 0.185, 0.078, brick)
  for (let j = 0; j < 17; j++)
    k.box(upper + (j - 8) * 0.101, 3.507, 0.075, 0.091, 0.203, 0.041, j % 3 ? brick : 'stock:#b49b71')
  k.at(0, 0, 0.146, 0, () => {
    glazed(k, upper, 3.685, 1.664, 1.169, { frame: last ? oak : frame, lights: 3 })
    if (last) k.box(upper, 4.347, 0.035, 0.546, 0.066, 0.067, oak)
  })
  if (first || last) {
    const u = first ? 0.146 : 11.896
    for (let j = 0; j < 10; j++) k.box(u, 2.437 + j * 0.262, 0.021, j % 2 ? 0.249 : 0.369, 0.242, 0.106, brick)
  }
  if (!first) downpipe(k, left, 0.121, 4.909, 'metal:#795e50')
  k.at(x, 0, -9.074, Math.PI, () => {
    glazed(k, 0, 3.276, 1.979, 1.338, { frame, lights: 3 })
    glazed(k, 0, 0.116, 2.294, 2.018, { frame, lights: 2, transom: 0.781 })
  })
  k.at(x, 0, -4.537, 0, () =>
    pitched(k, {
      w: w / 2,
      d: 4.537,
      eaves: 5.045,
      ridge: 7.645,
      wall: finish,
      finish: roof,
      over: 0.184,
      verge: 0,
      trim: water,
    })
  )
}
function row(left: number, right: number, door: number, paint: string) {
  return (k: Kit) =>
    rigid(k, 8.417, () =>
      k.at(terrace[0], 0, terrace[1], rowYaw, () => terraceHouse(k, left, right, door, paint))
    )
}

function twentySeven(k: Kit) {
  // The lower wing turns a blank brick gable towards the row and has
  // brown joinery on the wall at right angles to the turn.
  k.box(3.304, 0.911, -1.631, 6.608, 2.822, 3.262, cream)
  k.at(3.304, 0, -1.631, turn, () =>
    pitched(k, {
      w: 1.631,
      d: 3.304,
      eaves: 2.322,
      ridge: 4.177,
      wall: cream,
      finish: tile,
      over: 0.179,
      verge: 0.106,
      trim: oak,
    })
  )
  k.at(0, 0, 0, -turn, () => {
    glazed(k, -0.853, 0.968, 1.288, 1.226, { frame: oak, lights: 2, transom: 0.621 })
    downpipe(k, -0.106, 0.057, 2.206, 'metal:#6e4330')
  })
  k.box(0.022, 2.321, -5.524, 7.54, 5.333, 5.327, cream)
  k.at(0.022, 0, -5.524, turn, () =>
    pitched(k, {
      w: 2.6635,
      d: 3.77,
      eaves: 4.987,
      ridge: 7.546,
      wall: cream,
      finish: tile,
      over: 0.171,
      verge: 0.097,
      trim: oak,
    })
  )
  k.at(-3.748, 0, 0, -turn, () => {
    porch(k, -5.276, '#434843')
    glazed(k, -6.961, 0.911, 1.519, 1.222, { frame: oak, lights: 2 })
    for (const x of [-6.729, -4.143]) glazed(k, x, 3.245, 1.635, 1.239, { frame: oak, lights: 2 })
  })
  k.at(0, 0, -2.86, 0, () => {
    glazed(k, -2.292, 0.839, 1.864, 1.267, { frame: oak, lights: 3 })
    glazed(k, -2.19, 3.245, 1.574, 1.227, { frame: oak, lights: 2 })
  })
  k.at(0, 0, -8.188, Math.PI, () => {
    for (const x of [-2.059, 2.111])
      for (const sill of [0.931, 3.284]) glazed(k, x, sill, 1.841, 1.238, { frame: oak, lights: 3 })
  })
}

function pairFront(k: Kit, first: boolean) {
  const x = first ? 2.911 : 8.241
  const width = first ? 5.822 : 4.838
  const face = first ? 'stock:#e1be92' : 'stock:#ddc699'
  const colour = first ? frame : oak
  const pane = first ? 3.927 : 9.221
  k.box(x, 2.286, -3.627, width, 5.448, 7.254, face)
  porch(k, first ? 1.071 : 7.268, first ? '#434c37' : '#623f36')
  glazed(k, pane, 0.911, 1.877, 1.31, { frame: colour, lights: 3, transom: 0.81 })
  glazed(k, pane, 3.173, 1.796, 1.346, { frame: colour, lights: 3 })
  glazed(k, first ? 1.249 : 7.316, 3.392, 0.964, 1.113, { frame: colour })
  downpipe(k, first ? 0.109 : 10.501, 0.118, 4.792, water)
  k.at(x, 0, -7.254, Math.PI, () => {
    for (const sill of [0.757, 3.184]) glazed(k, 0, sill, 2.28, 1.247, { frame: colour, lights: 3 })
  })
  k.at(x, 0, -3.627, 0, () =>
    pitched(k, {
      w: width / 2,
      d: 3.627,
      eaves: 5.01,
      ridge: 7.469,
      wall: face,
      finish: roof,
      over: 0.187,
      verge: 0,
      trim: water,
    })
  )
  if (!first) {
    k.box(11.892, 0.966, -7.022, 3.842, 2.821, 7.03, face)
    k.at(11.892, 0, -7.022, turn, () =>
      pitched(k, {
        w: 3.515,
        d: 1.921,
        eaves: 2.376,
        ridge: 3.642,
        wall: face,
        finish: roof,
        over: 0.127,
        verge: 0.142,
        trim: water,
      })
    )
    k.at(0, 0, -3.506, 0, () => garageDoor(k, 12.213, 0.12, 2.573, '#5d4a3b', oak))
  }
}
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    yield* alongParts(k, kerb, 1.551, (w) => k.box(0, 0.008, 0, w + 0.004, 0.18, 0.111, 'stone:#a69b88'))
  },
  homes: {
    w607106561: (k) => rigid(k, 8.317, () => k.at(pair[0], 0, pair[1], pairYaw, () => pairFront(k, true))),
    w607106560: (k) => rigid(k, 8.317, () => k.at(pair[0], 0, pair[1], pairYaw, () => pairFront(k, false))),
    w211724300: (k) => rigid(k, 8.325, () => k.at(corner[0], 0, corner[1], cornerYaw, () => twentySeven(k))),
    w211724212: row(0, 3.792, 1.072, '#86a698'),
    w211724255: row(3.792, 7.992, 5.206, '#44322e'),
    w211724273: row(7.992, 12.046, 9.193, '#849dac'),
  },
} satisfies Place
