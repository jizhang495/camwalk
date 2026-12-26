import type { Kit } from '../kit'

// Repeated elements of the Old Press works, in each elevation's own frame.
export const ashlar = 'portland:#e0d0b3'
export const aged = 'portland:#b9a98d'
export const iron = 'enamel:#454441'
export const reveal = '#4b3c33'
export const paint = '#f2ece0'
export const slate = 'slate:#8b9299'
export const sides = [-1, 1]

type Corner = [number, number, number]

export function quad(k: Kit, a: Corner, b: Corner, c: Corner, d: Corner, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

// Glazing bars on the hundreds of small lights are flat strips. Keep the
// reveal, mullions, transom and projecting sill as solids.
export function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  quad(k, [l, b, z], [r, b, z], [r, t, z], [l, t, z], tint)
}

export function panes(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  frame: string,
  glass: string
) {
  k.box(x, y, 0.012, w + 0.096, h + 0.104, 0.061, reveal)
  panel(k, x, y, 0.054, w, h, frame)
  panel(k, x, y, 0.067, w - 0.085, h - 0.093, glass)
  for (let i = 1; i < cols; i++) panel(k, x + w * (i / cols - 0.5), y, 0.081, 0.028, h - 0.05, frame)
  for (let i = 1; i < rows; i++) panel(k, x, y + h * (i / rows - 0.5), 0.09, w - 0.05, 0.027, frame)
}

// A low segmental head. The chord is on the top of the opening.
export function arch(k: Kit, x: number, y: number, z: number, w: number, rise: number, tint: string) {
  for (let i = 0; i < 8; i++) {
    const a = i / 4 - 1,
      b = a + 0.25
    k.tri(
      [x, y, z],
      [x + (b * w) / 2, y + rise * (1 - b * b), z],
      [x + (a * w) / 2, y + rise * (1 - a * a), z],
      tint
    )
  }
}

export function pipe(k: Kit, x: number, h: number, bottom = -0.35) {
  k.box(x, (h + bottom) / 2, 0.145, 0.108, h - bottom, 0.11, iron)
  k.box(x, h - 0.14, 0.143, 0.225, 0.3, 0.198, iron)
  k.box(x, h, 0.145, 0.285, 0.077, 0.209, iron)
  for (let y = bottom + 0.92; y < h - 0.4; y += 2.9) k.box(x, y, 0.114, 0.193, 0.072, 0.199, iron)
}
