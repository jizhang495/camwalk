import type { Kit } from '../kit'
import { panel } from './trinityHall'
import { stone } from './garretWindows'

// Four-centred heads in the Old Library. The curved spandrels close the
// corners of a single sheet of glazing behind the individual stone lights.
export function tudor(k: Kit, x: number, y: number, w: number, h: number, n: number, bright = false) {
  const pitch = w / n,
    height = y + h / 2
  k.box(x, y, 0.026, w + 0.273, h + 0.25, 0.112, stone)
  k.box(x, y, 0.077, w, h, 0.052, bright ? 'glass:#8093a0' : 'leaded:#585556')
  if (bright) {
    for (let i = 1; i < 8; i++) panel(k, x, y + h * (i / 8 - 0.5), 0.113, w, 0.017, '#454344')
    for (let i = 0; i < n; i++) panel(k, x - w / 2 + (i + 0.5) * pitch, y, 0.119, 0.018, h, '#454344')
  }
  for (let i = 0; i <= n; i++) k.box(x - w / 2 + i * pitch, y, 0.12, 0.105, h + 0.104, 0.123, stone)
  for (let i = 0; i < n; i++) {
    const u = x - w / 2 + (i + 0.5) * pitch
    for (const s of [-1, 1]) {
      const side = u + (s * pitch) / 2
      const shoulder = u + s * pitch * 0.326
      const z = 0.142
      if (s < 0) {
        k.tri([side, height - 0.276, z], [shoulder, height - 0.089, z], [side, height, z], stone)
        k.tri([side, height, z], [shoulder, height - 0.089, z], [u, height, z], stone)
      } else {
        k.tri([side, height - 0.276, z], [side, height, z], [shoulder, height - 0.089, z], stone)
        k.tri([side, height, z], [u, height, z], [shoulder, height - 0.089, z], stone)
      }
    }
  }
  k.box(x, y - h / 2 - 0.06, 0.091, w + 0.35, 0.126, 0.236, stone)
  k.box(x, height + 0.076, 0.087, w + 0.364, 0.125, 0.198, stone)
}

// Render each side of a projecting oriel in its own frame. In-fill the
// trapezoid above and below so a view from underneath sees the soffit.
export function cantedBay(
  k: Kit,
  x: number,
  base: number,
  top: number,
  centre: number,
  run: number,
  depth: number,
  finish: string,
  face: (width: number, middle: boolean) => void
) {
  const w = centre / 2 + run
  const height = top - base
  k.at(x, 0, depth, 0, () => {
    k.box(0, base + height / 2, -depth / 2, centre, height, depth, finish)
    face(centre, true)
  })
  for (const s of [-1, 1]) {
    const span = Math.hypot(run, depth)
    k.at(x + (s * (centre + run)) / 2, 0, depth / 2, s * Math.atan2(depth, run), () => {
      k.box(0, base + height / 2, -0.062, span + 0.012, height, 0.124, finish)
      face(span, false)
    })
    const wall = x + s * w,
      outer = x + (s * centre) / 2
    const a = Math.max(wall, outer),
      b = Math.min(wall, outer)
    k.tri([a, top, 0], [b, top, 0], [outer, top, depth], finish, [
      [a, 0],
      [b, 0],
      [outer, depth],
    ])
    k.tri([a, base, 0], [outer, base, depth], [b, base, 0], finish, [
      [a, 0],
      [outer, depth],
      [b, 0],
    ])
  }
}

export function quoin(k: Kit, x: number, side: number, h: number) {
  const count = Math.round(h / 0.365)
  for (let i = 0; i < count; i++) {
    const w = i % 2 ? 0.258 : 0.469
    k.box(
      x + (side * w) / 2,
      ((i + 0.5) * h) / count,
      0.011,
      w,
      h / count - 0.015,
      0.092,
      i % 2 ? stone : 'stone:#c5b194'
    )
  }
}
