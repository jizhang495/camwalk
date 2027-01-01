import { terrainHeight } from '@camwalk/shared'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { coat, roof, wall, white } from '../regional/defrevilleParts'
import {
  shopAt,
  shopOrigin,
  shopWidth as w,
  shopYaw,
  terraceDepth as d,
} from '../regional/places/plans/chestertonClubCourt'
import { barberWindow } from '../regional/thriftsWalkBarber'
import type { BuildingDetail } from './types'

// No. 152 High Street closes the row at Thrifts Walk. The later operator
// photograph supersedes the clothing sign in the earlier terrace view.
// https://www.turklist.co.uk/listing/antalya-barbers-cambridge
const brick = coat('painted:#e3e2d7')
const look = { brick, red: brick, stone: white }
const slate = 'slate:#67686a'
const eaves = 5.42,
  ridge = 7.408
const centre = w / 2

function fascia(k: Kit) {
  const black = '#191c20',
    ivory = '#eceafd'
  k.box(centre, 2.429, 0.12, 4.096, 0.594, 0.247, black)
  k.box(centre, 2.122, 0.071, 3.88, 0.043, 0.17, '#3c3d3b')
  for (const [i, title] of ['ANTALYA', 'BARBERS'].entries()) {
    const s = i ? 1 : -1
    k.sign(centre + s * 1.033, 2.505, 0.281, 1.717, 0.418, title, 'transparent', ivory, 0, {
      border: false,
      font: 'Georgia,serif',
      weight: 900,
      raised: true,
      height: 1.083,
    })
    k.box(centre + s * 1.978, 2.514, 0.265, 0.084, 0.317, 0.064, ivory)
    for (const y of [2.441, 2.572]) {
      k.box(centre + s * 1.978, y, 0.299, 0.097, 0.029, 0.009, '#53659c', 0, 0, -0.58)
      k.box(centre + s * 1.978, y - 0.05, 0.299, 0.097, 0.028, 0.01, '#ad5751', 0, 0, -0.58)
    }
  }
  k.sign(centre, 2.221, 0.264, 3.241, 0.132, 'TURKISH TRADITIONAL BARBER', 'transparent', '#f5e3be', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 900,
    height: 0.883,
    tracking: 0.174,
  })
  // A pair of scissors on the round centre badge.
  k.cyl(centre, 2.497, 0.267, 0.166, 0.166, 0.066, ivory, 20, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.rod(centre + s * 0.046, 2.457, 0.307, centre - s * 0.086, 2.579, 0.307, 0.012, black, 6)
    k.cyl(centre + s * 0.062, 2.436, 0.306, 0.033, 0.033, 0.012, black, 10, Math.PI / 2)
    k.cyl(centre + s * 0.062, 2.436, 0.312, 0.017, 0.017, 0.013, ivory, 9, Math.PI / 2)
  }
}

function shop(k: Kit) {
  wall(k, [0, 0], [w, 0], eaves, look, {
    lights: [
      { x: 1.111, w: 1.426, low: 0.523, top: 2.124, panes: 'open', deep: 0.145 },
      { x: centre, w: 0.828, low: 0.045, top: 2.124, panes: 'open', deep: 0.145 },
      { x: 3.369, w: 1.429, low: 0.523, top: 2.124, panes: 'open', deep: 0.145 },
      { x: centre, w: 0.771, low: 3.074, top: 4.935, head: 'none' },
    ],
  })
  const gable: [number, number][] = [
    [0, eaves],
    [d / 2, ridge],
    [d, eaves],
  ]
  wall(k, [0, d], [0, 0], gable, look)
  wall(k, [w, 0], [w, d], gable, look)
  wall(k, [w, d], [0, d], eaves, look, {
    lights: [{ x: centre, w: 0.94, low: 3.352, top: 4.91, head: 'none' }],
  })
  roof(k, {
    u: [0, w],
    v: [0, d],
    along: 'u',
    eaves,
    ridge,
    ends: ['plain', 'gable'],
    over: 0.091,
    verge: 0.097,
    cover: coat(slate),
    board: '#443b37',
  })
  k.cyl(0.087, 2.634, 0.067, 0.053, 0.053, 5.504, 'metal:#868688', 8)
  fascia(k)
  barberWindow(k)
}

export default {
  id: 'w135762179',
  name: 'Antalya Barbers Cambridge',
  aliases: ['Antalya Barbers', '152 High Street, Chesterton'],
  view: [1759.88, -1552.419, 1761.488, -1548.829, 1.43],
  eaves,
  roofRise: ridge - eaves,
  roof: slate,
  wall: brick.tint,
  mass(k, site) {
    if (site.points.length !== 4) return false
    const grade =
      k.scope === 'building' ? 0 : terrainHeight(...shopAt(centre, -0.18)) - foundationLevel(site) + 0.035
    k.at(shopOrigin[0], grade, shopOrigin[1], shopYaw, () => shop(k))
    return true
  },
} satisfies BuildingDetail
