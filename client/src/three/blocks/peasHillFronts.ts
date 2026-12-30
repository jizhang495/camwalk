import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { streetThreshold } from '../coreFrontage'
import { masonry, opening } from './botolphMasonry'
import type { Elevation } from './types'

// Joinery shared by the houses on Peas Hill and their returns into Wheeler Street.
// Measure ground-floor openings from the footway but keep the shop fascia level.
export const ivory = '#f1ecdf'
export const iron = 'enamel:#2b292b'
export const brass = 'metal:#bd9257'
export const both = [-1, 1]

// Pairs of eaves, breaks in pitch and ridges, ordered from the street
// to the yard. The two ends can follow slightly skew party walls.
type Corner = [number, number, number]
type RoofLine = [Corner, Corner]
export function tiledRoof(k: Kit, lines: RoofLine[], tile: string, gable: string) {
  for (let j = 1; j < lines.length; j++) {
    const [a, b] = lines[j - 1],
      [d, c] = lines[j]
    const l = Math.hypot(c[1] - b[1], c[2] - b[2])
    k.tri(a, b, c, tile, [
      [a[0], 0],
      [b[0], 0],
      [c[0], l],
    ])
    k.tri(a, c, d, tile, [
      [a[0], 0],
      [c[0], l],
      [d[0], l],
    ])
    if (j === 1) continue
    for (const i of [0, 1]) {
      const q = lines[0][i],
        r = lines[i ? j : j - 1][i],
        s = lines[i ? j - 1 : j][i]
      k.tri(q, r, s, gable, [
        [q[2], q[1]],
        [r[2], r[1]],
        [s[2], s[1]],
      ])
    }
  }
}

export function step(k: Kit, id: string, face: Elevation, x: number, width: number) {
  const y = streetThreshold(k, id, face, x, 0.2)
  k.box(x, y + 0.015, 0.105, width, 0.124, 0.264, 'stone:#b7ac9a')
  return y + 0.077
}

// Four, six and nine-light upper sashes have different meeting rail heights.
// Keep the narrow bars flush with the glass and the frame in relief.
export function lights(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  across: number,
  rows: number,
  paint = ivory
) {
  k.box(x, y, 0.015, w + 0.108, h + 0.121, 0.05, '#514a42')
  k.box(x, y, 0.045, w, h, 0.028, y > 6.55 ? 'glass:#596875' : 'glass:#384859')
  for (const s of both) {
    k.box(x + (s * (w - 0.029)) / 2, y, 0.067, 0.061, h + 0.054, 0.08, paint)
    k.box(x, y + (s * (h - 0.024)) / 2, 0.069, w - 0.08, 0.078, 0.074, paint)
  }
  for (let i = 1; i < across; i++) panel(k, x + w * (i / across - 0.5), y, 0.071, 0.024, h - 0.072, paint)
  for (let i = 1; i < rows; i++) {
    const v = y + h * (i / rows - 0.5)
    if (i === Math.ceil(rows / 2)) k.box(x, v, 0.077, w - 0.085, 0.064, 0.072, paint)
    else panel(k, x, v, 0.081, w - 0.08, 0.028, paint)
  }
}

export function sill(k: Kit, x: number, base: number, w: number, finish: string) {
  k.box(x, base - 0.078, 0.087, w + 0.219, 0.107, 0.211, finish)
}

// Splayed gauged bricks in a flat arch, with the mortar in a plane behind them.
export function gauged(k: Kit, x: number, y: number, w: number, brick: string, mortar: string) {
  const half = w / 2 + 0.055
  const outer = half + 0.108
  const base = y + 0.056
  panel(k, x, base + 0.123, 0.009, 2 * outer, 0.246, mortar)
  for (let i = -4; i <= 4; i++) {
    const u = (i - 0.46) / 4.5,
      v = (i + 0.46) / 4.5
    const a: [number, number, number] = [x + u * half, base, 0.018]
    const c: [number, number, number] = [x + v * outer, base + 0.246, 0.018]
    k.tri(a, [x + v * half, base, 0.018], c, brick)
    k.tri(a, c, [x + u * outer, base + 0.246, 0.018], brick)
  }
}

// A curved boarded head over rectangular joinery.
export function roundHead(
  k: Kit,
  x: number,
  y: number,
  r: number,
  rise: number,
  z: number,
  paint: string,
  frame: string
) {
  const point = (angle: number, trim: number): [number, number, number] => [
    x + (r + trim) * Math.cos(angle),
    y + (rise + trim) * Math.sin(angle),
    z,
  ]
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    k.tri([x, y, z], point(a, 0), point(b, 0), paint)
    k.tri(point(a, 0), point(a, 0.07), point(b, 0.07), frame)
    k.tri(point(a, 0), point(b, 0.07), point(b, 0), frame)
  }
}

export function shopDoor(
  k: Kit,
  x: number,
  w: number,
  base: number,
  head: number,
  paint: string,
  pull = 1,
  clear = false
) {
  const y = (head + base) / 2
  if (clear) {
    const sill = base + 0.5725
    const top = head - 0.1425
    k.at(x, 0, 0.141, 0, () => {
      masonry(k, w, base, head, paint, [opening(0, w - 0.25, sill, top, 0.053)], paint)
      panel(k, 0, (sill + top) / 2, -0.051, w - 0.25, top - sill, 'plateGlass:#b2c6c6')
      for (const s of both) k.box(s * (w / 2 - 0.023), y, -0.021, 0.046, head - base, 0.075, '#191917')
    })
  } else {
    k.box(x, y, 0.073, w, head - base, 0.093, '#191917')
    k.box(x, y, 0.117, w - 0.093, head - base - 0.074, 0.048, paint)
    panel(k, x, (base + head + 0.43) / 2, 0.148, w - 0.25, head - base - 0.715, 'glass:#728187')
  }
  for (const d of [0.115, 0.553]) k.box(x, base + d, 0.149, w - 0.149, 0.055, 0.036, paint)
  k.box(x + pull * (w / 2 - 0.116), base + 1.03, 0.178, 0.037, 0.297, 0.069, brass)
}

export function display(
  k: Kit,
  x: number,
  base: number,
  w: number,
  h: number,
  paint: string,
  panes: number,
  clear = false
) {
  const y = base + h / 2
  if (!clear) panel(k, x, y, 0.062, w, h, 'glass:#917f6b')
  panel(k, x, y, 0.177, w, h, 'plateGlass:#becfd1')
  for (const s of both) k.box(x, y + (s * h) / 2, 0.137, w + 0.087, 0.095, 0.17, paint)
  for (let i = 0; i <= panes; i++) k.box(x + w * (i / panes - 0.5), y, 0.159, 0.073, h - 0.067, 0.088, paint)
}

// The 2022 photographs show the same three-pane restaurant joinery at
// both 1 Wheeler Street and 11 Peas Hill. The principal arrival is on Wheeler.
export const smoke = '#605950'
export function pho(k: Kit, id: string, face: Elevation, left: number, right: number, clear = false) {
  const w = right - left,
    centre = (left + right) / 2,
    door = right - 0.853
  const glass = w - 1.847
  const axis = left + 0.276 + glass / 2
  const floor = step(k, id, face, door, 1.183)
  if (clear)
    k.at(centre, 0, 0.0545, 0, () =>
      masonry(
        k,
        w,
        -0.65,
        3.197,
        smoke,
        [
          opening(axis - centre, glass, 0.674, 2.487, 0.063),
          opening(door - centre, 1.159, floor, 2.527, 0.063),
        ],
        smoke
      )
    )
  else k.box(centre, 1.475, 0.019, w, 3.444, 0.071, smoke)
  for (const x of [left + 0.097, right - 0.097]) {
    k.box(x, 1.48, 0.106, 0.172, 3.163, 0.155, '#332e2b')
    k.box(x, 0.126, 0.124, 0.213, 0.454, 0.192, smoke)
    k.box(x, 2.872, 0.144, 0.164, 0.48, 0.206, smoke, 0.157)
    k.box(x, 3.17, 0.151, 0.214, 0.165, 0.255, '#292624')
  }
  shopDoor(k, door, 1.159, floor, 2.527, smoke, -1, clear)
  display(k, axis, 0.674, glass, 1.813, smoke, 3, clear)
  k.box(axis, 0.345, 0.092, glass + 0.063, 0.516, 0.078, smoke)
  for (const s of both) {
    const u = axis + (s * glass) / 3
    k.box(u, 0.875, 0.107, glass * 0.287, 0.084, 0.126, '#b99163')
    k.box(u, 2.252, 0.111, 0.012, 0.391, 0.022, iron)
    k.box(u, 1.979, 0.113, 0.174, 0.167, 0.087, '!#ffdfb4')
    for (const t of both) {
      k.cyl(u + t * 0.143, 0.996, 0.111, 0.053, 0.035, 0.156, t > 0 ? '#974129' : '#4f5f3c', 7)
      k.cyl(u + t * 0.143, 1.092, 0.111, 0.022, 0.023, 0.051, ivory, 7)
    }
  }
  k.box(centre, 2.826, 0.068, w - 0.351, 0.49, 0.126, smoke)
  for (const [y, d] of [
    [2.581, 0.174],
    [3.078, 0.23],
    [3.184, 0.371],
  ])
    k.box(centre, y, d / 2 - 0.021, w, 0.083, d, '#2c2927')
  if (clear) {
    const x = centre - 1.493
    k.box(x, 2.826, 0.159, 0.196, 0.262, 0.046, '#ad2736')
    for (const t of [-1, 0, 1]) k.box(x + t * 0.043, 2.886, 0.196, 0.014, 0.108, 0.018, ivory)
    k.cyl(x, 2.781, 0.196, 0.074, 0.032, 0.076, ivory, 8)
    k.sign(centre - 1.083, 2.822, 0.162, 0.493, 0.246, 'Pho', 'transparent', '#1e1a18', 0, {
      border: false,
      raised: true,
    })
    k.sign(centre + 0.441, 2.822, 0.162, 2.374, 0.191, 'Vietnamese street food', 'transparent', '#d94837', 0, {
      font: 'Arial',
      border: false,
      raised: true,
    })
    return
  }
  k.sign(
    centre,
    2.82,
    0.156,
    Math.min(3.497, w - 0.93),
    0.304,
    'Pho  Vietnamese street food',
    'transparent',
    '#d77863',
    0,
    { font: 'Arial', weight: 600, border: false, raised: true }
  )
}

// Shallow pots and folded leaves behind the shop glass.
export function plant(k: Kit, x: number, y: number, size: number, pot: string) {
  const h = 0.152 * size
  k.box(x, y + h / 2, 0.122, 0.236 * size, h, 0.096, pot)
  k.box(x, y + h, 0.122, 0.263 * size, 0.033, 0.105, pot)
  for (let i = -3; i <= 3; i++) {
    const a = x + i * size * 0.05,
      b = y + h + size * ((i % 2 ? 0.301 : 0.39) - Math.abs(i) * 0.045)
    k.tri([x - 0.038, y + h, 0.129], [x + 0.038, y + h, 0.129], [a, b, 0.154], i % 2 ? '#68834e' : '#475432')
    k.tri([x + 0.033, y + h, 0.13], [a + 0.047, b - 0.071, 0.127], [a, b, 0.154], '#81935b')
  }
}

export function stack(k: Kit, x: number, z: number, base: number, top: number, wall: string) {
  k.box(x, (top + base) / 2, z, 0.847, top - base, 0.624, wall)
  for (const dy of [0, -0.18]) k.box(x, top + dy, z, 0.94, 0.084, 0.726, wall)
  for (const s of both) {
    k.cyl(x + s * 0.191, top + 0.21, z, 0.132, 0.16, 0.373, '#a6664d', 9)
    k.cyl(x + s * 0.191, top + 0.403, z, 0.155, 0.156, 0.069, '#945d48', 9)
  }
}
