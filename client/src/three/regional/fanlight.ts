import type { Kit } from '../kit'

/** Half-round or half-elliptical light with bars that fan out from its foot. */
export function fanlight(
  k: Kit,
  x: number,
  y: number,
  a: number,
  b: number,
  z: number,
  bars = 5,
  frame = '#efece3'
) {
  const n = 14
  const at = (i: number, by = 1): [number, number, number] => {
    const t = Math.PI * (1 - i / n)
    return [x + a * by * Math.cos(t), y + b * by * Math.sin(t), z]
  }
  const up = ([p, q, r]: [number, number, number], by: number): [number, number, number] => [p, q, r + by]
  for (let i = 0; i < n; i++) {
    k.tri([x, y, z], at(i + 1), at(i), 'glass:#354153')
    const [p, q, r, s] = [at(i), at(i + 1), at(i + 1, 0.88), at(i, 0.88)]
    k.tri(up(p, 0.02), up(s, 0.02), up(r, 0.02), frame)
    k.tri(up(p, 0.02), up(r, 0.02), up(q, 0.02), frame)
  }
  for (let i = 1; i < bars; i++) {
    const t = (Math.PI * i) / bars,
      [p, q] = [a * 0.9 * Math.cos(t), b * 0.9 * Math.sin(t)]
    k.box(
      x + p * 0.62,
      y + q * 0.62,
      z + 0.016,
      Math.hypot(p, q) * 0.76,
      0.022,
      0.03,
      frame,
      0,
      0,
      Math.atan2(q, p)
    )
  }
  k.cyl(x, y + 0.01, z + 0.018, a * 0.26, a * 0.26, 0.03, frame, 12, Math.PI / 2)
  k.box(x, y, z + 0.03, 2 * a, 0.075, 0.08, frame)
}
