import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { Gate } from './kiteGrounds'
import { stand } from './parkerFurniture'
import { along } from './placeParts'

// Street furniture between New Square, Jesus Lane and Brunswick Terrace. Each thing stands
// upright at the height of the ground under it. The photographs are named where it is placed.
const iron = 'metal:#1f2122'

/** Cast-iron column with a ladder bar and a glazed lantern that widens upwards. */
export function lantern(k: Kit, at: Vec2, yaw: number, high = 4.4) {
  stand(k, at, yaw, () => {
    const top = high - 0.75
    k.cyl(0, 0.35, 0, 0.12, 0.15, 0.8, iron, 10)
    k.cyl(0, 0.78, 0, 0.15, 0.13, 0.08, iron, 10)
    k.cyl(0, (top + 0.8) / 2, 0, 0.05, 0.085, top - 0.8, iron, 10)
    k.cyl(0, top + 0.03, 0, 0.1, 0.06, 0.12, iron, 10)
    k.box(0, top - 0.24, 0, 0.62, 0.035, 0.035, iron)
    k.cyl(0, top + 0.36, 0, 0.21, 0.12, 0.5, '#d9d6c4', 4)
    for (const a of [0, 1, 2, 3]) {
      const [u, v] = [Math.sin((a * Math.PI) / 2), Math.cos((a * Math.PI) / 2)]
      k.rod(u * 0.12, top + 0.1, v * 0.12, u * 0.215, top + 0.62, v * 0.215, 0.014, iron, 4)
    }
    k.cyl(0, top + 0.73, 0, 0.05, 0.27, 0.22, iron, 4)
    k.cyl(0, top + 0.92, 0, 0.005, 0.05, 0.18, iron, 6)
  })
}
/** Park bench of grey slats on iron ends. It faces local +Z. */
export function bench(k: Kit, at: Vec2, yaw: number, wide = 1.8) {
  const slat = 'matte:#6d6f6a'
  stand(k, at, yaw, () => {
    for (const x of [-wide / 2 + 0.06, wide / 2 - 0.06]) {
      k.box(x, 0.22, 0.19, 0.05, 0.46, 0.05, iron)
      k.box(x, 0.44, -0.2, 0.05, 0.9, 0.05, iron, -0.14)
      k.box(x, 0.42, 0, 0.05, 0.05, 0.46, iron)
      k.box(x, 0.65, 0.02, 0.05, 0.04, 0.42, iron)
    }
    for (let i = 0; i < 4; i++) k.box(0, 0.46, -0.13 + i * 0.11, wide, 0.03, 0.085, slat)
    for (let i = 0; i < 3; i++) k.box(0, 0.6 + i * 0.12, -0.215 - i * 0.017, wide, 0.09, 0.025, slat, -0.14)
  })
}
/** Black litter bin with an open mouth on both sides. */
export function litter(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.box(0, 0.5, 0, 0.56, 1, 0.56, iron)
    k.box(0, 1.16, 0, 0.44, 0.34, 0.5, '#101112')
    for (const x of [-0.26, 0.26]) k.box(x, 1.16, 0, 0.04, 0.34, 0.56, iron)
    k.box(0, 1.36, 0, 0.6, 0.08, 0.6, iron)
    k.box(0, 0.62, 0.285, 0.3, 0.2, 0.01, '#c9c7bd')
  })
}
/** Stout black posts with one flat rail between them, as round the green. */
export function postAndRail(k: Kit, line: Vec2[], step = 3.05) {
  along(k, line, step, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, 0.36, 0, 0.13, 0.84, 0.13, 'matte:#25272a')
      k.box(x, 0.8, 0, 0.09, 0.05, 0.09, 'matte:#2f3235')
    }
    k.box(0, 0.63, 0, size, 0.055, 0.03, 'matte:#25272a')
  })
}
/** Shut gate of upright boards between two posts. */
export function boardGate(k: Kit, { at, yaw, w, high, tint }: Gate) {
  stand(k, at, yaw, () => {
    const n = Math.max(4, Math.round(w / 0.15)),
      wood = 'matte:' + tint
    for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, high / 2 + 0.03, 0, w / n - 0.008, high - 0.06, 0.035, wood)
    for (const y of [0.35, high - 0.3]) k.box(0, y, 0, w - 0.04, 0.12, 0.065, wood)
    if (w > 1.6) k.box(0, high / 2 + 0.03, 0, 0.03, high - 0.04, 0.05, '#2b2c2b')
  })
}
