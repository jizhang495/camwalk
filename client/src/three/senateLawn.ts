import { ShapeUtils, Vector2 } from 'three'
import { city, type Feature, type Vec2 } from '../geo'
import { rigid, type Kit } from './kit'

// Senate House south front, Images George Rex, 16 April 2014.
// https://commons.wikimedia.org/wiki/File:Senate_House,_Cambridge_facade.jpg
// East range and walk, Alan Murray-Rust, 26 December 2025.
// https://www.geograph.org.uk/photo/8220986
export const senateLawn = city.grass.find((f) => f.id === 'w37745211')!.points
const [west, east] = senateLawn
const yaw = Math.atan2(west[1] - east[1], east[0] - west[0])
const u = Math.cos(yaw),
  v = Math.sin(yaw)
const grassTop = -0.011
type Point = [number, number, number]
const at = ([x, z]: Vec2, y: number): Point => [x, y, z]

// Lit by daylight. The tilted white backs are visible from across the lawn.
function floodlight(k: Kit) {
  const dark = 'metal:#323735'
  k.box(0, 0.006, 0, 0.34, 0.019, 0.24, dark)
  for (const x of [-0.16, 0.16]) k.box(x, 0.113, 0, 0.016, 0.215, 0.03, dark)
  k.box(0, 0.21, 0, 0.306, 0.303, 0.042, dark, 0.71)
  k.box(0, 0.226, -0.019, 0.281, 0.272, 0.01, '#dce1df', 0.71)
  k.box(0, 0.194, 0.019, 0.281, 0.272, 0.01, '#fffef7', 0.71)
}

export function senateCourt(k: Kit, walk: Feature) {
  function surface(points: Vec2[], y: number, tint: string, uv: (s: number, r: number) => Vec2) {
    const corners = points.map((p) => at(p, y))
    const coords = points.map(([x, z]) => {
      const dx = x - west[0],
        dz = z - west[1]
      return uv(u * dx - v * dz, v * dx + u * dz)
    })
    for (const [a, b, c] of ShapeUtils.triangulateShape(
      points.map((p) => new Vector2(...p)),
      []
    ))
      k.tri(corners[a], corners[c], corners[b], tint, [coords[a], coords[c], coords[b]])
  }
  // Flag courses run along the facade. Both the flags and the turf stop
  // at the surveyed edge, with about 5 cm of dark cut turf above the walk.
  surface(walk.points, -0.059, 'wornFlags:#d8c69b', (s, r) => [s * 0.77, -r * 0.86])
  // Align the shared grass material's mowing passes perpendicular to the
  // building. A pair of passes spans about 1.8 m in the spring photograph.
  surface(senateLawn, grassTop, 'grass:#90b52c', (s, r) => [3 * (s + 0.1 * r), 3 * (0.1 * s - r)])
  let prev = senateLawn.at(-1)!
  for (const p of senateLawn) {
    k.groundWall(at(prev, -0.09), at(prev, grassTop), at(p, grassTop), at(p, -0.09), 'grass:#626e2c')
    prev = p
  }
  // Estimated from the five white squares on the south elevation. Keep
  // every low stand inside the turf and leave the steps and flagstones clear.
  for (const s of [10.1, 15.83, 24.94, 29.91, 37.18]) {
    const x = west[0] + s * u + 0.3 * v,
      z = west[1] - s * v + 0.3 * u
    rigid(k, k.ground(x, z) + grassTop, () => k.at(x, 0, z, yaw, () => floodlight(k)))
  }
}
