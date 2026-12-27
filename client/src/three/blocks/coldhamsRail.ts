import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { sheet, type Coat, type Point } from '../regional/homeFinish'
import { paintWall, type Hole } from '../regional/homeFronts'
import { along, strip } from '../regional/wallFrame'

const zinc = 'metal:#adb0aa'
const steel = 'metal:#454d4f'
const reveal = 'metal:#677075'

export function between(a: Vec2, b: Vec2, t = 0.5): Vec2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}

export const atHeight = ([x, z]: Vec2, h: number): Point => [x, h, z]

// Every wall starts at its mapped left corner and looks out over +Z.
// Use the individual threshold level even on the long, sloping depot site.
export function yardWall(
  k: Kit,
  site: Feature,
  edge: number,
  heights: number[],
  paint: (y: number) => Coat,
  fit: (width: number, cut: Hole[], ground: (x: number) => number) => void
) {
  const a = site.points[edge],
    b = site.points[(edge + 1) % site.points.length]
  const level = foundationLevel(site)
  const solo = k.scope === 'building'
  const base = solo ? -0.16 : wallProfile(a, b, level, -0.16).base
  along(k, a, b, (w) => {
    const holes: Hole[] = []
    fit(w, holes, (x) => (solo ? 0 : k.ground(x, 0.16) - level))
    const tops = heights.map((h, i): Vec2 => [(w * i) / (heights.length - 1), h])
    paintWall(k, { w, base, tops, holes, paint })
    for (let j = 1; j < tops.length; j++) {
      const [x, y] = tops[j - 1],
        [u, v] = tops[j]
      strip(k, [x, y - 0.03, 0.035], [u, v - 0.03, 0.035], 0.16, 0.18, steel)
    }
  })
}

export function steelLights(
  k: Kit,
  holes: Hole[],
  x: number,
  w: number,
  low: number,
  top: number,
  lights: number,
  frame: string,
  glass = 'glass:#495e68'
) {
  const deep = 0.13,
    y = (low + top) / 2
  holes.push({ kind: 'window', x, w, low, top, lights, deep })
  sheet(k, x - w / 2, x + w / 2, low, top, -deep, glass)
  for (let i = 0; i <= lights; i++)
    k.box(x + (w - 0.07) * (i / lights - 0.5), y, -0.067, 0.073, top - low, 0.137, frame)
  k.box(x, low + 0.025, 0.001, w + 0.08, 0.075, 0.31, frame)
  k.box(x, top - 0.036, -0.06, w, 0.072, 0.15, frame)
}

export function staffDoor(k: Kit, holes: Hole[], x: number, low: number, colour: string, glass = true) {
  const top = low + 2.18
  holes.push({ kind: 'door', x, w: 1.09, low, top, lights: 1, deep: 0.16 })
  sheet(k, x - 0.545, x + 0.545, low, top, -0.16, colour)
  for (const dx of [-0.51, 0.51]) k.box(x + dx, low + 1.09, -0.072, 0.078, 2.18, 0.18, steel)
  k.box(x, top - 0.042, -0.07, 1.05, 0.085, 0.18, steel)
  k.box(x, low + 0.032, 0, 1.14, 0.064, 0.35, zinc)
  if (glass) {
    k.box(x, low + 1.51, -0.14, 0.68, 0.71, 0.055, reveal)
    sheet(k, x - 0.304, x + 0.304, low + 1.19, low + 1.83, -0.1, 'glass:#32444a')
  }
  k.box(x + 0.35, low + 1.02, -0.091, 0.042, 0.244, 0.087, zinc)
  k.box(x, low + 0.21, -0.14, 0.91, 0.19, 0.05, reveal)
}

export function shutter(k: Kit, holes: Hole[], x: number, w: number, low: number, top: number, tint: string) {
  const h = top - low
  holes.push({ kind: 'door', x, w, low, top, lights: 1, deep: 0.215 })
  sheet(k, x - w / 2, x + w / 2, low, top, -0.215, tint)
  const slats = Math.ceil(h / 0.26)
  for (let j = 1; j < slats; j++) {
    const y = low + (h * j) / slats
    sheet(k, x - w / 2, x + w / 2, y - 0.021, y, -0.203, reveal)
  }
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.055), low + h / 2, -0.094, 0.12, h, 0.26, steel)
  k.box(x, top + 0.078, 0.024, w + 0.27, 0.23, 0.31, zinc)
  k.box(x, low + 0.064, -0.159, w - 0.18, 0.128, 0.126, steel)
  k.box(x - w / 2 + 0.25, low + 1.14, -0.17, 0.08, 0.17, 0.1, steel)
}
