import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { at, yaw } from '../arburyCourtPlan'
import { length, yawOf } from '../../streetPlan'
import { onGround } from '../brickWalls'
import { bench, litter } from '../kiteFurniture'
import type { Place } from '../placePainters'
import { letterBox } from '../millFixtures'
import { lightBicycle } from '../stEdmundsCycles'
import { pave, cycleStand } from '../placeParts'
import {
  beds,
  benches,
  bins,
  board,
  fence,
  hoops,
  post,
  railsAt,
  libraryAt,
  libraryYaw,
  seat,
  yellow,
} from './plans/arburyCourt'

// Approach from the precinct. The City Council polling-station photograph
// shows the paired yellow rails and an iron-ended bench facing the path.
// https://www.cambridge.gov.uk/media/e5rbxtz0/arbury-court-library-01-720.jpg
function library(k: Kit) {
  pave(
    k,
    [
      libraryAt(0.08, -0.051),
      libraryAt(15.714, -0.051),
      libraryAt(15.714, 3.879),
      libraryAt(4.016, 3.879),
      libraryAt(4.016, 1.007),
      libraryAt(0.08, 1.007),
    ],
    -0.028,
    'flags:#b5ae9e'
  )
  pave(
    k,
    [
      libraryAt(8.938, 3.879),
      libraryAt(12.859, 3.879),
      libraryAt(12.991, 5.031),
      libraryAt(10.504, 10.428),
      libraryAt(8.938, 10.428),
    ],
    -0.028,
    'flags:#b5ae9e'
  )
  for (const [a, b] of yellow)
    onGround(k, a, yawOf(a, b), () => {
      const w = length(a, b)
      const paint = 'enamel:#d0b453'
      for (const x of [0, w / 2, w]) k.cyl(x, 0.467 - 0.023 * x, 0, 0.03, 0.03, 0.992 - 0.046 * x, paint, 7)
      for (const y of [0.537, 0.968]) k.rod(0, y, 0, w, y - 0.046 * w, 0, 0.028, paint, 7)
    })
  bench(k, seat, libraryYaw - Math.PI / 2, 1.837)
}

// The square has pale concrete flags and a harder-wearing approach
// from the car park. Follow the shop returns through all three passages.
// https://www.geograph.org.uk/photo/5713024
function square(k: Kit) {
  const slabs = 'flags:#bcb19a'
  pave(
    k,
    [
      at(-1.58, -10.58),
      at(8.41, -10.58),
      at(8.928, -43.624),
      at(16.944, -43.624),
      at(17.341, -26.041),
      at(23.89, -26.05),
      at(23.89, 3.013),
      at(33.121, 3.017),
      at(33.139, 5.453),
      at(23.947, 5.573),
      at(23.956, 16.438),
      at(29.421, 16.459),
      at(29.394, 28.657),
      at(26.706, 28.65),
      at(26.714, 20.157),
      at(-1.583, 20.156),
      at(-1.579, 4.375),
      at(-10.372, 4.308),
      at(-10.354, -4.396),
      at(-1.578, -4.332),
    ],
    -0.027,
    slabs
  )
  pave(
    k,
    [
      at(-34.622, -13.944),
      at(-13.11, -14.162),
      at(-13.474, -5.742),
      at(-10.354, -5.653),
      at(-10.372, 6.179),
      at(-15.039, 6.157),
      at(-15.053, 10.302),
      at(-17.16, 10.326),
      at(-17.122, 6.281),
      at(-34.627, 6.235),
    ],
    -0.026,
    'aggregate:#948779'
  )
  for (const [p, a] of benches) bench(k, p, a)
  for (const [i, p] of bins.entries()) {
    litter(k, p, yaw + Math.PI / 2)
    if (i < 2)
      onGround(k, p, yaw + Math.PI / 2, () => {
        k.box(0, 0.527, 0.297, 0.403, 0.764, 0.025, i === 0 ? '#437aaa' : '#9a9991')
        k.box(0, 0.713, 0.321, 0.213, 0.111, 0.017, '#efeddd')
      })
  }
  onGround(k, post, yaw - Math.PI / 2, () => letterBox(k, false))
  for (const [i, [p, w, d]] of beds.entries())
    onGround(k, p, yaw, () => {
      const tall = i === 2
      const height = tall ? 0.382 : 0.679
      k.box(0, height / 2 - 0.083, 0, w, height + 0.166, d, 'stock:#ab865a:#665448:0.66')
      k.box(0, height, 0, w + 0.046, 0.064, d + 0.046, 'castConcrete:#a38f70')
      k.box(0, height + 0.042, 0, w - 0.207, 0.067, d - 0.206, '#504232')
      const columns = Math.max(1, Math.floor(w / 1.23)),
        rows = Math.max(1, Math.floor(d / 1.19))
      for (let j = 0; j < columns; j++)
        for (let q = 0; q < rows; q++) {
          const seed = j * 5 + q
          leafyShrub(
            k,
            [w * ((j + 0.5) / columns - 0.5), height, d * ((q + 0.5) / rows - 0.5)],
            tall ? 1.655 : 1.412,
            tall ? 1.31 : 0.393 + 0.047 * (seed % 3),
            foliage(tall ? '#456039' : seed % 2 ? '#8a8c52' : '#698044'),
            { seed, cards: tall ? 48 : 30 }
          )
        }
    })
}

function notice(k: Kit) {
  const pale = '#dddccf'
  k.box(0, 1.742, 0, 1.113, 3.567, 0.196, '#202a26')
  k.box(0.544, 1.792, 0, 0.118, 3.594, 0.226, '#7bc140')
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++)
      for (const side of [-1, 1]) {
        k.box(0.248 * (i - 1.697), 2.811 + j * 0.261, 0.112, 0.364, 0.021, 0.025, pale, 0, 0, 0.812 * side)
      }
  k.sign(-0.022, 2.514, 0.117, 0.981, 0.167, 'ARBURY COURT', 'transparent', pale, 0, { border: false })
  for (const y of [0.815, 1.566]) {
    k.box(-0.032, y, 0.114, 0.927, 0.615, 0.023, y < 1 ? '#395771' : '#443938')
    for (let j = 0; j < 5; j++)
      k.box(
        -0.378 + j * 0.171,
        y,
        0.135,
        0.125,
        0.168 + 0.068 * (j % 3),
        0.032,
        [pale, '#a86943', '#a08e64'][j % 3]
      )
    for (const n of [-1, 1]) k.box(-0.071, y + n * 0.237, 0.141, 0.725, 0.032, 0.017, pale)
  }
}

// Two halves of the curved iron cycle rail, with an opening for the footpath.
// https://www.geograph.org.uk/photo/1559818
function barrier(k: Kit) {
  const iron = 'metal:#292b2b'
  for (let i = 0; i <= 10; i++) {
    const x = (i - 5) * 0.253
    k.rod(x, -0.046, 0, x, 0.768, 0, 0.013, iron, 5)
  }
  for (const y of [0.113, 0.752]) k.rod(-1.274, y, 0, 1.274, y, 0, 0.016, iron, 6)
  for (const r of [0.361, 0.64, 0.905, 1.125]) {
    const at = (a: number): [number, number, number] => [r * Math.cos(a), r * Math.sin(a), 0.011]
    for (let i = 0; i < 12; i++)
      k.rod(...at((i * Math.PI) / 12), ...at(((i + 1) * Math.PI) / 12), 0.011, iron, 4)
  }
}

function parking(k: Kit) {
  onGround(k, board, yaw - Math.PI / 2, () => notice(k))
  for (const p of railsAt) onGround(k, p, yaw - Math.PI / 2, () => barrier(k))
  for (const [i, [p, n, bike]] of hoops.entries())
    onGround(k, p, yaw, () => {
      for (let j = 0; j < n; j++) cycleStand(k, (j - (n - 1) / 2) * 1.011, 0)
      if (bike > 0) k.at((1 - (n - 1) / 2) * 1.011 + 0.136, 0, 0.034, Math.PI / 2, () => lightBicycle(k, i + 2))
    })
  const [a, b] = fence
  onGround(k, a, yaw, () => {
    const span = length(a, b)
    const n = Math.round(span / 0.125)
    for (const y of [0.185, 0.681]) k.box(span / 2, y, 0, span, 0.064, 0.061, '#aeab9d')
    for (let i = 0; i <= n; i++)
      k.box((i * span) / n, 0.39, 0.047, 0.087, 0.875, 0.039, i % 3 ? '#e1dfd2' : '#d4cfc3')
  })
}

export default {
  *paint(k) {
    library(k)
    yield
    square(k)
    yield
    parking(k)
    yield
  },
} satisfies Place
