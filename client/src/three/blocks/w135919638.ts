import type { Kit } from '../kit'
import { glazed, pitched } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D10 B225. The survey shows three ridge heights within one footprint.
// The rear of the old house and its small side window are visible from
// No. 165. CamSight moved to King’s Hedges Road in April 2026.
// https://www.rightmove.co.uk/house-prices/details/c0047ae2-79a6-4519-8741-697c10b324bb
// https://www.camsight.org.uk/news/we-have-moved
const wall = 'stock:#ceb991'
const white = '#edece4'
const dark = 'metal:#46403c'
const tiles = 'agedClay:#704634'
const base = 2.706

function entrance(k: Kit) {
  for (const x of [-2.061, 2.061]) glazed(k, x, 0.869, 1.557, 1.461, { transom: 0.728 })
  k.box(0, 1.109, 0.057, 1.294, 2.338, 0.136, white)
  k.box(0, 1.029, 0.138, 1.112, 2.128, 0.059, 'enamel:#374038')
  k.box(0, 1.441, 0.167, 0.914, 1.132, 0.041, 'glass:#869491')
  k.box(0.382, 1.171, 0.23, 0.046, 0.51, 0.071, white)
  k.box(0, 0.703, 0.196, 0.338, 0.071, 0.044, 'metal:#c5b28e')
  k.box(0, 2.444, 0.291, 1.837, 0.119, 0.731, 'stone:#ab9e89')
  k.box(0, 0.035, 0.178, 1.514, 0.123, 0.499, 'stone:#968f83')
  k.box(-0.951, 1.584, 0.036, 0.388, 0.245, 0.095, dark)
  k.sign(-0.951, 1.584, 0.095, 0.307, 0.156, '167', 'transparent', white, 0, { border: false })
}

// Each successive roof sits lower than the one in front. The two later
// ranges have their eaves along the side drive.
function roofs(k: Kit) {
  const rows = [
    // left of centre, depth to centre, half length, half width, eaves, ridge
    [0.01, 3.717, 3.717, 3.5, 5.414, 7.902],
    [1.62, 14.886, 7.452, 1.927, 4.541, 6.237],
    [0.079, 29.019, 6.681, 3.5, 2.793, 3.608],
  ]
  rows.forEach(([offset, depth, half, width, eaves, ridge], i) => {
    const x = 3.5 - offset
    k.box(
      x,
      (base + eaves) / 2 - 0.008,
      -depth,
      2 * width,
      eaves - base + 0.016,
      2 * half,
      i === 0 ? 'render:#dad2b8' : wall
    )
    k.at(x, 0, -depth, Math.PI / 2, () =>
      pitched(k, {
        w: half,
        d: width,
        eaves,
        ridge,
        wall,
        finish: i === 0 ? tiles : 'concreteTile:#665247',
        hips: i === 0 ? [3.419, 3.419] : [0, 0],
        trim: dark,
        over: 0.18,
        verge: 0.052,
      })
    )
    if (i === 2) return
    for (const side of [-1, 1]) {
      k.at(x + side * width, 0, -depth, (side * Math.PI) / 2, () => {
        if (i === 0) glazed(k, -0.687, 3.886, 0.631, 0.992, { lights: 1 })
        else for (const bay of [-4.11, 0, 4.11]) glazed(k, bay, 3.421, 1.317, 0.793)
        k.cyl(half - 0.134, eaves / 2, 0.065, 0.046, 0.046, eaves + 0.071, dark, 8)
      })
    }
  })
  // The lower tiled strip continues under the windows. The stepped
  // roof exposes the rear casement seen above the garden hedge.
  k.box(5.431, 2.939, -14.885, 3.453, 0.121, 15.113, tiles, 0, 0, -0.166)
  k.box(7.075, 2.676, -14.885, 0.177, 0.129, 15.103, dark)
  for (const x of [1.438, 5.462]) glazed(k, x, 3.744, 1.502, 1.297, { transom: 0.719 })
  k.at(3.492, 0, -7.434, Math.PI, () => glazed(k, -1.41, 3.68, 1.319, 1.112))
}

export default {
  id: 'w135919638',
  name: '167 Green End Road',
  tenantUnverified: true,
  view: [1962.174, -1857.533, 1958.294, -1862.796, 1.666],
  eaves: base,
  roofRise: 0,
  wall,
  roof: 'concreteTile:#756450',
  facade(k, { a, w }) {
    if (a[0] === 1955.5) {
      entrance(k)
      k.at(-w / 2, 0, 0, 0, () => roofs(k))
    } else if (w > 20) {
      for (let i = 0; i < 9; i++) glazed(k, (i - 4) * 3.871, 1.191, 1.421, 1.133, { transom: 0.69 })
    } else {
      for (const x of [-2.123, 2.128]) glazed(k, x, 1.207, 1.431, 1.079, { transom: 0.699 })
      k.box(0, 1.091, 0.044, 1.193, 2.331, 0.118, 'enamel:#53514c')
      k.box(0, 1.503, 0.111, 0.763, 0.914, 0.056, 'glass:#798378')
    }
    return true
  },
} satisfies BuildingDetail
