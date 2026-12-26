import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { inFrame, side, sides } from './newnhamLibrary'

// Long covered cycle store between the Rosalind Franklin Building and Ridley
// Hall. See blocks/w160959057.ts for what is known of it.
const steel = 'enamel:#3b4044',
  sheet = 'enamel:#5d6366',
  board = 'matte:#6b6357',
  gap = '#26241f',
  hoop = '#9da2a3'
const top = 2.62

/** Bicycle in a few straight pieces, for the shade of a rack. Its front points along Z. */
function cycle(k: Kit, tint: string) {
  const tyre = '#2b2a2c'
  for (const hub of [-0.52, 0.52])
    for (let i = 0; i < 10; i++) {
      const [a, b] = [i, i + 1].map((n) => (n * Math.PI) / 5)
      k.rod(0, 0.35 + 0.33 * Math.cos(a), hub + 0.33 * Math.sin(a), 0, 0.35 + 0.33 * Math.cos(b), hub + 0.33 * Math.sin(b), 0.02, tyre, 4) // prettier-ignore
    }
  const line = (a: Vec2, b: Vec2, r: number, finish = tint) => k.rod(0, a[1], a[0], 0, b[1], b[0], r, finish, 5)
  line([-0.52, 0.35], [-0.02, 0.31], 0.014)
  line([-0.52, 0.35], [-0.2, 0.82], 0.012)
  line([-0.02, 0.31], [-0.24, 0.95], 0.017)
  line([-0.02, 0.31], [0.38, 0.8], 0.018)
  line([-0.2, 0.8], [0.37, 0.84], 0.016)
  line([0.34, 1.02], [0.52, 0.35], 0.016)
  k.box(0, 0.97, -0.25, 0.14, 0.05, 0.26, '#3a2d26')
  k.box(0, 1.04, 0.32, 0.5, 0.03, 0.05, '#4a4a4a')
}

/** The outline runs from its south-east corner north, west and back south. */
export function cycleStore(k: Kit, site: Feature) {
  inFrame(k, site, 2, 3, (p, base) => {
    const long = p[3][0],
      deep = -(p[0][1] + p[1][1]) / 2,
      inner = -1.95,
      posts = 19
    // Boards on the two ends and the back, and a screen behind the racks.
    for (const [a, b] of [
      [p[3], p[0]],
      [p[0], p[1]],
      [p[1], p[2]],
    ] as [Vec2, Vec2][])
      side(k, a, b, (w) => {
        k.box(0, (base + top) / 2, -0.06, w, top - base, 0.08, board)
        const n = Math.max(3, Math.round(w / 3.35))
        for (let i = 0; i <= n; i++) k.box((w - 0.1) * (i / n - 0.5), (base + top) / 2, -0.01, 0.1, top - base, 0.05, steel) // prettier-ignore
        const joints = w < 10 ? Math.round(w / 0.2) : 0
        for (let i = 1; i < joints; i++) k.box(w * (i / joints - 0.5), top / 2, -0.019, 0.014, top - 0.1, 0.006, gap) // prettier-ignore
      })
    k.box(long / 2, (0.05 + top) / 2, inner, long - 0.2, top - 0.05, 0.05, board)
    for (let y = 0.35; y < top; y += 0.32) k.box(long / 2, y, inner + 0.027, long - 0.3, 0.022, 0.006, gap)
    // Roof with a thin edge, a gutter and beams over the posts.
    k.box(long / 2, top + 0.13, -deep / 2 + 0.02, long + 0.3, 0.1, deep + 0.45, sheet)
    k.box(long / 2, top + 0.19, -deep / 2 + 0.02, long + 0.16, 0.03, deep + 0.3, 'felt:#66686a')
    k.box(long / 2, top + 0.03, -0.1, long, 0.12, 0.09, steel)
    for (let i = 0; i < posts; i++) {
      const x = 0.06 + (i * (long - 0.12)) / (posts - 1)
      k.box(x, (base + top) / 2, -0.1, 0.09, top - base, 0.09, steel)
      k.box(x, top - 0.02, inner / 2, 0.07, 0.12, -inner, steel)
    }
    k.box(long / 2, 0.01, inner / 2, long - 0.2, 0.05, -inner - 0.1, 'concrete:#a9a59b')
    // Stands in every other bay, set square to the front, with a few cycles.
    const step = (long - 0.12) / (posts - 1)
    for (let i = 0; i < posts - 1; i++)
      for (const t of [0.28, 0.72]) {
        const x = 0.06 + (i + t) * step
        for (const s of sides) k.box(x, 0.4, -1 + s * 0.36, 0.045, 0.78, 0.045, hoop)
        k.box(x, 0.79, -1, 0.045, 0.045, 0.77, hoop)
      }
    ;[
      [1.28, '#30594e'],
      [4.72, '#7c3a30'],
      [10.28, '#3b4f6b'],
    ].forEach(([i, tint], j) =>
      k.at(0.18 + (i as number) * step, 0.03, -0.98, j % 2 ? 0.04 : Math.PI - 0.05, () =>
        cycle(k, tint as string)
      )
    )
  })
}
