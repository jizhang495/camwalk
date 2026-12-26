import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { Elevation } from './types'

type Point = [number, number, number]

// Custom shells on this side of Queens’ have a different eave or an open
// ground storey on each return. Keep the same frame as Architecture.facade.
export function elevation(k: Kit, a: Vec2, b: Vec2, h: number, draw: (face: Elevation) => void) {
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  k.at(x, 0, z, yaw, () => draw({ a, b, w, h, x, z, yaw }))
}

// A flush panel in a wall frame, with its texture in metres.
export function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, finish: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], finish)
  k.tri([l, b, z], [r, t, z], [l, t, z], finish)
}

// Half parabolas meet at a point. The same curve cuts the glass and the
// bands of the hood mould. Raise the outer edge for a chamfered reveal.
export function arch(
  k: Kit,
  x: number,
  spring: number,
  radius: number,
  rise: number,
  depth: number,
  band: number,
  trim: string,
  fill?: string,
  bevel = 0,
  steps = 4
) {
  const point = (i: number, extra: number, z: number): Point => {
    const t = 1 - Math.abs(i) / steps
    return [x + Math.sign(i) * (radius + extra) * (1 - t * t), spring + (rise + extra) * t, z]
  }
  for (let i = -steps; i < steps; i++) {
    const a = point(i, 0, depth),
      b = point(i + 1, 0, depth)
    const c = point(i + 1, band, depth + bevel),
      d = point(i, band, depth + bevel)
    if (fill) k.tri([x, spring, depth], b, a, fill)
    k.tri(a, b, c, trim)
    k.tri(a, c, d, trim)
  }
}

// Full-width ridge. The front eave is on z=0 with the roof behind it.
export function saddle(k: Kit, length: number, depth: number, h: number, rise: number, tiles: string) {
  const run = depth / 2,
    pitch = Math.atan2(rise, run)
  for (const side of [-1, 1]) {
    k.box(
      0,
      h + rise / 2,
      -run + (side * run) / 2,
      length,
      0.115,
      Math.hypot(run, rise) + 0.08,
      tiles,
      side * pitch
    )
  }
  k.box(0, h + rise + 0.043, -run, length + 0.02, 0.122, 0.164, '#a45f47')
}

// Joinery of the two service buildings behind Friars’ Court.
export function workshopWindow(k: Kit, x: number, y: number, width: number, height: number, lights: number) {
  const timber = '#c1b7a2'
  k.box(x, y, 0.037, width + 0.149, height + 0.133, 0.119, timber)
  panel(k, x, y, 0.105, width, height, 'glass:#4a565a')
  for (let j = 1; j < lights; j++) k.box(x + width * (j / lights - 0.5), y, 0.117, 0.05, height, 0.052, timber)
  k.box(x, y + height * 0.167, 0.116, width, 0.045, 0.048, timber)
  k.box(x, y - height / 2 - 0.061, 0.089, width + 0.243, 0.094, 0.19, 'stone:#af9f7e')
}

export function workshopDoor(k: Kit, x: number, ground: number, w: number, h: number, paint: string) {
  const y = ground + h / 2
  k.box(x, y, 0.034, w + 0.19, h + 0.092, 0.113, '#413933')
  k.box(x, y, 0.092, w, h, 0.059, paint)
  const n = w > 1.45 ? 14 : 8
  for (let j = 1; j < n; j++) panel(k, x + w * (j / n - 0.5), y, 0.13, 0.013, h, '#2a302c')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.044), y, 0.098, 0.088, h, 0.106, '#aca693')
    for (const d of [-0.344, 0.348])
      k.box(x + s * w * 0.364, y + d * h, 0.143, 0.279 * w, 0.043, 0.03, 'metal:#3a3a34')
  }
  if (n > 8) k.box(x, y, 0.138, 0.037, h, 0.044, '#292a25')
  k.box(x + (n > 8 ? 0.125 : w * 0.355), ground + 0.942, 0.173, 0.045, 0.187, 0.059, 'metal:#b9ab90')
  k.box(x, ground + h + 0.055, 0.089, w + 0.265, 0.112, 0.161, '#c1b39b')
  k.box(x, ground + 0.034, 0.091, w + 0.218, 0.082, 0.275, 'stone:#9b917f')
}

// Short, irregular fans of cutout leaves against a wall.
export function foliage(k: Kit, x: number, ground: number, w: number, h: number) {
  for (let i = 0; i < 25; i++) {
    const a = i * 2.397 + x,
      r = Math.sqrt((i + 0.5) / 25)
    const u = x + w * 0.46 * Math.cos(a) * r,
      v = ground + h * (0.5 + 0.441 * Math.sin(a) * r)
    const size = 0.329 + 0.08 * Math.cos(i * 3)
    const z = 0.103 + 0.022 * (i % 5)
    const s = size * Math.sin(a),
      c = size * Math.cos(a)
    k.tri(
      [u - c, v - s, z],
      [u + s, v - c, z + 0.036],
      [u + c, v + s, z + 0.052],
      i % 2 ? 'xuLeaves:#778845' : 'xuLeaves:#4e6733',
      [
        [0, 0],
        [1, 0],
        [0.5, 1],
      ]
    )
  }
}
