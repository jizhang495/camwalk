import type { Vec2 } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { frame, roomWindow } from '../blocks/orchardHotels'
import type { Kit } from '../kit'

export const buff = 'stock:#ffdfa4'
export const iron = 'metal:#303238'

// U runs along Circus Drive, V into the building. Keep the joinery in
// the same face space on the deep returns and the diagonal stair walls.
export function face(k: Kit, [x, v]: Vec2, [u, d]: Vec2, paint: (w: number) => void) {
  k.at(x, 0, -v, Math.atan2(d - v, u - x), () => paint(Math.hypot(u - x, d - v)))
}

export function boards(k: Kit, x: number, w: number, low: number, high: number) {
  const n = Math.ceil(w / 0.164)
  const tones = ['#927c68', '#968579', '#8b7b6b', '#8e7c6d', '#a59484']
  const y = (low + high) / 2
  panel(k, x, y, 0.006, w, high - low, '#594a41')
  for (let i = 0; i < n; i++)
    panel(
      k,
      x + w * ((i + 0.5) / n - 0.5),
      y,
      0.012,
      w / n - 0.009,
      high - low,
      'weatheredOak:' + tones[i % 5],
      0.82,
      1
    )
}

// Slim outward-opening casements and short, projecting Juliet rails.
// Each private room still has a closed back behind the reflective glass.
export function casement(k: Kit, x: number, sill: number, w: number, h: number, seed: number, rail = false) {
  const y = sill + h / 2
  roomWindow(k, x, y, w, h, seed, !rail && h < 1.1 && seed % 3 === 0)
  if (w > 1.04) panel(k, x, y, 0.059, 0.056, h - 0.08, frame)
  if (!rail) {
    if (h > 1.02 && w > 1.02) panel(k, x, y + 0.132, 0.062, w - 0.085, 0.043, frame)
    return
  }
  const span = w + 0.165
  for (const dy of [0.102, 1.036]) {
    k.box(x, sill + dy, 0.304, span, 0.046, 0.049, iron)
    for (const s of [-1, 1]) k.box(x + s * (span / 2 - 0.016), sill + dy, 0.157, 0.034, 0.046, 0.314, iron)
  }
  const bars = Math.ceil(span / 0.124)
  for (let i = 0; i <= bars; i++)
    k.box(
      x + (i / bars - 0.5) * (span - 0.038),
      sill + 0.574,
      0.304,
      i && i < bars ? 0.019 : 0.036,
      0.939,
      0.025,
      iron
    )
}

export function entrance(k: Kit, x: number) {
  k.box(x, 0.015, 0.098, 1.44, 0.118, 0.284, 'castConcrete:#b8afa1')
  k.box(x, 1.131, 0.016, 1.321, 2.152, 0.083, frame)
  panel(k, x - 0.193, 1.185, 0.061, 0.806, 1.86, 'glass:#59656a', 0.57, 0.85)
  panel(k, x + 0.438, 1.185, 0.061, 0.306, 1.86, 'glass:#7e8d93', 0.65, 0.87)
  k.box(x - 0.192, 0.945, 0.079, 0.849, 0.069, 0.033, frame)
  k.box(x + 0.109, 1.094, 0.112, 0.031, 0.472, 0.073, 'metal:#c6bdab')
  k.box(x + 0.81, 1.274, 0.042, 0.152, 0.253, 0.066, iron)
  panel(k, x + 0.81, 1.26, 0.077, 0.099, 0.138, '#a5a3a0')
  panel(k, x + 0.81, 1.348, 0.077, 0.08, 0.025, 'light:#cae0ba')
}
