import type { Kit } from '../kit'
import type { Point } from './homeFinish'

// The engine and boiler houses share this red brick hood mould, jambs
// and corbel table. Work from the outside of the mapped stock-brick shell.
const terracotta = 'brick:#c77955'
const honey = 'stock:#ead2ac'
const trim = '#eee7d5'
const pane = 'glass:#334952'
const shadow = '#583e35'

export function cornice(k: Kit, w: number, top: number, count: number) {
  k.box(w / 2, 0.43, 0.024, w, 0.12, 0.09, terracotta)
  for (let i = 0; i <= count; i++) {
    const x = 0.2 + ((w - 0.4) * i) / count
    k.box(x, top / 2, 0.034, 0.36, top, 0.088, honey)
    k.box(x, top - 0.47, 0.075, 0.47, 0.17, 0.14, terracotta)
  }
  for (let i = 0; i < 3; i++) {
    k.box(
      w / 2,
      top - 0.33 + i * 0.12,
      0.059 + 0.017 * i,
      w + 0.12 + 0.075 * i,
      0.121,
      0.15 + 0.037 * i,
      i === 1 ? honey : terracotta
    )
  }
}

export function arched(
  k: Kit,
  x: number,
  low: number,
  spring: number,
  width: number,
  lights: number,
  doors = false
) {
  const r = width / 2,
    h = spring - low,
    rise = doors ? 0.26 : r
  const point = (i: number, offset: number, z: number): Point => {
    const t = (Math.PI * i) / 12
    return [x + (r + offset) * Math.cos(t), spring + (rise + offset) * Math.sin(t), z]
  }
  for (let i = 0; i < 12; i++) {
    const a = point(i, 0, 0.14),
      b = point(i + 1, 0, 0.14),
      c = point(i, 0.18, 0.14),
      d = point(i + 1, 0.18, 0.14)
    const brick = i % 3 ? '#ac5439' : '#bd6a4c'
    k.tri(a, c, d, brick)
    k.tri(a, d, b, brick)
    k.tri(c, point(i, 0.18, -0.002), point(i + 1, 0.18, -0.002), brick)
    k.tri(c, point(i + 1, 0.18, -0.002), d, brick)
    const l = point(i, 0, 0.021),
      q = point(i + 1, 0, 0.021)
    k.tri(l, a, b, shadow)
    k.tri(l, b, q, shadow)
    k.tri([x, spring, 0.021], l, q, pane)
  }
  k.box(x, low + h / 2, 0.006, width, h, 0.03, pane)
  for (const sign of [-1, 1]) {
    k.box(x + sign * (r + 0.08), low + h / 2, 0.047, 0.16, h, 0.11, terracotta)
    k.box(x + sign * (r + 0.1), spring, 0.078, 0.26, 0.15, 0.17, terracotta)
    k.box(x + sign * (r - 0.029), low + h / 2, 0.076, 0.058, h, 0.073, trim)
  }
  k.box(x, spring, 0.083, width, 0.082, 0.067, trim)
  if (doors) {
    for (const sign of [-1, 1]) {
      const u = x + (sign * r) / 2
      k.box(u, low + h / 2, 0.043, r - 0.042, h, 0.057, '#35504a')
      k.box(u, low + h * 0.696, 0.08, r - 0.22, 0.43 * h, 0.04, pane)
      k.box(u, low + h * 0.236, 0.076, r - 0.215, 0.34 * h, 0.032, '#445f51')
      k.box(x + sign * 0.09, low + 1.02, 0.109, 0.035, 0.34, 0.064, 'metal:#bdac87')
    }
    return
  }
  k.box(x, low, 0.077, width + 0.34, 0.14, 0.22, 'stone:#c0af9a')
  for (let i = 1; i < lights; i++) {
    const u = -1 + (2 * i) / lights
    const length = h + rise * Math.sqrt(1 - u * u)
    k.box(x + r * u, low + length / 2, 0.063, 0.048, length, 0.063, trim)
  }
  for (const t of [0.38, 0.76]) k.box(x, low + t * h, 0.065, width, 0.05, 0.074, trim)
}
