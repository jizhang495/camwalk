import type { Kit } from '../kit'
import { pastryCase, pendant } from '../regional/hillsShopRooms'
import { coat } from '../regional/homeFinish'
import { yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { bistro, counter, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// https://www.yourstir.co.uk/pages/old-swiss
// https://www.geograph.org.uk/photo/7666536
const iron = 'metal:#272b2e'
const copper = 'metal:#ce7746'
const brick = coat('brick:#ae5f42').tint

// One shop wraps the corner, with a darker backing behind the next lease.
// The table positions and serving counter are estimates seen through glass.
function cafe(k: Kit) {
  k.box(9.2, 0.011, -3.56, 18.38, 0.052, 7.12, 'wood:#a18a70')
  k.box(9.2, 2.79, -3.56, 18.38, 0.06, 7.12, '#43403c')
  k.box(9.2, 1.4, -7.1, 18.38, 2.8, 0.09, '#54493a')
  k.box(9.55, 1.4, -3.54, 0.08, 2.8, 7.04, '#b7ad94')
  k.box(0.37, 1.4, -12.39, 0.08, 2.8, 10.73, 'glass:#28353b')
  for (const [x, w] of [
    [10.71, 2.36],
    [13.25, 1.01],
    [15.14, 0.93],
    [17.19, 2.28],
  ]) {
    k.box(x, 1.39, -0.42, w, 2.77, 0.12, '#799894')
    for (let u = 0.21; u < w; u += 0.19) k.box(x - w / 2 + u, 1.39, -0.357, 0.023, 2.76, 0.032, '#687f7e')
  }
  k.at(6.35, 0.037, -1.83, 0, () => pastryCase(k, 2.32, 'tarts'))
  k.at(8.48, 0.037, -1.83, 0, () => counter(k, 1.94, '#386659', '#bd8850'))
  k.at(7.26, 0.037, -4.71, 0, () => shelves(k, 3.48, iron, ['#c28f5e', '#c69c75', '#a5bdac', '#ae8b61'], 3))
  for (const [x, d] of [
    [1.68, 1.31],
    [1.45, 3.34],
    [1.5, 5.48],
    [4.36, 5.66],
  ]) {
    k.at(x, 0.037, -d, 0, () => bistro(k, '#996334', '#28493d'))
  }
  for (const [x, d] of [
    [1.56, 1.54],
    [1.56, 4.75],
    [4.36, 5.66],
    [5.91, 1.83],
    [7.94, 1.83],
  ]) {
    k.at(x, 0, -d, 0, () => pendant(k, 2.76, '#cf9257'))
  }
}

function panes(k: Kit, w: number, posts: number[]) {
  panel(k, w / 2, 1.395, -0.012, w - 0.32, 2.74, 'plateGlass:#a2bcc1')
  for (const y of [0.071, 2.692]) k.box(w / 2, y, 0.014, w - 0.262, 0.089, 0.101, iron)
  for (const x of posts) k.box(x, 1.38, 0.017, 0.064, 2.734, 0.113, iron)
}

function frontage(k: Kit) {
  panes(
    k,
    18.418,
    [0.185, 0.792, 2.68, 3.98, 5.21, 6.51, 7.81, 9.41, 10.97, 12.35, 13.28, 14.69, 15.79, 17.11, 18.23]
  )
  k.at(0.025, 0, -17.712, -Math.PI / 2, () => {
    panes(
      k,
      17.712,
      Array.from({ length: 12 }, (_, i) => 0.182 + i * 1.577)
    )
    k.box(8.85, 3.223, 0.031, 17.72, 1.03, 0.092, coat('tile:#414349').tint)
    for (const x of [5.312, 12.399]) reveal(k, x, 2.216, 1.64)
  })

  // Orange surround and transom, round Stir transfer on the left-hand pane.
  for (const x of [0.393, 4.459]) k.box(x, 1.39, 0.023, 0.46, 2.74, 0.194, brick)
  for (const x of [0.677, 4.196]) k.box(x, 1.347, 0.263, 0.189, 2.676, 0.417, copper, 0, 0, -0.043)
  k.box(2.497, 2.63, 0.27, 3.736, 0.201, 0.423, copper)
  k.box(2.382, 2.399, 0.06, 3.25, 0.067, 0.06, iron)
  k.box(1.7, 1.083, 0.058, 1.827, 0.113, 0.037, '#c08145')
  k.box(3.841, 1.12, 0.145, 0.041, 0.57, 0.035, 'metal:#b6b6b5')
  for (const y of [0.86, 1.38]) k.box(3.841, y, 0.101, 0.042, 0.038, 0.11, iron)
  k.cyl(1.665, 1.817, 0.087, 0.29, 0.29, 0.031, '#f7f5e9', 24, Math.PI / 2)
  k.sign(1.665, 1.821, 0.109, 0.513, 0.266, 'stir', 'transparent', '#153d31', 0, {
    font: 'Georgia,serif',
    weight: 600,
  })

  for (const x of [5.07, 7.66, 9.57, 12.49, 14.17, 15.61, 18.18]) {
    k.box(x, 1.344, 0.025, 0.395, 2.685, 0.243, x === 7.66 ? brick : 'paintedStock:#46786b')
  }
  k.box(11.654, 2.701, 0.443, 13.507, 0.664, 0.99, iron)
  for (let i = 1; i < 33; i++) k.box(4.9 + i * 0.41, 2.701, 0.943, 0.016, 0.66, 0.021, '#41464b')

  // A stepped parapet is one course deeper beneath the wider end bays.
  k.box(9.207, 3.414, 0.057, 18.423, 0.679, 0.151, brick)
  for (const [x, w] of [
    [2.475, 4.95],
    [16.227, 4.382],
  ]) {
    k.box(x, 3.995, 0.057, w, 0.486, 0.151, brick)
    k.box(x, 4.233, 0.078, w, 0.076, 0.237, '#b8af98')
  }
  k.box(9.494, 3.769, 0.078, 9.089, 0.069, 0.237, '#b8af98')
  k.sign(9.335, 3.478, 0.154, 5.286, 0.727, 'OLD SWISS', 'transparent', '#303135', 0, {
    font: 'Arial,sans-serif',
    weight: 700,
    tracking: 0.317,
    height: 0.813,
    raised: true,
  })
  for (const x of [2.4, 8.975, 15.875]) reveal(k, x, 2.216, 1.64)
  for (const x of [5.91, 12.13]) reveal(k, x, 1.227, 2.01)
}

function reveal(k: Kit, x: number, w: number, h: number) {
  for (const s of [-1, 1]) k.box(x + (s * w) / 2, 6.22 - h / 2, 0.066, 0.074, h + 0.06, 0.216, copper)
  for (const y of [6.22 - h, 6.22]) k.box(x, y, 0.066, w + 0.071, 0.063, 0.216, copper)
}

export default {
  id: 'w172294733',
  name: 'Old Swiss',
  aliases: ['Swiss Laundry', 'Old Swiss Laundry', 'Stir Old Swiss'],
  view: [1802.8, 1759, 1805.2, 1749.85, 4.92],
  extra(k, { points: p }) {
    k.at(p[17][0], 0, p[17][1], yawOf(p[17], p[0]), () => {
      cafe(k)
      frontage(k)
      // The rebuilt flue is beyond the lane, against the back range.
      // https://www.geograph.org.uk/photo/7768186
      const buff = coat('gault:#bfac85').tint
      k.cyl(8.25, 14.19, -64.21, 0.774, 1.17, 16.94, buff, 16)
      for (const [y, r] of [
        [21.65, 0.897],
        [22.09, 0.954],
        [22.46, 1.031],
      ]) {
        k.cyl(8.25, y, -64.21, r, r - 0.054, 0.24, buff, 16)
      }
      k.cyl(8.25, 22.68, -64.21, 0.64, 0.65, 0.065, '#3f3b36', 16)
    })
  },
} satisfies BuildingDetail
