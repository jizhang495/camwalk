import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, type P3 } from '../regional/placeParts'
import { panel, reveal } from '../regional/westCambridgeLabs'
import type { Elevation } from './types'

// The hospital crescent and outbuildings on either side of the service loop.
// Keep the brick and white-painted casements close to the teaching block.
export const hospitalBrick = 'brick:#a66452',
  coping = 'stone:#d4cabc',
  cream = 'metal:#e7e5dc',
  rain = 'metal:#4f5657',
  slate = 'slate:#686964',
  green = 'enamel:#405d58'

export function wall(k: Kit, w: number, base: number, h: number, finish: string) {
  k.box(0, (base + h) / 2, -0.11, w + 0.036, h - base, 0.22, finish)
}

export function pipe(k: Kit, x: number, low: number, top: number) {
  k.cyl(x, (top + low) / 2, 0.119, 0.053, 0.053, top - low, rain, 6)
  for (const y of [0.35, top - 0.4]) k.box(x, y, 0.103, 0.144, 0.068, 0.169, rain)
}

// Rolled frame with the bars on the glass side of the reveals. Narrow glazing
// bars use two triangles. Only the sill and projecting sections need boxes.
export function lights(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  tone: number,
  frame = cream
) {
  const y = sill + h / 2
  const glass = ['glass:#4d626e', 'glass:#435460', 'glass:#5a6a70', 'glass:#47515c'][tone % 4]
  reveal(k, x, y, 0.014, w, h, 0.095, frame, glass)
  for (let n = 1; n < cols; n++) {
    const u = x + (w - 0.08) * (n / cols - 0.5)
    if (cols > 2 && n * 2 === cols) k.box(u, y, 0.055, 0.053, h - 0.035, 0.052, frame)
    else panel(k, u, y, 0.047, cols > 3 ? 0.03 : 0.046, h - 0.044, frame)
  }
  for (let n = 1; n < rows; n++) {
    const v = rows === 2 ? 0.71 : n / rows
    panel(k, x, sill + h * v, 0.053, w - 0.06, rows > 3 ? 0.032 : 0.047, frame)
  }
  k.box(x, sill - 0.073, 0.071, w + 0.15, 0.094, 0.19, coping)
}

export function clinicalDoor(k: Kit, site: Feature, face: Elevation, x: number, width: number, paint = green) {
  const step = threshold(k, site, face, x)
  const count = width > 1.35 ? 2 : 1
  k.at(x, step, 0, 0, () => {
    k.box(0, 1.119, 0.02, width + 0.17, 2.24, 0.096, cream)
    k.box(0, 1.078, 0.083, width, 2.16, 0.045, rain)
    for (let n = 0; n < count; n++) {
      const u = count === 1 ? 0 : ((n - 0.5) * width) / 2
      const handle = u + (n ? -1 : 1) * (width / (count * 2) - 0.113)
      k.box(u, 1.07, 0.113, width / count - 0.04, 2.105, 0.036, paint)
      k.box(u, 1.53, 0.139, width / count - 0.32, 0.73, 0.023, cream)
      panel(k, u, 1.53, 0.157, width / count - 0.408, 0.64, 'glass:#41535e')
      k.box(handle, 1.05, 0.163, 0.044, 0.291, 0.07, 'metal:#c6c3b9')
      k.box(u, 0.134, 0.139, width / count - 0.095, 0.155, 0.023, 'metal:#999b96')
    }
    k.box(0, -0.03, 0.065, width + 0.22, 0.115, 0.316, 'stone:#abaaa1')
  })
}

export function louvres(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.024, w, h, 0.083, 'metal:#313b3b')
  for (let i = 0; i < 5; i++)
    k.box(x, y + (i - 2) * h * 0.183, 0.099, w - 0.034, 0.045, 0.111, 'metal:#8a908c', 0.25)
}

export const point = ([x, z]: Vec2, height: number): P3 => [x, height, z]

// Ridge endpoints belong to the measured roof, not a rectangular bounding box.
export function hip(k: Kit, corners: Vec2[], height: number, l: P3, r: P3, finish = slate) {
  const [a, b, c, d] = corners.map((p) => point(p, height))
  sheet(k, [a, b, r, l], finish)
  sheet(k, [b, c, r], finish)
  sheet(k, [c, d, l, r], finish)
  sheet(k, [d, a, l], finish)
  k.rod(...l, ...r, 0.086, finish, 6)
}
