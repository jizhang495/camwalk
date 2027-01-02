import type { Vec2 } from '../../../geo'
import { counter } from '../../blocks/displayJoinery'
import { clearPane } from '../../blocks/norfolkJoinery'
import { terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { coat } from '../homeFinish'
import { paintWall, type Hole } from '../homeFronts'
import { mark } from '../laidPavement'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, gardenWall, lampColumn, pave, sheet, shrub, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import {
  angle,
  bank,
  bollards,
  cars,
  corner,
  flags,
  ivy,
  lamp,
  name,
  parapet,
  sales,
  sign,
  unit,
  yaw,
} from './plans/miltonTrinity'

const grey = 'metal:#a7a9a6'
const dark = 'metal:#34393c'
const white = 'metal:#e3e4df'
const blue = 'metal:#81a7ac'
const green = '#76b548'
const brick = coat('gault:#b48f70')

// Hugh Venables, 29 January 2026. The blue sheet wraps round the low
// street eaves and rises towards the loading yard. Heights from EA TL4560.
// https://www.geograph.org.uk/photo/8243135
const fold: Vec2[] = [
  [-0.12, 2.56],
  [-0.12, 3.43],
  [-0.093, 3.675],
  [-0.019, 3.878],
  [0.102, 4.034],
  [0.271, 4.167],
  [0.473, 4.246],
  [0.76, 4.29],
  [11.12, 5.87],
  [11.56, 5.83],
  [11.83, 5.6],
  [11.95, 5.23],
  [11.95, 2.6],
]
function roof(k: Kit) {
  // Sweep one continuous ridged profile from one verge to the other.
  const rib = (i: number): P3[] =>
    fold.map(([z, h]) => {
      const t = (i % 2) * 0.039
      return [(25.5 * i) / 210, h + (h > 4.1 ? t : 0), z + (z > 11 ? t : z < 0.47 ? -t : 0)]
    })
  let prev = rib(0)
  for (let i = 1; i <= 210; i++) {
    const next = rib(i)
    for (let j = 1; j < fold.length; j++) {
      const paint = i % 2 ? blue : 'metal:#769da1'
      k.tri(prev[j - 1], prev[j], next[j], paint)
      k.tri(prev[j - 1], next[j], next[j - 1], paint)
    }
    prev = next
  }
  for (const x of [0, 25.5])
    for (let i = 1; i < fold.length; i++) {
      const [a, b] = fold[i - 1],
        [u, v] = fold[i]
      k.box(
        x,
        (b + v) / 2,
        (a + u) / 2,
        0.174,
        0.211,
        Math.hypot(u - a, v - b) + 0.056,
        'metal:#91b1b5',
        -Math.atan2(v - b, u - a)
      )
    }
  for (const z of [-0.095, 11.91]) k.box(12.75, 2.562, z, 25.52, 0.145, 0.213, blue)
}

// David Howard, May 2021. The street side has drawn blinds and paired
// windows. Only the yard side has a loading shutter.
// https://www.geograph.org.uk/photo/6828922
function workshop(k: Kit) {
  const [x, z] = unit(0, 0)
  k.at(x, 0, z, yaw, () => {
    roof(k)
    k.at(25.5, 0, 0, Math.PI, () => {
      const holes: Hole[] = [2.78, 4.16, 9.11, 10.5].map((x) => ({
        kind: 'window',
        x,
        low: 0.79,
        top: 2.12,
        w: 0.91,
        deep: 0.13,
        lights: 1,
      }))
      paintWall(k, {
        w: 25.5,
        base: -0.39,
        tops: [
          [0, 2.61],
          [25.5, 2.61],
        ],
        holes,
        paint: () => brick,
      })
      for (const { x, w } of holes) {
        panel(k, x, 1.455, -0.127, w, 1.33, '#bebfb4')
        for (let i = 0; i < 8; i++) k.box(x, 0.961 + i * 0.136, -0.108, w - 0.07, 0.022, 0.014, '#d6d5cc')
        for (const s of [-1, 1]) {
          k.box(x + s * 0.42, 1.455, -0.071, 0.066, 1.331, 0.128, white)
          k.box(x, 1.455 + s * 0.628, -0.071, w, 0.077, 0.13, white)
        }
        k.box(x, 0.765, 0.02, 1.016, 0.069, 0.217, grey)
      }
      for (const x of [6.9, 18.12]) k.cyl(x, 1.21, 0.073, 0.059, 0.059, 2.81, grey, 7)
    })
    k.at(0, 0, 11.8, 0, () => {
      paintWall(k, {
        w: 25.5,
        base: -0.39,
        tops: [
          [0, 2.61],
          [25.5, 2.61],
        ],
        paint: () => brick,
      })
      k.box(6, 2.11, 0.24, 3.56, 4.32, 0.228, grey)
      for (let i = 0; i < 21; i++) k.box(6, 0.12 + i * 0.193, 0.365, 3.51, 0.029, 0.025, 'metal:#818784')
      for (const x of [4.12, 7.88]) k.box(x, 2.13, 0.238, 0.172, 4.44, 0.293, dark)
      k.box(6, 4.31, 0.238, 3.93, 0.265, 0.3, blue)
      k.box(11, 1.08, 0.135, 1.13, 2.24, 0.174, dark)
      k.box(11, 1.062, 0.23, 0.97, 2.11, 0.06, 'metal:#426b81')
      panel(k, 11, 1.57, 0.271, 0.696, 0.814, 'glass:#485a61')
      k.box(11.33, 0.97, 0.287, 0.124, 0.039, 0.062, grey)
    })
    const side: Vec2[] = [[0, 3.89], ...fold.slice(4, 10), [11.8, 5.54]]
    k.at(25.5, 0, 11.8, Math.PI / 2, () =>
      paintWall(k, {
        w: 11.8,
        base: -0.39,
        tops: side.map(([u, h]): Vec2 => [11.8 - u, h]).reverse(),
        paint: () => brick,
      })
    )
    k.at(0, 0, 0, -Math.PI / 2, () => {
      paintWall(k, { w: 11.8, base: -0.39, tops: side, paint: () => brick })
      for (const x of [9.02, 10.02]) {
        k.box(x, 1.72, 0.048, 0.672, 0.986, 0.111, 'metal:#726761')
        for (let j = 0; j < 10; j++)
          k.box(x, 1.314 + j * 0.089, 0.113, 0.657, 0.038, 0.048, 'metal:#97857a', -0.23)
      }
      k.cyl(9.24, 4.08, 0.084, 0.042, 0.042, 2.33, dark, 7)
      k.box(9.24, 2.92, 0.222, 0.982, 0.64, 0.414, white)
      k.cyl(9.29, 2.933, 0.438, 0.223, 0.223, 0.027, grey, 16, Math.PI / 2)
      for (let i = 0; i < 7; i++) k.box(9.29, 2.785 + i * 0.05, 0.456, 0.33, 0.019, 0.014, dark)
      k.box(6.01, 4.57, 0.09, 0.352, 0.348, 0.226, '#e3d8c2', 0, 0, 0.18)
    })
  })
}

// The glass front and shallow ridge predate the white frame. Contrast
// Hugh Venables, May 2017, and John Sutton, February 2018.
// https://www.geograph.org.uk/photo/5415413
// https://www.geograph.org.uk/photo/5691822
function badge(k: Kit, x: number, y: number, z: number, r: number) {
  for (const [i, paint] of [dark, white, green].entries()) {
    const radius = r * [1, 0.89, 0.61][i]
    k.cyl(x, y, z + i * 0.017, radius, radius, 0.033, paint, 16, Math.PI / 2)
  }
  k.sign(x, y + r * 1.51, z + 0.013, r * 2.26, r * 0.48, 'ŠKODA', 'transparent', '#252b2b', 0, {
    font: 'Arial,sans-serif',
    height: 0.99,
  })
}

function facade(k: Kit) {
  k.box(9.31, 5.826, 0.185, 18.68, 1.146, 0.634, white)
  k.box(1.49, 2.49, 0.197, 3.04, 5.54, 0.649, white)
  k.box(17.91, 2.49, 0.197, 1.48, 5.54, 0.649, white)
  k.box(10.09, 4.574, 0.156, 14.17, 1.351, 0.516, dark)
  k.box(10.09, 5.232, 0.469, 14.17, 0.089, 0.067, green)
  badge(k, 1.456, 5.06, 0.564, 0.554)
  k.sign(17.24, 5.89, 0.517, 1.738, 0.41, 'VINDIS', 'transparent', '#505656', 0, {
    font: 'Arial,sans-serif',
    height: 0.79,
    weight: 500,
  })
  for (const s of [-1, 1]) {
    k.box(1.48 + s * 1.24, 4.561, 0.554, 0.558, 0.117, 0.082, grey)
    k.box(1.48 + s * 0.833, 4.353, 0.554, 0.642, 0.117, 0.082, grey, 0, 0, s * 0.756)
  }
  k.box(1.48, 4.143, 0.554, 1.22, 0.117, 0.082, grey)
  k.box(1.492, 2.02, 0.535, 2.9, 3.95, 0.02, 'metal:#d4d4ce')
  // Upper panes are continuous across the two sets of sliding doors.
  panel(k, 10.08, 1.906, -0.054, 14.37, 4.026, clearPane)
  for (let i = 0; i <= 9; i++) k.box(3 + i * 1.574, 1.93, 0, 0.069, 4.12, 0.123, dark)
  for (const h of [-0.023, 2.86, 3.32, 3.92]) k.box(10.083, h, -0.014, 14.293, 0.079, 0.115, dark)
  for (const x of [6.95, 13.24]) {
    k.box(x, 2.63, 0.048, 1.687, 0.413, 0.153, dark)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.759, 1.18, 0.063, 0.048, 2.485, 0.046, grey)
      k.box(x + s * 0.064, 1.03, 0.096, 0.027, 0.551, 0.039, grey)
    }
    k.box(x, 1.184, 0.063, 0.044, 2.491, 0.046, grey)
  }
}

function gallery(k: Kit) {
  // Cars stand on the shared terrain. The display slab meets the tyres
  // at the front, just below the median level of the longer rear shed.
  k.box(9.32, -0.19, -5.82, 18.69, 0.185, 11.8, '#e3e0d7')
  k.box(9.32, 4.06, -5.84, 18.68, 0.137, 11.95, '#d8dbd7')
  k.box(9.32, 1.9, -11.76, 18.69, 4.34, 0.182, '#d7d6cb')
  k.box(9.32, 1.84, -11.62, 5.27, 3.86, 0.149, '#79614f')
  for (const x of [4.1, 9.3, 14.5])
    for (const z of [-1.9, -5.3, -8.7]) k.box(x, 3.964, z, 2.51, 0.047, 0.173, 'light:#faf2de')

  // Sales seating and suspended boards visible from the forecourt, based
  // on the completed showroom at https://3dimensions.ltd.uk/vindis-koda-cambridge
  k.at(9.38, -0.092, -8.05, 0, () => counter(k, 3.44, '#e2dfd7', '#ad865d'))
  for (const x of [5.42, 14.74]) {
    k.box(x, -0.086, -7.74, 3.8, 0.026, 3.27, '#5d5045')
    k.box(x, 0.683, -7.74, 1.99, 0.079, 0.882, '#ba966f')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.871, 0.269, -7.74, 0.108, 0.753, 0.819, '#edece7')
      k.cyl(x + s * 0.41, 0.13, -6.755, 0.049, 0.06, 0.451, grey, 6)
      k.box(x + s * 0.41, 0.357, -6.755, 0.581, 0.115, 0.525, '#453c36')
      k.box(x + s * 0.41, 0.598, -6.487, 0.553, 0.45, 0.13, '#453c36', 0.13)
      k.box(x + s * 1.17, 3.618, -7.746, 0.013, 0.843, 0.017, grey)
    }
    k.box(x, 2.975, -7.746, 2.878, 0.512, 0.106, '#edece7')
  }
  for (const x of [3.8, 9.38, 15.4]) {
    k.box(x, 0.341, -1.04, 0.052, 0.857, 0.051, grey)
    k.box(x, 0.806, -1.04, 0.258, 0.318, 0.027, white, -0.39)
  }
}

function showroom(k: Kit) {
  const [x, z] = sales(0, 0)
  k.at(x, 0, z, angle, () => {
    facade(k)
    gallery(k)
    // The rear corner clips diagonally across the industrial plot.
    for (const side of [-1, 1]) {
      const eave = side < 0 ? 0 : 18.63,
        inset = side < 0 ? 0.61 : 0.88,
        depth = side < 0 ? 41.5 : 46.6
      k.box(
        eave + inset / 2,
        1.964,
        -depth / 2 - 1.17,
        0.164,
        4.537,
        depth - 2.34,
        'metal:#778187',
        0,
        -Math.atan2(inset, depth)
      )
      const outside = (side * Math.PI) / 2
      k.at(eave, 0, -1.18, outside, () => {
        panel(k, 0, 1.97, 0, 2.46, 4.34, clearPane)
        k.box(0, 4.151, 0, 2.48, 0.324, 0.176, grey)
        for (const u of [-1.161, 0, 1.161]) k.box(u, 1.928, 0, 0.083, 4.339, 0.124, dark)
        for (const y of [-0.039, 3.31]) k.box(0, y, 0, 2.43, 0.078, 0.127, dark)
      })
      for (let j = 3; j < depth; j += 1.43)
        k.box(eave + (inset * j) / depth + side * 0.089, 1.94, -j, 0.069, 4.512, 0.037, 'metal:#677277')
      for (const j of [5.1, 19.4, 34.12])
        k.cyl(eave + (inset * j) / depth + side * 0.183, 1.97, -j, 0.073, 0.073, 4.49, grey, 7)
      const a: P3 = [9.31, 5.94, 0.021],
        b: P3 = [10.06, 5.94, -46.78]
      const e: P3 = [eave + side * 0.21, 4.21, 0.021],
        f: P3 = [eave + inset + side * 0.21, 4.21, -depth - 0.16]
      if (side < 0) {
        const g: P3 = [5.16, 5.04, -46.78]
        k.tri(e, a, b, grey)
        k.tri(e, b, f, grey)
        k.tri(f, b, g, grey)
        sheet(
          k,
          [
            [0.59, -0.24, -41.5],
            [0.59, 4.22, -41.5],
            [5.19, 5.04, -46.6],
            [5.19, -0.24, -46.6],
          ],
          'metal:#778187'
        )
      } else {
        k.tri(a, e, f, grey)
        k.tri(a, f, b, grey)
      }
    }
    k.box(12.34, 1.98, -46.6, 14.38, 4.536, 0.124, 'metal:#778187')
    k.tri([19.55, 4.26, -46.6], [5.19, 4.26, -46.6], [10.06, 5.94, -46.6], grey)
    k.tri([10.06, 5.94, -46.6], [5.19, 4.26, -46.6], [5.19, 5.04, -46.6], grey)
  })
}

// Keep the public diagonal path through the yard. The sign and the short
// return wall sit back from the position in the oblique entrance photo.
function estate(k: Kit) {
  const ink = '#59272c'
  gardenWall(k, corner, 0.79, 'stock:#c9ae94', 'brick:#a8684e', 0.272)
  along(k, corner, 1.29, (w) => {
    const n = Math.round(w / 0.087)
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) * w) / n - w / 2, 0.867, 0, w / n - 0.006, 0.128, 0.297, i % 3 ? '#97533c' : '#884533')
  })
  terrain(k, () =>
    k.at(name[0], 0, name[1], yaw + Math.PI, () => {
      for (const s of [-1, 1]) {
        k.box(s * 1.868, 1.09, -0.073, 0.106, 2.593, 0.104, dark)
        k.box(s * 1.94, 1.912, 0.073, 0.028, 0.786, 0.019, ink)
        k.box(0, 1.912 + s * 0.38, 0.073, 3.912, 0.026, 0.018, ink)
      }
      k.box(0, 1.912, 0, 4.114, 0.889, 0.113, 'metal:#f1eee7')
      for (const [i, text] of ['TRINITY HALL FARM', 'INDUSTRIAL ESTATE'].entries())
        k.sign(0, 2.105 - i * 0.39, 0.094, 3.919, 0.361, text, 'transparent', ink, 0, {
          font: 'Georgia,serif',
          height: 0.979,
          weight: 520,
        })
    })
  )
  terrain(k, () => {
    for (let i = 0; i < 4; i++) {
      const [x, z] = unit(-0.51 + i * 1.071, -2.42)
      k.box(x, 1.011, z, 0.133, 2.479, 0.128, 'metal:#64a5ba', 0, yaw)
    }
  })

  // Ivy reaches above the short entrance wall, with a second bank of
  // brambles outside the cycle path. Keep the space between them clear.
  thicket(k, [...ivy].reverse(), 1.64, 2.41, {
    core: ['#68783e', '#5d6c39'],
    rough: 0.108,
    sprays: 5,
    size: 0.728,
  })
  for (let i = 0; i < 6; i++)
    shrub(k, ...unit(-1.03 + i * 1.54, -1.736), 2.14 + ((i * 7) % 5) * 0.148, i % 2 ? '#5e733e' : '#737644')
  thicket(k, [unit(5.76, -2.33), unit(3.64, -3.494), unit(-2.4, -3.53), unit(-5.93, -3.58)], 0.312, 0.621, {
    core: ['#767344', '#5c723e', '#77744b'],
    rough: 0.31,
    sprays: 13,
    size: 0.561,
  })
  thicket(k, [...bank].reverse(), 1.27, 0.79, {
    rough: 0.43,
    core: ['#757843', '#8b734a', '#6d6a40'],
    sprays: 9,
    size: 0.793,
  })
  for (let i = 0; i < 9; i++)
    shrub(k, ...unit(-3.58 + i * 0.911, -8.412), 0.72 + (i % 3) * 0.163, i % 2 ? '#796c43' : '#677e4a')
}

// Short galvanised rail above the ditch, between path and carriageway.
// https://www.geograph.org.uk/photo/6828922
function bridge(k: Kit) {
  along(k, parapet, 2.49, (w, _i, last) => {
    const rail = 'metal:#afa992'
    for (const y of [0.28, 0.615, 0.965]) k.box(0, y, 0, w + 0.013, 0.067, 0.091, rail)
    for (const s of last ? [-1, 1] : [-1]) k.box((s * w) / 2, 0.39, 0, 0.107, 1.174, 0.1, rail, 0, 0, -0.087)
    for (let j = 0; j < 18; j++) k.box(((j + 0.5) / 18 - 0.5) * w, 0.508, 0.043, 0.008, 0.863, 0.011, grey)
    for (let j = 0; j < 7; j++) k.box(0, 0.106 + 0.123 * j, 0.045, w, 0.008, 0.011, grey)
    k.box(0, 0.011, 0, w, 0.166, 0.271, 'stone:#a79c8a')
  })
  thicket(k, [unit(4.99, -8.03), unit(17.63, -7.93), unit(24.65, -7.52)], 0.93, 0.492, {
    core: ['#707349', '#766745'],
    sprays: 3,
  })
}

function marker(k: Kit) {
  terrain(k, () => {
    k.at(sign[0], 0, sign[1], angle, () => {
      k.box(0, 2.08, 0, 1.49, 4.421, 0.249, white)
      badge(k, 0, 3.28, 0.153, 0.495)
      k.sign(0, 2.37, 0.139, 1.06, 0.226, 'VINDIS', 'transparent', '#343c3b', 0, {
        font: 'Arial,sans-serif',
        height: 0.844,
      })
      k.box(0, 2.723, 0.142, 1.446, 0.014, 0.027, grey)
      k.box(0.74, 2.214, 0.124, 0.035, 4.176, 0.056, green)
    })
    for (const [x, z] of flags)
      k.at(x, 0, z, angle, () => {
        k.cyl(0, 2.51, 0, 0.023, 0.031, 5.463, white, 7)
        k.box(-0.329, 4.066, 0, 0.649, 2.251, 0.036, '#63b656')
        k.box(-0.329, 4.887, 0.012, 0.646, 0.617, 0.043, white)
        k.cyl(-0.329, 4.906, 0.042, 0.118, 0.118, 0.038, green, 12, Math.PI / 2)
        k.box(-0.329, 4.432, 0.027, 0.646, 0.283, 0.032, white, 0, 0, -0.281)
        k.cyl(0.002, 0.341, 0, 0.061, 0.072, 0.836, grey, 7)
      })
    for (const [x, z] of bollards) {
      k.cyl(x, 0.242, z, 0.039, 0.039, 0.896, grey, 6)
      k.cyl(x, 0.512, z, 0.045, 0.045, 0.125, 'metal:#455658', 6)
    }
  })
}

export default {
  homes: { w128399155: workshop, w135661308: showroom },
  *paint(k: Kit) {
    pave(
      k,
      [
        unit(-6.1, -3.42),
        unit(-0.11, -0.39),
        unit(0.01, 11.68),
        unit(25.47, 11.67),
        unit(25.44, 17.66),
        unit(-7.1, 17.4),
        unit(-8.28, -1.36),
        unit(-9.56, -3.42),
      ],
      -0.026,
      'asphalt:#a09281'
    )
    estate(k)
    yield
    bridge(k)
    yield
    pave(
      k,
      [
        sales(-4.87, -4.12),
        sales(0.14, -3.89),
        sales(0.14, -0.046),
        sales(18.79, -0.053),
        sales(18.85, 11.23),
        sales(-4.5, 11.09),
      ],
      -0.022,
      'setts:#a89c8b'
    )
    marker(k)
    along(k, [sales(-4.5, 11.16), sales(13.21, 11.22), sales(15.71, 11.33)], 2.46, (w) => {
      k.box(0, -0.027, 0, w + 0.012, 0.256, 0.231, 'brick:#6d564d')
      k.box(0, 0.11, 0, w - 0.006, 0.041, 0.264, 'stone:#b6b3aa')
    })
    lampColumn(k, ...lamp, angle, 8.92)
    // Slotted kerb along the dealership side, stopping before
    // the forecourt drive. The shared road already has the centre marks.
    along(k, [sales(-14.3, 16.58), sales(17.44, 17.96)], 1.52, (w) => {
      k.box(0, -0.026, 0, w - 0.009, 0.138, 0.193, 'stone:#ada797')
      for (let i = 0; i < 8; i++) k.box(((i - 3.5) * w) / 8, 0.008, 0.101, 0.09, 0.046, 0.016, '#454648')
    })
    yield
    for (let i = 0; i < 8; i++) {
      const x = -2.79 + i * 2.57
      mark(k, [sales(x, 5.963), sales(x - 0.219, 10.65)], 0.067)
    }
    for (const { at: centre, yaw, paint, body } of cars) {
      parkedCar(k, {
        centre,
        yaw: yaw + Math.PI / 2,
        paint,
        body,
        scale: 0.963,
        height: body === 'estate' ? 1.063 : 1,
      })
      yield
    }
    for (const [x, turn, paint] of [
      [4.9, 0.127, 2],
      [10.33, -0.21, 3],
      [15.69, 0.111, 4],
    ]) {
      parkedCar(k, { centre: sales(x, -3.77), yaw: angle + turn, paint, scale: 0.947, height: 1 })
      yield
    }
  },
} satisfies Place
