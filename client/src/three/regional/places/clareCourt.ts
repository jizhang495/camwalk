import { rigid, terrain, type Kit } from '../../kit'
import { pave } from '../castleEndGround'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { bench, boardPoint, chess, lamps, stones, yard } from './plans/clareCourt'

// Drive, walls, planting and the chess court of Clare's Castle Court. The plan names the
// photographs and says what is an estimate.

/** Radius and height of each turned part of a chessman, from the ground up, for a height of one. */
const turned: [radius: number, top: number][] = [
  [0.25, 0.12],
  [0.2, 0.22],
  [0.13, 0.34],
  [0.09, 0.62],
  [0.17, 0.67],
  [0.11, 0.74],
]
const heights = [0.72, 0.8, 0.86, 1.02, 1.1, 0.86, 0.8, 0.72]
function chessman(k: Kit, x: number, z: number, tall: number, kind: number, tint: string) {
  rigid(k, k.ground(x, z), () => {
    let low = 0
    for (const [r, top] of turned) {
      const h = (top - low) * tall
      k.cyl(x, low * tall + h / 2, z, r * 0.62 * (r > 0.2 ? 1 : 0.95), r * 0.74, h, tint, 10)
      low = top
    }
    const y = 0.74 * tall
    if (kind === 0) k.cyl(x, y + 0.08, z, 0.12, 0.1, 0.16, tint, 10)
    else if (kind === 1) {
      k.box(x, y + 0.09, z, 0.1, 0.22, 0.14, tint, 0.3, chess.yaw)
      k.box(
        x + 0.07 * Math.sin(chess.yaw),
        y + 0.14,
        z + 0.07 * Math.cos(chess.yaw),
        0.09,
        0.09,
        0.18,
        tint,
        0.2,
        chess.yaw
      )
    } else if (kind > 2) {
      k.cyl(x, y + 0.1, z, 0.12, 0.07, 0.2, tint, 10)
      k.ball(x, y + 0.23, z, 0.05, 0.05, 0.05, tint)
    } else k.ball(x, y + 0.07, z, 0.1, 0.12, 0.1, tint)
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    // Pavement of Chesterton Lane to the foot of the garden wall, and to the white house beside it
    pave(k, [[-117.9, -832], [-131.4, -813.5], [-133, -810.3], [-133.4, -808.6], [-131.9, -808.5], [-127.8, -815], [-119.7, -825.5], [-116.2, -829.2], [-115.9, -830.9]], -0.036, 'pavement:#dbd6cb') // prettier-ignore
    pave(k, [[-115.95, -830.9], [-107, -841.9], [-104.4, -841.9], [-105.4, -840], [-112, -834.4], [-114.6, -831.2]], -0.036, 'pavement:#dbd6cb') // prettier-ignore
    yield
    // Pale and dark squares of the board between the pavers.
    terrain(k, () => {
      const s = chess.square / 2
      for (let i = 0; i < 64; i++) {
        const [file, rank] = [i % 8, i >> 3]
        const p = (a: number, b: number): [number, number, number] => {
          const [x, z] = boardPoint(file + a, rank + b)
          return [x, -0.026, z]
        }
        const tint = (file + rank) % 2 ? 'pavement:#d3cab6' : 'pavement:#6b6458'
        const [a, b, c, d] = [p(-0.5, 0.5), p(0.5, 0.5), p(0.5, -0.5), p(-0.5, -0.5)]
        if (s > 0) k.tri(a, b, c, tint), k.tri(a, c, d, tint)
      }
    })
    for (let i = 0; i < 32; i++) {
      const file = i % 8,
        rank = [0, 1, 6, 7][i >> 3],
        back = rank === 0 || rank === 7
      const [x, z] = boardPoint(file, rank)
      const kind = Math.min(file, 7 - file)
      chessman(
        k,
        x,
        z,
        back ? heights[file] : 0.62,
        back ? (kind === 3 ? 3 : kind) : 2,
        rank < 2 ? '#2a2b2c' : '#e9e7e0'
      )
    }
    yield
    for (const { at, yaw, w } of stones)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], yaw, () => k.ball(0, 0.17, 0, w / 2, 0.24, w * 0.31, '#77776f'))
      )
    for (const [x, z] of lamps)
      rigid(k, k.ground(x, z), () => {
        k.cyl(x, 1.55, z, 0.045, 0.06, 3.1, '#1f2224', 8)
        k.cyl(x, 3.12, z, 0.1, 0.06, 0.1, '#1f2224', 8)
        k.ball(x, 3.36, z, 0.23, 0.23, 0.23, '#dfe2df')
        k.cyl(x, 3.48, z, 0.13, 0.25, 0.2, '#2a2d30', 12)
      })
    rigid(k, k.ground(...bench.at), () =>
      k.at(bench.at[0], 0, bench.at[1], bench.yaw, () => {
        const oak = 'wood:#9a8468'
        for (const s of [-1, 1]) {
          k.box(s * 0.72, 0.21, 0.2, 0.07, 0.46, 0.07, oak)
          k.box(s * 0.72, 0.42, -0.2, 0.07, 0.9, 0.07, oak, -0.1)
          k.box(s * 0.72, 0.62, 0.02, 0.06, 0.05, 0.5, oak)
        }
        for (let i = 0; i < 4; i++) k.box(0, 0.44, 0.2 - i * 0.12, 1.5, 0.035, 0.1, oak)
        for (let i = 0; i < 4; i++) k.box(0, 0.56 + i * 0.1, -0.2 - i * 0.012, 1.5, 0.07, 0.03, oak, -0.1)
      })
    )
  },
} satisfies Place
