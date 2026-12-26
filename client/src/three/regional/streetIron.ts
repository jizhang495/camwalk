import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { stand } from './parkerFurniture'

// Black iron of Bridge Street, on both sides of Portugal Place.
const black = 'enamel:#1f2224'

/** Black column with a dome lantern on a short arm, over the road towards local +Z. */
export function lamp(k: Kit, at: Vec2, yaw: number, high = 7) {
  stand(k, at, yaw, () => {
    k.cyl(0, 0.62, 0, 0.082, 0.095, 1.5, black, 12)
    k.cyl(0, 1.4, 0, 0.09, 0.09, 0.07, black, 12)
    k.cyl(0, high / 2 + 0.6, 0, 0.045, 0.065, high - 1.2, black, 10)
    k.rod(0, high - 0.35, 0, 0, high, 0.62, 0.022, black, 6)
    k.rod(0, high - 0.02, 0, 0, high + 0.02, 0.62, 0.02, black, 6)
    k.cyl(0, high - 0.03, 0.72, 0.1, 0.27, 0.2, black, 14)
    k.cyl(0, high - 0.15, 0.72, 0.21, 0.14, 0.06, '#ece6d2', 14)
  })
}
/** Tall post with a white strip down the road side. */
export function bollard(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.cyl(0, 0.46, 0, 0.066, 0.076, 1.02, black, 12)
    k.cyl(0, 1, 0, 0.034, 0.066, 0.07, black, 12)
    k.cyl(0, 0.06, 0, 0.088, 0.094, 0.14, black, 12)
    for (const s of [-1, 1]) k.box(0, 0.52, s * 0.0725, 0.022, 0.82, 0.008, '#d9d9d2', s * -0.01)
  })
}
/** City map on a slab, seen from both sides. */
export function cityMap(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.box(0, 0.3, 0, 0.6, 0.64, 0.17, 'stone:#8f8d86')
    k.box(0, 1.4, 0, 0.6, 1.58, 0.13, '#d9d8cf')
    for (const s of [-1, 1])
      k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
        k.box(0, 1.62, 0.068, 0.5, 0.52, 0.006, '#c8cdbd')
        k.box(0.03, 1.13, 0.068, 0.42, 0.34, 0.006, '#c3cdb4')
        for (const [x, y, w, h, t] of [
          [-0.12, 1.7, 0.2, 0.16, '#a9bd8f'],
          [0.13, 1.52, 0.18, 0.2, '#b7c4a0'],
          [0.02, 1.62, 0.03, 0.5, '#8fb0bf'],
          [0.1, 1.12, 0.14, 0.14, '#a9bd8f'],
        ] as const)
          k.box(x, y, 0.073, w, h, 0.004, t)
        for (let i = 0; i < 4; i++)
          k.box(-0.08, 2.08 - i * 0.045, 0.068, 0.3 - (i % 2) * 0.08, 0.014, 0.004, '#4a4d4c')
      })
  })
}
