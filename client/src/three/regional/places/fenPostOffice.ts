import { entrance, slope, stack } from '../../blocks/grantchesterCottages'
import { panel } from '../../blocks/botolphMasonry'
import { sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import { glazedLeaf, kiteGlass } from '../kiteJoinery'
import { letterBox } from '../millFixtures'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pitched, sheet } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { telephone } from '../telephoneKiosk'
import { stand, paintYard } from '../yardParts'
import {
  booth,
  doorYaw,
  eleven,
  elevenAngle,
  pillar,
  seventeen,
  seventeenAngle,
  shop,
  shopAngle,
  yard,
} from './plans/fenPostOffice'

// Former Post Office, 15 High Street. Keep the framed window but retire
// the trading fascia shown in the council appraisal. The Grade II K6 in
// the 2022 photograph now houses a yellow cabinet.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=9
// https://www.geograph.org.uk/photo/7350786
const turn = Math.PI / 2
const gault = 'stock:#fff9e9:#d4c09f:0.258'
const brick = 'stock:#f4e2bc:#bcab91:0.425'
const chalk = 'paintedStock:#eeeadd'
const pale = '#f0ebdb'
const wood = '#445c50'
const oak = 'weatheredOak:#bc915b'
const black = 'metal:#33302b'
const slate = 'slate:#646562'

function sash(k: Kit, x: number, sill: number, lights: 3 | 4, paint: string) {
  const w = lights === 3 ? 0.966 : 1.141,
    h = 1.423
  k.box(x, sill + h / 2, 0.013, w + 0.083, h + 0.074, 0.052, '#625a4b')
  sashWindow(k, x, sill + h / 2, 0.043, w, h, lights, paint)
  k.box(x, sill - 0.054, 0.056, w + 0.161, 0.097, 0.185, 'stone:#c2b392')
  for (let i = -4; i <= 4; i++) {
    const u = ((w + 0.129) * i) / 9
    k.box(
      x + u,
      sill + h + 0.154 - 0.102 * u * u,
      0.004,
      (w + 0.12) / 9,
      0.249,
      0.052,
      i % 3 ? '#c2a379' : '#b79965',
      0,
      0,
      -0.227 * u
    )
  }
}

// An original arrangement for the display, not a survey of domestic rooms.
function display(k: Kit) {
  const paper = '#eee1c7'
  k.box(4.052, 1.414, -1.183, 3.237, 1.848, 0.103, '#aba18d')
  k.box(4.075, 0.553, -0.619, 3.247, 0.104, 1.152, oak)
  k.box(4.076, 2.272, -0.565, 3.322, 0.129, 1.263, pale)
  for (const x of [2.431, 5.683]) k.box(x, 1.397, -0.641, 0.101, 1.633, 1.151, '#c3b59c')
  k.box(4.064, 2.181, -0.441, 2.845, 0.055, 0.06, 'light:#ffeab7')
  // A table easel and framed colour study behind the glass.
  for (const s of [-1, 1])
    k.rod(3.481 + s * 0.446, 0.614, -0.423, 3.481 + s * 0.087, 1.872, -0.537, 0.036, oak, 5)
  k.rod(3.477, 0.609, -0.968, 3.481, 1.746, -0.515, 0.043, oak, 5)
  k.box(3.475, 0.915, -0.439, 1.034, 0.054, 0.212, oak)
  k.box(3.473, 1.36, -0.447, 0.87, 0.843, 0.075, '#4c4338')
  panel(k, 3.473, 1.362, -0.404, 0.824, 0.795, paper)
  panel(k, 3.473, 1.392, -0.401, 0.652, 0.571, '#95805a')
  panel(k, 3.473, 1.555, -0.396, 0.652, 0.245, '#6e8b91')
  k.tri([3.147, 1.45, -0.393], [3.147, 1.117, -0.393], [3.782, 1.31, -0.393], '#344c48')
  k.tri([3.28, 1.226, -0.389], [3.802, 1.158, -0.389], [3.802, 1.465, -0.389], '#974937')
  // Short shelf, paper tubes, small bottles and a pot of brushes.
  k.box(4.86, 1.48, -0.974, 1.332, 0.052, 0.293, oak)
  for (let i = 0; i < 4; i++) {
    const u = 4.428 + 0.267 * i
    const tint = i % 2 ? '#655843' : '#65736a'
    k.cyl(u, 1.587, -0.941, 0.076, 0.081, 0.161, tint, 9)
    k.cyl(u, 1.673, -0.941, 0.043, 0.077, 0.05, tint, 9)
    k.cyl(u, 1.725, -0.941, 0.043, 0.043, 0.067, tint, 9)
  }
  for (let i = 0; i < 3; i++) {
    const u = 5.149 + 0.149 * i,
      h = 0.567 + 0.101 * i
    k.cyl(u, 0.61 + h / 2, -0.418, 0.061, 0.061, h, paper, 9)
    k.cyl(u, 0.615 + h, -0.418, 0.038, 0.038, 0.009, '#796448', 9)
  }
  for (let i = 0; i < 5; i++)
    k.box(4.467, 0.631 + i * 0.044, -0.562, 0.618, 0.041, 0.534, i % 2 ? '#876851' : paper, 0, 0.061 * i)
  k.cyl(4.861, 0.733, -0.341, 0.096, 0.073, 0.245, '#537782', 11)
  for (let i = -2; i <= 2; i++)
    k.rod(
      4.865,
      0.745,
      -0.341,
      4.872 + 0.064 * i,
      1.087 - 0.043 * Math.abs(i),
      -0.346 + 0.023 * i,
      0.011,
      oak,
      4
    )
}

function frontage(k: Kit) {
  k.box(1.181, 2.366, -0.621, 2.362, 5.411, 1.242, gault)
  k.box(9.598, 2.366, -0.621, 5.526, 5.411, 1.242, gault)
  k.box(4.601, 3.672, -0.621, 4.491, 2.799, 1.242, gault)
  k.box(4.069, 0.104, -0.621, 3.423, 0.906, 1.242, gault)
  k.box(6.271, 1.085, -0.671, 1.173, 2.533, 1.141, '#776f64')
  display(k)
  entrance(k, 1.174, 0.098, '#45362c')
  // A pale ceramic plaque above the jamb is just visible in the
  // photograph of the kiosk. Use a small painted sprig at this scale.
  k.box(0.584, 2.739, 0.065, 0.274, 0.325, 0.129, '#a79b83')
  k.box(0.584, 2.739, 0.131, 0.254, 0.308, 0.032, '#dfded1')
  k.rod(0.599, 2.641, 0.149, 0.571, 2.786, 0.149, 0.008, '#787859', 5)
  for (const x of [0.55, 0.591]) k.cyl(x, 2.792, 0.151, 0.026, 0.026, 0.017, '#ae7469', 8, turn)
  glazedLeaf(k, 6.249, 0.086, -0.053, 1.084, 2.214, wood, 0.829, 0.785, 1.263)
  // Low panelled apron, three separate plates and the former sign board.
  for (const x of [2.383, 3.472, 4.575, 5.681, 6.803]) k.box(x, 1.234, 0.033, 0.097, 2.406, 0.143, wood)
  for (const x of [2.928, 4.027, 5.126]) {
    panel(k, x, 1.414, -0.026, 1.075, 1.644, kiteGlass)
    k.box(x, 0.317, 0.034, 1.038, 0.543, 0.102, wood)
    k.box(x, 0.324, 0.092, 0.882, 0.392, 0.022, '#2e372e')
    k.box(x, 0.328, 0.108, 0.831, 0.338, 0.023, wood)
  }
  k.box(4.031, 0.571, 0.057, 3.492, 0.103, 0.237, wood)
  k.box(4.056, 2.264, 0.024, 3.366, 0.126, 0.131, wood)
  k.box(4.062, 2.007, 0.029, 3.338, 0.048, 0.081, wood)
  k.box(4.601, 2.452, 0.036, 4.691, 0.298, 0.147, wood)
  k.box(4.604, 2.634, 0.067, 4.849, 0.084, 0.221, '#394139')
  k.box(4.604, 2.702, 0.076, 4.936, 0.053, 0.247, black)
  sash(k, 10.271, 0.878, 4, wood)
  for (const x of [5.267, 10.271]) sash(k, x, 3.324, 3, wood)
  for (const x of [8.743, 12.239]) downpipe(k, x, 0.112, 4.934, black)
}

function oldShop(k: Kit) {
  k.box(6.18, 2.366, -4.473, 12.36, 5.411, 6.476, gault)
  k.at(6.18, 0, -3.857, 0, () =>
    pitched(k, {
      w: 6.18,
      d: 3.857,
      eaves: 5.071,
      ridge: 6.536,
      wall: chalk,
      finish: slate,
      over: 0.168,
      verge: 0.157,
      trim: '#625847',
    })
  )
  k.box(0.023, 2.376, -3.856, 0.064, 5.392, 7.714, chalk)
  k.at(-0.012, 0, 0, -turn, () => {
    for (const x of [-2.264, -5.179]) sash(k, x, 3.326, 3, pale)
    k.box(-3.829, 5.442, 0.033, 0.82, 0.145, 0.087, '#785e47')
  })
  for (const x of [4.776, 10.92]) stack(k, x, -3.861, 7.474, 2, brick)
  k.box(6.196, 1.299, -8.729, 12.34, 3.221, 2.072, gault)
  sheet(
    k,
    [
      [12.445, 2.961, -9.924],
      [-0.057, 2.961, -9.924],
      [-0.057, 3.979, -7.68],
      [12.445, 3.979, -7.68],
    ],
    slate
  )
  for (const x of [0.026, 12.366]) k.tri([x, 2.891, -9.754], [x, 2.891, -7.711], [x, 3.979, -7.711], gault)
  k.box(6.181, 2.937, -9.84, 12.474, 0.137, 0.155, black)
  k.at(0, 0, -9.765, Math.PI, () => {
    for (const x of [-1.887, -5.033, -10.732]) glazed(k, x, 1.071, 1.668, 1.325, { transom: 0.732 })
    houseDoor(k, -8.205, 0.127, '#62564a')
  })
  frontage(k)
}

// No. 17. The front slope changes pitch just above the two dormers.
function mansard(k: Kit) {
  const tile = 'pantile:#825f4a'
  k.box(3.745, 1.022, -2.502, 7.49, 2.902, 5.004, brick)
  slope(k, -0.12, 7.611, [2.38, 0.129], [4.547, -0.895], tile, [
    { x: 2.156, width: 1.292, face: -0.073, head: 3.872 },
    { x: 5.696, width: 1.233, face: -0.061, head: 3.851 },
  ])
  slope(k, -0.12, 7.611, [4.547, -0.895], [5.44, -2.506], tile)
  k.at(0, 0, -5.012, Math.PI, () => {
    slope(k, -7.611, 0.12, [2.411, 0.135], [4.342, -0.943], tile)
    slope(k, -7.611, 0.12, [4.342, -0.943], [5.44, -2.506], tile)
  })
  k.rod(-0.129, 5.452, -2.506, 7.614, 5.452, -2.506, 0.091, '#6b4738', 8)
  k.box(3.749, 2.35, 0.132, 7.716, 0.101, 0.126, black)
  for (const x of [0, 7.49]) {
    sheet(
      k,
      [
        [x, 2.414, 0],
        [x, 2.414, -5.004],
        [x, 4.342, -4.069],
        [x, 5.44, -2.506],
        [x, 4.547, -0.895],
      ],
      brick
    )
    k.at(x, 0, -2.504, x > 0 ? turn : -turn, () => glazed(k, 0, 3.861, 0.615, 0.649, { transom: 0.564 }))
  }
  stack(k, 1.344, -2.522, 6.289, 1, brick)
  for (const x of [1.926, 6.357]) glazed(k, x, 0.854, 1.213, 1.228, { transom: 0.614 })
  entrance(k, 4.835, 0.091, '#4a463b')
  downpipe(k, 0.143, 0.107, 2.304, black)
  k.box(4.816, 1.08, -8.487, 5.147, 2.962, 6.966, brick)
  k.box(3.775, 1.086, -16.806, 7.235, 3.017, 9.673, brick)
  k.at(4.816, 0, -8.487, turn, () =>
    pitched(k, {
      w: 3.483,
      d: 2.574,
      eaves: 2.561,
      ridge: 3.401,
      wall: brick,
      finish: tile,
      over: 0.096,
      verge: 0.078,
    })
  )
  k.at(3.775, 0, -16.806, 0, () =>
    pitched(k, {
      w: 3.617,
      d: 4.836,
      eaves: 2.594,
      ridge: 3.734,
      wall: brick,
      finish: tile,
      over: 0.108,
      verge: 0.079,
    })
  )
  k.at(3.775, 0, -21.643, Math.PI, () => glazed(k, 0, 0.772, 2.681, 1.274, { lights: 3, transom: 0.735 }))
  k.at(2.243, 0, 0, -turn, () => {
    for (const u of [-6.929, -10.225]) glazed(k, u, 1.137, 1.311, 0.938, { transom: 0.715 })
  })
}

// No. 11 has a low range seen behind the kiosk. The taller part stands
// behind it. Openings away from the street are estimates.
function house(k: Kit) {
  const pink = 'stock:#ffddbf:#c2967e:0.154'
  const tile = 'concreteTile:#706254'
  k.box(3.108, 0.992, -6.123, 6.216, 2.799, 12.246, pink)
  k.at(3.108, 0, -6.123, turn, () =>
    pitched(k, {
      w: 6.123,
      d: 3.108,
      eaves: 2.391,
      ridge: 4.511,
      wall: pink,
      finish: tile,
      trim: '#494640',
      over: 0.114,
      verge: 0.121,
    })
  )
  garageDoor(k, 2.249, 0.088, 3.273, '#675442')
  downpipe(k, 0.139, 0.127, 2.328, black)
  k.box(-0.738, 2.421, -16.857, 13.928, 5.762, 9.222, pink)
  k.at(-0.738, 0, -16.857, 0, () =>
    pitched(k, {
      w: 6.964,
      d: 4.611,
      eaves: 5.302,
      ridge: 7.874,
      wall: pink,
      finish: tile,
      trim: '#494640',
      over: 0.224,
      verge: 0.115,
    })
  )
  k.at(0, 0, -12.246, 0, () => {
    for (const x of [-6.087, -2.327, 4.157]) glazed(k, x, 3.453, 1.929, 1.27, { transom: 0.751 })
    glazed(k, -5.794, 0.837, 2.461, 1.417, { lights: 3, transom: 0.744 })
    houseDoor(k, -1.927, 0.137, '#444f4b')
  })
  k.at(0, 0, -21.468, Math.PI, () => {
    for (const x of [-3.917, 0.619, 5.179])
      for (const y of [1.072, 3.531]) glazed(k, x, y, 1.97, 1.182, { transom: 0.716 })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    stand(k, booth, doorYaw, () => telephone(k, 'defibrillator'))
    stand(k, pillar, shopAngle, () => letterBox(k))
  },
  homes: {
    w211713413: (k) => rigid(k, 7.388, () => k.at(shop[0], 0, shop[1], shopAngle, () => oldShop(k))),
    w211713398: (k) =>
      rigid(k, 7.29, () => k.at(seventeen[0], 0, seventeen[1], seventeenAngle, () => mansard(k))),
    w211713411: (k) => rigid(k, 7.442, () => k.at(eleven[0], 0, eleven[1], elevenAngle, () => house(k))),
  },
} satisfies Place
