import type { Feature } from '../../../geo'
import { entrance, lights, lime, run, slope } from '../../blocks/grantchesterCottages'
import { shedRoof } from '../../blocks/sheepsGreen'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { stack } from '../defrevilleParts'
import { coat } from '../homeFinish'
import { lattice, latticePane } from '../newCourtStone'
import type { Place } from '../placePainters'
import { sheet, shrub, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { hedge } from './plans/grantchesterBroadway'

// John Sutton, 17 May 2026. From the north the white end of the old shop
// hides most of the jettied window and the boarded barn behind it.
// https://www.geograph.org.uk/photo/8320036
const brick = 'paintedStock:#f3f1ed'
const black = 'paintedStock:#29282a'
const oak = 'weatheredOak:#353131'
const gutter = 'metal:#332f2d'
const white = '#f2efe6'
const tiles = 'mossyClay:#553d31'
const rearClay = 'agedClay:#77513d'

function base(k: Kit, w: number, eave: number, finish: string) {
  k.box(w / 2, (eave + 0.34) / 2, -0.079, w + 0.025, eave - 0.34, 0.158, finish)
  k.box(w / 2, -0.21, -0.073, w + 0.034, 1.16, 0.169, black)
}

// Each casement has borders either side of the row of diamonds. The
// black-painted label and sill project clear of the white mullions.
function diamonds(k: Kit, x: number, sill: number, n: number, h: number, width = 0.39, trim = oak) {
  const span = width * n
  const y = sill + h / 2
  k.box(x, y, 0.012, span + 0.125, h + 0.108, 0.071, trim)
  for (let i = 0; i < n; i++) {
    const centre = x + width * (i - (n - 1) / 2)
    latticePane(k, centre - width / 2, centre + width / 2, sill, sill + h, 0.055)
    lattice(k, centre, sill, sill + h, width - 0.025, 0.069, white, 0.016)
    if (i) k.box(centre - width / 2, y, 0.082, 0.051, h, 0.053, trim)
  }
  for (const dy of [-0.058, h + 0.053]) k.box(x, sill + dy, 0.069, span + 0.264, 0.083, 0.166, trim)
}

// A pointed gable rising through the tiled slope. Return both cheeks
// into the main roof, leaving the diamond lights clear of the pitch.
function gable(k: Kit, x: number, r: number, front: number, low: number, eave: number, peak: number) {
  k.box(x, (low + eave) / 2, front - 0.44, r * 2, eave - low, 0.88, lime)
  k.tri([x - r, eave, front], [x + r, eave, front], [x, peak, front], lime)
  for (const sign of [-1, 1]) {
    const u = x + sign * r
    const a: P3 = [u, eave, front + 0.114]
    const b: P3 = [x, peak, front + 0.114]
    const roof: P3[] = [a, [u, eave, -2.58], [x, peak, -4.38], b]
    sheet(k, sign > 0 ? roof : roof.reverse(), tiles)
    const cheek: P3[] = [
      [u, low, front - 0.79],
      [u, eave, -2.58],
      [u, eave, front - 0.79],
    ]
    sheet(k, sign > 0 ? cheek : cheek.reverse(), lime)
    k.rod(...a, ...b, 0.057, oak, 6)
  }
}

function oriel(k: Kit) {
  gable(k, 1.14, 1.14, 0.144, 2.93, 4.56, 6.24)
  k.box(1.14, 2.619, 0.225, 1.55, 0.154, 0.624, white)
  for (const x of [0.65, 1.63]) k.rod(x, 2.22, 0.03, x, 2.571, 0.428, 0.083, lime, 6)
  k.at(1.14, 0, 0.512, 0, () => diamonds(k, 0, 2.74, 2, 1.226, 0.435, white))
  const ridge: P3 = [1.14, 4.61, 0.103]
  sheet(k, [[0.58, 4.08, 0.686], [1.7, 4.08, 0.686], ridge], tiles)
  for (const side of [-1, 1]) {
    const x = 1.14 + side * 0.687
    k.at(x, 0, 0.309, side * 0.842, () => diamonds(k, 0, 2.74, 1, 1.226, 0.392, white))
    const cheek: P3[] = [[1.14 + side * 0.56, 4.08, 0.686], [1.14 + side * 1.04, 4.08, 0.099], ridge]
    sheet(k, side > 0 ? cheek : cheek.reverse(), tiles)
  }
}

// The nineteenth-century shop bay is part of the house. Preserve the
// closed gable with one narrow light, a small vent and an opening fanlight.
function endWall(k: Kit, w: number) {
  const x = w * 0.51
  diamonds(k, w * 0.634, 1.19, 1, 1.012, 0.38, white)
  panel(k, x - 0.466, 2.49, 0.017, 0.214, 0.245, '#4b4541')
  for (let i = 0; i < 5; i++) panel(k, x - 0.466, 2.4 + i * 0.042, 0.022, 0.208, 0.014, '#827b72')
  k.box(x, 4.908, 0.034, 0.74, 0.936, 0.088, white)
  panel(k, x, 4.883, 0.083, 0.622, 0.765, 'glass:#49464a')
  k.box(x, 4.933, 0.101, 0.734, 0.058, 0.095, white)
  k.box(x, 5.155, 0.184, 0.716, 0.342, 0.033, white, -0.587)
  k.box(x, 5.168, 0.205, 0.604, 0.245, 0.022, 'glass:#646263', -0.587)
  k.box(x, 4.418, 0.07, 0.844, 0.083, 0.188, white)
  k.box(x + 0.342, 6.079, 0.071, 0.144, 0.292, 0.132, 'weatheredOak:#706053')
}

// https://historicengland.org.uk/listing/the-list/list-entry/1127784
function audley(k: Kit, { points: p }: Feature) {
  for (let i = 0; i < p.length; i++) {
    const bay = i >= 1 && i <= 3
    run(k, p[i], p[(i + 1) % p.length], (w) => {
      base(k, w, bay ? 3.91 : 3.16, bay ? brick : lime)
      if (i === 2) endWall(k, w)
      if (i === 1) {
        for (const t of [0.332, 0.778]) diamonds(k, t * w, 1.107, 2, 1.191, 0.421)
        k.box(w / 2, 3.869, 0.049, w + 0.08, 0.121, 0.169, gutter)
        k.cyl(0.092, 1.883, 0.085, 0.049, 0.049, 3.868, white, 8)
        k.cyl(0.092, 0.156, 0.085, 0.059, 0.059, 0.633, gutter, 8)
      }
      if (i > 3) for (const t of [0.36, 0.73]) lights(k, t * w, 2.171, 1.017, 1.17)
    })
  }
  shedRoof(k, [p[1], p[2], p[3], p[4]], 3.91, 3.23, tiles, brick, oak)
  shedRoof(k, [p[0], p[1], p[5], p[6]], 3.16, 3.24, tiles, lime, gutter)
  run(k, p[0], p[1], () => {
    oriel(k)
    diamonds(k, 1.075, 0.876, 3, 1.221)
    diamonds(k, 5.145, 0.937, 3, 1.183)
    gable(k, 4.98, 0.744, -0.049, 3.046, 4.513, 5.456)
    diamonds(k, 4.98, 3.331, 2, 1.012)
    entrance(k, 2.792, 0.046, white)
    k.at(2.792, 0, 0.087, 0, () => diamonds(k, 0, 1.087, 2, 0.828, 0.287, white))
    for (const side of [-1, 1]) {
      const u = 2.792 + side * 0.764
      const slope: P3[] = [
        [u, 2.187, 0.671],
        [u, 2.187, 0],
        [2.792, 3.054, 0],
        [2.792, 3.054, 0.671],
      ]
      sheet(k, side > 0 ? slope : slope.reverse(), tiles)
      k.rod(u, 2.187, 0.671, 2.792, 3.054, 0.671, 0.051, oak)
    }
    stack(k, {
      u: [1.2, 1.9],
      v: [2.41, 3.39],
      foot: 5.33,
      top: 7.92,
      brick: coat('gault:#a59077'),
      pots: 2,
      high: 0.58,
      tint: '#9a5843',
      flare: 0.07,
    })
  })
  run(k, p[1], p[2], () => {
    stack(k, {
      u: [4.9, 5.52],
      v: [1.89, 2.55],
      foot: 4.96,
      top: 7.3,
      brick: coat('gault:#9e8263'),
      pots: 1,
      high: 0.53,
      tint: '#a66041',
      flare: 0.05,
    })
  })
}

// Merton Barn has its end to the lane. The long main ridge is nearly
// perpendicular to the cottage roof. Rear infill follows the map steps.
// https://historicengland.org.uk/listing/the-list/list-entry/1162771
function merton(k: Kit, { points: p }: Feature) {
  const reed = 'thatch:#63584a'
  const timber = 'weatheredOak:#474442'
  for (let i = 0; i < p.length; i++) {
    run(k, p[i], p[(i + 1) % p.length], (w) => {
      base(k, w, i >= 3 && i <= 5 ? 4.21 : 2.93, timber)
      if (i !== 4 && w > 4) lights(k, w / 2, 2.14, 1.137, 1.107, 2, '#887051')
    })
  }
  run(k, p[4], p[5], (w) => {
    const rise = 7.969
    const depth = 16.4
    k.tri([0, 4.21, 0], [w, 4.21, 0], [w / 2, rise, 0], timber)
    k.box(w / 2, 2.029, -depth + 0.047, w, 4.36, 0.095, timber)
    k.tri([w, 4.21, -depth], [0, 4.21, -depth], [w / 2, rise, -depth], timber)
    for (let i = 0; i < 34; i++) {
      const y = 0.454 + i * 0.216
      const width = w * (1 - Math.max(0, y - 4.21) / (rise - 4.21))
      k.box(w / 2, y, 0.024, width, 0.037, 0.054, oak)
    }
    for (const x of [2.048, w - 2.048]) lights(k, x, 3.241, 1.261, 1.079, 2, '#a38056')
    for (const side of [-1, 1]) {
      k.at(side > 0 ? w : 0, 0, side > 0 ? 0 : -depth, (side * Math.PI) / 2, () =>
        slope(k, -0.195, depth + 0.195, [4.21, 0.22], [rise, -w / 2], reed)
      )
      k.rod(side > 0 ? w : 0, 4.16, -0.025, w / 2, rise - 0.129, -0.025, 0.211, '#574c3b', 8)
    }
    k.rod(w / 2, rise - 0.056, 0.149, w / 2, rise - 0.056, -depth - 0.111, 0.237, '#625443', 9)
  })
  shedRoof(k, [p[2], p[3], p[6], p[1]], 2.93, 2.61, rearClay, timber, oak)
  shedRoof(k, [p[0], p[7], p[8], p[9]], 2.93, 2.18, rearClay, timber, oak)
}

export default {
  homes: { w201115570: audley, w179316457: merton },
  paint(k) {
    thicket(k, hedge, 0.98, 1.94, { rough: 0.075, sprays: 2.3 })
    shrub(k, -1612.9, 2393.2, 3.7, '#825e43')
  },
} satisfies Place
