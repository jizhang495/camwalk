import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { coniston } from './plans/conistonRoadTrees'

// John Sutton, 3 February 2021, Geograph 6745102. Keep the
// Grove's stems. These offsets meet their lean 2.02 m above the grass.
// Local X runs along w4235904 and positive Z points towards the houses.
const yaw = Math.atan2(132.5, 34.7)
const forks: Vec2[] = [
  [-0.09, 0.19],
  [0.05, -0.08],
  [-0.2, -0.06],
  [-0.05, -0.1],
  [-0.11, 0.15],
  [0.1, 0.04],
]

function crown(k: Kit, height: number, width: number, index: number) {
  const [x, z] = forks[index]
  const bark = 'bark:#756651'
  for (const side of [-1, 1]) k.rod(x, 2.02, z, side * 0.71, 2.93, 0.17 + side * 0.18, 0.036, bark, 5)
  k.rod(x, 2.02, z, 0.09, 3.43, 0.76, 0.042, bark, 5)

  const rand = rng(6745102 + index)
  const { core, tints, light = 1 } = foliage(index % 2 ? '#91a54d' : '#879c49')
  // Lay the twigs around a rounded head. Turn each one in its tangent
  // plane and fold its corners back onto the head so the tips follow the
  // curve even at the narrow summit. Leave gaps between the outer sprays.
  function head(u: number, v: number, low: number, high: number, along: number, depth: number, count: number) {
    const middle = (low + high) / 2,
      rise = (high - low) / 2
    k.ball(u, middle, v, along * 0.76, rise * 0.76, depth * 0.74, core)
    for (let i = 0; i < count; i++) {
      const t = (2 * (i + rand())) / count - 1,
        flat = Math.sqrt(1 - t * t)
      const a = 2.4 * i + rand(0.6),
        c = Math.cos(a),
        s = Math.sin(a)
      const turn = rand(3.6) - 1.8,
        tilt = Math.sin(turn),
        lift = Math.cos(turn)
      const reach = 0.82 + rand(0.11)
      const length = 0.5 + rand(0.24)
      const shade = light * (1.09 + 0.16 * t + rand(0.18))
      leafCard(
        k,
        (across, up) => {
          const stem = (up - 0.36) * length,
            side = across * length * 0.22
          const round = stem * tilt + side * lift,
            climb = stem * lift - side * tilt
          const radial = flat - t * climb
          const scale = (reach + up * 0.044) / Math.sqrt(1 + round * round + climb * climb)
          return [
            u + along * scale * (c * radial - s * round),
            middle + rise * scale * (t + flat * climb),
            v + depth * scale * (s * radial + c * round),
          ]
        },
        tints[i % tints.length],
        [0.84 * shade, 1.29 * shade]
      )
    }
  }

  // The round heads hang over the parked cars as well as the verge.
  // Set the lowest forks over the grass and lift the outer tips.
  const skirt = 2.26 + rand(0.13)
  const stagger = rand(0.36) - 0.18
  head(0, 0.16, skirt, height - 0.18, width * 0.49, width * 0.43, 152)
  head(stagger, -0.42, 2.98, height - 0.28 - rand(0.17), width * 0.42, width * 0.36, 86)
  head(-stagger, 0.53, 2.84, height, width * 0.44, width * 0.35, 74)
}

export default {
  *paint(k) {
    for (const [i, [x, z, height, width]] of coniston.entries()) {
      const turn = i < 3 ? yaw : yaw + Math.PI
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, turn, () => crown(k, height, width, i)))
      yield
    }
  },
} satisfies Place
