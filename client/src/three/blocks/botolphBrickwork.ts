import type { Kit } from '../kit'

// Roof sections run from the street back to the yard. Left and right
// can move independently over the skew party walls.
export type RoofSection = [left: number, right: number, height: number, z: number]
export function roofBand(k: Kit, a: RoofSection, b: RoofSection, finish: string, foot: number, wall: string) {
  const [l, r, y, z] = a,
    [p, q, h, d] = b
  const pitch = Math.hypot(h - y, d - z)
  k.tri([l, y, z], [r, y, z], [q, h, d], finish, [
    [l, 0],
    [r, 0],
    [q, pitch],
  ])
  k.tri([l, y, z], [q, h, d], [p, h, d], finish, [
    [l, 0],
    [q, pitch],
    [p, pitch],
  ])
  for (const [u, v] of [
    [l, p],
    [r, q],
  ]) {
    if (y > foot)
      k.tri([u, foot, z], [u, y, z], [v, h, d], wall, [
        [z, foot],
        [z, y],
        [d, h],
      ])
    if (h > foot)
      k.tri([u, foot, z], [v, h, d], [v, foot, d], wall, [
        [z, foot],
        [d, h],
        [d, foot],
      ])
  }
}

// The small brick houses between Botolph Lane and Pembroke Street have
// splayed, gauged heads. Keep the joints in the plane of the brickwork.
export function flatArch(k: Kit, x: number, spring: number, w: number, h: number, tint: string) {
  const a = w / 2,
    b = a + h * 0.57
  k.tri([x - a, spring, 0.026], [x + a, spring, 0.026], [x + b, spring + h, 0.026], tint)
  k.tri([x - a, spring, 0.026], [x + b, spring + h, 0.026], [x - b, spring + h, 0.026], tint)
  const n = Math.round(w / 0.21)
  for (let i = 1; i < n; i++) {
    const t = (2 * i) / n - 1
    k.box(
      x + (t * (a + b)) / 2,
      spring + h / 2,
      0.03,
      0.012,
      Math.hypot(h, t * (b - a)),
      0.012,
      '#a59780',
      0,
      0,
      -Math.atan(t * 0.57)
    )
  }
}

export function brickCornice(k: Kit, w: number, h: number, brick: string) {
  k.box(0, h - 0.32, 0.017, w, 0.082, 0.134, brick)
  const count = Math.round(w / 0.241)
  for (let i = 0; i < count; i++)
    k.box(w * ((i + 0.5) / count - 0.5), h - 0.21, 0.058, 0.117, 0.153, 0.159, brick)
  k.box(0, h - 0.096, 0.058, w, 0.094, 0.236, brick)
  k.box(0, h - 0.018, 0.012, w + 0.064, 0.077, 0.396, 'stone:#afa18a')
}
