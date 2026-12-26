import type { Kit } from '../kit'
import { panel } from '../wallPanel'

type Point = [number, number, number]

// The blind arches by the lane and glazed heads in the yard both have a
// brick ring. Leave the wall showing through the blind ones.
export function brickHead(
  k: Kit,
  x: number,
  spring: number,
  radius: number,
  band: number,
  depth: number,
  brick: string,
  glass?: string
) {
  const point = (a: number, r: number, d: number): Point => [x + r * Math.cos(a), spring + r * Math.sin(a), d]
  const count = 31
  for (let i = 0; i < count; i++) {
    const a = (i * Math.PI) / count,
      b = ((i + 1) * Math.PI) / count
    const l = point(a, radius, depth),
      r = point(b, radius, depth),
      p = point(a, radius + band, depth),
      q = point(b, radius + band, depth)
    // Mortar in the radial joints and the darker inner reveal.
    k.tri(l, p, q, 'stone:#8d795f')
    k.tri(l, q, r, 'stone:#8d795f')
    const v = point(a + 0.005, radius, depth + 0.01),
      u = point(b - 0.005, radius, depth + 0.01),
      s = point(a + 0.005, radius + band, depth + 0.01),
      t = point(b - 0.005, radius + band, depth + 0.01)
    k.tri(v, s, t, brick)
    k.tri(v, t, u, brick)
    const m = point(a, radius, 0.008),
      n = point(b, radius, 0.008)
    // Unroll each return at its own radius. Depth runs in opposite
    // directions on the inner and outer faces of the ring.
    const innerA = radius * a,
      innerB = radius * b,
      outerA = (radius + band) * a,
      outerB = (radius + band) * b
    k.tri(l, r, n, 'stock:#987761', [
      [depth, innerA],
      [depth, innerB],
      [n[2], innerB],
    ])
    k.tri(l, n, m, 'stock:#987761', [
      [depth, innerA],
      [n[2], innerB],
      [m[2], innerA],
    ])
    k.tri(p, point(a, radius + band, 0), point(b, radius + band, 0), brick, [
      [0, outerA],
      [depth, outerA],
      [depth, outerB],
    ])
    k.tri(p, point(b, radius + band, 0), q, brick, [
      [0, outerA],
      [depth, outerB],
      [0, outerB],
    ])
    if (glass) k.tri([x, spring, 0.044], point(a, radius, 0.044), point(b, radius, 0.044), glass)
  }
}

// Open-backed blades sit on a dark panel. A sloping face and narrow folded
// lip per blade keep even the broad banks in the yard to four triangles each.
export function louvres(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  rows: number,
  finish: string,
  type: 'vent' | 'paired' | 'bank' = 'vent'
) {
  const pitch = (h - 0.08) / rows
  // The paired grilles show deep slots down to the sill. The large
  // bronze-coloured banks in the yard have much closer blades.
  const near = z + (type === 'vent' ? 0.064 : 0.041)
  panel(k, x, y, z, w, h, type === 'bank' ? '#988469' : '#241f1d')
  for (let i = 0; i < rows; i++) {
    const bottom = y - h / 2 + 0.04 + (i + 0.2) * pitch,
      top = bottom + pitch * (type === 'paired' ? 0.376 : 0.62)
    const left = x - w / 2 + 0.032,
      right = x + w / 2 - 0.032
    k.tri([left, bottom, near], [right, bottom, near], [right, top, z + 0.006], finish)
    k.tri([left, bottom, near], [right, top, z + 0.006], [left, top, z + 0.006], finish)
    panel(k, x, bottom - pitch * 0.08, near, w - 0.064, pitch * 0.16, finish)
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.02), y, z + 0.039, 0.046, h, 0.09, finish)
    k.box(x, y + s * (h / 2 - 0.02), z + 0.036, w - 0.084, 0.04, 0.089, finish)
  }
  if (type === 'paired') k.box(x, y, near + 0.01, 0.051, h - 0.08, 0.044, finish)
}

export function loadingDoors(k: Kit, x: number, base: number, w: number, h: number, paint: string) {
  const y = base + h / 2,
    steel = 'metal:#a8a59b'
  panel(k, x, y, 0.054, w - 0.09, h, '#262729')
  for (const s of [-1, 1]) {
    const mid = x + (s * (w - 0.09)) / 4
    k.box(mid, y, 0.063, w / 2 - 0.077, h - 0.08, 0.047, paint)
    k.box(x + s * (w / 2 - 0.025), y, 0.054, 0.05, h, 0.118, steel)
    k.box(mid, base + 0.169, 0.094, w / 2 - 0.112, 0.19, 0.015, steel)
    k.box(x + s * 0.093, base + 1.09, 0.122, 0.042, 0.264, 0.086, steel)
  }
  k.box(x, base + h, 0.075, w + 0.113, 0.072, 0.16, steel)
  k.box(x, base - 0.048, 0.097, w + 0.176, 0.096, 0.225, 'stone:#9a9890')
}
