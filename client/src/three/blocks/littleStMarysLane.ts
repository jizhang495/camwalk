import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// North side, from the old Emmanuel church towards the mill. Keep the
// footprints separate. Dormers, doorcases and eaves often come in pairs.
// https://www.greatercambridgeplanning.org/media/0dqpyc4b/little-st-mary-s-lane.pdf
// https://historicengland.org.uk/listing/the-list/list-entry/1331870
export const trim = '#f1eee3'
export const iron = 'enamel:#27282b'
export const tile = 'slate:#b58b71'
export const chalk = 'plaster:#f4efe4'
export const lime = 'paintedStock:#eee9de'
type Point = [number, number, number]
type Corner = number | Vec2
type Range = [number, number, Corner, Corner] // front L, R, then rear L, R
type Mansard = boolean | { fraction: number; height: number; lowerPitch?: typeof pitch }

export function face(k: Kit, a: Vec2, b: Vec2, draw: (w: number) => void) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => draw(Math.hypot(dx, dz)))
}

const span = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])

// UVs follow the actual length of each rake, including where one end is
// cut back. The main range can stop short of a wash-house or back wing.
function pitch(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  const w = span(a, b),
    l = span(a, c),
    r = span(b, d),
    t = span(c, d)
  k.tri(a, b, d, tint, [
    [0, 0],
    [w, 0],
    [t, r],
  ])
  k.tri(a, d, c, tint, [
    [0, 0],
    [t, r],
    [0, l],
  ])
}

export function rangeRoof(
  k: Kit,
  points: Vec2[],
  corners: [Corner, Corner, Corner, Corner],
  h: number,
  rise: number,
  cover: string,
  end: string,
  mansard: Mansard = false
) {
  const [a, b, c, d] = corners.map((p) => (typeof p === 'number' ? points[p] : p))
  const along = (u: Vec2, v: Vec2, t: number, y: number): Point => [
    u[0] + t * (v[0] - u[0]),
    h + y,
    u[1] + t * (v[1] - u[1]),
  ]
  const left = along(a, c, 0.5, rise),
    right = along(b, d, 0.5, rise)
  const frontL = along(a, c, 0, 0),
    frontR = along(b, d, 0, 0)
  const rearL = along(a, c, 1, 0),
    rearR = along(b, d, 1, 0)
  const gable = (u: Point, v: Point, peak: Point) => {
    k.tri(u, peak, v, end, [
      [0, 0],
      [span(u, v) / 2, rise],
      [span(u, v), 0],
    ])
  }
  gable(frontL, rearL, left)
  gable(rearR, frontR, right)
  if (mansard) {
    const { fraction, height } = mansard === true ? { fraction: 0.29, height: 2.45 } : mansard
    const elbowL = along(a, c, fraction, height),
      elbowR = along(b, d, fraction, height)
    const lowerPitch = mansard === true ? pitch : (mansard.lowerPitch ?? pitch)
    lowerPitch(k, frontL, frontR, elbowL, elbowR, cover)
    pitch(k, elbowL, elbowR, left, right, cover)
    k.tri(frontL, elbowL, left, end, [
      [0, 0],
      [span(frontL, rearL) * fraction, height],
      [span(frontL, rearL) / 2, rise],
    ])
    k.tri(frontR, right, elbowR, end, [
      [0, 0],
      [span(frontR, rearR) / 2, rise],
      [span(frontR, rearR) * fraction, height],
    ])
  } else pitch(k, frontL, frontR, left, right, cover)
  pitch(k, rearR, rearL, right, left, cover)
  k.rod(...left, ...right, 0.064, cover, 7)
}

type Cottage = Pick<BuildingDetail, 'id' | 'name' | 'view'> & {
  corners: Range
  wall: string
  roof: string
  rise: number
  eaves: number
  pavement: number
  mansard?: Mansard
  backs: [number, number, number][]
  backBrick?: string
  backLights?: 2 | 3
  front: (k: Kit, w: number, h: number) => void
  sides?: (k: Kit, points: Vec2[], h: number) => void
}

// Keep the default sealed walls and foundations. Suppress openings on
// party walls. The floor of each front room follows the lane, higher
// than the rear yards by as much as a third of a metre on this terrace.
export function cottage(site: Cottage): BuildingDetail {
  const { id, name, view, wall, roof, eaves, corners, pavement } = site
  return {
    id,
    name,
    view,
    wall,
    roof,
    eaves,
    roofRise: 0,
    facade: () => true,
    extra(k, { points }: Feature, h) {
      rangeRoof(k, points, corners, h, site.rise, roof, wall, site.mansard)
      face(k, points[corners[0]], points[corners[1]], (w) => {
        k.at(0, pavement, 0, 0, () => site.front(k, w, h - pavement))
      })
      site.sides?.(k, points, h)
      for (const [index, [a, b, count]] of site.backs.entries())
        face(k, points[a], points[b], (w) => {
          const levels = h > 7 ? 3 : 2
          if (site.backBrick) lower(k, w, h / levels, site.backBrick)
          k.box(0, h - 0.045, 0.046, w, 0.1, 0.125, iron)
          if (!index && w > 1.74) pipe(k, -w / 2 + 0.091, h)
          for (let i = 0; i < count; i++) {
            const x = w * ((i + 0.5) / count - 0.5),
              width = Math.min(1.15, (w / count) * 0.47)
            for (let j = 0; j < levels; j++) {
              const y = ((j + 0.54) * h) / levels
              plainSash(k, x, y, 0, width, j === 2 ? 1.04 : 1.34)
              const lights = site.backLights ?? 1
              for (let bar = 1; bar < lights; bar++) {
                const u = x + (bar / lights - 0.5) * (width - 0.082)
                k.box(u, y, 0.056, 0.029, j === 2 ? 0.943 : 1.25, 0.021, trim)
              }
              if (!j && site.backBrick) k.box(x, y + 0.735, 0.057, width + 0.125, 0.128, 0.136, 'stone:#cdc2ab')
              k.box(x, y - (j === 2 ? 0.55 : 0.7), 0.057, width + 0.105, 0.075, 0.16, 'stone:#cfc7b7')
            }
          }
        })
    },
  }
}

export function lower(k: Kit, w: number, top: number, tint: string) {
  k.box(0, (top - 0.17) / 2, 0.004, w, top + 0.17, 0.038, tint)
}

export function gutter(k: Kit, w: number, h: number, tint = iron, fascia = '#afa494') {
  k.box(0, h - 0.119, 0.056, w, 0.168, 0.133, fascia)
  k.box(0, h - 0.032, 0.14, w, 0.115, 0.133, tint)
}

export function pipe(k: Kit, x: number, h: number, tint = iron) {
  k.cyl(x, (h - 0.12) / 2, 0.108, 0.043, 0.043, h + 0.12, tint, 7)
  k.cyl(x, h - 0.146, 0.108, 0.094, 0.055, 0.215, tint, 7)
  for (let y = 0.32; y < h - 0.33; y += 2.27) k.cyl(x, y, 0.108, 0.062, 0.062, 0.056, tint, 7)
}

export function stack(
  k: Kit,
  x: number,
  h: number,
  z: number,
  rise: number,
  pots: number,
  brick = 'stock:#c3ad89'
) {
  const w = 0.23 + pots * 0.294
  k.box(x, h + rise / 2, z, w, rise, 0.64, brick)
  k.box(x, h + rise - 0.125, z, w + 0.12, 0.161, 0.751, 'stock:#ac9571')
  for (let i = 0; i < pots; i++) {
    const u = x + (i - (pots - 1) / 2) * 0.294
    k.cyl(u, h + rise + 0.185, z, 0.105, 0.137, 0.43, '#ae674b', 8)
    k.cyl(u, h + rise + 0.383, z, 0.125, 0.125, 0.064, '#c6815f', 8)
    k.cyl(u, h + rise + 0.42, z, 0.085, 0.085, 0.018, '#40322c', 8)
  }
}

// Casement grids and the unusually wide sashes at Nos. 1, 3 and 4.
export function casement(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  paint = trim
) {
  k.box(x, y, 0.037, w + 0.062, h + 0.06, 0.078, '#72675b')
  k.box(x, y, 0.071, w, h, 0.068, paint)
  panel(k, x, y, 0.11, w - 0.107, h - 0.11, 'glass:#424f59')
  for (let i = 1; i < cols; i++) {
    const mullion = i * 2 === cols
    k.box(x + (i / cols - 0.5) * (w - 0.1), y, 0.123, mullion ? 0.058 : 0.022, h - 0.09, 0.033, paint)
  }
  for (let i = 1; i < rows; i++) {
    const rail = i * 2 === rows
    k.box(x, y + (i / rows - 0.5) * (h - 0.1), 0.126, w - 0.09, rail ? 0.054 : 0.022, 0.034, paint)
  }
}

export function sash(k: Kit, x: number, y: number, w: number, h: number, n: 1 | 2 | 3 | 4 | 5, paint = trim) {
  if (n === 4 || n === 5) casement(k, x, y, w, h, n, 4, paint)
  else {
    k.box(x, y, 0.033, w + 0.083, h + 0.087, 0.077, '#6d6257')
    sashWindow(k, x, y, 0.064, w, h, n, paint)
  }
  k.box(x, y - h / 2 - 0.046, 0.079, w + 0.173, 0.095, 0.195, 'stone:#e6e0d3', 0.09)
}

// Headers over shallow arched openings. The mortar bed follows the same
// curve, with a small taper to each individually cut brick.
export function arch(k: Kit, x: number, y: number, w: number, brick: string, camber = 0.073) {
  const p = (t: number, r: number, z: number): Point => [
    x + t * (w / 2 + (camber ? 0.07 : 0.15) * r),
    y + camber * (1 - t * t) + 0.17 * r,
    z,
  ]
  const a = p(-1, 0, 0.039),
    b = p(1, 0, 0.039),
    c = p(-1, 1, 0.039),
    d = p(1, 1, 0.039)
  k.tri(a, b, d, '#a49780')
  k.tri(a, d, c, '#a49780')
  for (let i = 0; i < 11; i++) {
    const l = (2 * i - 11) / 11 + 0.006,
      r = (2 * i - 9) / 11 - 0.006
    const low = p(l, 0, 0.052),
      high = p(r, 1, 0.052)
    k.tri(low, p(r, 0, 0.052), high, brick)
    k.tri(low, high, p(l, 1, 0.052), brick)
  }
}

export function door(k: Kit, x: number, w: number, step: number, tint: string, glass = false, paint = trim) {
  const half = w / 2
  k.box(x, step / 2 - 0.08, 0.098, w + 0.248, step + 0.16, 0.276, 'stone:#ad9f8a')
  k.box(x, step + 1.042, 0.057, w + 0.161, 2.125, 0.135, paint)
  k.box(x, step + 1.015, 0.104, w + 0.049, 2.064, 0.068, '#403a38')
  k.box(x, step + 1.014, 0.139, w, 2.023, 0.025, tint)
  for (const s of [-1, 1]) {
    for (const level of [0, 1]) {
      const u = x + w * 0.226 * s,
        y = step + (level ? 1.514 : 0.493)
      k.box(u, y, 0.157, w * 0.37, 0.803, 0.022, tint)
      panel(k, u, y, 0.172, w * 0.305, 0.739, level && glass ? 'glass:#394349' : tint.slice(-7))
    }
  }
  k.box(x, step + 0.988, 0.169, 0.235, 0.068, 0.039, 'metal:#bd985d')
  k.box(x, step + 1, 0.191, 0.195, 0.013, 0.012, '#433831')
  k.ball(x - half + 0.079, step + 0.93, 0.183, 0.034, 0.034, 0.039, 'metal:#bd985d')
}

export function lantern(k: Kit, x: number, y: number) {
  k.box(x, y, 0.069, 0.106, 0.242, 0.113, iron)
  k.cyl(x, y, 0.159, 0.105, 0.064, 0.204, 'glass:#c7b99a', 4, 0, Math.PI / 4)
  k.cyl(x, y + 0.143, 0.159, 0.024, 0.134, 0.087, iron, 4, 0, Math.PI / 4)
  k.cyl(x, y - 0.131, 0.159, 0.082, 0.041, 0.071, iron, 4, 0, Math.PI / 4)
}

export function grille(k: Kit, x: number, w: number, h: number) {
  k.box(x, h / 2, 0.034, w + 0.097, h + 0.125, 0.092, '#c1bbab')
  k.box(x, h / 2, 0.078, w, h + 0.035, 0.042, '#26282a')
  for (let i = 1; i < w / 0.144; i++) k.box(x - w / 2 + i * 0.144, h / 2, 0.112, 0.016, h, 0.025, iron)
  k.box(x, h / 2, 0.123, w, 0.027, 0.017, iron)
}

export function jetty(k: Kit, w: number, h: number, base: number, depth: number) {
  k.box(0, (h + base) / 2, depth / 2 - 0.018, w, h - base, depth + 0.036, chalk)
  k.box(0, base - 0.057, depth / 2 - 0.012, w, 0.13, depth + 0.032, '#e3dece')
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.245), base - 0.132, depth * 0.388, 0.126, 0.134, depth * 0.735, trim)
    k.rod(
      s * (w / 2 - 0.245),
      base - 0.339,
      0.048,
      s * (w / 2 - 0.245),
      base - 0.119,
      depth * 0.798,
      0.049,
      trim,
      5
    )
  }
}

// The opposing doors of 2 and 3 share a flat hood. The panelled pilasters
// continue below the raised thresholds as short stone blocks.
export function doorcase(k: Kit, x: number, leaf: string) {
  door(k, x, 0.846, 0.152, leaf)
  for (const s of [-1, 1]) {
    const u = x + s * 0.539
    k.box(u, 1.133, 0.103, 0.127, 2.339, 0.145, trim)
    panel(k, u, 1.22, 0.183, 0.064, 1.843, '#d4cdbc')
    k.box(u, 0.12, 0.126, 0.158, 0.307, 0.193, 'stone:#e3dac7')
    k.box(u, 2.176, 0.128, 0.181, 0.088, 0.208, trim)
    k.box(u, 2.277, 0.131, 0.222, 0.081, 0.229, trim)
  }
  k.box(x, 2.382, 0.122, 1.292, 0.163, 0.214, trim)
  k.box(x, 2.49, 0.117, 1.355, 0.074, 0.373, 'metal:#928b7d', 0.069)
}

// No. 6 and 7 have matching upper storeys. The white-painted frame
// divides the stamped sage plaster into small clipped-corner panels.
// https://www.geograph.org.uk/photo/3324706
export function pargetting(k: Kit, w: number, h: number, plaster: string) {
  const low = 2.927,
    high = h - 0.234,
    top = high - 0.464
  const width = w / 2 - 1.582
  k.box(0, (low + high) / 2, 0.034, w, high - low, 0.096, trim)
  const field = (x: number, y: number, a: number, b: number) => {
    panel(k, x, y, 0.089, a, b, plaster)
    for (const s of [-1, 1])
      for (const r of [-1, 1]) {
        const u = x + (s * a) / 2,
          v = y + (r * b) / 2
        k.tri([u, v, 0.097], [u - s * 0.052, v, 0.097], [u, v - r * 0.052, 0.097], trim)
      }
    const nx = Math.floor(a / 0.128),
      ny = Math.floor(b / 0.121)
    for (let i = 0; i < ny; i++)
      for (let j = 0; j < nx; j++) {
        const u = x + (j - (nx - 1) / 2) * (a / nx),
          v = y + (i - (ny - 1) / 2) * (b / ny)
        k.tri([u - 0.049, v - 0.021, 0.092], [u + 0.049, v - 0.021, 0.092], [u, v + 0.031, 0.101], '#99a17c')
      }
  }
  for (const s of [-1, 1]) {
    const x = (s * w) / 4
    casement(k, x, (low + top) / 2, 1.374, top - low - 0.131, 4, 4)
    k.box(x, top - 0.013, 0.116, 1.469, 0.081, 0.129, trim)
    field(x, high - 0.23, w / 2 - 0.124, 0.304)
    for (const r of [-1, 1])
      field(x + r * (0.789 + width / 4), (low + top) / 2, width / 2 - 0.07, top - low - 0.214)
  }
  k.box(0, low - 0.029, 0.079, w, 0.139, 0.184, trim)
  k.box(0, low + 0.062, 0.103, w, 0.055, 0.199, trim)
  k.box(0, (low + top) / 2, 0.103, w, 0.075, 0.02, trim)
}

export function fanDoor(k: Kit, x: number, paint: string) {
  door(k, x, 0.856, 0.131, paint)
  k.box(x, 2.446, 0.059, 1.029, 0.391, 0.128, trim)
  k.box(x, 2.445, 0.118, 0.879, 0.271, 0.042, 'glass:#373e42')
  arch(k, x, 2.604, 1.091, 'brick:#954a35')
  k.box(x, 2.275, 0.139, 1.281, 0.065, 0.397, 'metal:#858780', 0.063)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.486, 2.165, 0.104, 0.098, 0.175, 0.135, trim)
    k.rod(x + s * 0.486, 2.064, 0.121, x + s * 0.486, 2.255, 0.296, 0.055, trim, 5)
  }
}

export function dormer(
  k: Kit,
  x: number,
  h: number,
  w: number,
  style: 'hip' | 'flat' | 'gable' | 'mansard',
  cover = tile
) {
  const steep = style === 'mansard',
    plain = style === 'flat' || steep
  const end = steep ? 1.63 : 2.38,
    roof = steep ? 1.55 : 1.62
  k.at(x, h, steep ? -0.31 : -0.28, 0, () => {
    k.box(0, roof / 2 - 0.023, -end / 2, w, roof + 0.046, end, chalk)
    casement(k, 0, roof - 0.624, w - 0.146, 1.064, steep ? 2 : 4, steep ? 2 : 3)
    k.box(0, roof - 1.202, 0.038, w + 0.015, 0.085, 0.199, trim)
    k.box(0, roof + 0.019, -end / 2, w + 0.133, 0.094, end + 0.185, plain ? 'metal:#897b70' : cover)
    if (plain) return
    const up = roof + 0.062,
      r = w / 2 + 0.08,
      top = up + 0.484
    const left: Point = [-r, up, 0.084],
      right: Point = [r, up, 0.084]
    const ridge: Point = [0, top, style === 'hip' ? -0.59 : 0.084],
      back: Point = [0, top, -end]
    k.tri(left, right, ridge, style === 'hip' ? cover : chalk)
    k.tri([r, up, -end], [-r, up, -end], back, chalk, [
      [r, 0],
      [-r, 0],
      [0, top - up],
    ])
    pitch(k, [-r, up, -end], left, back, ridge, cover)
    pitch(k, right, [r, up, -end], ridge, back, cover)
  })
}
