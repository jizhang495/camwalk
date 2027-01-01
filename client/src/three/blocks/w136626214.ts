import type { Kit } from '../kit'
import { cornerRoom } from '../regional/hillsDisplay'
import { onSite } from '../regional/hillsVillas'
import { pave } from '../regional/placeParts'
import { lattice, downpipe } from '../regional/regentShopParts'
import { offset } from '../regional/yardPlan'
import { opening, panel } from './botolphMasonry'
import { counter, lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// 141–143 Victoria Road. The corner grocery and the studio share one outline.
// The neighbouring green door and canted bay belong to No. 145.
// https://democracy.cambridge.gov.uk/documents/s26475/Local%20Centres%20Appendix%20B...pdf#page=29
// https://www.geograph.org.uk/photo/5116244
const green = '#2d604c'
const pale = '#ede9db'
const metal = 'metal:#c2c4c0'
const yellow = '#e0b642'
const ink = '#28282a'
const pane = 'plateGlass:#a8bdc2'

function door(k: Kit, x: number, tint: string) {
  lattice(k, opening(x, 1.13, 0.08, 2.27, 0.12), 1, 1, tint, pane)
  k.box(x, 0.167, -0.093, 1.07, 0.181, 0.054, tint)
  k.box(x + 0.48, 1.046, -0.013, 0.031, 0.387, 0.049, metal)
  k.box(x, -0.067, 0.066, 1.171, 0.287, 0.482, 'stone:#aba598')
  k.box(x, 1.034, 0.012, 1.045, 0.055, 0.047, tint)
  panel(k, x, 1.536, -0.114, 0.219, 0.284, '#eadfc3')
  for (const y of [1.488, 1.562, 1.609]) panel(k, x, y, -0.112, 0.177, 0.016, ink)
}

// Newspaper and offer cards fill the lower half of the corner window.
function cards(k: Kit, x: number, columns: number) {
  const paper = ['#d8d4ba', '#639390', '#e8dabe', '#bf6045']
  for (let i = 0; i < columns; i++)
    for (let j = 0; j < 2; j++) {
      const u = x + i * 0.349
      const y = 0.58 + j * 0.352
      const z = -0.135
      panel(k, u, y, z, 0.325, 0.341, paper[(i + 2 * j) % 4])
      panel(k, u, y + 0.078, z + 0.002, 0.251, 0.053, j === 1 ? green : '#634339')
      panel(k, u, y - 0.047, z + 0.002, 0.176, 0.095, j === 1 ? '#cf8f3f' : pale)
    }
}

// The return of the store follows the acute street corner. Keep the shelves
// and the shop floor inside the surveyed outline at the back of each aisle.
function grocery(k: Kit) {
  const stock = ['#944634', '#d7b349', '#e7e2da', '#48673c', '#546785', '#d27b3b']
  cornerRoom(
    k,
    [
      [0.273, -0.13],
      [8.38, -0.13],
      [8.38, -5.8],
      [2.38, -5.8],
    ],
    1,
    2.65,
    '#e2ded1',
    '#afa89e'
  )
  for (const x of [3.95, 6.79]) k.at(x, 0, -5.612, 0, () => shelves(k, 2.79, '#c3bbac', stock, 5))
  k.at(1.54, 0, -2.71, Math.PI / 2 - 0.367, () => shelves(k, 3.92, '#8a7f72', stock, 4))
  k.at(4.79, 0, -3.86, 0, () => shelves(k, 1.13, '#908978', stock, 5))
  k.at(6.53, 0, -1.8, -Math.PI / 2, () => counter(k, 2.23, '#685039', '#c3b298'))
  for (const x of [3.19, 5.22, 7.27]) k.box(x, 2.632, -2.81, 0.105, 0.035, 3.87, 'light:#fff8dc')

  lattice(k, opening(1.59, 2.21, 0.342, 2.48, 0.12), 1, 1, metal, pane)
  lattice(k, opening(6.15, 4.24, 0.342, 2.48, 0.12), 2, 1, metal, pane)
  for (const [x, w] of [
    [1.59, 2.21],
    [6.15, 4.24],
  ])
    k.box(x, 0.14, -0.031, w + 0.07, 0.466, 0.142, '#38443e')
  door(k, 3.37, metal)
  k.box(3.37, 2.373, -0.06, 1.183, 0.243, 0.113, ink)
  for (const [x, w] of [
    [0.31, 0.44],
    [2.75, 0.159],
    [3.98, 0.164],
    [8.32, 0.149],
  ])
    k.box(x, 1.228, 0.017, w, 2.64, 0.225, '#7d878b')
  cards(k, 0.779, 5)
  cards(k, 4.311, 4)
  panel(k, 7.29, 1.42, -0.136, 1.69, 2.042, '#96b59b')
  for (const y of [1.02, 1.195, 1.37]) panel(k, 7.29, y, -0.134, 1.027, 0.048, green)
  k.box(4.207, 2.796, 0.019, 8.365, 0.69, 0.262, green)
  k.box(4.207, 2.482, 0.156, 8.372, 0.088, 0.039, yellow)
  k.box(4.207, 3.153, 0.059, 8.375, 0.062, 0.377, '#535454')
  k.sign(4.31, 2.817, 0.153, 4.13, 0.46, 'VICTORIA STORES', 'transparent', pale, 0, {
    height: 0.692,
    weight: 650,
    border: false,
  })
}

// A separate closed reception with screening below the eye line. Room
// depth and fittings are inferred. No treatment areas are visible.
// https://victoriaroadtattoo.wordpress.com/about/
function studio(k: Kit) {
  k.at(10.553, 0, -0.137, 0, () => lining(k, 4.223, 2.68, 3.54, '#d8d2c7', '#80756a'))
  k.at(11.276, 0, -2.37, 0, () => counter(k, 1.84, '#363435', '#806e56'))
  for (const x of [9.19, 10.5, 11.82]) {
    panel(k, x, 1.72, -3.625, 0.734, 0.922, ink)
    panel(k, x, 1.72, -3.62, 0.661, 0.845, pale)
    panel(k, x, 1.72, -3.617, 0.502, 0.664, '#776b65')
  }
  door(k, 9.134, pale)
  lattice(k, opening(11.151, 2.681, 0.325, 2.454, 0.12), 2, 1, pale, pane)
  for (const x of [10.499, 11.813]) panel(k, x, 0.988, -0.138, 1.323, 1.28, '#9faaa8')
  k.box(11.151, 0.128, -0.037, 2.69, 0.443, 0.17, '#596166')
  k.box(9.134, 2.353, -0.037, 1.159, 0.256, 0.154, '#a7b2b4')
  for (const x of [8.463, 9.749, 12.584]) k.box(x, 1.222, 0.012, 0.195, 2.634, 0.2, pale)
  k.box(10.548, 2.792, 0.047, 4.337, 0.722, 0.217, pale)
  k.box(10.548, 3.158, 0.069, 4.346, 0.071, 0.304, '#a79f98')
  k.sign(10.548, 2.831, 0.161, 3.858, 0.385, 'Victoria Road Tattoo', 'transparent', ink, 0, {
    height: 0.727,
    font: 'Georgia, serif',
    border: false,
  })
}

function upper(k: Kit, x: number) {
  k.box(x, 5.772, 0.034, 1.197, 0.167, 0.089, 'stone:#cfbca6')
  panel(k, x, 4.9, -0.026, 0.928, 0.043, pale)
}

const stores: BuildingDetail = {
  id: 'w136626214',
  name: 'Victoria Stores and Victoria Road Tattoo',
  aliases: [
    'Victoria Stores',
    'Victoria Road Stores',
    '141 Victoria Road',
    'Victoria Road Tattoo',
    '143 Victoria Road',
  ],
  view: [-128.737, -1301.49, -130.76, -1288.85, 3.87],
  extra(k, b) {
    const [a, corner, c] = b.points
    if (k.scope === 'district') {
      // The 2014 view shows an uninterrupted hard apron to both doors.
      const front = [corner, c]
      pave(k, [corner, c, offset(front, 12.84, 4.2), offset(front, -0.24, 4.2)], -0.032, 'flags:#aaa396')
    }
    onSite(k, corner, c, () => {
      grocery(k)
      studio(k)
      for (const x of [1.695, 4.628, 7.097, 9.455, 11.71]) upper(k, x)
    })
    onSite(k, a, corner, () => {
      // Three blocked openings with pale heads in the former shop flank.
      for (const x of [18.605, 21.467, 24.329]) {
        k.box(x, 1.74, 0.003, 1.038, 1.786, 0.023, 'stock:#b99e86')
        k.box(x, 2.703, 0.027, 1.18, 0.182, 0.072, 'stone:#cbb79c')
        upper(k, x)
      }
      for (const x of [16.962, 24.94, 25.545]) downpipe(k, x, 0.038, 6.914)
    })
  },
}
export default stores
