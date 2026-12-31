import type { Vec2 } from '../../geo'
import type { ShopOpening } from '../blocks/shopBacking'
import type { Kit } from '../kit'
import { panel, quad } from './millPanels'

// Set the cut in metres from each end of the surveyed face. In particular,
// the separate flat entrances on this stretch keep their own backing.
export function millOpening(from: Vec2, to: Vec2, left: number, right: number, head: number): ShopOpening[] {
  const w = Math.hypot(to[0] - from[0], to[1] - from[1])
  return [{ from, to, span: [left / w, 1 - right / w], head }]
}

// All ten front rooms are seen from the street. At Nos 6A, 14 and 18 the
// right party wall runs diagonally, so narrow the lining and slab together.
// Origins are at the centre of the shop, just behind its window joinery.
export function frontRoom(
  k: Kit,
  centre: number,
  width: number,
  depth: number,
  wall: string,
  floor: string,
  furnish: () => void,
  inset = 0
) {
  const h = 2.91,
    half = width / 2,
    right = half - inset
  k.at(centre, 0.085, 0.038, 0, () => {
    quad(k, [-half, 0, 0], [half, 0, 0], [right, 0, -depth], [-half, 0, -depth], floor)
    quad(k, [-half, h, 0], [-half, h, -depth], [right, h, -depth], [half, h, 0], '#f0e7d8')
    k.box(-inset / 2, h / 2, -depth, width - inset, h, 0.06, wall)
    k.box(-half, h / 2, -depth / 2, 0.055, h, depth, wall)
    k.box(
      half - inset / 2,
      h / 2,
      -depth / 2,
      0.055,
      h,
      Math.hypot(inset, depth),
      wall,
      0,
      Math.atan2(inset, depth)
    )
    panel(k, 0, -0.067, 0, width, 0.134, floor)
    for (const s of [-1, 1]) {
      const x = s * width * 0.226
      for (const z of [-depth * 0.46, -depth * 0.814]) {
        k.box(x, h - 0.03, z, 0.186, 0.06, 1.151, '#938876')
        k.box(x, h - 0.066, z, 0.151, 0.014, 1.091, 'light:#fff0cb')
      }
    }
    furnish()
  })
}

export function shade(k: Kit, x: number, z: number, y: number, tint: string) {
  k.box(x, (2.91 + y) / 2, z, 0.012, 2.91 - y, 0.012, '#45403a')
  k.cyl(x, y - 0.063, z, 0.051, 0.146, 0.134, tint, 10)
  k.cyl(x, y - 0.134, z, 0.14, 0.14, 0.012, 'light:#ffdfa2', 10)
  k.ball(x, y - 0.137, z, 0.05, 0.036, 0.05, 'light:#fff2cd')
}

export function bottles(k: Kit, x: number, y: number, z: number, count: number) {
  const hues = ['#443a2e', '#414931', '#343532', '#714034']
  for (let i = 0; i < count; i++) {
    const u = x + (i - (count - 1) / 2) * 0.143,
      h = 0.207 + (i % 3) * 0.012,
      tint = hues[i % 4]
    k.cyl(u, y + h / 2, z, 0.048, 0.048, h, tint, 8)
    k.cyl(u, y + h + 0.045, z, 0.019, 0.019, 0.099, tint, 8)
    panel(k, u, y + 0.107, z + 0.049, 0.072, 0.097, i % 3 ? '#eddeb2' : '#ad704c')
  }
}

export function stool(k: Kit, x: number, z: number, wood: string, seat: string) {
  const steel = 'metal:#474440'
  k.cyl(x, 0.022, z, 0.18, 0.205, 0.044, steel, 8)
  k.cyl(x, 0.334, z, 0.036, 0.036, 0.582, steel, 8)
  k.box(x, 0.637, z, 0.415, 0.072, 0.383, seat)
  for (const s of [-1, 1]) k.box(x + s * 0.178, 0.717, z + 0.171, 0.034, 0.328, 0.038, steel)
  k.box(x, 0.831, z + 0.201, 0.457, 0.193, 0.048, wood, 0.089)
}
