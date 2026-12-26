import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { strip } from '../ruralParts'
import { paintYard } from '../yardParts'
import { long, onTrack, poles, reach, yard } from './plans/bramptonAllotments'

// Plots of the Fairfax Road Allotments: dug beds of dark soil with rows of winter greens,
// covered or fallow patches between them and mown grass paths. What grows where is invented.
// The sources and everything that stops a walker are in the plan.
const soils = ['grass:#6d5741', 'grass:#7b6349', 'grass:#5f4d3b'],
  greens = ['#5f7f63', '#6d8f4a', '#4f7238', '#7f9361', '#5a7a74', '#8a9a55'],
  sheet = 'matte:#33363a',
  straw = 'grass:#b8a672',
  cane = 'matte:#b59f74'

/** A low ridge of leaves along a row, uneven from plant to plant. */
function crops(k: Kit, a: Vec2, b: Vec2, high: number, wide: number, tint: string, r: ReturnType<typeof rng>) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.max(2, Math.round(d / 0.95))
  const [u, v] = [((a[1] - b[1]) / d) * wide, ((b[0] - a[0]) / d) * wide]
  const rib = Array.from({ length: n + 1 }, (_, i) => {
    const x = a[0] + ((b[0] - a[0]) * i) / n,
      z = a[1] + ((b[1] - a[1]) * i) / n,
      y = k.ground(x, z),
      // The last plant at either end is low.
      by = i && i < n ? 0.62 + r(0.6) : 0.12
    return [
      [x - u * by, y - 0.03, z - v * by],
      [x + (r() - 0.5) * 0.1, y + high * by, z + (r() - 0.5) * 0.1],
      [x + u * by, y - 0.03, z + v * by],
    ] as [number, number, number][]
  })
  for (let i = 1; i <= n; i++)
    for (const j of [0, 1]) {
      const [p, q, s, t] = [rib[i - 1][j], rib[i][j], rib[i][j + 1], rib[i - 1][j + 1]]
      const uv: [number, number][] = [
        [i - 1, j],
        [i, j],
        [i, j + 1],
        [i - 1, j + 1],
      ]
      k.tri(p, s, q, 'foliage:' + tint, [uv[0], uv[2], uv[1]])
      k.tri(p, t, s, 'foliage:' + tint, [uv[0], uv[3], uv[2]])
    }
}

const place: Place = {
  // Mown grass, a little worn where barrows pass.
  ribbon(k, _, i, s) {
    strip(k, s, -1.5, 1.5, 'grass:#b4c283', -0.016)
    for (const side of [-1, 1]) strip(k, s, side * 0.36, side * 0.8, 'grass:#b5a877', -0.011)
    // Bare earth at the gap in the railing.
    if (!i) strip(k, s, -1.3, 1.3, 'aggregate:#a79678', -0.007, 5 / s.d, 9.5 / s.d)
  },
  *paint(k) {
    const deep = 6.1,
      pitch = 7
    for (let i = 0; (i + 1) * pitch + 14 < long - 8; i++)
      for (const side of [-1, 1] as const) {
        const r = rng(4100 + i * 2 + (side + 1) / 2)
        const s = 14 + i * pitch,
          end = Math.min(reach(s, side), reach(s + deep, side)) - 1.5
        // Beds of 3 to 6 m with a narrow path between them.
        for (let out = 2.3; out < end - 2.5; ) {
          const size = Math.min(3 + r(3.4), end - out),
            kind = r()
          const at = (u: number, v: number) => onTrack(s + u, side * (out + v))
          const bed = [at(0, 0), at(deep, 0), at(deep, size), at(0, size)]
          if (kind < 0.8) pave(k, bed, 0.012, kind > 0.72 ? sheet : kind > 0.66 ? straw : soils[Math.floor(r(3))])
          if (kind < 0.5) {
            const tint = greens[Math.floor(r(greens.length))],
              tall = kind < 0.16,
              gap = tall ? 0.95 : 0.62
            absolute(k, () => {
              for (let v = 0.4; v < size - 0.3; v += gap)
                crops(
                  k,
                  at(0.35, v),
                  at(deep - 0.35 - (r() < 0.3 ? r(2.6) : 0), v),
                  tall ? 0.62 : 0.24,
                  tall ? 0.36 : 0.17,
                  tint,
                  r
                )
            })
          }
          out += size + (r() < 0.25 ? 1.1 : 0.35)
        }
        yield
      }
    for (const line of poles) {
      along(k, line, 9, (size) => {
        const n = Math.round(size / 0.42)
        for (let i = 0; i <= n; i++) {
          const x = (i / n - 0.5) * size
          for (const s of [-1, 1]) k.rod(x, 0, s * 0.36, x + 0.03 * s, 2.02, -s * 0.06, 0.011, cane, 5)
        }
        k.rod(-size / 2 - 0.1, 1.86, 0, size / 2 + 0.1, 1.86, 0, 0.012, cane, 5)
      })
    }
    yield
    yield* paintYard(k, yard)
  },
}
export default place
