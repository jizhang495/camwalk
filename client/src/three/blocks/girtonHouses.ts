import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { threshold, walls, sheet, stack } from '../regional/placeParts'
import type { Elevation } from './types'
import { between, top } from './girtonRoofs'

// The August 2026 east aerial shows the slate roofs, brick cross gables
// and stacks. The street fronts are behind the ridges. Openings there
// are estimates, with a separate schedule on each side of the party wall.
// https://www.carterjonas.co.uk/commercial-property/to-rent/cambridge/20018307
const frame = '#e4e1d6'
const gutter = 'metal:#38383a'
const panes = ['glass:#47545c', 'glass:#354350', 'glass:#454344', 'glass:#4b4a45']
export const grey = 'slate:#97a6be'
export const red = 'slate:#c89076'
type Opening = [centre: number, width: number, lights: number, sill?: number, height?: number]
export type Schedule = [lower: Opening[]] | [lower: Opening[], upper: Opening[]]

function casement(k: Kit, x: number, y: number, w: number, h: number, n: number, seed: number) {
  const mid = y + h / 2
  k.box(x, mid, -0.132, w, h, 0.044, panes[seed % panes.length])
  for (let i = 0; i <= n; i++) k.box(x + (w - 0.058) * (i / n - 0.5), mid, -0.077, 0.058, h, 0.092, frame)
  for (const dy of [0.032, h - 0.032, h * 0.71]) k.box(x, y + dy, -0.074, w, 0.064, 0.099, frame)
  k.box(x, y - 0.042, -0.032, w + 0.11, 0.084, 0.235, 'stone:#d1c4af')
  k.box(x, y + h + 0.084, -0.03, w + 0.19, 0.163, 0.103, 'stock:#e7c49c')
}

function door(k: Kit, x: number, y: number, w: number, paint: string) {
  const leaf = w - 0.15
  k.box(x, y + 1.067, -0.129, w, 2.134, 0.082, paint)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.038), y + 1.067, -0.052, 0.076, 2.134, 0.165, frame)
    k.box(x + s * leaf * 0.224, y + 0.47, -0.071, leaf * 0.357, 0.643, 0.058, paint)
    k.box(x + s * leaf * 0.215, y + 1.56, -0.073, leaf * 0.387, 0.77, 0.042, 'glass:#535d64')
  }
  k.box(x, y + 2.1, -0.045, w, 0.076, 0.17, frame)
  k.box(x + 0.285, y + 0.985, -0.018, 0.074, 0.128, 0.155, 'metal:#b2a581')
  k.box(x, y + 0.94, -0.061, 0.32, 0.062, 0.068, 'metal:#b2a581')
  k.box(x, y - 0.093, 0.018, w + 0.24, 0.186, 0.405, 'stone:#bbb2a4')
  k.box(x, y + 2.238, 0.097, w + 0.48, 0.106, 0.616, 'stone:#d9d2c1')
  k.box(x, y + 2.312, 0.112, w + 0.54, 0.05, 0.641, gutter)
}

export function houseWall(
  k: Kit,
  site: Feature,
  face: Elevation,
  base: number,
  wall: string,
  paint: string,
  rows: Schedule,
  split = 2.83
) {
  const { h, w } = face
  const panel = (a: number, b: number, lo: number, hi: number) => {
    if (b - a > 0.001 && hi - lo > 0.001) k.box((a + b) / 2, (hi + lo) / 2, -0.107, b - a, hi - lo, 0.214, wall)
  }
  rows.forEach((row, index) => {
    const bottom = index ? split : base
    const end = index || !rows[1] ? h : split
    let last = -w / 2
    for (const [u, width, n, sill = index ? 3.22 : 0.84, height = 1.36] of row) {
      const x = (u - 0.5) * w
      const low = n ? sill : threshold(k, site, face, x) + 0.087
      const left = x - width / 2,
        right = x + width / 2
      panel(last, left, bottom, end)
      panel(left, right, bottom, low)
      panel(left, right, low + (n ? height : 2.134), end)
      if (n) casement(k, x, low, width, height, n, Math.round(11 * u) + index)
      else door(k, x, low, width, paint)
      last = right
    }
    panel(last, w / 2, bottom, end)
  })
}

export function eave(k: Kit, w: number, h: number, base?: number) {
  k.box(0, h - 0.065, 0.061, w, 0.135, 0.174, '#e1d9cb')
  k.box(0, h - 0.024, 0.176, w, 0.096, 0.104, gutter)
  if (base !== undefined) k.cyl(0.174 - w / 2, (base + h) / 2, 0.086, 0.053, 0.053, h - base, gutter, 7)
}

// Shared ridge runs parallel to Girton Road. Express the rear cross gables
// in plan fractions so both halves meet exactly on their common edge.
export function bridgePair(
  k: Kit,
  site: Feature,
  north: boolean,
  h: number,
  wall: string,
  paint: string,
  front: Schedule,
  back: Schedule,
  side: Schedule
) {
  const [d, c, b, a] = site.points
  const rear = north ? h : h - 1.67
  const peak = h + 1.51
  const pos = (x: number, z: number, y: number) => top(between(between(a, d, x), between(b, c, x), z), y)
  const l = pos(0, 0.32, peak),
    r = pos(1, 0.32, peak)
  sheet(k, [top(a, h), top(d, h), r, l], grey)
  sheet(k, [top(c, rear), top(b, rear), l, r], grey)
  k.rod(...l, ...r, 0.079, '#965c49', 6)
  // Exposed triangular end and the step between dissimilar rear pitches.
  if (north) {
    sheet(k, [top(b, h), top(a, h), l], wall)
    sheet(k, [top(d, h), top(c, h), r], wall)
    const gable = (from: number, to: number) => {
      const centre = (from + to) / 2
      const A = pos(from, 1, h),
        B = pos(to, 1, h),
        C = pos(centre, 1, peak - 0.14),
        D = pos(centre, 0.36, peak - 0.13)
      sheet(k, [B, A, C], wall)
      sheet(k, [A, D, C], grey)
      sheet(k, [B, C, D], grey)
      k.rod(...C, ...D, 0.063, '#8e6456', 6)
      for (const p of [A, B]) k.rod(...p, ...C, 0.071, '#5b6470', 6)
    }
    gable(0, 0.37)
    gable(0.74, 1)
  } else {
    sheet(k, [top(d, h), top(c, rear), r], wall)
    sheet(k, [top(d, rear), top(c, rear), top(d, h)], wall)
  }
  const chimney = (x: number, z: number, high: number) => {
    const [u, , v] = pos(x, z, 0)
    stack(k, u, v, h - 0.16, peak + high, wall)
  }
  chimney(north ? 0.079 : 0.915, 0.316, 0.41)
  if (north) {
    chimney(0.965, 0.32, 0.57)
    chimney(0.96, 0.766, 0.27)
  }
  walls(k, site, h, (face, base, i) => {
    if (i === (north ? 0 : 2)) {
      if (north) k.box(0, (h + base) / 2, -0.116, face.w, h - base, 0.195, wall)
      return
    }
    const level = i === 1 || (!north && i === 0) ? rear : h
    houseWall(k, site, { ...face, h: level }, base, wall, paint, i === 1 ? back : i === 3 ? front : side, h - 2)
    if (i % 2 === 1) eave(k, face.w, level, base)
  })
  return true
}
