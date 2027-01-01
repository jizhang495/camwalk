import { boardedDoor, lights, ridge, slope } from '../../blocks/grantchesterCottages'
import { spray } from '../../blocks/planting'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pitched, sheet, stack } from '../placeParts'
import { downpipe, leaf } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { lode, lodeYaw, mansard, mansardYaw, yard } from './plans/fenLode'

// Tiled mansard, then straw. The conservation survey photograph shows the
// difference in the eave lines and the shoulders of the three dormers.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=20
const turn = Math.PI / 2
const gault = 'stock:#b6a47d:#8f744f:0.296'
const straw = 'thatch:#70634f'
const lime = 'render:#ece9dc'
const trim = '#e7e6d5'
const dark = '#302c27'
const tile = 'plainClay:#8c5b48'
const iron = 'metal:#453f3a'

function dormer(k: Kit, x: number) {
  k.box(x, 3.681, -0.441, 1.287, 1.284, 0.937, lime)
  leaf(k, x, 3.665, 0.049, 1.174, 1.161, 4, 3, trim)
  k.box(x, 3.657, 0.106, 0.052, 1.107, 0.049, trim)
  k.box(x, 3.033, 0.114, 1.338, 0.083, 0.213, trim)
  sheet(
    k,
    [
      [x - 0.781, 4.373, 0.29],
      [x + 0.781, 4.373, 0.29],
      [x + 0.781, 4.92, -1.114],
      [x - 0.781, 4.92, -1.114],
    ],
    tile
  )
  k.box(x, 4.322, 0.279, 1.569, 0.105, 0.076, trim)
}

// The lower face stands up steeply above the garage and door. Four
// windows sit against it, each with its own little tiled roof.
function south(k: Kit) {
  const w = 13.301
  k.box(w / 2, 0.97, -1.53, w, 3.13, 3.06, gault)
  k.box(8.554, 0.962, -4.772, 9.494, 3.142, 3.505, gault)
  sheet(
    k,
    [
      [-0.086, 2.369, 0.151],
      [w + 0.086, 2.369, 0.151],
      [w + 0.086, 4.896, -1.043],
      [-0.086, 4.896, -1.043],
    ],
    tile
  )
  sheet(
    k,
    [
      [-0.086, 4.896, -1.043],
      [w + 0.086, 4.896, -1.043],
      [w + 0.086, 5.944, -2.862],
      [-0.086, 5.944, -2.862],
    ],
    'mossyClay:#795244'
  )
  sheet(
    k,
    [
      [w + 0.086, 5.84, -3.061],
      [-0.086, 5.84, -3.061],
      [-0.086, 5.944, -2.862],
      [w + 0.086, 5.944, -2.862],
    ],
    tile
  )
  sheet(
    k,
    [
      [w + 0.086, 2.529, -6.524],
      [3.807, 2.529, -6.524],
      [3.807, 5.84, -3.061],
      [w + 0.086, 5.84, -3.061],
    ],
    tile
  )
  k.box(1.911, 4.132, -3.005, 3.808, 3.446, 0.118, gault)
  for (const s of [-1, 1]) {
    const x = s < 0 ? 0 : w
    k.at(x, 0, 0, s * turn, () => {
      const side: [number, number, number][] = [
        [s * 3.061, 2.532, 0],
        [0, 2.532, 0],
        [s * 1.043, 4.896, 0],
        [s * 2.862, 5.944, 0],
        [s * 3.061, 5.84, 0],
      ]
      sheet(k, s < 0 ? side : side.reverse(), gault)
      k.rod(0, 2.456, 0.014, s * 1.052, 4.879, 0.014, 0.066, dark, 5)
      k.rod(s * 1.052, 4.879, 0.014, s * 2.862, 5.943, 0.014, 0.066, dark, 5)
    })
  }
  k.tri([3.807, 2.528, -6.524], [3.807, 2.528, -3.061], [3.807, 5.84, -3.061], gault)
  k.tri([w, 2.528, -3.061], [w, 2.528, -6.524], [w, 5.84, -3.061], gault)
  k.rod(-0.093, 5.956, -2.862, w + 0.088, 5.956, -2.862, 0.083, '#725445', 6)
  k.box(w / 2, 2.392, 0.063, w + 0.113, 0.165, 0.172, dark)
  k.box(w / 2, 2.341, 0.143, w + 0.221, 0.114, 0.162, iron)
  for (const x of [0.119, 12.972]) downpipe(k, x, 0.122, 2.372, iron)
  garageDoor(k, 1.497, 0.058, 2.275, '#54322e', dark)
  houseDoor(k, 3.657, 0.111, '#dddcd5', trim, false)
  for (const x of [1.35, 3.799, 7.368, 10.155]) dormer(k, x)
  for (const x of [5.345, 7.981, 10.624]) lights(k, x, 2.114, 1.267, 1.121)
  stack(k, 11.531, -2.852, 5.395, 6.634, gault, 2)
  // Ivy climbs between the openings, above a separate clipped hedge.
  for (const u of [2.861, 4.517, 6.614, 9.329, 11.91, 12.434])
    for (let i = 0; i < 6; i++) spray(k, u + 0.108 * Math.sin(i + u), 0.358 + 0.365 * i, 0.123, 0.394)
  for (let i = 0; i < 18; i++) spray(k, 4.49 + i * 0.46, 2.216 + 0.058 * Math.cos(i), 0.117, 0.313)
  k.box(10.999, 1.061, -8.398, 4.572, 3.108, 3.886, gault)
  k.at(10.999, 0, -8.398, turn, () =>
    pitched(k, { w: 1.943, d: 2.286, eaves: 2.615, ridge: 4.087, wall: gault, finish: tile, over: 0.164 })
  )
  k.at(10.999, 0, -10.341, Math.PI, () => {
    houseDoor(k, 1.235, 0.122, '#745e4e')
    glazed(k, -0.994, 0.928, 1.424, 1.231, { transom: 0.662 })
  })
  k.at(0, 0, -6.524, Math.PI, () => glazed(k, -6.722, 0.871, 1.349, 1.226, { transom: 0.684 }))
}

// Lode Cottage, Nos.49 and 51. One boarded front door, seven ground
// casements, a ridge stack and a second stack at the north end.
// https://historicengland.org.uk/listing/the-list/list-entry/1331301
function cottage(k: Kit, first: boolean) {
  const l = first ? 0 : 10.111,
    r = first ? 10.111 : 16.981,
    m = (l + r) / 2
  const from = first ? l - 0.169 : l,
    to = first ? r : r + 0.173
  const at = first ? 2.079 : 16.148
  const dormers = (first ? [3.461, 8.158] : [13.221]).map((x) => ({
    x,
    width: 1.454,
    face: -0.321,
    head: 3.902,
    peak: 0.095,
  }))
  k.box(m, 1.037, -2.663, r - l, 3.141, 5.326, lime)
  k.box(m, 0.037, 0.016, r - l, 0.443, 0.062, 'paintedStock:#423931')
  for (const s of [-1, 1]) {
    const x = s < 0 ? l : r
    k.at(x, 0, -2.663, s * turn, () => k.tri([-2.663, 2.587, 0], [2.663, 2.587, 0], [0, 6.465, 0], lime))
  }
  slope(k, from, to, [2.571, 0.328], [6.465, -2.663], straw, dormers)
  ridge(k, from, to, [2.571, 0.328], [6.465, -2.663], at, true)
  k.at(m, 0, -5.326, Math.PI, () => {
    slope(k, m - to, m - from, [2.571, 0.311], [6.465, -2.663], straw)
    ridge(k, m - to, m - from, [2.571, 0.311], [6.465, -2.663], m - at, false)
  })
  k.rod(from, 6.503, -2.663, to, 6.503, -2.663, 0.151, 'thatch:#604f3a', 7)
  for (const x of first ? [1.185, 3.415, 7.306, 9.106] : [11.382, 13.344, 15.786])
    lights(k, x, 1.993, 1.046, 1.019)
  stack(k, at, -2.653, 5.577, 7.117, 'paintedStock:#cdc3a6', 2)
  k.box(at, 6.861, -2.653, 0.922, 0.437, 0.644, gault)
  if (first) {
    boardedDoor(k, 5.618)
    k.box(7.254, 1.046, -8.454, 5.701, 3.183, 6.389, lime)
    k.at(7.254, 0, -8.454, turn, () =>
      pitched(k, { w: 3.195, d: 2.851, eaves: 2.638, ridge: 4.125, wall: lime, finish: tile, over: 0.124 })
    )
    k.at(7.254, 0, -11.649, Math.PI, () => {
      glazed(k, 1.495, 0.842, 1.312, 1.141, { transom: 0.677 })
      houseDoor(k, -0.997, 0.091, '#556651')
    })
  } else {
    k.at(13.483, 0, -5.326, Math.PI, () => {
      for (const x of [-2.003, 1.904]) glazed(k, x, 0.772, 1.417, 1.217, { lights: 3, transom: 0.733 })
    })
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w211724228: (k) => rigid(k, 2.031, () => k.at(mansard[0], 0, mansard[1], mansardYaw, () => south(k))),
    w607106574: (k) => rigid(k, 1.978, () => k.at(lode[0], 0, lode[1], lodeYaw, () => cottage(k, true))),
    w211724257: (k) => rigid(k, 1.978, () => k.at(lode[0], 0, lode[1], lodeYaw, () => cottage(k, false))),
  },
} satisfies Place
