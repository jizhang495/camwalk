import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { face, flat, type Coat, type Point } from './homeFinish'
import type { Hole } from './homeFronts'
import type { CrossRoof } from './homeVillaPlan'
import type { FrontGable } from './homeVillaTypes'

type Curve = NonNullable<FrontGable['curve']>

/** Right half in shares of the half-width and rise. A short ledge at
 * either end of each shoulder separates it from the round head. */
function shoulder(curve: Curve, far: boolean): Vec2[] {
  const dutch = curve === 'dutch',
    radius = dutch ? 0.46 : 0.4,
    ledge = dutch ? 0.54 : 0.63
  const arc = (steps: number, point: (t: number) => Vec2) =>
    Array.from({ length: steps + 1 }, (_, i) => point(i / steps))
  return [
    [1, 0.24],
    ...arc(far ? 3 : 6, (t) => {
      const a = (t * Math.PI) / 2
      return dutch
        ? [0.9 - 0.34 * Math.sin(a), ledge - 0.3 * Math.cos(a)]
        : [0.9 - 0.4 * t, 0.24 + (ledge - 0.24) * t * t * (3 - 2 * t)]
    }),
    ...arc(far ? 2 : 6, (t) => {
      const a = (t * Math.PI) / 2
      return [radius * Math.cos(a), ledge + (1 - ledge) * Math.sin(a)]
    }),
  ]
}

/** Masonry parapet in front of a pitched roof. The coping turns back to
 * the rear face, with the same section on both sides of a party wall. */
export function curvedFront(
  k: Kit,
  { u0, u1, base, low, apex, cut }: CrossRoof,
  curve: Curve,
  paint: Coat,
  coping: string,
  far: boolean,
  hole?: Hole
) {
  const mid = (u0 + u1) / 2,
    half = (u1 - u0) / 2,
    rise = apex - low,
    thick = Math.min(0.11, rise * 0.13, half * 0.12),
    back = -0.2,
    cap = flat(coping),
    right = shoulder(curve, far),
    left = right
      .slice()
      .reverse()
      .map(([x, y]): Vec2 => [-x, y])
  const line = cut === 0 ? right : cut === 1 ? left : [...right, ...left.slice(1)]
  const outer = line.map(([x, y]): Vec2 => [mid + x * half, low + y * rise])
  const inner = line.map(
    ([x, y]): Vec2 => [mid + x * (Math.abs(x) === 1 ? half : half - thick), low + y * rise - thick]
  )
  const outline = (edge: Vec2[]): Vec2[] => [
    [cut === 0 ? mid : u0, base],
    [cut === 1 ? mid : u1, base],
    ...edge,
  ]
  const opening: Vec2[] = []
  if (hole) {
    const { x, w, low: sill, top } = hole
    opening.push([x - w / 2, sill], [x + w / 2, sill], [x + w / 2, top], [x - w / 2, top])
  }
  // Concave shoulders and the open attic light rule out a triangle fan.
  const wall = (edge: Vec2[], z: number, light: Vec2[]) => {
    const ring = outline(edge)
    const points = [...ring, ...light]
    const xy = ([x, y]: Vec2) => new Vector2(x, y)
    for (const indices of ShapeUtils.triangulateShape(ring.map(xy), light.length ? [light.map(xy)] : [])) {
      if (z === back) indices.reverse()
      const uv = indices.map((i) => points[i])
      face(
        k,
        uv.map(([x, y]): Point => [x, y, z]),
        paint,
        uv
      )
    }
  }
  wall(inner, 0, opening)
  wall(outer, back, [])
  const edge = (a: Vec2, b: Vec2, z: number, finish: Coat) => {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1])
    face(
      k,
      [
        [...a, 0],
        [...a, z],
        [...b, z],
        [...b, 0],
      ],
      finish,
      [
        [0, 0],
        [z, 0],
        [z, long],
        [0, long],
      ]
    )
  }
  for (let i = 1; i < outer.length; i++) {
    const a = outer[i - 1],
      b = outer[i]
    k.tri([...a, 0], [...b, 0], [...inner[i], 0], coping)
    k.tri([...a, 0], [...inner[i], 0], [...inner[i - 1], 0], coping)
    edge(a, b, back, cap)
  }
  if (cut !== 1) edge([u1, base], outer[0], back, paint)
  if (cut !== 0) edge(outer.at(-1)!, [u0, base], back, paint)
  opening.forEach((a, i) => edge(opening[(i + 1) % opening.length], a, -hole!.deep, paint))
}
