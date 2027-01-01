import { lights, stack } from '../../blocks/grantchesterCottages'
import { rigid, type Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import { gauged } from '../bridgeLaneParts'
import type { Place } from '../placePainters'
import { glazed, pitched, sheet } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { jubilee, jubileeYaw, pair, pairYaw, yard } from './plans/fenJubilee'

// Nos. 26–32, Fen Ditton High Street. The red band and the date stone run
// across four narrow fronts. Immediately west are two cottages
// in plainer stock brick with pantiles and segmental window heads.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=11
const band = 'stock:#c47669'
const red = 'stock:#c27c6a'
const key = 'stone:#e4dac3'
const gault = 'mixedStock:#e6e1cf:#cbc5b5:0.193'
const porcelain = '#ede9df'
const iron = 'metal:#332e2a'
const slate = 'slate:#626360'

function casement(k: Kit, x: number, lower: boolean) {
  const sill = lower ? 0.798 : 3.522
  const head = lower ? 2.311 : 4.766
  const w = lower ? 1.558 : 1.371
  const h = head - sill,
    y = (head + sill) / 2
  k.box(x, y, 0.019, w + 0.085, h + 0.066, 0.069, '#696356')
  const n = lower ? 3 : 2
  // The lower lights share a pair of pale stone mullions. The glazing
  // bars stop at the heavier rail under the fanlights.
  for (let i = 0; i < n; i++) {
    const u = x + w * ((i + 0.5) / n - 0.5)
    const pane = w / n - 0.043
    windowGlass(k, u, y, 0.057, pane, h, Math.round(u * 13))
    for (let j = 1; j <= (lower ? 3 : 2); j++) {
      const rail = lower && j === 3
      panel(k, u, sill + (h * j) / (lower ? 4 : 3), 0.076, pane, rail ? 0.052 : 0.025, porcelain)
    }
    panel(k, u, y, 0.074, 0.023, h, porcelain)
    if (i) k.box(u - w / (2 * n), y, 0.082, lower ? 0.091 : 0.064, h + 0.041, 0.079, lower ? key : porcelain)
  }
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y, 0.077, 0.055, h + 0.066, 0.063, porcelain)
    k.box(x, y + (s * h) / 2, 0.079, w, 0.061, 0.061, porcelain)
  }
  k.box(x, sill - 0.066, 0.062, w + 0.191, 0.086, 0.209, key)
  if (!lower) {
    k.box(x, head + 0.146, 0.042, w + 0.263, 0.208, 0.114, key)
    return
  }
  k.at(0, 0, 0.011, 0, () => gauged(k, { x, sill, w: w + 0.119, h: h + 0.042 }, red, 0.295))
  // The keystone is wider at its top.
  sheet(
    k,
    [
      [x - 0.078, head + 0.044, 0.047],
      [x + 0.078, head + 0.044, 0.047],
      [x + 0.144, head + 0.345, 0.047],
      [x - 0.144, head + 0.345, 0.047],
    ],
    key
  )
}

function entry(k: Kit, x: number, colour: string, older: boolean) {
  const h = 2.079
  k.box(x, h / 2 + 0.09, 0.029, 1.013, h + 0.086, 0.09, porcelain)
  k.box(x, h / 2 + 0.074, 0.067, 0.842, h, 0.058, colour)
  for (const s of [-1, 1]) {
    const u = x + s * 0.196
    for (const [y, span] of [
      [0.577, 0.694],
      [1.54, 0.895],
    ]) {
      panel(k, u, y, 0.102, 0.331, span, '#47443d')
      panel(k, u, y, 0.107, 0.298, span - 0.043, colour)
    }
  }
  k.cyl(x - 0.294, 1.017, 0.153, 0.036, 0.036, 0.067, 'metal:#a58d6e', 8, Math.PI / 2)
  k.box(x, 1.074, 0.128, 0.236, 0.038, 0.049, 'metal:#a68f70')
  k.box(x, -0.029, 0.086, 1.128, 0.192, 0.236, 'stone:#a49a86')
  gauged(k, { x, sill: 0.068, w: 1.011, h: h + 0.153, arch: 0.072 }, older ? gault : red, 0.183)
}

function plaque(k: Kit) {
  k.box(8.234, 4.015, 0.018, 0.913, 0.599, 0.074, red)
  k.box(8.234, 4.015, 0.051, 0.472, 0.398, 0.046, key)
  for (const d of [-1, 1]) k.box(8.234 + d * 0.288, 4.019, 0.049, 0.178, 0.209, 0.043, key)
  k.sign(8.234, 4.012, 0.078, 0.424, 0.117, '1887', '#cfbea1', '#7e6750', 0, {
    border: false,
    height: 0.784,
    font: 'Georgia, serif',
    pixelsPerMetre: 625,
  })
}

// On the road-facing side the ridge is close to the eaves. At the
// back the lower pitch carries the roof further over the kitchen.
function back(k: Kit, left: number, right: number, older: boolean, brick: string) {
  const high = older ? 5.087 : 4.591
  const low = older ? 2.382 : 2.846
  const start = older ? -4.173 : -6.592
  const end = older ? -7.76 : -7.742
  const x = (left + right) / 2
  k.box(x, low / 2 - 0.164, (start + end) / 2, right - left, low + 0.328, start - end, brick)
  for (const side of [left, right]) k.tri([side, low, start], [side, low, end], [side, high, start], brick)
  const finish = older ? 'pantile:#946249' : slate
  sheet(
    k,
    [
      [right, low - 0.066, end - 0.129],
      [left, low - 0.066, end - 0.129],
      [left, high, start],
      [right, high, start],
    ],
    finish
  )
  k.box(x, low - 0.103, end - 0.116, right - left, 0.08, 0.117, iron)
}

function jubileeFront(k: Kit, index: number) {
  const left = index * 4.1195,
    right = left + 4.1195,
    x = (left + right) / 2
  const gable = index === 0 || index === 3
  const side = index % 2 ? -1 : 1
  const door = x - 1.285 * side
  const pane = x + 0.53 * side
  const shade = ['#404c45', '#343a40', '#a0a48b', '#286080'][index]
  k.box(x, 2.514, -3.296, 4.1195, 5.943, 6.592, gault)
  back(k, left, right, false, gault)
  k.box(x, 3.246, 0.014, 4.1195, 0.206, 0.055, band)
  for (let j = 0; j < 15; j++) k.box(left + (j + 0.5) * 0.274633, 3.245, 0.044, 0.124, 0.097, 0.037, key)
  k.box(x, 5.301, 0.113, 4.1195, 0.101, 0.137, iron)
  entry(k, door, shade, false)
  casement(k, pane, true)
  casement(k, pane, false)
  if (index === 1) plaque(k)
  if (gable) downpipe(k, index === 0 ? 0.112 : 16.334, 0.103, 5.268, iron)
  k.at(0, 0, -7.742, Math.PI, () => {
    glazed(k, -pane, 0.939, 1.495, 1.228, { transom: 0.633 })
    entry(k, -door, '#5f6057', true)
  })
  // Keep the ridge continuous but give each house its own roof for
  // the individual building view.
  k.at(x, 0, -3.296, 0, () =>
    pitched(k, {
      w: (right - left) / 2,
      d: 3.296,
      eaves: 5.485,
      ridge: 8.906,
      wall: gault,
      finish: slate,
      over: 0.129,
      verge: 0,
      trim: '#64584d',
    })
  )
  if (index % 2 === 0) stack(k, right, -3.296, 9.752, 2, gault)
}

function pantiled(k: Kit, west: boolean) {
  const left = west ? 0 : 4.704,
    right = west ? 4.704 : 10.478
  const x = (left + right) / 2,
    w = right - left
  const face = west ? 'stock:#c6b18e' : 'stock:#dcc5a5'
  const door = west ? 0.844 : 9.563,
    pane = west ? 2.946 : 6.773
  k.box(x, 2.393, -2.0865, w, 5.596, 4.173, face)
  back(k, left, right, true, face)
  k.box(x, 4.971, 0.119, w, 0.091, 0.136, iron)
  downpipe(k, west ? 0.126 : 10.311, 0.112, 4.912, iron)
  entry(k, door, west ? '#39484a' : '#826651', true)
  for (const top of [2.142, 4.416]) {
    lights(k, pane, top, 1.332, 1.181)
    gauged(k, { x: pane, sill: top - 1.181, w: 1.387, h: 1.264, arch: 0.079 }, gault, 0.156)
  }
  k.at(0, 0, -7.76, Math.PI, () => {
    glazed(k, -pane, 0.92, 1.408, 1.216, { transom: 0.675 })
    entry(k, -door, '#615e58', true)
  })
  k.at(x, 0, -2.0865, 0, () =>
    pitched(k, {
      w: w / 2,
      d: 2.0865,
      eaves: 5.191,
      ridge: 7.816,
      wall: face,
      finish: 'pantile:#9a6745',
      over: 0.139,
      verge: 0,
      trim: '#63584e',
    })
  )
  if (west) stack(k, right, -2.0865, 8.564, 2, gault)
}

function jubileeHouse(index: number) {
  return (k: Kit) =>
    rigid(k, 6.466, () => k.at(jubilee[0], 0, jubilee[1], jubileeYaw, () => jubileeFront(k, index)))
}
function cottages(west: boolean) {
  return (k: Kit) => rigid(k, 6.218, () => k.at(pair[0], 0, pair[1], pairYaw, () => pantiled(k, west)))
}
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w211724230: jubileeHouse(3),
    w677150660: jubileeHouse(2),
    w677150659: jubileeHouse(1),
    w677150658: jubileeHouse(0),
    w677150661: cottages(false),
    w677150662: cottages(true),
  },
} satisfies Place
