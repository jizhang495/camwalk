import type { Kit } from '../kit'
import { plainSash, sashWindow } from './sashWindow'

const trim = 'stone:#eee6d5',
  shade = '#4e443f'
export const slates = 'slate:#d8e0ec'

export function light(k: Kit, x: number, y: number, w: number, h: number, head = trim) {
  k.box(x, y, 0.019, w + 0.13, h + 0.14, 0.077, shade)
  plainSash(k, x, y, 0.055, w, h)
  k.box(x, y - h / 2 - 0.059, 0.076, w + 0.294, 0.128, 0.208, trim)
  k.box(x, y + h / 2 + 0.089, 0.063, w + 0.296, 0.174, 0.169, head)
}

// Keep the bay inside the collision margin of the surveyed front.
export function pairedBay(k: Kit, x: number, y: number, w: number, h: number) {
  const sash = (w - 0.418) / 2
  k.box(x, y, 0.058, w, h + 0.47, 0.156, trim)
  k.box(x, y, 0.137, w - 0.242, h + 0.065, 0.045, shade)
  for (const s of [-1, 1]) sashWindow(k, x + s * (sash / 2 + 0.055), y, 0.157, sash, h, 1)
  for (const s of [-1, 0, 1]) k.box(x + s * (w / 2 - 0.076), y, 0.178, 0.135, h + 0.228, 0.115, trim)
  k.box(x, y + h / 2 + 0.148, 0.114, w + 0.104, 0.165, 0.264, trim)
  k.box(x, y - h / 2 - 0.094, 0.117, w + 0.124, 0.127, 0.249, trim)
}

export function door(k: Kit, x: number, grade: number, paint: string, fan: boolean) {
  k.at(x, grade, 0, 0, () => {
    k.box(0, 1.105, 0.028, 1.235, 2.21, 0.103, shade)
    k.box(0, 1.104, 0.091, 0.98, 2.005, 0.085, paint)
    for (const s of [-1, 1]) {
      k.box(s * 0.236, 0.603, 0.145, 0.373, 0.738, 0.046, '#403934')
      k.box(s * 0.236, 0.603, 0.166, 0.305, 0.67, 0.039, paint)
      k.box(s * 0.233, 1.628, 0.148, 0.352, 0.713, 0.043, 'glass:#647277')
      k.box(s * 0.604, 1.125, 0.098, 0.154, 2.181, 0.177, trim)
    }
    k.box(0, 1.102, 0.17, 0.295, 0.066, 0.072, 'metal:#bf9958')
    k.box(-0.386, 1.051, 0.191, 0.081, 0.127, 0.084, 'metal:#d6b472')
    k.box(0, 2.126, 0.093, 1.132, 0.1, 0.138, trim)
    k.box(0, 0.048, 0.098, 1.426, 0.176, 0.267, 'stone:#bcb2a3')
    if (!fan) {
      k.box(0, 2.221, 0.15, 1.684, 0.165, 0.334, trim)
      k.box(0, 2.363, 0.329, 1.817, 0.137, 0.915, slates)
      return
    }
    const point = (i: number, r: number, z: number): [number, number, number] => [
      r * Math.cos((Math.PI * i) / 12),
      2.171 + r * Math.sin((Math.PI * i) / 12),
      z,
    ]
    for (let i = 0; i < 12; i++) {
      const a = point(i, 0.526, 0.191),
        b = point(i + 1, 0.526, 0.191)
      const c = point(i, 0.697, 0.191),
        d = point(i + 1, 0.697, 0.191)
      k.tri([0, 2.171, 0.084], point(i, 0.526, 0.084), point(i + 1, 0.526, 0.084), 'glass:#414a55')
      k.tri(a, c, d, trim)
      k.tri(a, d, b, trim)
      k.tri(a, b, point(i, 0.526, 0.084), shade)
      k.tri(b, point(i + 1, 0.526, 0.084), point(i, 0.526, 0.084), shade)
      const u = (i * Math.PI * 0.697) / 12
      const v = ((i + 1) * Math.PI * 0.697) / 12
      k.tri(c, point(i, 0.697, -0.012), d, trim, [
        [u, 0],
        [u, 0.203],
        [v, 0],
      ])
      k.tri(d, point(i, 0.697, -0.012), point(i + 1, 0.697, -0.012), trim, [
        [v, 0],
        [u, 0.203],
        [v, 0.203],
      ])
    }
    k.box(0, 2.79, 0.179, 0.145, 0.203, 0.087, trim)
  })
}

export function stack(k: Kit, x: number, z: number, top: number, brick: string) {
  k.box(x, top - 1.306, z, 0.72, 2.612, 1.114, brick)
  k.box(x, top - 0.243, z, 0.816, 0.143, 1.216, 'brick:#a7604c')
  k.box(x, top - 0.05, z, 0.878, 0.145, 1.266, brick)
  for (const dz of [-0.345, 0, 0.345]) {
    k.cyl(x, top + 0.219, z + dz, 0.104, 0.133, 0.47, '#a4654c', 7)
    k.cyl(x, top + 0.447, z + dz, 0.133, 0.135, 0.079, '#804636', 7)
  }
}
