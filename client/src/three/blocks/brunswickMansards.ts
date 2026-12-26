import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { dome, fin, lintel } from '../regional/northTerrace'
import { darkSlate, plainDoor, tilted } from '../regional/parsonageParts'
import { slope } from '../regional/wesleyCourt'
import { at, elevation, masonry, mix, opening, panel, type Opening } from './botolphMasonry'

// Two staggered rows at the eastern end of the Common, continuing the
// materials and the sloping glazing of the two neighbours by Parsonage Street.
export type Front = {
  lower: number[]
  upper: number[]
  frame: string
  door: string
  pair: [number, number]
}

export const tile = darkSlate.tint
const brickHead = 5.6,
  lean = 0.95

// Thin aluminium frames. Positions are fractions measured across the opening
// and deliberately differ between replacement sets in neighbouring houses.
function ribbon(k: Kit, o: Opening, posts: number[], frame: string, seed: number) {
  const { x, w, sill, head, depth } = o,
    y = (head + sill) / 2,
    h = head - sill,
    z = -depth
  panel(k, x, y, z, w, h, frame)
  panel(k, x, y, z + 0.012, w - 0.124, h - 0.118, seed % 2 ? 'glass:#556673' : 'glass:#475965', 1, 0.72)
  for (const t of posts) k.box(x + (t - 0.5) * w, y, z + 0.048, 0.065, h - 0.08, 0.075, frame)
  k.box(x, sill - 0.031, -0.01, w + 0.1, 0.085, 0.28, '#aaa498')
}

export function brunswickMansards(k: Kit, b: Feature, brick: string, top: number, fronts: Front[]) {
  const [a, d, c, f] = b.points,
    n = fronts.length
  // The flat deck stops short of the two long walls. Keep each sloping
  // face on the actual line of the wall, even on the slightly skew east row.
  const along = (i: number) =>
    Math.hypot(b.points[i][0] - b.points[(i + 1) % 4][0], b.points[i][1] - b.points[(i + 1) % 4][1])
  const l = lean / along(3),
    r = lean / along(1)
  const rim = [mix(a, f, l), mix(d, c, r), mix(c, d, r), mix(f, a, l)]
  slope(k, '#6d7071', ...rim.map((v) => at(v, top)))
  for (const i of [0, 2]) {
    const u = b.points[i],
      v = b.points[i + 1],
      rear = i === 0
    slope(k, tile, at(u, brickHead), at(v, brickHead), at(rim[i + 1], top), at(rim[i], top))
    elevation(k, b, u, v, (w, base, grade) => {
      const span = w / n,
        cut: Opening[] = []
      fronts.forEach((p, j) => {
        const x = span * (rear ? (n - 1) / 2 - j : j - (n - 1) / 2)
        const upper = opening(x, span - (rear ? 1.48 : 1.02), 3.25, 4.85, 0.103)
        cut.push(upper)
        ribbon(k, upper, rear ? [0.41, 0.71] : p.upper, p.frame, j)
        lintel(k, x, 4.87, span - 0.58)
        if (rear) {
          const left = j % 2 === 0 ? -1 : 1
          const door = x + left * 1.59,
            foot = grade(door) + 0.085
          const entry = opening(door, 0.99, foot, 2.46, 0.205)
          const patio = opening(
            x - left * 0.76,
            2.84,
            Math.max(0.27, grade(x - left * 0.76) + 0.05),
            2.39,
            0.107
          )
          cut.push(entry, patio)
          panel(k, door, (foot + entry.head) / 2, -entry.depth, entry.w, entry.head - foot, '#353535')
          plainDoor(k, door, entry.w, foot, entry.head, p.door, { z: -0.17, boards: 4, pane: [0.52, 0.89] })
          ribbon(k, patio, [0.33, 0.66], p.frame, j + 1)
        } else {
          const lower = opening(x, span - 1.08, 0.77, 2.33, 0.115)
          cut.push(lower)
          ribbon(k, lower, p.lower, p.frame, j + 1)
          dome(k, x + 0.53, 4, top)
        }
        lintel(k, x, rear ? 2.48 : 2.35, span - 0.58)
        const slant = lean / (top - brickHead)
        if (rear) tilted(k, x, 2.45, [6.01, top - 0.49], brickHead, slant, [1, 1], p.frame)
        else
          for (const s of [-1, 1])
            tilted(k, x + s * 1.19, p.pair[s < 0 ? 0 : 1], [5.98, top - 0.42], brickHead, slant, [1], p.frame)
      })
      masonry(k, w, base, brickHead, brick, cut)
      for (let j = 0; j <= n; j++) {
        const x = w * (j / n - 0.5) + (j === 0 ? 0.12 : j === n ? -0.12 : 0)
        fin(k, x, brickHead, rear ? 0.115 : 0.2, 0.24, base)
        if (j > 0 && j < n && j % 2 === 0)
          k.box(
            x,
            (brickHead + base) / 2,
            rear ? 0.136 : 0.218,
            0.071,
            brickHead - base,
            0.064,
            'metal:#999793'
          )
      }
      k.box(0, brickHead, 0.065, w, 0.08, 0.165, '#727574')
      k.box(0, top, -lean, w + 0.026, 0.095, 0.125, '#565753')
    })
  }
  for (const i of [1, 3]) {
    elevation(k, b, b.points[i], b.points[(i + 1) % 4], (w, base) => {
      // High small lights in the outer gable by the painted house.
      const high =
        i === 3 && n === 5
          ? [opening(-2.46, 0.96, 1.64, 2.18), opening(-0.96, 0.6, 1.49, 2.18), opening(0.81, 1.16, 1.07, 2.18)]
          : []
      masonry(k, w, base, brickHead, brick, high)
      for (const o of high) ribbon(k, o, [], fronts[n - 1].frame, 0)
      const low = w / 2,
        cap = low - lean
      panel(k, 0, (top + brickHead) / 2, 0, 2 * cap, top - brickHead, tile)
      for (const s of [-1, 1]) {
        const left = s < 0 ? -low : cap,
          right = s < 0 ? -cap : low
        k.tri([left, brickHead, 0], [right, brickHead, 0], [s * cap, top, 0], tile)
      }
      k.box(0, top, 0, 2 * cap, 0.094, 0.113, '#565753')
    })
  }
  return true
}
