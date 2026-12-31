import type { Kit } from '../kit'
import { cornerRoom, pendant } from '../regional/hillsDisplay'
import { onSite } from '../regional/hillsVillas'
import { coat, panel as brickFace } from '../regional/homeFinish'
import { sheet } from '../regional/placeParts'
import { lattice } from '../regional/regentShopParts'
import { opening, panel } from './botolphMasonry'
import { bistro, counter, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// The Fellows House at Gilbert Road. Retain the survey's rear ranges and
// courtyard. The May photograph predates the copper wraps and hotel sign.
// https://www.cambridge2000.com/cambridge2000/html/2021/P53020219.html
// https://www.headforpoints.com/2021/08/17/review-fellows-house-hotel-cambridge/
const pale = 'render:#eeeae0'
const black = '#313438'
const brick = 'brick:#444349'
const metal = 'metal:#a36543'
const pane = 'plateGlass:#a1b4b6'
const zinc = 'zinc:#56626b'
const oak = '#9a7859'
const stone = '#ded8c4'

// These are separate glazed doors. The inside partition between the café
// and hotel carries a dark grid with opaque panels below the seat backs.
function doors(k: Kit, x: number, w: number, count: number) {
  lattice(k, opening(x, w, 0.05, 2.49, 1.79), count, 1, black, pane)
  lattice(k, opening(x, w, 2.49, 3.31, 1.79), count, 1, black, pane)
  for (let i = 0; i < count; i++) {
    const u = x + ((i - (count - 1) / 2) * w) / count + (i === 0 ? 1 : -1) * (w / (2 * count) - 0.123)
    k.box(u, 1.21, -1.675, 0.034, 0.69, 0.043, 'metal:#d3c8aa')
    for (const y of [0.94, 1.48]) k.box(u, y, -1.718, 0.034, 0.039, 0.092, black)
  }
  k.box(x, 0.044, -1.711, w, 0.088, 0.309, 'stone:#827d75')
}

function column(k: Kit, x: number) {
  k.cyl(x, 1.647, -0.478, 0.223, 0.223, 3.341, metal, 12)
  for (const y of [0.044, 3.293]) k.cyl(x, y, -0.478, 0.29, 0.29, 0.084, 'metal:#754530', 12)
  for (let i = 0; i < 12; i++)
    k.at(x, 0, -0.478, (i * Math.PI) / 6, () => {
      panel(k, 0, 1.67, 0.224, 0.012, 3.16, '#794c36')
    })
}

// https://www.hilton.com/en/hotels/stncaqq-the-fellows-house-cambridge/gallery/
// A high central table, green stools and dark pendants in the Sage café.
function sage(k: Kit) {
  k.at(4.132, 0, -7.31, 0, () => counter(k, 4.11, stone, '#eee8d6'))
  k.at(4.79, 0, -8.33, 0, () => shelves(k, 3.78, oak, ['#b27c43', '#594435', '#eedbaa', '#856e44'], 4))
  for (let i = 0; i < 3; i++) {
    const x = 3.02 + i * 1.087
    panel(k, x, 2.352, -8.183, 1.03, 0.526, black)
    for (let j = 0; j < 4; j++) panel(k, x, 2.489 - j * 0.103, -8.18, 0.72 - j * 0.073, 0.018, stone)
  }
  k.box(5.018, 1.051, -4.87, 1.079, 0.113, 3.308, stone)
  for (const z of [-3.589, -4.868, -6.147]) {
    pendant(k, 5.018, z, 3.31, black)
    for (const side of [-1, 1]) {
      const x = 5.018 + side * 0.704
      k.cyl(x, 0.703, z, 0.208, 0.204, 0.059, '#71887b', 9)
      k.cyl(x, 0.351, z, 0.036, 0.043, 0.701, black, 6)
      k.cyl(x, 0.024, z, 0.176, 0.197, 0.048, black, 8)
    }
  }
  for (const z of [-3.64, -6.1]) k.box(5.018, 0.519, z, 0.832, 1.041, 0.091, black)
  for (const z of [-3.66, -5.87]) k.at(2.38, 0, z, Math.PI / 2, () => bistro(k, black, '#b8753a'))
}

function entrance(k: Kit) {
  // Deep shadow under the white shell, with a flush walk to both doors.
  k.box(7.606, 3.426, 0.002, 15.233, 0.238, 0.213, pale)
  k.box(7.606, 3.366, -0.927, 15.211, 0.119, 2.167, '#beb9ad')
  k.box(7.606, -0.05, -0.841, 15.062, 0.162, 2.064, 'flags:#9f9b92')
  for (const [x, w] of [
    [0.638, 1.034],
    [8.338, 0.469],
    [14.393, 1.361],
  ]) {
    k.box(x, 1.659, -1.784, w, 3.351, 0.203, brick)
  }
  for (const x of [0.173, 15.032]) k.box(x, 1.659, -0.835, 0.12, 3.351, 1.921, brick)
  for (const x of [7.63, 14.034]) column(k, x)
  cornerRoom(
    k,
    [
      [1.141, -1.797],
      [13.719, -1.797],
      [13.719, -8.53],
      [1.141, -8.53],
    ],
    1,
    3.31,
    '#dfdace',
    '#c7bfad'
  )
  lattice(k, opening(1.854, 1.429, 0.03, 3.31, 1.79), 1, 1, black, pane)
  panel(k, 1.86, 1.637, -1.806, 1.202, 3.212, '#bccdc2')
  k.sign(1.86, 1.793, -1.802, 0.938, 0.251, 'SAGE', 'transparent', '#2f483f', 0, {
    border: false,
    font: 'Georgia, serif',
  })
  doors(k, 3.152, 1.174, 1)
  lattice(k, opening(5.921, 4.387, 0.03, 3.31, 1.79), 4, 1, black, pane)
  doors(k, 9.974, 2.816, 2)
  lattice(k, opening(12.545, 2.336, 0.03, 3.31, 1.79), 2, 1, black, pane)
  k.at(8.34, 0, -5.174, Math.PI / 2, () => {
    lattice(k, opening(0, 6.703, 0, 3.31, 0), 6, 2, black, pane)
    k.box(0, 0.593, 0, 6.695, 1.186, 0.068, '#c1c2af')
  })
  sage(k)
  k.at(11.47, 0, -6.72, 0, () => counter(k, 3.489, '#655440', '#e5dac4'))
  for (const x of [9.368, 10.884, 12.4]) {
    panel(k, x, 1.68, -8.504, 1.332, 2.627, '#706147')
    panel(k, x, 1.68, -8.501, 1.252, 2.553, black)
    pendant(k, x, -6.708, 3.31, '#bd9258')
  }
  k.sign(10.89, 1.848, -8.479, 3.68, 0.377, 'THE FELLOWS HOUSE', 'transparent', '#e2c49a', 0, {
    border: false,
    font: 'Georgia, serif',
  })
  k.box(10.142, 0.047, -3.74, 2.953, 0.055, 3.529, '#665141')
  for (const x of [5.021, 7.021]) k.at(x, 0, -1.066, 0, () => bistro(k, black, '#696560'))
}

// Five zinc fins over the long Gilbert Road wing. In the May photograph
// their tips are spaced about 14.4 m apart. The ends are triangular in
// profile. The dark setback and the white lintels step behind them.
function gilbert(k: Kit) {
  k.box(7.712, 3.387, 0.024, 15.425, 0.231, 0.122, pale)
  k.box(7.709, 10.825, 0.031, 15.42, 0.091, 0.121, pale)
  k.box(9.152, 6.746, 0.071, 5.827, 0.932, 0.186, zinc)
  for (const y of [6.49, 6.783, 7.076]) panel(k, 9.152, y, 0.166, 5.824, 0.017, '#313942')
  brickFace(k, 15.442, 86.434, 6.62, 7.922, 0.143, coat('brick:#ac684b'))
  for (let i = 0; i < 5; i++) {
    const r = 23.48 + i * 14.39,
      l = r - 5.291
    const low = 7.898
    // The near end drops below the set-back roof. A shallow slope looks
    // horizontal from the crossing because the back tip recedes so far.
    const sill = 11.651
    const peak = 14.86
    const slope = (peak - sill) / (r - l)
    sheet(
      k,
      [
        [l, low, -1.728],
        [l, low, 0.179],
        [l, sill, 0.179],
        [l, 13.301, -1.728],
      ],
      zinc
    )
    sheet(
      k,
      [
        [l, low, 0.179],
        [r, low, 0.179],
        [r, peak, 0.179],
        [l, sill, 0.179],
      ],
      zinc
    )
    sheet(
      k,
      [
        [r, low, 0.179],
        [r, low, -1.728],
        [r, 13.301, -1.728],
        [r, peak, 0.179],
      ],
      zinc
    )
    sheet(
      k,
      [
        [l, sill, 0.179],
        [r, peak, 0.179],
        [r, 13.301, -1.728],
        [l, 13.301, -1.728],
      ],
      zinc
    )
    for (let j = 1; j < 17; j++) {
      const y = low + j * 0.399,
        left = y <= sill ? l : l + (y - sill) / slope
      panel(k, (r + left) / 2, y, 0.181, r - left, 0.018, '#383f47')
    }
    k.box(
      (l + r) / 2,
      (sill + peak) / 2,
      0.179,
      Math.hypot(r - l, peak - sill),
      0.087,
      0.131,
      '#38404a',
      0,
      0,
      Math.atan(slope)
    )
    const w = i < 4 ? 9.102 : 5.344
    lattice(k, opening(r + w / 2, w, 7.907, 10.161, -0.063), Math.round(w / 1.46), 1, black, 'glass:#344751')
    k.box(r + w / 2, 10.502, 0.087, w, 0.716, 0.238, pale)
  }
  lattice(k, opening(16.826, 2.703, 7.907, 10.161, -0.063), 2, 1, black, 'glass:#354350')
}

const hotel: BuildingDetail = {
  id: 'w694577791',
  name: 'The Fellows House Cambridge, Curio Collection by Hilton',
  aliases: ['The Fellows House', 'The Sage of Cambridge', 'The Folio Bar & Kitchen', '33A Milton Road'],
  view: [589.3, -1372.96, 585.06, -1383.07, 3.67],
  extra(k, b) {
    onSite(k, b.points[6], b.points[7], () => entrance(k))
    onSite(k, b.points[7], b.points[8], () => gilbert(k))
  },
}
export default hotel
