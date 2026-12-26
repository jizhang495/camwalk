import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import type { Vec2 } from '../../geo'
import type { Plant } from './places/plans/matthewsLawn'

// Shrub beds round the lawn and in the courts of St Matthew's Gardens. The colours follow
// https://www.rightmove.co.uk/properties/174888791 (April 2026): evergreens beside golden
// choisya and euonymus, white blossom, copper leaves and low heather.
const tints: Record<Plant[4], string> = {
  g: '#55682f',
  b: '#84503f',
  s: '#76845e',
  l: '#6b8a3a',
  y: '#b3b338',
  w: '#b9bd9a',
  r: '#84453a',
  h: '#7d5b4c',
}

/** Bare soil under every plant, then the plants themselves. The patches of a bed run together. */
export function* shrubBed(k: Kit, plants: Plant[]) {
  terrain(k, () => {
    for (const [x, z, wide] of plants) {
      const r = wide / 2 + 0.06
      const ring = Array.from(
        { length: 8 },
        (_, i): Vec2 => [x + r * Math.cos((i * Math.PI) / 4), z - r * Math.sin((i * Math.PI) / 4)]
      )
      k.convexGround(ring, -0.015, 'aggregate:#5a4f3c')
    }
  })
  yield
  for (let i = 0; i < plants.length; i += 24) {
    for (const [x, z, wide, high, tint] of plants.slice(i, i + 24))
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.02, z], wide * 1.08, high, foliage(tints[tint]), {
          seed: x * 1.9 + z,
          // Leaves of one size, and fewer of them on the many low plants.
          size: 0.36 + 0.05 * high,
          cards: Math.round(20 + 38 * wide * high),
        })
      )
    yield
  }
}
