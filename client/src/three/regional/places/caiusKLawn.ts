import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { hedge, pave, type P3 } from '../placeParts'
import { at, border, screen, screenDepth, screenHeight, walk } from './plans/caiusKLawn'

// Two broad courses along the lawn. The wider landing and return keep
// their three narrower courses and meet the centre of the recessed door.
function flags(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, across = 1) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1],
    length = Math.hypot(dx, dz)
  pave(k, [a, b, c, d], 0.009, 'wornFlags:#cebc8d', ([x, z]) => [
    (0.91 * ((x - a[0]) * dx + (z - a[1]) * dz)) / length,
    (across * ((z - a[1]) * dx - (x - a[0]) * dz)) / length,
  ])
}

// The clipped plants swell out above their feet. The shoots grow from
// the rounded sides as well as the top, following the actual trimmed mesh.
function gardenHedge(k: Kit, line: Vec2[], low: boolean) {
  const r = rng(low ? 2574 : 7591)
  const { tints, light = 1 } = foliage(low ? '#b5ab87' : '#889856')
  const half: P3[] = [
    [-0.29, 0, 0.67],
    [-0.43, 0.29, 1.21],
    [-0.5, 0.57, 1.31],
    [-0.45, 0.79, 1.24],
    [-0.3, 0.93, 1.13],
  ]
  const opposite = half
    .slice()
    .reverse()
    .map(([x, y, v]): P3 => [-x, y, v])
  hedge(k, line, low ? 0.27 : screenHeight, low ? 0.68 : screenDepth, low ? '#c8bb92' : '#91a25c', {
    profile: [...half, [0, 1, 1.1], ...opposite],
    repeat: low ? 3.1 : 2.5,
    variation: 1.4,
    tips(a, b) {
      const dx = b[5][0] - a[5][0],
        dz = b[5][2] - a[5][2]
      const span = Math.hypot(dx, dz)
      const count = Math.round(span * (low ? 32 : 52))
      for (let i = 0; i < count; i++) {
        const t = (i + r()) / count
        // The tall hedge presents its negative side to the path.
        const sign = i % (low ? 2 : 4) === 0 ? 1 : -1
        const h = 0.8 + r(4.2)
        const section = 5 + sign * (5 - h)
        const j = Math.floor(section)
        const centre = (axis: number) => {
          const along = (n: number) => a[n][axis] + (b[n][axis] - a[n][axis]) * t
          return along(j) + (along(j + 1) - along(j)) * (section - j)
        }
        const x = centre(0),
          y = centre(1),
          z = centre(2)
        const up = low ? 0.08 + r(0.105) : 0.14 + r(0.22)
        const lean = (r() - 0.5) * up,
          width = low ? 0.053 : 0.101
        const out = (0.04 + r(0.105)) * (low ? 0.69 : 1)
        leafCard(
          k,
          (u, v) => {
            const run = (sign * (width * u + lean * v)) / span
            const reach = (sign * (0.009 + out * v)) / span
            return [x + run * dx - reach * dz, y + v * up, z + run * dz + reach * dx]
          },
          tints[Math.floor(r(tints.length))],
          [0.74 * light, 1.28 * light]
        )
      }
    },
  })
}

function* paint(k: Kit) {
  const edge = (z: number, offset: number) => at(walk(z) + offset, z)
  const soil = 'aggregate:#806747'
  const half = 0.57
  flags(k, edge(3.25, -half), edge(29, -half), edge(29, half), edge(3.25, half), 0.8)
  flags(k, edge(1.9, -half), at(-1.885, 1.9), at(-1.885, 3.25), edge(3.25, -half))
  flags(k, at(-3.235, -1.59), at(-3.235, 1.9), at(-1.885, 1.9), at(-1.885, -1.59))
  yield
  pave(
    k,
    [
      at(2.06, 0.15),
      at(25.8, 0.15),
      at(25.8, 30.2),
      edge(30.2, 1.32),
      edge(3.25, 1.32),
      at(-1.885, 3.25),
      at(-1.885, 2.16),
      at(2.06, 2.16),
    ],
    -0.008,
    'grass:#a1ce59'
  )
  for (const [a, b] of [
    [-1.86, -half],
    [half, 1.32],
  ]) {
    pave(k, [edge(3.25, a), edge(29, a), edge(29, b), edge(3.25, b)], -0.008, soil)
  }
  pave(k, [at(-1.885, 0.08), at(2.06, 0.08), at(2.06, 2.16), at(-1.885, 2.16)], -0.008, soil)
  pave(k, [at(-9.62, 0.89), at(-5.13, 0.89), at(-5.13, 1.9), at(-9.62, 1.9)], -0.008, soil)
  yield

  const r = rng(206376728)
  gardenHedge(k, screen, false)
  yield
  gardenHedge(k, border, true)
  yield

  function shrub(u: number, v: number, w: number, h: number, tint: string) {
    const [x, z] = at(u, v)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], w, h, foliage(tint), {
        seed: r(100),
        size: Math.min(w * 0.29, 0.23),
        cards: Math.round(20 + 27 * h * (1 + w * 0.62)),
      })
    )
  }
  // The two upright evergreens frame a looser pale shrub. Keep the beds
  // below the arched windows low and leave the verandah steps accessible.
  shrub(-1.44, 0.96, 0.81, 2.17, '#435f2a')
  shrub(1.56, 1.32, 0.91, 2.3, '#48632e')
  shrub(-0.38, 1.04, 1.97, 2.44, '#b8b88c')
  shrub(0.56, 1.1, 1.73, 2.25, '#afb188')
  shrub(-0.07, 1.76, 0.86, 1.49, '#9da475')
  shrub(-1.12, 1.72, 0.79, 0.42, '#72904c')
  yield
  for (let i = 0; i < 9; i++) {
    shrub(-9.34 + 0.48 * i, 1.28 + r(0.23), 0.53 + r(0.24), 0.15 + r(0.19), '#68853f')
  }
  shrub(4.72, 0.71, 0.83, 0.32, '#658039')
  shrub(5.44, 0.8, 0.85, 0.24, '#879044')
  shrub(7.86, 0.93, 1.28, 0.84, '#8f956c')
  shrub(8.68, 0.86, 0.94, 0.68, '#9e9e78')
}

export default { paint } satisfies Place
