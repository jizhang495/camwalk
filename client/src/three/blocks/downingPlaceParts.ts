import type { Kit } from '../kit'

// Front-facing glazing and fine bars carried by a solid frame. Keep the many
// small panes on the laboratory elevations in the existing triangle batches.
export function pane(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], tint)
  k.tri([l, b, z], [r, t, z], [l, t, z], tint)
}

export function casement(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  across: number,
  up: number,
  paint: string,
  glass: string
) {
  pane(k, x, y, z, w, h, glass)
  for (let i = 1; i < across; i++) pane(k, x + (i / across - 0.5) * w, y, z + 0.008, 0.031, h, paint)
  for (let j = 1; j < up; j++) pane(k, x, y + (j / up - 0.5) * h, z + 0.012, w, 0.034, paint)
}
