import type { Kit } from './kit'

type Point = [number, number, number]

// Flush inlays on a solid wall, from individual blue bricks to stone bands.
// Local +Z faces the street. Both triangles keep Kit's metre-scale wall UVs.
export function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  const a: Point = [l, b, z],
    c: Point = [r, t, z]
  k.tri(a, [r, b, z], c, tint)
  k.tri(a, c, [l, t, z], tint)
}

const reflected = ['glass:#445361', 'glass:#46545c', 'glass:#3b4147', 'glass:#53616b', 'glass:#494748']

// Recessed window behind the glazing bars. Carry one seed through a room,
// including both sliding sashes. Keep the sill darker than the reflected sky.
export function windowGlass(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  seed: number,
  lower = false,
  tint?: string
) {
  const a = x - w / 2,
    b = x + w / 2,
    t = y + h / 2,
    l = y - h / 2,
    index = Math.abs(Math.round(seed)),
    glass = tint ?? reflected[index % reflected.length]
  // Building exports have a single colour per face.
  if (k.scope === 'building') panel(k, x, y, z, w, h, glass)
  else {
    const [left, right, top, side] = lower ? [0.53, 0.64, 0.91, 0.8] : [0.7, 0.79, 1.35, 1.12]
    k.tri([a, l, z], [b, l, z], [b, t, z], glass, undefined, [left, right, top])
    k.tri([a, l, z], [b, t, z], [a, t, z], glass, undefined, [left, top, side])
  }
  if (!lower && index % 7 === 1) {
    const drop = (0.1 + (index % 5) * 0.045) * h
    panel(k, x, t - drop / 2, z + 0.008, w, drop, 'matte:#8a847a')
  }
}
