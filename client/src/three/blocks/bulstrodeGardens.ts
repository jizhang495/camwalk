import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'

export type Opening = (x: number, sill: number, width: number, height: number) => void

/** Split the masonry at the jambs. Each panel between openings also forms
 * the reveals, so the frames can sit back inside the mapped wall line. */
export function bulstrodeWall(
  k: Kit,
  plan: Vec2[],
  i: number,
  top: number,
  wall: string,
  detail: (cut: Opening, width: number) => void,
  base = -0.58
) {
  const a = plan[i],
    b = plan[(i + 1) % plan.length],
    width = length(a, b)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    const holes: { left: number; right: number; bottom: number; head: number }[] = []
    const cuts = new Set([-width / 2, width / 2])
    detail((x, bottom, w, h) => {
      const left = x - w / 2,
        right = x + w / 2
      holes.push({ left, right, bottom, head: bottom + h })
      cuts.add(left).add(right)
    }, width)
    holes.sort((l, r) => l.bottom - r.bottom)
    const edges = [...cuts].sort((l, r) => l - r)
    for (let j = 1; j < edges.length; j++) {
      const l = edges[j - 1],
        r = edges[j],
        x = (l + r) / 2
      if (r - l < 0.0001) continue
      let y = base
      function solid(head: number) {
        if (head - y > 0.0001) k.box(x, (y + head) / 2, -0.115, r - l, head - y, 0.23, wall)
      }
      for (const opening of holes)
        if (opening.left < x && opening.right > x) {
          solid(opening.bottom)
          y = opening.head
        }
      solid(top)
    }
  })
}

const tints = ['glass:#435462', 'glass:#364550', 'glass:#52636c', 'glass:#404c50', 'glass:#3d4b59']
export function bulstrodeLight(
  k: Kit,
  cut: Opening,
  x: number,
  sill: number,
  w: number,
  h: number,
  frame: string,
  lights = 1,
  transom = 0
) {
  cut(x, sill, w, h)
  const y = sill + h / 2
  const glass = tints[Math.abs(Math.round(11 * x + 5 * sill)) % tints.length]
  k.box(x, y, -0.142, w + 0.012, h + 0.012, 0.087, frame)
  k.box(x, y, -0.092, w - 0.117, h - 0.116, 0.031, glass)
  for (let j = 1; j < lights; j++) k.box(x + w * (j / lights - 0.5), y, -0.077, 0.055, h - 0.095, 0.05, frame)
  if (transom) k.box(x, sill + transom, -0.068, w - 0.093, 0.056, 0.058, frame)
  k.box(x, sill + 0.011, -0.022, w + 0.024, 0.052, 0.18, frame)
}

export function bulstrodeDoor(k: Kit, cut: Opening, x: number, sill: number, paint: string) {
  cut(x, sill, 1.1, 2.19)
  k.box(x, sill + 1.095, -0.17, 1.11, 2.21, 0.095, '#dbd7c5')
  k.box(x, sill + 1.04, -0.111, 0.96, 2.08, 0.066, paint)
  k.box(x, sill + 1.625, -0.071, 0.71, 0.685, 0.034, 'glass:#455664')
  for (const dx of [-0.125, 0.125]) k.box(x + dx, sill + 1.626, -0.052, 0.035, 0.7, 0.03, paint)
  k.box(x, sill + 1.14, -0.045, 0.31, 0.068, 0.08, 'metal:#c8af76')
  k.box(x + 0.355, sill + 0.976, -0.016, 0.141, 0.042, 0.143, 'metal:#d0bd94')
  k.box(x, sill - 0.076, 0.02, 1.22, 0.162, 0.413, 'stone:#c4bba8')
}

export function bulstrodeDeck(k: Kit, ring: Vec2[], height: number) {
  const points = ring.map(([x, z]) => new Vector2(x, z))
  const verts = ring.map(([x, z]): [number, number, number] => [x, height, z])
  for (const [a, b, c] of ShapeUtils.triangulateShape(points, []))
    k.tri(verts[a], verts[c], verts[b], 'metal:#747876')
}

export function along(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}

/** Four roof planes meeting at a short ridge. U runs along each eave,
 * V up the slope, in metres even on the two short faces. */
export function bulstrodeHip(k: Kit, plan: Vec2[], eave: number, peak: number, inset: number, tile: string) {
  const [a, b, c, d] = plan
  const left = along(a, d, 0.5),
    right = along(b, c, 0.5)
  const start = along(left, right, inset),
    end = along(right, left, inset)
  type Point = [number, number, number]
  const high = ([x, z]: Vec2): Point => [x, peak, z]
  const tops = [high(start), high(end), high(end), high(start)]
  for (let i = 0; i < 4; i++) {
    const next = (i + 1) % 4,
      [x, z] = plan[i],
      [u, v] = plan[next],
      w = length(plan[i], plan[next])
    const base: Point = [x, eave, z],
      far: Point = [u, eave, v]
    const uv = ([px, y, pz]: Point): Vec2 => [
      ((px - x) * (u - x) + (pz - z) * (v - z)) / w,
      Math.hypot(y - eave, ((px - x) * (v - z) - (pz - z) * (u - x)) / w),
    ]
    k.tri(base, far, tops[next], tile, [[0, 0], [w, 0], uv(tops[next])])
    if (i % 2 === 0) k.tri(base, tops[next], tops[i], tile, [[0, 0], uv(tops[next]), uv(tops[i])])
  }
  const [x, z] = along(start, end, 0.5)
  k.at(x, peak, z, yawOf(start, end), () => k.box(0, 0, 0, length(start, end) + 0.1, 0.109, 0.204, tile))
}
