import { panel, sheet, type Point } from '../blocks/botolphMasonry'
import { frame, roomWindow } from '../blocks/orchardHotels'
import type { Kit } from '../kit'

// The brick, slate and white mouldings are shared by both sides.
// https://www.rightmove.co.uk/house-prices/details/a4f0313f-46a9-487c-ae30-5ad1a3b4e871
export const brick = 'stock:#ffe5bb:#c6b79d:0.67'
export const plaster = 'render:#f5e7cf'
export const slate = 'slate:#6b6c71'
export const trim = '#ede8dd'
export const pipe = 'metal:#393738'

export function casement(k: Kit, x: number, sill: number, w: number, h: number, seed: number) {
  roomWindow(k, x, sill + h / 2, w, h, seed, seed % 5 === 1)
  k.box(x, sill - 0.023, 0.064, w + 0.11, 0.055, 0.136, frame)
}

// Both oak panels below the first-floor windows and the pale cladding
// on the return follow horizontal courses, with the shiplap edge in shade.
export function boards(k: Kit, x: number, w: number, bottom: number, top: number, pale = false) {
  const n = Math.ceil((top - bottom) / 0.164)
  const tones = pale
    ? ['#e5b68a', '#e8bd96', '#dfb38c', '#edc19c']
    : ['#b48b6c', '#bc976e', '#ab8564', '#c19a78']
  const h = (top - bottom) / n
  panel(k, x, (bottom + top) / 2, 0.008, w, top - bottom, '#67523e')
  // Oak grain follows V, along the length of each plank.
  for (let i = 0; i < n; i++) {
    const y = bottom + i * h
    const z = y + h - 0.008
    const a: Point = [x - w / 2, y, 0.012]
    const b: Point = [x + w / 2, y, 0.012]
    const c: Point = [x + w / 2, z, 0.012]
    const d: Point = [x - w / 2, z, 0.012]
    const tint = 'weatheredOak:' + tones[i % tones.length]
    k.tri(a, b, c, tint, [
      [y, 0],
      [y, w],
      [z, w],
    ])
    k.tri(a, c, d, tint, [
      [y, 0],
      [z, w],
      [z, 0],
    ])
  }
}

export function door(k: Kit, x: number, colour: string, left: boolean) {
  const side = left ? 1 : -1
  k.box(x, 0.024, 0.089, 1.06, 0.14, 0.264, 'castConcrete:#b6ada0')
  k.box(x, 1.14, 0.028, 1, 2.188, 0.066, trim)
  panel(k, x, 1.122, 0.064, 0.881, 2.048, 'enamel:' + colour)
  for (let i = 0; i < 3; i++) {
    const y = 1.879 - i * 0.428
    panel(k, x, y, 0.071, 0.195, 0.257, '#4d423a')
    panel(k, x, y, 0.075, 0.148, 0.209, 'glass:#565458', 0.6, 0.92)
  }
  k.box(x, 0.696, 0.087, 0.322, 0.064, 0.039, 'metal:#bdb7ab')
  k.box(x + side * 0.354, 0.972, 0.125, 0.127, 0.03, 0.059, 'metal:#c4bfb6')
  // Projecting cornice, lead top and a pair of white knee brackets.
  k.box(x, 2.281, 0.245, 1.33, 0.111, 0.512, trim)
  k.box(x, 2.38, 0.275, 1.462, 0.097, 0.581, trim)
  k.box(x, 2.451, 0.274, 1.512, 0.049, 0.587, 'metal:#908e85')
  for (const side of [-1, 1]) k.box(x + side * 0.578, 2.114, 0.147, 0.084, 0.375, 0.08, trim, 0.727)
}

export function pipework(k: Kit, x: number, h: number) {
  k.cyl(x, h / 2 - 0.107, 0.081, 0.045, 0.048, h + 0.19, pipe, 7)
  for (const y of [0.54, 2.846, h - 0.342]) k.box(x, y, 0.073, 0.112, 0.046, 0.142, pipe)
}

// When the axis coincides with one side this is one half of a shared hip.
export function hip(
  k: Kit,
  left: number,
  right: number,
  axis: number,
  front: number,
  back: number,
  eaves: number,
  ridge: number
) {
  const rise = Math.min(Math.max(right - axis, axis - left), (front - back) * 0.435)
  const a: Point = [left, eaves, front]
  const b: Point = [right, eaves, front]
  const c: Point = [right, eaves, back]
  const d: Point = [left, eaves, back]
  const p: Point = [axis, ridge, front - rise]
  const q: Point = [axis, ridge, back + rise]
  k.tri(a, b, p, slate)
  k.tri(c, d, q, slate)
  if (right > axis) sheet(k, b, c, q, p, slate)
  if (axis > left) sheet(k, d, a, p, q, slate)
  k.box((left + right) / 2, eaves - 0.067, (front + back) / 2, right - left, 0.142, front - back, pipe)
}
