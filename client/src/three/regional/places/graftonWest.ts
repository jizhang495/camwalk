import { absolute, terrain, type Kit } from '../../kit'
import { cut } from '../cutLetters'
import { mark, paintFittings } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { fittings, yard } from './plans/graftonWest'

// Mr Ignavy, 21 August 2026, https://www.geograph.org.uk/photo/8392589.
// Read the two visible inlays as S towards City Road and W towards Fitzroy
// Street. Estimate their sizes and the covers from the shop corner.
function inlays(k: Kit) {
  terrain(k, () => {
    const letter = (x: number, z: number, yaw: number, text: string, wide: number) =>
      k.at(x, 0, z, yaw, () => {
        k.convexGround(
          [
            [-1.5, -1.65],
            [-1.5, 1.65],
            [1.5, 1.65],
            [1.5, -1.65],
          ],
          0.004,
          'honedStone:#514d46'
        )
        cut(k, text, wide, 1.68, 'honedStone:#999383', (u, v) => [u, 0.012, 0.84 - v], 0.064)
      })
    letter(959.45, -295.1, Math.PI - 0.11, 'S', 1.16)
    letter(950.55, -305.14, Math.PI / 2 - 0.11, 'W', 1.85)
    for (const [x, z] of [
      [963.5, -301],
      [960.8, -303],
      [958.3, -305.3],
    ])
      k.at(x, 0, z, -0.76, () => {
        k.convexGround(
          [
            [-0.14, -0.17],
            [-0.14, 0.17],
            [0.14, 0.17],
            [0.14, -0.17],
          ],
          0.003,
          'metal:#756453'
        )
        k.convexGround(
          [
            [-0.12, -0.15],
            [-0.12, 0.15],
            [0.12, 0.15],
            [0.12, -0.15],
          ],
          0.009,
          'grate:#887b6e'
        )
      })
  })
}

// The two strings share an eye above the corner sign at No. 38.
// Estimate the far fixings on the brick piers between the projecting bays opposite.
function festoons(k: Kit) {
  absolute(k, () => {
    const x = 952.86,
      z = -299.58,
      y = k.ground(x, z) + 5.68
    const wire = 'metal:#3a3833'
    function span(u: number, v: number, sag: number) {
      const rise = k.ground(u, v) + 5.95 - y
      const n = Math.round(Math.hypot(u - x, v - z) / 1.1)
      const point = (t: number): P3 => [x + t * (u - x), y + t * rise - 4 * sag * t * (1 - t), z + t * (v - z)]
      for (let i = 0; i < n; i++) {
        const p = point(i / n)
        k.rod(...p, ...point((i + 1) / n), 0.009, wire, 4)
        if (!i) continue
        k.cyl(p[0], p[1] - 0.035, p[2], 0.019, 0.019, 0.07, wire, 6)
        k.cyl(p[0], p[1] - 0.112, p[2], 0.024, 0.036, 0.088, '#eedfc1', 6)
      }
    }
    span(956.42, -315.2, 0.44)
    span(948.02, -314.42, 0.65)
  })
}

// Square at Fitzroy Street and the lanes behind the Grafton Centre. The plan names the photographs.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    inlays(k)
    yield
    festoons(k)
    yield
    yield* paintFittings(k, fittings)
    for (const z of [-395.1, -398, -400.9, -403.8, -406.7])
      mark(k, [[973.8, z], [978.6, z - 0.6]], { wide: 0.09, y: -0.018 }) // prettier-ignore
  },
} satisfies Place
