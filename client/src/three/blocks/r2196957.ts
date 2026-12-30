import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { sash } from './r14376982'
import { panel } from './botolphMasonry'
import { davidRoom } from './davidBooks'
import { marketSide, passageSide, westReturn } from './marketHostel'
import { peasHillHostel } from './peasHillHostel'

// The turret at 30 Market Hill and the St Mary’s Passage range.
// https://www.greatercambridgeplanning.org/media/1550/historic-core-appraisal-2016-st-marys-passage.pdf#page=3
// https://www.geograph.org.uk/photo/4744535
// https://www.geograph.org.uk/photo/7866219
// https://www.geograph.org.uk/photo/5293045
// https://www.geograph.org.uk/photo/7561311
// https://www.visitcambridge.org/place/iris-violet/

// North side of St Edward’s churchyard. The short whitewashed frontages
// turn into 31–33 Market Hill’s 1960s banded hostel towards Peas Hill.
// https://greatercambridgeplanning.org/media/k0jauivd/st-edward-s-passage.pdf#page=3
// https://www.gdavidbookseller.com/contact
// https://ilab.org/assets/images/booksellers/booksellers_583_shop_photo_shop_20site_20photos_20036.jpg
const navy = '#1d3557',
  chalk = 'paintedStock:#f4efdf',
  milk = '#f8f2dc',
  brass = 'metal:#c9aa67'
const bindings = ['#5b2b24', '#945440', '#c9b67e', '#314d4c', '#dccea9', '#6e3542', '#363b4b', '#ac8152']
function books(k: Kit, x: number) {
  // Keep the first row of books above the paving on either side of
  // the door. Only the timber plinth extends below the pavement.
  const floor = k.scope === 'district' ? k.ground(x, 0.392) - buildingLevel('r2196957') : 0
  const foot = k.scope === 'district' ? 0.08 : 0
  k.box(x, floor + 1.088 - foot / 2, 0.184, 0.613, 2.101 + foot, 0.36, '#4e2a22')
  k.box(x, floor + 1.089, 0.359, 0.558, 2.025, 0.028, '#2f221e')
  k.box(x, floor + 2.145, 0.245, 0.665, 0.062, 0.487, 'metal:#a59882')
  for (const s of [-1, 1])
    k.sign(x + s * 0.311, floor + 1.56, 0.212, 0.89, 0.25, 'B O O K S', milk, navy, (s * Math.PI) / 2, {
      vertical: true,
    })
  for (let j = 0; j < 7; j++) {
    const y = floor + 0.083 + j * 0.289
    k.box(x, y, 0.392, 0.601, 0.033, 0.173, '#83523b')
    for (let i = 0; i < 12; i++) {
      const h = 0.219 + 0.03 * Math.sin(7 * i + 2 * j + x)
      k.box(
        x + (i - 5.5) * 0.044,
        y + 0.016 + h / 2,
        0.406,
        0.042,
        h,
        0.074,
        (j + i) % 3 === 0 ? milk : bindings[(j * 3 + i * 5) % bindings.length]
      )
    }
  }
}

// No. 16's four-panel door and the separate paired doors on the short return.
// https://historicengland.org.uk/listing/the-list/list-entry/1331916
function panelledDoor(k: Kit, x: number, base: number, pair = false) {
  const width = pair ? 1.697 : 1.055
  const leaf = pair ? width / 2 : width
  const height = pair ? 2.53 : 2.296
  const head = base + height
  k.box(x, base + height / 2, 0.097, width, height, 0.137, navy)
  for (const s of [-1, 1]) {
    k.box(x + s * (width / 2 + 0.05), base + height / 2, 0.125, 0.124, height, 0.135, '#25416b')
    k.box(x + (s * width) / 2, base + height / 2, 0.208, 0.027, height, 0.038, navy)
  }
  const panels = [
    [base + 0.566, 0.787],
    [head / 2 + base / 2 + 0.613, height - 1.59],
  ]
  if (pair) panels.push([base + 1.073, 0.137])
  for (const offset of pair ? [-leaf / 2, leaf / 2] : [0]) {
    for (const s of [-1, 1]) {
      const u = x + offset + s * leaf * 0.217
      for (const [y, h] of panels) {
        k.box(u, y, 0.097, leaf * 0.365, h, 0.169, '#324e74')
        k.box(u, y, 0.097, leaf * 0.307, h - 0.048, 0.189, '#132b4e')
      }
    }
  }
  if (pair) k.box(x, base + height / 2, 0.179, 0.019, height, 0.04, '#121d32')
  else k.box(x, base + 1.102, 0.183, 0.311, 0.067, 0.024, brass)
  for (const z of [0.014, 0.233]) k.ball(x - (pair ? 0.083 : 0.42), base + 0.979, z, 0.046, 0.046, 0.056, brass)
  k.box(x, head + 0.072, 0.141, width + 0.25, 0.167, 0.197, navy)
  for (let i = -6; i <= 6; i++) k.box(x + (i * width) / 14, head + 0.118, 0.254, 0.041, 0.056, 0.048, '#38527a')
  k.box(x, head + 0.186, 0.153, width + 0.37, 0.074, 0.311, '#25416b')
  k.box(x, head + 0.237, 0.144, width + 0.437, 0.03, 0.363, 'metal:#716c65')
}
// Closed joinery in the original three openings. Short piers and
// spandrels form the wall on both sides of the single glass sheets.
function david(k: Kit, w: number) {
  const glass = 'plateGlass:#acb6b3'
  let left = -w / 2 - 0.012
  const pier = (right: number) => k.box((left + right) / 2, 1.337, -0.078, right - left, 2.926, 0.24, chalk)
  for (const [x, width, sill, head] of [
    [-1.967, 1.7, 0.526, 2.262],
    [0.211, 1.055, 0.3, 2.596],
    [2.513, 1.819, 0.793, 2.289],
  ]) {
    const h = head - sill
    const y = (head + sill) / 2
    pier(x - width / 2)
    left = x + width / 2
    k.box(x, sill / 2 - 0.063, -0.078, width, sill + 0.126, 0.24, chalk)
    k.box(x, (2.8 + head) / 2, -0.078, width, 2.8 - head, 0.24, chalk)
    if (x === 0.211) {
      panelledDoor(k, x, sill)
      continue
    }
    for (const sign of [-1, 1]) {
      k.box(x + (sign * (width + 0.072)) / 2, y, 0.084, 0.109, h + 0.17, 0.174, navy)
      k.box(x, y + (sign * (h + 0.062)) / 2, 0.084, width, 0.097, 0.177, navy)
    }
    panel(k, x, y, 0.141, width, h, glass)
    for (const sign of [-1, 1]) {
      k.box(x + sign * (width / 2 - 0.028), y, 0.144, 0.056, h, 0.086, milk)
      k.box(x, y + sign * (h / 2 - 0.03), 0.144, width, 0.06, 0.091, milk)
    }
    const rail = x < 0 ? 1.467 : y
    k.box(x, rail, 0.146, width, 0.058, 0.094, milk)
    k.box(x, (sill + rail) / 2, 0.146, 0.036, rail - sill, 0.071, milk)
    if (x > 0) {
      k.box(x, y, 0.146, 0.091, h, 0.117, milk)
      for (const s of [-1, 1]) k.box(x + (s * width) / 4, y, 0.144, 0.031, h, 0.064, milk)
      k.box(x, sill - 0.069, 0.127, width + 0.219, 0.09, 0.231, navy)
    }
  }
  pier(w / 2 + 0.012)
  k.box(0, 4.225, 0.011, w + 0.041, 2.85, 0.062, chalk)
  davidRoom(k)
  // Shop window with valance to the left, then two bookcases flanking
  // the deeply coloured joinery and the painted sashes to the right.
  k.box(0, 2.934, 0.132, 6.65, 0.284, 0.262, navy)
  k.box(0, 3.105, 0.149, 6.827, 0.079, 0.313, milk)
  k.sign(-1.985, 2.935, 0.269, 1.354, 0.24, 'G. DAVID', navy, milk, 0, { raised: true })
  k.box(-1.967, 0.362, 0.128, 1.967, 0.203, 0.167, '#2d2825')
  k.box(-1.967, 0.465, 0.199, 2.028, 0.046, 0.333, '#453a31')
  // Retain the high fixing below the shop name. The valance and side
  // panels clear the raised passage along the full window width.
  k.box(-1.97, 2.657, 0.584, 1.921, 0.084, 1.04, '#536284', 0.274)
  k.box(-1.97, 2.506, 1.09, 1.934, 0.301, 0.026, '#253966')
  const print = { border: false, height: 1.07, tracking: 0.043 }
  k.sign(-2.298, 2.568, 1.107, 0.281, 0.173, 'G ·', 'transparent', milk, 0, print)
  k.sign(-1.811, 2.568, 1.107, 0.716, 0.173, 'DAVID', 'transparent', milk, 0, print)
  k.sign(-1.97, 2.454, 1.107, 0.485, 0.072, 'EST 1896', 'transparent', milk, 0, print)
  k.sign(-3.338, 1.67, 0.049, 0.69, 0.147, 'ANTIQUARIAN', milk, navy)
  k.sign(-3.338, 1.505, 0.049, 0.69, 0.185, 'B O O K S', milk, navy)
  for (const s of [-1, 1]) {
    const x = -1.969 + s * 0.958
    k.tri([x, 2.515, 0.103], [x, 2.792, 0.103], [x, 2.515, 1.09], '#344571')
    k.box(x, 2.461, 0.595, 0.013, 0.151, 0.983, '#253966')
    k.sign(x + s * 0.009, 2.465, 0.721, 0.474, 0.144, 'OPEN', '#253966', milk, (s * Math.PI) / 2)
  }
  books(k, -0.783)
  books(k, 1.185)
  k.box(0.798, 3.755, 0.624, 0.049, 0.528, 0.96, navy)
  k.box(0.798, 4.072, 0.598, 0.057, 0.059, 1.141, 'metal:#403936')
  for (const s of [-1, 1]) {
    k.sign(0.798 + s * 0.027, 3.865, 0.627, 0.934, 0.244, 'G · DAVID', navy, milk, (s * Math.PI) / 2)
    k.sign(0.798 + s * 0.027, 3.638, 0.627, 0.934, 0.195, 'BOOKSELLER', navy, milk, (s * Math.PI) / 2)
  }
  for (const x of [-3.093, -0.886, 2.503]) {
    k.rod(x, 2.961, 0.192, x, 3.099, 0.615, 0.021, brass)
    k.cyl(x, 3.01, 0.615, 0.043, 0.154, 0.162, brass)
    k.ball(x, 2.936, 0.615, 0.075, 0.058, 0.075, '!#f6ce8c')
  }
}
// Market Hostel's south return, looking east along the north branch of
// St Edward's Passage (April 2019). The floor of the rooms sits well
// above eye level. Only a small air brick breaks the pale ground wall.
function hostelReturn(k: Kit, w: number, h: number, east: boolean) {
  const wash = 'plaster:#fffbee',
    joint = '#c5bfb2',
    depth = 0.185
  k.box(0, 1.7, depth / 2, w + 0.018, 3.4, depth, wash)
  for (let row = 0; row < 44; row++) {
    const y = 0.046 + 0.075 * row
    k.box(0, y, 0.19, w, 0.008, 0.003, joint)
    for (let u = -w / 2 + (row % 2 ? 0.1125 : 0.225); u < w / 2; u += 0.225) {
      k.tri([u, y, 0.19], [u + 0.008, y, 0.19], [u, y + 0.075, 0.19], joint)
      k.tri([u + 0.008, y + 0.075, 0.19], [u, y + 0.075, 0.19], [u + 0.008, y, 0.19], joint)
    }
  }
  k.box(0, 3.315, depth, w, 0.056, 0.067, 'metal:#393736')
  k.box(0, 0.062, depth, w, 0.124, 0.031, 'stone:#aba49a')
  if (east) {
    const u = w / 2 - 0.76
    k.box(u, 0.489, 0.194, 0.421, 0.214, 0.022, '#6e6659')
    for (let i = -2; i < 3; i++) k.box(u, 0.489 + i * 0.036, 0.212, 0.397, 0.014, 0.031, '#a19a8a', 0.4)
  }
  const n = Math.round(w / 3.3),
    pitch = w / n,
    rise = (h - 3.4) / 3
  for (let i = 0; i < 3; i++) {
    const base = 3.4 + rise * i,
      hh = Math.min(1.72, rise - 0.15)
    k.box(0, base + (hh + rise) / 2, depth / 2, w + 0.012, rise - hh, depth, wash)
    for (let j = 0; j < n; j++) {
      const u = (j + 0.5) * pitch - w / 2,
        y = base + hh / 2
      for (const sign of [-1, 1]) {
        k.box(u + (sign * (pitch + 1.58)) / 4, y, depth / 2, (pitch - 1.58) / 2, hh, depth, wash)
        k.box(u + sign * 0.28, y, 0.049, 0.044, hh, 0.051, '#746b5a')
      }
      k.box(u, y, 0.013, 1.58, hh, 0.026, 'glass:#455054')
      k.box(u, base, 0.109, 1.65, 0.062, 0.246, 'stone:#bbb5a6')
    }
  }
}

export default {
  id: 'r2196957',
  shopOpenings: [
    { from: [57.24, -89.46], to: [64.69, -91.21], head: 2.8 },
    { from: [81.81, -93.79], to: [80.16, -109.78], span: [0.008, 0.992], head: 3.3 },
    { from: [84.58, -110.46], to: [82.93, -125.2], span: [0.004, 1], head: 2.8 },
    { from: [82.93, -125.2], to: [52.24, -119.59], span: [0, 0.48], head: 2.8 },
    { from: [82.93, -125.2], to: [52.24, -119.59], span: [0.66, 0.997], head: 2.8 },
  ],
  name: 'G. David Bookseller · 16 St Edward’s Passage',
  view: [61.23, -86.551, 60.71, -90.239, 2.285],
  facade(k, face) {
    const { a, b, x, z, w, yaw, h } = face
    // The two long walls share this footprint’s northernmost vertex.
    if (a[1] < -124 || b[1] < -124) {
      if (a[1] < -124) passageSide(k, face)
      else marketSide(k, face)
      return true
    }
    if (x < 54 && z < -113 && Math.sin(yaw) < -0.96) {
      westReturn(k, w)
      return true
    }
    const peas = x > 80 && z < -93.79 && z > -124 && Math.sin(yaw) > 0.92
    if (!peas && (z < -94 || Math.cos(yaw) < 0.92)) return false
    if (x < 64.61) {
      k.box(0, 5.65, 0.114, w + 0.056, 0.143, 0.276, 'metal:#47443d')
      k.box(0, 7.112, 0.041, w + 0.048, 2.775, 0.073, 'slate:#b59a88')
      if (w > 6) {
        for (const s of [-1, 1]) sash(k, 2.118 * s, 4.205, 1.193, navy)
        david(k, w)
      } else {
        k.box(0, 2.825, 0.011, w + 0.041, 5.65, 0.062, chalk)
        if (w > 2) panelledDoor(k, 0, 0.248, true)
        else sash(k, 0, 1.56, 1.014, '#949ba2')
        sash(k, 0, 4.241, 1.014, navy)
      }
    } else if (!peas) {
      // Collinear outline segments are merged before facade dispatch.
      hostelReturn(k, w, h, x + 0.5 * w * Math.cos(yaw) > 81)
    } else peasHillHostel(k, face)
    return true
  },
} satisfies BuildingDetail
