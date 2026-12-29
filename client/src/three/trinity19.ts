import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import { foldedPane } from './blocks/collegeGlazing'
import { sashWindow } from './blocks/sashWindow'
import type { Kit } from './kit'
import { clothingRail } from './trinityCases'
import { toastFront } from './trinityToast'
import { windowGlass } from './wallPanel'

// 19 Trinity Street, east side. Magnus Manske, 27 August 2016, Commons
// 50916155. The later Tilman2007 view (199924475) shows the shop fittings.
const head = 4.22
const face = 0.118
const stock = 'mixedStock:#b4a9b5:#ad9e98:0.79'
const red = '#b15339'
const lip = '#cc7450'
const shadow = '#713e35'
const white = '#eeeae3'
const stone = 'honedStone:#b9aa94'
const lead = 'metal:#57545b'

// The first floor has six over nine lights. The upper row has six over six.
function windowBay(k: Kit, o: Opening, bay: number, lower: boolean) {
  const { x, w, sill, head, depth } = o
  const h = head - sill
  const y = (head + sill) / 2
  const z = -depth
  // The pale net covers the north window upstairs. Divide each pane
  // between the visible room and the cloth, sharing one reflective plane.
  const curtain = lower ? [0.19, 0.222, 0.143][bay] : [w, 0, 0.274][bay]
  const left = bay === 0 ? curtain : 0
  if (curtain < w) {
    const panes = lower ? ['#45424a', '#373537', '#3d3e42'] : ['#778086', '#66737f', '#808588']
    windowGlass(k, x + left - curtain / 2, y, z, w - curtain, h, 2 + bay, lower, 'glass:' + panes[bay])
  }
  if (curtain) {
    const start = bay === 0 ? x - w / 2 : x + w / 2 - curtain
    foldedPane(k, start, y, z, curtain, h, lower ? 'glass:#8a7772' : 'glass:#c4c9cb')
  }
  const inner = w - 0.15
  const rows = lower ? 5 : 4
  const step = (h - 0.146) / rows
  const meeting = sill + 0.073 + step * (rows - 2)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.038), y, z + 0.038, 0.076, h, 0.076, white)
    k.box(x, y + s * (h / 2 - 0.037), z + 0.039, inner, 0.074, 0.064, white)
    const bar = x + (s * inner) / 6
    k.box(bar, meeting - ((rows - 2) * step) / 2, z + 0.027, 0.026, (rows - 2) * step, 0.025, white)
    k.box(bar, meeting + step, z + 0.047, 0.026, 2 * step, 0.025, white)
  }
  for (let i = 1; i < rows; i++) {
    const v = sill + 0.073 + step * i
    if (i === rows - 2) {
      k.box(x, v, z + 0.045, inner, 0.064, 0.07, white)
      if (!lower && bay !== 0) panel(k, x, v - 0.054, z + 0.012, inner, 0.047, '#28252b')
    } else k.box(x, v, z + (i < rows - 2 ? 0.031 : 0.051), inner, 0.024, 0.026, white)
  }
  if (!lower) {
    k.box(x, sill - 0.067, 0.009, w + 0.192, 0.113, 0.218, '#ded4c4')
    k.box(x, sill - 0.012, 0.081, w + 0.224, 0.033, 0.135, white)
    k.box(x, sill - 0.138, 0.023, w + 0.141, 0.026, 0.11, '#63574b')
  }
}

// A narrow gauged head above each second-floor opening. The lower row
// has projecting red mouldings and a key that interrupts the string.
function dress(k: Kit, o: Opening, lower: boolean, middle: boolean) {
  const { x, w, sill, head } = o
  if (!lower) {
    const tints = [red, '#a84b34', '#bb593d', '#a95843']
    const at = (i: number, up: number): Point => [
      x + (i / 17 - 0.5) * (w + up * 0.293),
      head + up * 0.248,
      0.014,
    ]
    for (let i = 0; i < 17; i++)
      sheet(k, at(i, 0), at(i + 0.96, 0), at(i + 0.96, 1), at(i, 1), tints[i % 4], 0.73, 1)
    k.box(x, head + 0.012, 0.008, w + 0.015, 0.032, 0.071, shadow)
    return
  }
  const border = middle ? 0.201 : 0.141
  const h = head - sill
  for (const s of [-1, 1]) {
    const u = x + (s * (w + border)) / 2
    k.box(u, sill + h / 2, 0.028, border, h, 0.071, red)
    k.box(u - s * (border / 2 - 0.029), sill + h / 2, 0.077, 0.035, h, 0.041, lip)
    k.box(u + s * (border / 2 - 0.024), sill + h / 2, 0.069, 0.032, h, 0.024, shadow)
    if (middle) {
      for (const v of [sill + 0.063, head - 0.06]) k.box(u, v, 0.075, border + 0.043, 0.079, 0.101, red)
      k.box(u, head - 0.112, 0.094, border + 0.018, 0.022, 0.074, shadow)
    }
  }
  k.box(x, head + 0.109, 0.026, w + 2 * border, 0.222, 0.085, red)
  k.box(x, head + 0.026, 0.081, w + 2 * border + 0.031, 0.055, 0.055, lip)
  k.box(x, head + 0.063, 0.081, w + 2 * border, 0.021, 0.043, shadow)
  const foot = head - 0.031
  const footL: Point = [x - 0.108, foot, 0.118]
  const footR: Point = [x + 0.108, foot, 0.118]
  sheet(k, footL, footR, [x + 0.151, 7.081, 0.161], [x - 0.151, 7.081, 0.161], red)
  sheet(k, footR, footL, [x - 0.108, foot, 0], [x + 0.108, foot, 0], shadow)
  for (const s of [-1, 1]) {
    const a = x + s * 0.108
    const b = x + s * 0.151
    sheet(k, [a, foot, 0.118], [b, 7.081, 0.161], [b, 7.081, 0], [a, foot, 0], shadow)
  }
}

// Egg-and-dart friezes under the stone cornice and in the red band.
function frieze(k: Kit, x: number, y: number, width: number, z: number, high: boolean) {
  const n = Math.round(width / (high ? 0.233 : 0.158))
  const r = width / n
  const light = high ? '#b5a38a' : '#b35d40'
  const dark = high ? '#69594d' : '#71382d'
  k.box(x, y, z - 0.044, width, r * 0.706, 0.081, dark)
  for (let i = 0; i < n; i++) {
    const u = x + (i + 0.5 - n / 2) * r
    for (const s of [-1, 1]) {
      const a = u + s * r * 0.209
      stroke(k, u, y - 0.247 * r, a, y - 0.089 * r, z, 0.126 * r, light)
      stroke(k, a, y - 0.089 * r, u + s * r * 0.268, y + 0.253 * r, z, 0.132 * r, light)
    }
    if (i)
      k.tri(
        [u - 0.5 * r, y - 0.288 * r, z],
        [u - 0.384 * r, y + 0.261 * r, z],
        [u - 0.616 * r, y + 0.261 * r, z],
        light
      )
  }
}

function pediment(k: Kit) {
  const y = 7.122
  const run = 1.102
  const rise = 0.572
  k.tri([-run, y, 0.116], [run, y, 0.116], [0, y + rise, 0.116], shadow)
  k.tri([-0.676, y + 0.014, 0.119], [0.676, y + 0.014, 0.119], [0, y + 0.345, 0.119], '#8e5846')
  k.box(0, y - 0.024, 0.119, 2.093, 0.063, 0.177, red)
  const angle = Math.atan2(rise, run)
  for (const s of [-1, 1]) {
    const x = (s * run) / 2
    const v = y + rise / 2
    const length = Math.hypot(run, rise)
    k.box(x, v, 0.139, length, 0.113, 0.149, red, 0, 0, -s * angle)
    k.box(x, v + 0.07, 0.091, length + 0.031, 0.036, 0.327, lead, 0, 0, -s * angle)
    k.box(x * 0.91, v - 0.057, 0.16, length * 0.91, 0.033, 0.093, lip, 0, 0, -s * angle)
    for (let i = 1; i <= 7; i++) {
      const u = (s * i * run) / 9.5
      const h = y + rise * (1 - i / 9.5) - 0.137
      stroke(k, u - 0.023, h, u, h - 0.039, 0.127, 0.019, red)
      stroke(k, u, h - 0.039, u + 0.023, h, 0.127, 0.019, red)
    }
  }
}

function pilaster(k: Kit, x: number, crown: number) {
  const level = crown - 1.185
  const pitch = (level - head) / 17
  const shades = [red, '#ab503b', '#b76043', '#b4533a']
  for (let i = 0; i < 17; i++)
    k.box(x, head + (i + 0.5) * pitch, 0.067, 0.493, pitch - 0.034, 0.141, shades[i % 4])
  k.box(x, level, 0.083, 0.552, 0.091, 0.192, shadow)
  k.box(x, level + 0.184, 0.071, 0.629, 0.289, 0.175, stone)
  k.box(x, level + 0.477, 0.068, 0.506, 0.319, 0.185, '#c0ad8d')
  k.box(x, level + 0.355, 0.091, 0.667, 0.067, 0.231, stone)
  for (const side of [-1, 1]) {
    const u = x + side * 0.247
    k.cyl(u, level + 0.179, 0.186, 0.139, 0.139, 0.149, '#746155', 12, Math.PI / 2)
    const point = (i: number): [number, number] => {
      const angle = i * 0.702
      const r = 0.133 - 0.007 * i
      return [u + side * r * Math.sin(angle), level + 0.179 + r * Math.cos(angle)]
    }
    for (let i = 0; i < 16; i++) stroke(k, ...point(i), ...point(i + 1), 0.265, 0.028, '#c9b292')
  }
  k.box(x, level + 0.635, 0.11, 0.65, 0.091, 0.264, stone)
}

// The paired windows sit behind a hollow in the parapet. Carry the
// arched lead roof back into the existing slope, below the surveyed ridge.
function dormer(k: Kit) {
  const y = 1.554
  const rear = -2.062
  const span = 0.883
  for (const side of [-1, 1]) {
    const u = side * span
    k.box(side * 0.815, y / 2, -0.011, 0.14, y, 0.125, white)
    k.at(u, 0, 0, (side * Math.PI) / 2, () => panel(k, (-side * rear) / 2, y / 2, 0, -rear, y, 'slate:#605957'))
    k.box(u, y - 0.019, rear / 2, 0.131, 0.043, -rear, lead)
    const x = side * 0.39
    sashWindow(k, x, 0.859, -0.08, 0.724, 1.225, 2, white)
    for (const s of [-1, 1]) k.box(x, 0.859 + s * 0.283, -0.044 + s * 0.011, 0.64, 0.025, 0.021, white)
  }
  k.box(0, y / 2, 0, 0.094, y, 0.09, white)
  k.box(0, 0.118, -0.018, span * 2, 0.273, 0.146, '#c2bbb0')
  k.box(0, y - 0.047, -0.008, 1.861, 0.112, 0.19, white)
  k.box(0, y + 0.007, 0.02, 1.949, 0.058, 0.246, '#c2bcb7')
  k.box(0, y + 0.045, 0.052, 1.897, 0.047, 0.214, white)
  const point = (i: number, inset: number, z: number): Point => {
    const a = (Math.PI * i) / 18
    return [(0.949 - inset) * Math.cos(a), y + (0.642 - inset) * Math.sin(a), z]
  }
  for (let i = 0; i < 18; i++) {
    const j = i + 1
    k.tri([0, y, 0], point(i, 0.151, 0), point(j, 0.151, 0), white)
    sheet(k, point(i, 0, 0.139), point(i, 0, rear), point(j, 0, rear), point(j, 0, 0.139), lead)
    sheet(k, point(i, 0, 0.139), point(j, 0, 0.139), point(j, 0.03, 0.123), point(i, 0.03, 0.123), lead)
    sheet(
      k,
      point(i, 0.03, 0.123),
      point(j, 0.03, 0.123),
      point(j, 0.101, 0.092),
      point(i, 0.101, 0.092),
      white
    )
    sheet(k, point(i, 0.101, 0.092), point(j, 0.101, 0.092), point(j, 0.151, 0), point(i, 0.151, 0), '#c6bdb2')
    k.tri([0, y, rear], point(j, 0, rear), point(i, 0, rear), lead)
  }
  k.box(0, y / 2, rear, span * 2, y, 0.04, 'slate:#605957')
}

// Three low brick scallops share a continuous course below the dormers.
// Inner and outer skins follow the same curve, including the coping.
function parapet(k: Kit, x: number, width: number, crown: number) {
  const at = (i: number, delta: number, z: number): Point => {
    const t = i / 8 - 1
    return [x + (width * t) / 2, crown + 0.152 + 0.991 * (1 - Math.sqrt(1 - 0.946 * t * t)) + delta, z]
  }
  const base = (i: number, z: number): Point => [x + width * (i / 16 - 0.5), crown, z]
  for (let i = 0; i < 16; i++) {
    const j = i + 1
    sheet(k, base(i, 0), base(j, 0), at(j, 0, 0), at(i, 0, 0), stock)
    sheet(k, base(j, -0.184), base(i, -0.184), at(i, 0, -0.184), at(j, 0, -0.184), stock)
    sheet(k, at(i, 0, 0), at(j, 0, 0), at(j, 0.028, 0.051), at(i, 0.028, 0.051), '#71604d')
    sheet(k, at(i, 0.028, 0.051), at(j, 0.028, 0.051), at(j, 0.097, 0.051), at(i, 0.097, 0.051), stone)
    sheet(k, at(i, 0.097, 0.051), at(j, 0.097, 0.051), at(j, 0.097, -0.184), at(i, 0.097, -0.184), lead)
  }
}

function cornice(k: Kit, w: number, top: number) {
  const crown = top - 0.213
  frieze(k, 0, crown - 0.421, w - 0.26, 0.092, true)
  k.box(0, crown - 0.302, 0.043, w, 0.095, 0.194, '#857061')
  k.box(0, crown - 0.174, 0.069, w, 0.167, 0.25, stone)
  k.box(0, crown - 0.083, 0.082, w, 0.065, 0.291, '#84776a')
  k.box(0, crown - 0.027, 0.045, w, 0.053, 0.433, lead)
  const span = (w - 1.72) / 3
  for (const i of [-1, 0, 1]) {
    const x = i * span
    parapet(k, x, span, crown)
    k.at(x, top, -0.334, 0, () => dormer(k))
  }
  for (const side of [-1, 1]) {
    const edge = (side * w) / 2
    const x = edge - side * 0.603
    k.box(edge - side * 0.174, crown + 0.429, -0.093, 0.348, 0.86, 0.186, stock)
    k.box(x, crown + 0.439, -0.055, 0.518, 0.882, 0.281, 'mixedStock:#fc9873:#b9826b:0.8')
    k.box(x, crown + 0.88, -0.062, 0.584, 0.087, 0.347, '#786554')
    k.box(x, crown + 0.957, -0.062, 0.443, 0.092, 0.332, '#66584d')
    k.ball(x, crown + 1.078, -0.056, 0.226, 0.22, 0.226, 'honedStone:#655f57')
    k.box((side * span) / 2, crown + 0.974, -0.071, 0.231, 0.076, 0.272, stone)
  }
}

function upper(k: Kit, w: number, top: number) {
  const axes = [-0.259 * w, 0, 0.259 * w]
  const openings = [
    ...axes.map((x) => opening(x, 1.219, head + 0.029, 6.461, 0.101)),
    ...axes.map((x) => opening(x, 1.241, 7.991, 9.715, 0.101)),
  ]
  masonry(k, w, head, top - 0.213, stock, openings, '#ac7960')
  for (const [i, o] of openings.entries()) {
    windowBay(k, o, i % 3, i < 3)
    dress(k, o, i < 3, i === 1)
  }
  for (const s of [-1, 1]) {
    const u = (s * w) / 2
    k.at(u, 0, 0, (s * Math.PI) / 2, () =>
      panel(k, (s * face) / 2, (top + head) / 2, 0, face, top - head, stock)
    )
    pilaster(k, u - s * 0.621, top - 0.213)
  }
  frieze(k, 0, 6.951, w - 1.717, 0.093, false)
  k.box(0, 7.078, 0.047, w - 1.659, 0.139, 0.151, red)
  k.box(0, 7.149, 0.064, w - 1.648, 0.023, 0.144, lip)
  pediment(k)
  // The dark downpipe is on the short return at the south (No. 18) end.
  const pipe = w / 2 - 0.083
  const length = top - head - 0.635
  k.cyl(pipe, head + length / 2, 0.076, 0.044, 0.049, length, 'metal:#323038', 8)
  for (let i = 0; i < 4; i++) k.cyl(pipe, head + 0.327 + i * 1.857, 0.076, 0.061, 0.061, 0.072, lead, 8)
  k.box(pipe, head + length, 0.075, 0.162, 0.236, 0.158, 'metal:#323038')
  cornice(k, w, top)
}

export function trinity19(k: Kit, w: number, top: number) {
  toastFront(k, w, head)
  k.at(0, 0.187, 0, 0, () => clothingRail(k, 0.893, 0.143, ['#54493d', '#dacdb4', '#504e50', '#abad9a']))
  k.at(w / 2, 0, face, 0, () => upper(k, w, top))
}
