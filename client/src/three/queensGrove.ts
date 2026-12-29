import { terrainHeight } from '@camwalk/shared'
import { Color, Matrix4, Quaternion, Vector3 } from 'three'
import { rng } from '../art/pixel'
import type { Grove } from './vegetation/growth'

// The Grove w26251139 behind the west landing. Anthony Foster, 24 August
// 2021, https://www.geograph.org.uk/photo/6999585. EA TL4055 first returns
// reach 20.73 m at (-182.33, 198.57) and 20.30 m at (-182.12, 191.57).
// Both heads share the existing stem. The forks below the returns are estimates.
export function queensGrove(g: Grove) {
  const random = rng(6999585)
  const ground = terrainHeight(-181, 192)
  const point = (x: number, y: number, z: number) => new Vector3(x, ground + y, z)
  const up = new Vector3(0, 1, 0)
  const direction = new Vector3(),
    scale = new Vector3(),
    centre = new Vector3()
  const rotation = new Quaternion(),
    twist = new Quaternion(),
    matrix = new Matrix4()
  const bark = new Color(1.2, 1.15, 1.06)
  const tint = new Color('#c3c5bb'),
    leaves = new Color()

  function bough(from: Vector3, to: Vector3, radius: number) {
    direction.subVectors(to, from)
    scale.set(radius, direction.length() + radius, radius)
    rotation.setFromUnitVectors(up, direction.normalize())
    centre.lerpVectors(from, to, 0.5)
    g.wood.add(matrix.compose(centre, rotation, scale), bark)
  }

  // Each spray uses the same multi-twig cutout as the neighbouring trees.
  // Keep the outline at distance and thin the overlapping inner shoots.
  function head(from: Vector3, x: number, y: number, z: number, radius: number) {
    const base = point(x, y, z)
    bough(from, base, 0.046)
    const count = Math.round(5 * radius)
    for (let i = 0; i < count; i++) {
      const angle = 2.4 * i + random(0.53)
      const rise = (1.83 * (i + random())) / count - 0.83
      const spread = Math.sqrt(1 - rise * rise)
      direction.set(Math.cos(angle) * spread, rise, Math.sin(angle) * spread)
      rotation.setFromUnitVectors(up, direction).multiply(twist.setFromAxisAngle(up, random(Math.PI)))
      const inner = i % 4 === 2
      const size = radius * ((inner ? 0.57 : 0.8) + random(0.26))
      scale.set(size * (0.87 + random(0.28)), size, size)
      const shade = (0.49 + 0.032 * y + 0.16 * rise) * (0.87 + random(0.25))
      const sprays = inner ? g.detail : g.leaves
      sprays.add(matrix.compose(base, rotation, scale), leaves.copy(tint).multiplyScalar(shade))
    }
  }

  // Meet the tip of t1824 at its seeded lean in growth.ts. Keep the lower
  // limbs behind the landing. Last returns reach 4–6 m at Z 199–202.
  const tip = point(-181.503, 8.169, 191.911)
  const fork = point(-182.12, 9.35, 194.08)
  const low = point(-182.15, 7.19, 197.88)
  const west = point(-183.55, 11.82, 196.89)
  const top = point(-181.64, 13.07, 193.32)
  bough(tip, fork, 0.102)
  bough(fork, low, 0.065)
  bough(fork, west, 0.083)
  bough(fork, top, 0.073)

  head(low, -182.39, 6.35, 200.57, 2.52)
  head(low, -180.39, 9.32, 200.63, 2.95)
  head(low, -185.3, 8.62, 197.48, 2.85)
  head(low, -179.33, 7.61, 198.66, 2.87)
  head(fork, -180.24, 7.63, 195.63, 2.78)
  head(west, -183.33, 11.16, 198.54, 3.5)
  head(west, -185.33, 15.65, 198.48, 3.74)
  head(west, -182.33, 17.21, 198.57, 3.27)
  head(west, -181.27, 13.57, 196.6, 3.38)
  head(west, -179.3, 16.29, 197.66, 3.19)
  head(fork, -179.27, 10.95, 196.66, 3.3)
  head(top, -180.21, 16.46, 194.63, 3.08)
  head(top, -182.12, 17.23, 191.57, 3.11)
  head(top, -179.15, 16.04, 192.66, 3.24)
  head(top, -179.12, 11.37, 191.66, 3.28)
}
