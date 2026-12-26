import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { yard } from './plans/christchurchYards'

// Yards between the streets round Christ Church. The plan states what was measured.
type Form = {
  eaves: number
  ridge?: number
  wall: string
  roof: string
  doors: number
  door: string
  front: number
  plan?: Vec2[]
}

/** Low outbuilding on a mapped plan of four sides. `front` is the side with the doors. */
function outbuilding(
  k: Kit,
  site: Feature,
  { eaves, ridge = eaves, wall, roof, doors, door, front, plan }: Form
) {
  const ring = plan ?? site.points,
    n = ring.length
  const [a, b, c] = [0, 1, 2].map((i): Vec2 => ring[(front + i) % n])
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    d = Math.hypot(c[0] - b[0], c[1] - b[1])
  const finish = masonry(wall)
  k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    k.box(0, eaves / 2 - 0.2, 0, w, eaves + 0.4, d, finish)
    if (ridge > eaves) {
      const pitch = Math.atan2(ridge - eaves, d / 2),
        run = Math.hypot(ridge - eaves, d / 2) + 0.2
      for (const s of [-1, 1])
        k.box(0, (eaves + ridge) / 2 + 0.02, (s * d) / 4, w + 0.24, 0.07, run, roof, s * pitch)
      for (const s of [-1, 1]) {
        const x = (s * w) / 2,
          [p, q] = s > 0 ? [d / 2, -d / 2] : [-d / 2, d / 2]
        k.tri([x, eaves, p], [x, eaves, q], [x, ridge, 0], finish)
      }
    } else {
      k.box(0, eaves + 0.06, 0, w + 0.2, 0.14, d + 0.2, roof)
      k.box(0, eaves - 0.06, 0, w + 0.1, 0.12, d + 0.1, 'matte:#ddd9cd')
    }
    // The outline runs either way round, so the doors take the side which `front` names.
    const mid: Vec2 = [(a[0] + b[0]) / 2 - (a[0] + c[0]) / 2, (a[1] + b[1]) / 2 - (a[1] + c[1]) / 2]
    const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
    const side = Math.sign(mid[0] * Math.sin(yaw) + mid[1] * Math.cos(yaw)) || 1
    const wide = doors > 1 ? 2.2 : 0.9,
      high = Math.min(2.05, eaves - 0.35)
    for (let i = 0; i < doors; i++) {
      const x = ((i + 0.5) / doors - 0.5) * (w - 0.3)
      k.box(x, high / 2, side * (d / 2 + 0.005), wide + 0.16, high + 0.1, 0.05, 'matte:#d9d6cb')
      k.box(x, high / 2, side * (d / 2 + 0.025), wide, high, 0.05, 'matte:' + door)
      for (let j = 1; j < 6; j++)
        k.box(x, (j * high) / 6, side * (d / 2 + 0.052), wide - 0.04, 0.018, 0.012, 'matte:#6d716c')
    }
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    // Garages on Tredgold Lane
    w137144562: (k, site) => outbuilding(k, site, { eaves: 2.55, wall: 'gault:#b3a27c', roof: 'matte:#4a4c4d', doors: 5, door: '#c9ccc6', front: 0 }), // prettier-ignore
    w171900527: (k, site) => outbuilding(k, site, { eaves: 3.05, wall: 'gault:#a8946c', roof: 'matte:#55585a', doors: 1, door: '#4d5f57', front: 0 }), // prettier-ignore
    w171900528: (k, site) => outbuilding(k, site, { eaves: 2.5, ridge: 3.6, wall: 'gault:#a8946c', roof: 'slate:#5d6266', doors: 1, door: '#5b4a3c', front: 2, plan: [[946.2, -494.1], [952.5, -495.3], [953.9, -488.6], [947.3, -488.2]] }), // prettier-ignore
  },
} satisfies Place
