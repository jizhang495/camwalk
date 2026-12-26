import type { Kit } from '../kit'

// Common mid-century details on the adjoining laboratory courts.
export const bronze = 'metal:#384143'
export const copper = 'metal:#8fbbb0'
export const sill = 'stone:#bfb9aa'

// Face-on glazing and paint sit on a three-dimensional frame. Use the
// same metre scale as the brickwork without making a box for each bar.
export function sheet(k: Kit, x: number, y: number, z: number, w: number, h: number, finish: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], finish)
  k.tri([l, b, z], [r, t, z], [l, t, z], finish)
}

export function casement(k: Kit, x: number, y: number, w: number, h: number, pane: string, frame = '#adb7ba') {
  k.box(x, y, 0.048, w + 0.13, h + 0.13, 0.116, frame)
  sheet(k, x, y, 0.112, w, h, pane)
  sheet(k, x, y, 0.125, 0.058, h, frame)
  for (const side of [-1, 1]) sheet(k, x, y + side * h * 0.303, 0.124, w, 0.056, frame)
  k.box(x, y - h / 2 - 0.098, 0.081, w + 0.2, 0.086, 0.19, sill)
}

export function vent(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.044, w + 0.07, h + 0.07, 0.103, bronze)
  sheet(k, x, y, 0.102, w, h, '#1c2227')
  for (let offset = 0.078; offset < h; offset += 0.098)
    sheet(k, x, y - h / 2 + offset, 0.11, w, 0.029, '#626769')
}

export function labDoors(k: Kit, x: number, w: number, h = 2.94) {
  k.box(x, h / 2, 0.05, w + 0.16, h, 0.122, bronze)
  k.box(x, h + 0.076, 0.108, w + 0.35, 0.154, 0.253, sill)
  sheet(k, x, (h + 2.33) / 2, 0.12, w, h - 2.47, 'glass:#5c737c')
  for (const side of [-1, 1]) {
    const u = x + (side * w) / 4
    sheet(k, u, 1.35, 0.121, w / 2 - 0.092, 1.82, 'glass:#32434a')
    sheet(k, u, 1.05, 0.13, w / 2 - 0.092, 0.07, '#c4c1ad')
    k.box(u, 0.168, 0.12, w / 2 - 0.072, 0.21, 0.024, 'metal:#969c99')
    k.box(x + side * 0.118, 1.14, 0.161, 0.031, 0.52, 0.06, 'metal:#d7d6c8')
  }
}

export function downpipe(k: Kit, x: number, h: number) {
  k.cyl(x, h / 2, 0.123, 0.061, 0.061, h, bronze, 7)
  for (let y = 0.52; y < h; y += 4.02) k.box(x, y, 0.094, 0.19, 0.079, 0.209, bronze)
  k.box(x, h - 0.22, 0.13, 0.26, 0.3, 0.255, bronze)
}

// Origin at the eaves, over the centre of the roof. Facing seams stop
// short of the hips. The copper sits only over the main laboratory span.
export function mansard(k: Kit, w: number, d: number, h: number, inset: number) {
  k.box(0, h - 0.05, 0, w - inset * 2, 0.1, d - inset * 2, copper)
  for (let i = 0; i < 4; i++) {
    const a = (i % 2 ? d : w) / 2,
      b = (i % 2 ? w : d) / 2
    const t = a - inset
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      k.tri([-a, 0, b], [a, 0, b], [t, h, b - inset], copper)
      k.tri([-a, 0, b], [t, h, b - inset], [-t, h, b - inset], copper)
      const count = Math.floor(t / 0.83)
      for (let j = -count; j <= count; j++) {
        const x = (j * t) / (count + 0.5)
        k.tri([x, 0, b + 0.018], [x + 0.05, 0, b + 0.018], [x, h, b - inset + 0.018], 'metal:#578479')
        k.tri(
          [x + 0.05, 0, b + 0.018],
          [x + 0.05, h, b - inset + 0.018],
          [x, h, b - inset + 0.018],
          'metal:#578479'
        )
      }
    })
  }
}
