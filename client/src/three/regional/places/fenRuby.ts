import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { glazed, houseDoor, sheet, stack } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { start, yaw, yard } from './plans/fenRuby'

// Ruby Cottage opposite Lode Cottage. A short break in the pitch under
// each chimney distinguishes this roof from the plain gable behind it.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=19
const pale = 'render:#e6decd'
const brick = 'paintedStock:#ebe4d1'
const eave = '#403c37'
const iron = 'metal:#343337'
const trim = '#f0ece1'
const tile = 'plainClay:#634334'
const left = 1.845,
  right = 11.319
const turn = Math.PI / 2

function mansard(k: Kit) {
  const centre = (left + right) / 2
  k.box(centre, 0.887, -2.608, right - left, 2.774, 5.216, pale)
  const points: [number, number][] = [
    [2.207, 0.135],
    [4.793, -0.848],
    [5.618, -2.617],
    [4.791, -4.33],
    [2.329, -5.313],
  ]
  for (let i = 1; i < points.length; i++) {
    const [y, z] = points[i - 1],
      [h, v] = points[i]
    sheet(
      k,
      [
        [left - 0.071, y, z],
        [right + 0.071, y, z],
        [right + 0.071, h, v],
        [left - 0.071, h, v],
      ],
      i === 1 || i === 4 ? 'plainClay:#564234' : tile
    )
  }
  for (const sign of [-1, 1]) {
    const x = sign < 0 ? left : right
    k.at(x, 0, 0, sign * turn, () => {
      const side = points.map(([h, v]): [number, number, number] => [-sign * v, h, 0])
      sheet(k, sign < 0 ? side : side.reverse(), brick)
      for (let i = 1; i < points.length; i++) {
        const [y, z] = points[i - 1],
          [h, v] = points[i]
        k.rod(-sign * z, y, 0.048, -sign * v, h, 0.048, 0.055, trim, 5)
      }
    })
  }
  k.rod(left - 0.094, 5.636, -2.617, right + 0.094, 5.636, -2.617, 0.091, tile, 7)
  k.box(centre, 2.214, 0.115, right - left + 0.204, 0.115, 0.133, iron)
  stack(k, left + 0.231, -2.606, 4.741, 6.606, 'stock:#aa8b65', 1)
  k.box(right - 0.303, 5.621, -2.621, 0.541, 1.792, 1.078, brick)
  k.box(right - 0.303, 6.493, -2.621, 0.622, 0.157, 1.158, 'stone:#c9bfaa')
  for (const z of [-2.927, -2.328]) k.cyl(right - 0.303, 6.687, z, 0.151, 0.113, 0.335, 'stone:#d1c4aa', 7)
}

function frontage(k: Kit) {
  k.box(6.92, -0.037, 0.013, 13.84, 0.482, 0.048, 'paintedStock:#443f37')
  houseDoor(k, 7.104, 0.067, trim, trim)
  k.box(6.181, 1.067, 0.052, 0.371, 0.403, 0.122, iron)
  k.box(6.181, 1.263, 0.082, 0.406, 0.064, 0.178, iron)
  k.box(7.921, 1.824, 0.084, 0.127, 0.167, 0.171, iron)
  for (const x of [4.69, 9.368]) {
    glazed(k, x, 0.748, 1.241, 1.339, { transom: 0.779, frame: trim })
    k.box(x, 3.686, -0.517, 1.303, 1.552, 0.824, 'paintedStock:#ded4c5')
    k.at(0, 0, -0.105, 0, () => glazed(k, x, 2.959, 1.186, 1.425, { frame: trim }))
    k.box(x, 4.478, -0.428, 1.385, 0.091, 0.932, trim)
    k.box(x, 4.537, -0.428, 1.403, 0.058, 0.959, iron)
  }
  downpipe(k, left + 0.114, 0.094, 2.208, iron)
  glazed(k, 12.123, 1.067, 0.728, 0.981, { frame: trim })
}

function sideWing(k: Kit) {
  // The side return reaches back beyond the east slope of the main roof.
  k.box(0.9225, 0.902, -2.016, 1.845, 2.79, 4.032, pale)
  k.box(0.922, 2.353, -2.066, 1.852, 0.123, 4.252, 'concreteTile:#92725d')
  k.box(4.934, 0.922, -6.108, 5.454, 2.834, 1.961, pale)
  k.box(4.938, 2.388, -6.164, 5.591, 0.157, 1.986, iron)
  k.box(12.579, 0.956, -5.845, 2.52, 2.954, 11.69, pale)
  k.box(9.489, 0.957, -8.43, 3.66, 2.982, 6.624, pale)
  k.box(12.598, 0.873, -12.553, 2.443, 2.784, 1.784, brick)
  k.box(12.597, 2.311, -12.596, 2.607, 0.096, 1.846, iron)
  sheet(
    k,
    [
      [11.293, 3.124, 0.135],
      [13.934, 2.505, 0.135],
      [13.934, 2.505, -5.396],
      [11.293, 3.124, -5.396],
    ],
    'pantile:#ac6948'
  )
  k.at(0, 0, 0.015, 0, () =>
    sheet(
      k,
      [
        [11.302, 2.47, 0],
        [13.848, 2.47, 0],
        [13.848, 2.515, 0],
        [11.302, 3.119, 0],
      ],
      pale
    )
  )
  k.rod(11.307, 3.093, 0.156, 13.935, 2.481, 0.156, 0.073, iron, 6)
  // A second ridge turns into the plot. The lower, rear outlines are
  // estimates based on the two heights of the 2022 surface.
  const end = -11.738
  sheet(
    k,
    [
      [9.214, 5.518, -4.445],
      [13.921, 2.511, -4.445],
      [13.921, 2.511, end],
      [9.214, 5.518, end],
    ],
    'mossyClay:#876040'
  )
  sheet(
    k,
    [
      [7.572, 2.507, -5.155],
      [9.214, 5.518, -4.445],
      [9.214, 5.518, end],
      [7.572, 2.507, end],
    ],
    tile
  )
  k.tri([9.214, 2.511, -4.445], [13.921, 2.511, -4.445], [9.214, 5.518, -4.445], brick)
  k.tri([7.656, 2.373, end], [9.214, 5.518, end], [13.854, 2.373, end], brick)
  k.at(0, 0, end, Math.PI, () => glazed(k, -9.142, 0.949, 1.654, 1.217, { lights: 3, transom: 0.728 }))
  k.at(13.839, 0, 0, turn, () => {
    for (const x of [3.84, 9.197]) glazed(k, x, 0.852, 1.527, 1.229, { transom: 0.656 })
  })
  k.at(0, 0, -7.089, Math.PI, () => {
    houseDoor(k, -3.123, 0.148, '#686559')
    glazed(k, -5.819, 0.894, 1.824, 1.198, { lights: 3, transom: 0.733 })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w211724248: (k) =>
      rigid(k, 2.119, () =>
        k.at(start[0], 0, start[1], yaw, () => {
          mansard(k)
          sideWing(k)
          frontage(k)
        })
      ),
  },
} satisfies Place
