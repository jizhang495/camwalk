import type { Feature } from '../../../geo'
import { chimney, luardRoad } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement, onFacet } from '../homeFronts'
import type { Place } from '../placePainters'
import { hedge, pave, pitched, sheet } from '../placeParts'
import { front, east, west } from './plans/longRoadTimber'

// D06 B784-07. A steep tiled roof, one low central dormer and a
// long chimney on the west gable distinguish this private house.
// The transaction on 19 February 2010 does not date the photograph.
// Use the view for the enduring form and the EA survey for heights.
// https://www.rightmove.co.uk/house-prices/cb2-8pp.html
const brick = 'brick:#9f6243'
const timber = '#39332e'
const white = 'render:#eee9df'
const form = { eaves: 6.536, roofRise: 2.827, wall: white, roof: 'agedClay:#6c4b3a' }
function frame(k: Kit, w: number) {
  const base = 3.124,
    upper = 6.479
  for (const y of [base, 3.841, 6.057, upper]) k.box(w / 2, y, 0.083, w, 0.127, 0.134, timber)
  for (const d of [1, -1]) {
    const x = (n: number) => w / 2 + d * n
    for (const offset of [2.132, 3.764, 7.62, 8.396])
      k.box(x(offset), 4.787, 0.093, 0.129, 3.411, 0.158, timber)
    for (const offset of [1.572, 3.049, 4.944, 6.38]) k.box(x(offset), 3.487, 0.1, 0.116, 0.692, 0.134, timber)
    k.box(x(2.949), 4.927, 0.104, 0.11, 2.644, 0.133, timber, 0, 0, -d * 0.608)
  }
}
function loft(k: Kit) {
  // Leave the sill clear of the 34° pitch.
  k.box(8.536, 7.743, -1.971, 3.253, 1.24, 1.991, 'matte:#6a5849')
  k.box(8.536, 8.356, -1.844, 3.483, 0.124, 2.275, 'metal:#56483f', 0.039)
  k.box(8.536, 8.289, -0.717, 3.481, 0.15, 0.13, timber)
  casement(k, 8.536, 7.28, 3.066, 0.98, -0.959, 5, 'plain', '#ede8d7')
}

function house(k: Kit, b: Feature) {
  const { wall, crest } = luardRoad(k, b, form)
  // Keep the glazed entrance shut. The upper timber sill masks
  // the change from exposed brick to render.
  wall(7, 8, {
    h: 3.119,
    finish: brick,
    door: [8.544, 0.062, timber],
    windows: [
      [3.008, 0.898, 2.496, 1.547, 3],
      [6.342, 1.168, 1.139, 1.277, 2],
      [10.316, 1.168, 1.139, 1.277, 2],
      [13.978, 0.898, 2.496, 1.547, 3],
    ],
  })
  wall(7, 8, {
    from: 3.119,
    windows: [
      [2.865, 3.994, 3.4, 1.904, 5],
      [8.536, 4.218, 2.452, 1.585, 3],
      [14.206, 3.994, 3.4, 1.904, 5],
    ],
    more: (w) => frame(k, w),
  })
  const lower: [number, string] = [3.107, brick]
  wall(0, 1, {
    lower,
    pipe: 0.237,
    windows: [
      [4.66, 1.187, 1.62, 1.237, 2],
      [4.66, 4.324, 1.62, 1.499, 2],
    ],
  })
  wall(1, 2, {
    lower,
    pipe: 0.31,
    windows: [
      [3.496, 0.861, 2.714, 1.548, 4],
      [3.496, 4.064, 2.718, 1.712, 4],
    ],
  })
  wall(2, 5, { from: 2.61, windows: [[2.44, 4.21, 1.97, 1.503, 3]] })
  wall(5, 6, {
    lower,
    windows: [
      [2.394, 0.861, 2.423, 1.548, 3],
      [2.394, 4.064, 2.423, 1.712, 3],
    ],
  })
  wall(6, 7, { lower, pipe: 0.286 })
  wall(2, 3, { h: 2.741, finish: brick })
  wall(3, 4, { h: 2.741, finish: brick, windows: [[2.461, 0.879, 2.73, 1.556, 4]] })
  wall(4, 5, { h: 2.741, finish: brick })
  onFacet(k, b.points[7], b.points[0], () => {
    const tiles = coat(form.roof).tint
    k.at(8.535, 0, -4.09, 0, () =>
      pitched(k, {
        w: 8.552,
        d: 4.132,
        eaves: form.eaves,
        ridge: crest,
        finish: tiles,
        wall: white,
        trim: timber,
        over: 0.275,
        verge: 0.185,
      })
    )
    loft(k)
    chimney(k, 0.217, -2.35, -0.337, 9.818, brick)
    chimney(k, 16.784, -4.282, 5.793, 9.862, brick)
    sheet(
      k,
      [
        [4.748, 3.628, -7.896],
        [10.206, 3.628, -7.896],
        [10.206, 2.708, -10.441],
        [4.748, 2.708, -10.441],
      ],
      tiles
    )
    for (const x of [5.006, 9.946])
      sheet(
        k,
        [
          [x, 2.711, -10.243],
          [x, 2.711, -7.91],
          [x, 3.605, -7.91],
        ],
        brick
      )
  })
}

function* grounds(k: Kit) {
  // Underpaint the gravel turning area. Keep the existing access
  // w1562947906 and the crossing of w215386040 unchanged.
  pave(
    k,
    [
      front(-4.283, 0.296),
      front(17.269, 0.134),
      front(17.17, 6.143),
      front(14.204, 8.876),
      front(5.41, 9.294),
      front(0.43, 11.018),
      front(-0.927, 16.873),
      front(-4.682, 16.824),
      front(-4.421, 7.296),
    ],
    -0.024,
    'looseGravel:#bdac8d'
  )
  yield
  hedge(k, west, 1.438, 0.87, '#64723f')
  hedge(k, east, 1.978, 0.73, '#40643d')
}
export default { homes: { w172266378: house }, paint: grounds } satisfies Place
