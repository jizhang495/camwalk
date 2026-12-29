import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'

// The two shop fronts across from Akeman Street have matching dark caps
// but different window proportions. The axes are measured from the left
// jamb of each frontage in Hugh Venables' 14 March 2024 street view.
// https://www.geograph.org.uk/photo/7728939
const white = '#ffffff'
const coping = 'enamel:#35363d'

export function parapet(k: Kit, w: number, eaves: number, wall: string) {
  const top = eaves + 0.31
  k.box(0, eaves + 0.13, -0.036, w + 0.01, 0.27, 0.328, wall)
  k.box(0, top, -0.008, w + 0.082, 0.116, 0.41, coping)
  k.box(0, top - 0.072, 0.13, w + 0.053, 0.032, 0.089, '#282527')
}

export function shopCasements(k: Kit, w: number, eaves: number, wall: string, axes: number[], lights: 2 | 3) {
  const office = lights === 3
  const width = office ? 1.85 : 1.33
  const sill = office ? 4.41 : 4.33
  const head = office ? 5.89 : 6.05
  const transom = head - (office ? 0.4 : 0.59)
  const mid = (head + sill) / 2
  const pitch = (width - 0.17) / lights
  // Carry an outer render coat past the inset frames. The solid wall
  // behind each opening is supplied by the street range.
  const coat = (a: number, b: number, y0: number, y1: number) =>
    k.box((a + b - w) / 2, (y0 + y1) / 2, 0.06, b - a, y1 - y0, 0.136, wall)
  coat(0, w, 3.46, sill)
  coat(0, w, head, eaves)
  let from = 0
  axes.forEach((axis, j) => {
    const x = axis - w / 2
    coat(from, axis - width / 2, sill, head)
    from = axis + width / 2
    // Dark perimeter seals separate the white joinery from the pale
    // wall. Lighter shades sit below several of the top lights.
    panel(k, x, mid, 0.012, width, head - sill, '#342e2b')
    const glass = office ? 'glass:#293a4a' : 'glass:#3c5162'
    windowGlass(k, x, mid, 0.026, width - 0.135, head - sill - 0.095, j, true, glass)
    if (!office && j > 0) {
      const span = j === 3 ? 2 * pitch : pitch
      const u = x + (j === 3 ? 0 : pitch / 2)
      const shade = j === 2 ? 'glass:#747e83' : 'glass:#afb1ac'
      panel(k, u, (sill + transom) / 2, 0.036, span, transom - sill - 0.107, shade)
    }
    for (let i = 0; i <= lights; i++) {
      const u = x + (i - lights / 2) * pitch
      k.box(u, mid, 0.073, i % lights ? 0.124 : 0.09, head - sill - 0.07, 0.066, white)
    }
    for (const y of [sill + 0.064, transom, head - 0.073])
      k.box(x, y, 0.075, width - 0.082, y === transom ? 0.128 : 0.078, 0.071, white)
    k.box(x, sill - 0.046, 0.109, width + 0.1, 0.092, 0.237, white)
    k.box(x, sill - 0.108, 0.142, width + 0.065, 0.032, 0.05, '#776865')
  })
  coat(from, w, sill, head)
}
