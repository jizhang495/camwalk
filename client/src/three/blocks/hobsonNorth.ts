import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { collegeGlazing, type Curtain } from './collegeGlazing'

// Smb1001, 9 October 2022. The small lights, grilles and dormer pairs all differ.
// https://commons.wikimedia.org/wiki/File:House_on_Hobson_Street,_Cambridge.jpg
export const northSlate = 'slate:#e8e6ee'
export const northDoor = 1.78
const face = 0.144
const gault = 'mixedStock:#c7d0cf:#ac9e8b:0.52'
const buff = 'stock:#fff3da:#d0bd9c:0.8'
const soot = 'stock:#8d948c:#8e8273:0.7'
const base = 'stock:#798395:#968e84:0.88'
const iron = 'enamel:#29292c'
const paint = '#fffefb'
const lead = 'metal:#b3b4b7'

type Point = [number, number, number]
type Light = Curtain | 'vent' | 'door' | 'square'
type Opening = [x: number, sill: number, width: number, height: number, glass: Light]

// Leave the outer leaf open at the sashes. Keep the bed joints continuous
// past the jambs, with the blue-black foot course broken at the threshold.
function brickwork(k: Kit, a: number, b: number, bottom: number, top: number) {
  const plinth = 5 / 13
  if (bottom < plinth) {
    panel(k, (a + b) / 2, (plinth + bottom) / 2, face, b - a, plinth - bottom, base)
    bottom = plinth
  }
  if (top > bottom) panel(k, (a + b) / 2, (bottom + top) / 2, face, b - a, top - bottom, gault)
}

// Radial bricks over a shallow painted soffit. The small gaps show the
// pale lime bed. The face narrows towards the spring at each jamb.
function head(k: Kit, x: number, y: number, w: number) {
  const n = 2 * Math.round(w / 0.154) + 1
  const p = (t: number, h: number, z: number): Point => [
    x + t * (w / 2 + h * 0.27),
    y + h + 0.092 * (1 - t * t),
    z,
  ]
  for (let i = 0; i < n; i++) {
    const u = (2 * i) / n - 1,
      v = (2 * (i + 1)) / n - 1
    const a = p(u, 0, 0.154),
      b = p(v, 0, 0.154),
      c = p(v, 0.204, 0.154),
      d = p(u, 0.204, 0.154)
    k.tri([x, y, 0.154], b, a, '#dad7cb')
    k.tri(a, b, c, '#af9e85')
    k.tri(a, c, d, '#af9e85')
    // A narrow dark joint where the arch meets the painted recess.
    const l = p(u, -0.031, 0.166),
      r = p(v, -0.031, 0.166)
    k.tri(l, r, b, '#3d3933')
    k.tri(l, b, a, '#3d3933')
    const inset = u + 0.019 / w,
      tint = ['#716b64', '#857a69', '#68625d', '#787269'][i % 4]
    const e = p(inset, 0.004, 0.162),
      f = p(v, 0.004, 0.162),
      g = p(v, 0.194, 0.162),
      h = p(inset, 0.194, 0.162)
    k.tri(e, f, g, tint)
    k.tri(e, g, h, tint)
  }
}

function grille(k: Kit, x: number, sill: number, w: number, h: number) {
  // The taller left window has a half-height guard. On the right, cast
  // scrolls spring off the high rail between alternate uprights.
  const left = x < 0,
    small = w < 0.8
  const count = left ? 10 : small ? 3 : 7
  const rail = sill + h * (left ? 0.51 : small ? 0.62 : 0.73)
  const top = left ? rail : sill + h - 0.052
  for (let j = 0; j < count; j++) {
    const u = x + (j - (count - 1) / 2) * (w / (count + 1))
    k.box(u, (top + sill) / 2, 0.119, 0.023, top - sill, 0.027, paint)
    if (left || small || !(j % 2)) continue
    for (const s of [-1, 1]) {
      const point = (i: number, r: number): Point => {
        const a = (i * Math.PI) / 5
        const radius = 0.105 - i * 0.009 + r
        return [u + s * (0.093 - radius * Math.cos(a)), rail + 0.193 - radius * Math.sin(a), 0.13]
      }
      for (let i = 0; i < 9; i++) {
        k.tri(point(i, 0), point(i + 1, 0), point(i + 1, 0.018), paint)
        k.tri(point(i, 0), point(i + 1, 0.018), point(i, 0.018), paint)
      }
    }
  }
  k.box(x, rail, 0.124, w, 0.031, 0.038, paint)
  if (left) k.box(x, sill + 0.058, 0.124, w, 0.032, 0.041, '#b6a694')
}

function opening(k: Kit, [x, sill, w, h, glass]: Opening) {
  const top = sill + h,
    y = sill + h / 2
  for (const s of [-1, 1]) k.box(x + (s * w) / 2, y, 0.081, 0.032, h, 0.148, paint)
  k.box(x, top - 0.012, 0.085, w, 0.027, 0.145, '#dad9cf')
  if (w > 0.9) head(k, x, top, w)
  if (glass === 'door') return
  panel(k, x, y, 0.015, w, h, paint)
  k.box(x, sill - 0.034, 0.115, w + 0.126, 0.089, 0.221, paint)
  if (w > 0.9) panel(k, x, sill - 0.098, 0.156, w + 0.11, 0.042, '#51483d')
  if (glass === 'vent' || glass === 'square') {
    const vent = glass === 'vent'
    panel(k, x, y, 0.039, w - 0.114, h - 0.114, vent ? '#dcd7bb' : 'glass:#c39d66')
    if (vent) {
      for (let i = -1; i <= 1; i++) panel(k, x, y + i * 0.062, 0.052, w - 0.114, 0.016, '#a39e89')
      panel(k, x, y, 0.061, 0.032, h - 0.098, paint)
    } else k.box(x, top, 0.119, w + 0.094, 0.05, 0.16, paint)
    return
  }
  const iw = w - 0.111,
    ih = h - 0.118
  const cols = w < 0.8 ? 1 : w > 1.4 ? 5 : 3
  if (glass === 'drawn') {
    windowGlass(k, x, y, 0.043, iw, ih, 0, false, 'glass:#f1f8e9')
  } else {
    const seed = x < -3 ? 3 : Math.round(x * 10)
    collegeGlazing(k, x, y, 0.043, iw, ih, { style: 'sash', seed, curtain: glass })
  }
  for (let i = 1; i < cols; i++) {
    k.box(x + (i / cols - 0.5) * iw, y, 0.056, 0.033, ih, 0.026, paint)
  }
  if (cols > 1) {
    for (const s of [-1, 1]) k.box(x, y + (s * ih) / 4, 0.065, iw, 0.032, 0.027, paint)
  }
  k.box(x, y, 0.069, w - 0.04, 0.061, 0.037, paint)
  if (sill < 2) grille(k, x, sill, w, h)
}

function dormer(k: Kit, x: number, i: number) {
  const w = 1.096,
    y = 7.573
  // The pale sheet cheeks and apron turn over a dark slate roof.
  k.box(x, y, -0.86, w + 0.077, 1.126, 1.377, '#d7d8d7')
  k.box(x, y + 0.581, -0.751, w + 0.137, 0.059, 1.405, lead)
  k.box(x, y + 0.631, -0.751, w + 0.161, 0.041, 1.423, '#545459')
  k.box(x, y - 0.607, -0.19, w + 0.167, 0.139, 0.241, lead, -0.45)
  k.box(x, y, -0.142, w, 1.111, 0.089, paint)
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 4
    const width = w / 2 - 0.115
    if (i === 0 || (i === 2 && s < 0)) {
      windowGlass(k, u, y, -0.071, width, 0.914, 0, false, i ? 'glass:#a5b7b9' : 'glass:#f4fffa')
    } else {
      collegeGlazing(k, u, y, -0.071, width, 0.914, {
        style: 'sash',
        curtain: i === 3 && s < 0 ? 'parted' : 'drawn',
        seed: 2,
      })
    }
    panel(k, u, y + 0.38, -0.06, width, 0.021, '#96958c')
    k.box(x + s * (w / 2 - 0.02), y, -0.075, 0.055, 1.104, 0.071, paint)
  }
  k.box(x, y, -0.064, 0.069, 1.09, 0.092, paint)
  k.box(x, y + 0.506, -0.062, w, 0.087, 0.062, paint)
  k.box(x, y - 0.539, -0.089, w + 0.087, 0.065, 0.139, paint)
}

export function northFront(k: Kit, w: number, eave: number) {
  const row = (bottom: number, top: number, openings: Opening[]) => {
    let left = -w / 2
    for (const bay of openings) {
      const [x, sill, width, height] = bay
      const a = x - width / 2,
        b = x + width / 2
      brickwork(k, left, a, bottom, top)
      if (sill > bottom) brickwork(k, a, b, bottom, sill)
      brickwork(k, a, b, sill + height, top)
      opening(k, bay)
      left = b
    }
    brickwork(k, left, w / 2, bottom, top)
  }
  row(-0.09, 3.7, [
    [-3.251, 0.91, 1.479, 2.048, 'parted'],
    [-0.696, 2.505, 0.56, 0.426, 'vent'],
    [0.676, 1.5, 0.577, 1.172, 'drawn'],
    [northDoor, -0.09, 1.008, 2.445, 'door'],
    [3.817, 0.801, 1.333, 1.873, 'open'],
  ])
  row(3.7, eave, [
    [-3.497, 4.222, 1.043, 1.562, 'drawn'],
    [-1.298, 4.218, 1.038, 1.566, 'parted'],
    [0.734, 4.721, 0.461, 0.424, 'square'],
    [2.064, 4.191, 1.03, 1.474, 'parted'],
    [3.968, 4.192, 1.029, 1.587, 'open'],
  ])
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.009), eave / 2, 0.058, 0.03, eave, 0.152, gault)
  for (const [i, x] of [-3.497, -1.298, 2.064, 3.968].entries()) dormer(k, x, i)

  // The buff patches stop at the dark plinth. The repairs straddle
  // individual courses on either side of the cellar hatch.
  for (const [x, first, widths, finish] of [
    [-4.784, 5, [1.15, 1.31, 1.16, 0.97, 0.59], buff],
    [-1.535, 9, [0.88, 1.48, 1.16, 0.79, 0.56, 0.37, 0.48, 0.21], buff],
    [0.167, 8, [0.52, 0.73, 0.35], buff],
    [0.028, 14, [0.15, 0.29, 0.23, 0.37, 0.31, 0.28, 0.32, 0.23, 0.29, 0.2, 0.27, 0.26], soot],
    [0.45, 41, [0.47, 0.69, 0.89], soot],
  ] as const) {
    for (const [i, width] of widths.entries()) {
      panel(k, x + (i % 2) * 0.08, (first + i * 2 + 1) / 13, 0.153, width, 2 / 13, finish)
    }
  }
  panel(k, -3.25, 0.36, 0.162, 1.463, 0.568, '#463734')
  k.box(-3.25, 0.648, 0.166, 1.484, 0.036, 0.058, '#7d6d62')

  for (const x of [-4.494, -0.126]) {
    const u = (i: number) => x + 0.088 * Math.sin(((i - 3) * Math.PI) / 3)
    for (let j = 0; j < 6; j++)
      k.rod(u(j), 6.034 + j * 0.062, 0.181, u(j + 1), 6.034 + (j + 1) * 0.062, 0.181, 0.022, iron, 6)
  }
  k.cyl(-2.058, 6.171, 0.178, 0.119, 0.119, 0.054, iron, 12, Math.PI / 2)
  k.cyl(-2.058, 6.171, 0.209, 0.058, 0.058, 0.044, 'metal:#545254', 8, Math.PI / 2)
  panel(k, 0, 6.43, 0.154, w, 0.205, soot)
  for (let j = 0; j < 36; j++) k.box(w * ((j + 0.5) / 36 - 0.5), 6.451, 0.184, 0.151, 0.138, 0.127, buff)
  k.box(0, 6.364, 0.169, w, 0.047, 0.081, gault)
  k.box(0, 6.55, 0.193, w, 0.105, 0.132, gault)
  k.box(0, eave - 0.01, 0.147, w + 0.117, 0.095, 0.326, iron)
  k.box(0, eave + 0.052, 0.156, w + 0.127, 0.035, 0.344, lead)
  k.rod(0.094, 3.433, 0.235, 1.032, 3.433, 0.235, 0.056, iron)
  k.rod(0.094, eave, 0.235, 0.094, 8.63, -0.873, 0.055, lead)
  for (const x of [0.213, 0.913]) k.rod(x, 3.433, 0.235, x + 0.07, 3.433, 0.235, 0.074, iron)
}
