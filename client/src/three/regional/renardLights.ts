import { panel, sheet } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import type { Coat } from './homeFinish'
import { paintWall, type Hole } from './homeFronts'

export const iron = 'metal:#424247'
export const pale = 'metal:#c4c3b8'
const dark = 'metal:#777976'
const curtains = ['#b9bcb7', '#969695', '#d7c9a7', '#abb6b7', '#c0b6a7']
const shades = ['#6c7b87', '#838e92', '#52616e', '#70808a', '#6b6860']

export function opening(x: number, w: number, low: number, top: number, kind: Hole['kind'] = 'window'): Hole {
  return { x, w, low, top, deep: 0.134, kind, lights: 1 }
}

// Narrow casements split at the spandrel. The wider openings are
// paired balcony sliders, finished inside the same deep brick reveal.
function light(k: Kit, o: Hole, seed: number) {
  const { x, w, low, top, deep } = o
  const y = (low + top) / 2,
    h = top - low,
    z = -deep
  const slider = w > 1.35
  const spandrel = !slider && h > 1.69 ? 0.806 : 0
  const tint = seed % 3 ? dark : 'metal:#9b9d97'
  panel(k, x, y, z, w, h, tint)
  const centre = y + spandrel / 2
  const height = h - spandrel - 0.121
  panel(k, x, centre, z + 0.016, w - 0.115, height, 'glass:' + shades[seed % 5], 0.96, 0.512)
  if (spandrel) {
    panel(k, x, low + 0.454, z + 0.017, w - 0.115, 0.778, 'metal:#939892', 1.033, 0.82)
    panel(k, x, low + 0.85, z + 0.031, w - 0.033, 0.063, tint)
  }
  if (seed % 7 !== 1) {
    const part = (seed % 6 === 3 ? 0.88 : 0.12 + (seed % 4) * 0.071) * (w - 0.132)
    const side = seed % 2 ? 1 : -1
    panel(
      k,
      x + (side * (w - 0.128 - part)) / 2,
      centre,
      z + 0.024,
      part,
      height - 0.016,
      'glass:' + curtains[(seed + 2) % 5],
      0.75,
      0.389
    )
  }
  if (slider || (seed % 5 === 2 && w > 0.803))
    panel(k, x + (slider ? 0 : 0.159), centre, z + 0.033, 0.065, height, tint)
  if (seed % 7 === 3) panel(k, x, top - 0.182, z + 0.049, w - 0.08, 0.22, '#867e73')
  k.box(x, low + 0.006, -0.035, w + 0.037, 0.039, 0.199, dark)
}

export function elevation(
  k: Kit,
  w: number,
  high: number,
  base: number,
  wall: Coat,
  holes: Hole[],
  seed: number
) {
  paintWall(k, {
    w,
    base,
    tops: [
      [0, high],
      [w, high],
    ],
    holes,
    paint: () => wall,
    sills: 'plain',
  })
  holes.forEach((o, i) => {
    if (o.kind === 'window') light(k, o, seed + 7 * i + Math.floor(i / 3))
  })
  k.box(w / 2, high + 0.012, -0.074, w + 0.028, 0.058, 0.216, iron)
}

export function pipe(k: Kit, x: number, top: number) {
  k.cyl(x, top / 2 - 0.187, 0.085, 0.041, 0.041, top + 0.178, dark, 7)
  for (let h = 1.399; h < top - 0.34; h += 2.862) k.box(x, h, 0.055, 0.104, 0.051, 0.128, dark)
  k.cyl(x, top - 0.095, 0.087, 0.119, 0.063, 0.181, dark, 8)
}

// Slender flat steel pickets with a turned return and box-section
// handrail. Add short fins to the denser screens facing the meadow.
export function rail(k: Kit, w: number, y: number, tint = iron, fins = false) {
  const n = Math.ceil(w / 0.132)
  k.box(0, y + 1.034, 0, w, 0.047, 0.054, tint)
  k.box(0, y + 0.063, 0, w, 0.041, 0.032, tint)
  for (let i = 0; i <= n; i++) {
    const x = (i / n - 0.5) * (w - 0.037)
    if (i === 0 || i === n || i === Math.floor(n / 2)) k.box(x, y + 0.549, 0, 0.042, 0.982, 0.038, tint)
    else if (fins)
      sheet(
        k,
        [x - 0.015, y + 0.075, -0.056],
        [x + 0.015, y + 0.075, 0.042],
        [x + 0.015, y + 1.029, 0.042],
        [x - 0.015, y + 1.029, -0.056],
        tint,
        0.784
      )
    else panel(k, x, y + 0.55, 0, 0.023, 0.957, tint)
  }
}

export function oriel(k: Kit, x: number, low: number, w: number) {
  const y = low + 1.037
  const d = 0.755
  for (const s of [-1, 1]) {
    k.box(x, y + s * 1.019, d / 2, w + 0.125, 0.125, d + 0.165, pale)
    k.box(x + (s * w) / 2, y, d, 0.087, 2.01, 0.11, pale)
    const u = x + (s * w) / 2
    sheet(k, [u, low, 0], [u, low, d], [u, low + 2.053, d], [u, low + 2.053, 0], 'glass:#667384', 0.66, 0.84)
  }
  panel(k, x, y, d, w - 0.025, 1.98, 'glass:#586776', 0.97, 0.62)
  panel(k, x + 0.186, y, d + 0.019, 0.076, 1.972, pale)
  panel(k, x, y + 0.52, d + 0.028, w - 0.07, 0.041, pale)
}
