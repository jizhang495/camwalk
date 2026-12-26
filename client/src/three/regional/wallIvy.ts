import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'

const inside = (x: number, y: number, ring: Vec2[]) => {
  let odd = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) odd = !odd
  })
  return odd
}

/**
 * Climber on the current wall, within an outline in metres. +Z faces outdoors, and
 * `out` gives the face of the wall where it is not plane. A close growth hides the
 * wall behind a leafy sheet. An open one shows it between the leaves.
 */
export function wallIvy(
  k: Kit,
  seed: number,
  outline: Vec2[],
  tint: string,
  {
    close = true,
    size = 0.42,
    each = 3,
    out = () => 0,
  }: { close?: boolean; size?: number; each?: number; out?: (x: number, y: number) => number } = {}
) {
  const r = rng(seed),
    look = foliage(tint),
    step = 0.32
  const xs = outline.map((p) => p[0]),
    ys = outline.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const full = (x: number, y: number) =>
    [-0.2, step + 0.2].every((u) => [-0.2, step + 0.2].every((v) => inside(x + u, y + v, outline)))
  const face = (x: number, y: number): [number, number, number] => [x, y, out(x, y) + 0.06]
  for (let x = x0; x < x1; x += step)
    for (let y = y0; y < y1; y += step) {
      if (close && full(x, y)) {
        const [a, b, c, d] = [face(x, y), face(x + step, y), face(x + step, y + step), face(x, y + step)]
        const uv = [a, b, c, d].map(([u, v]): Vec2 => [u, v])
        k.tri(a, b, c, look.core, [uv[0], uv[1], uv[2]], [0.8, 0.8, 0.9])
        k.tri(a, c, d, look.core, [uv[0], uv[2], uv[3]], [0.8, 0.9, 0.9])
      }
      for (let i = 0; i < each; i++) {
        const px = x + r(step),
          py = y + r(step)
        if (!inside(px, py, outline)) continue
        const turn = (r() - 0.5) * 3,
          reach = size * (0.7 + r(0.6)),
          lift = 0.05 + r(0.05),
          lean = 0.1 + r(0.16),
          [s, c] = [Math.sin(turn), Math.cos(turn)],
          half = 0.24 * reach,
          root = out(px, py) + lift
        leafCard(
          k,
          (across, up) => [
            px + s * reach * (up - 0.4) + c * half * across,
            Math.max(0.02, py + c * reach * (up - 0.4) - s * half * across),
            root + lean * up,
          ],
          look.tints[Math.floor(r(look.tints.length))],
          [0.75, 1.15]
        )
      }
    }
}
