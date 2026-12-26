import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

// The lecture theatre and Whale Hall share the same two changes of level.
export const court = 1.96
export const podium = 5.28
export const concrete = 'portland:#d3c5af'
export const brick = 'stock:#bd8d79'
export const frame = 'enamel:#2e333a'
export const rail = 'metal:#373835'
export const stainless = 'metal:#c1beb4'

export function face(k: Kit, a: Vec2, b: Vec2, paint: (width: number) => void) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => paint(Math.hypot(dx, dz)))
}

// Project in map metres. Both relations run clockwise on the street plan.
export function lid(k: Kit, points: Vec2[], y: number, finish: string) {
  const outline = points.map(([x, z]) => new Vector2(x, z))
  function vertex(i: number): [number, number, number] {
    return [points[i][0], y, points[i][1]]
  }
  for (const [a, b, c] of ShapeUtils.triangulateShape(outline, [])) {
    // Three surveyed points along the west edge of the podium are collinear.
    if (Math.abs(ShapeUtils.area([outline[a], outline[b], outline[c]])) < 1e-8) continue
    k.tri(vertex(a), vertex(c), vertex(b), finish)
  }
}

// Panel seams, flat trim, and deep shadow lines don't need a whole box.
export function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, finish: string) {
  const l = x - w / 2,
    r = x + w / 2,
    t = y + h / 2,
    b = y - h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], finish)
  k.tri([l, b, z], [r, t, z], [l, t, z], finish)
}

export function handrail(k: Kit, width: number, y: number, z = 0) {
  const n = Math.ceil(width / 1.32)
  for (let i = 0; i <= n; i++) {
    const x = width * (i / n - 0.5)
    if (width < 9 || i === n || i % 3 === 0) k.box(x, y + 0.53, z, 0.054, 1.06, 0.054, rail)
    else panel(k, x, y + 0.53, z, 0.054, 1.06, rail)
  }
  for (const dy of [0.18, 0.63, 1.07]) k.box(0, y + dy, z, width + 0.06, 0.055, 0.066, rail)
}
