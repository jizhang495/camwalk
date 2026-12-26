import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { leafCard } from '../plants'

type V = [number, number, number]
const needles = ['#b4c6ae', '#a0b69e', '#c3d2b6', '#93aa92']

/**
 * The deodar in front of Kingsford House. Its boughs lie in level plates, and the
 * old crown is broad and flat on top. Height and spread follow the survey of 2022, the
 * shape of each bough is an estimate. `free` says whether a point is outside the house.
 */
export function deodar(
  k: Kit,
  [x, z]: Vec2,
  height: number,
  radius: number,
  free: (x: number, y: number, z: number) => boolean
) {
  const r = rng(1455)
  const bark = '#5f554b'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 0.2, 0, 0.42, 0.58, 0.5, bark, 10)
      const stops = [0.35, height * 0.35, height * 0.7, height - 0.9]
      for (let i = 1; i < stops.length; i++) {
        const thick = (y: number) => 0.05 + 0.37 * (1 - y / height)
        k.cyl(
          0,
          (stops[i - 1] + stops[i]) / 2,
          0,
          thick(stops[i]),
          thick(stops[i - 1]),
          stops[i] - stops[i - 1],
          bark,
          9
        )
      }
      const tiers = 13
      for (let i = 0; i < tiers; i++) {
        const f = i / (tiers - 1),
          y = 2.5 + (height - 3) * f
        const reach = radius * Math.min(1, 0.78 + f) * Math.sqrt(1.12 - f ** 2.6)
        const boughs = 7
        for (let j = 0; j < boughs; j++) {
          const turn = i * 1.1 + ((j + r(0.5)) * Math.PI * 2) / boughs,
            root = y + r(0.7) - 0.35
          let long = reach * (0.68 + r(0.42))
          while (
            long > 0.6 &&
            !free(x + (long + 0.4) * Math.cos(turn), root, z + (long + 0.4) * Math.sin(turn))
          )
            long *= 0.85
          bough(k, r, root, turn, long, 0.035 + 0.06 * (1 - f), bark)
        }
      }
    })
  )
}
function bough(
  k: Kit,
  r: ReturnType<typeof rng>,
  y: number,
  a: number,
  long: number,
  thick: number,
  bark: string
) {
  const [c, s] = [Math.cos(a), Math.sin(a)]
  const at = (t: number): V => {
    const out = long * t
    return [c * out, y + long * (0.2 * t - 0.26 * t * t), s * out]
  }
  k.rod(...at(0), ...at(0.55), thick, bark, 5)
  k.rod(...at(0.55), ...at(0.98), thick * 0.55, bark, 4)
  const n = Math.max(3, Math.round(long * 2.5))
  for (let i = 0; i <= n; i++) {
    const t = 0.2 + (0.8 * i) / n,
      p = at(t)
    for (const side of i === n ? [0] : [-1, 1]) {
      // Shoots spread level on both sides of the bough and hang at their ends.
      const turn = a + side * (0.75 + r(0.45)),
        size = (0.72 + r(0.4)) * (side ? 1.2 - 0.4 * t : 1.1) * Math.min(1, 0.5 + long / 4)
      const [e, g] = [Math.cos(turn), Math.sin(turn)],
        roll = r(0.7) - 0.35,
        fall = 0.24 + r(0.36)
      leafCard(
        k,
        (u, v) => [
          p[0] + e * v * size - g * u * size * 0.3,
          p[1] + 0.03 - fall * size * v * v + u * roll * size * 0.3,
          p[2] + g * v * size + e * u * size * 0.3,
        ],
        needles[Math.floor(r(4))],
        [0.55, 0.75 + 0.3 * t]
      )
    }
  }
}
