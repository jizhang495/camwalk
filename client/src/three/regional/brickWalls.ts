import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { panel, shaded, type Coat } from './homeFinish'

// Garden walls and piers of pale brick. A box takes a scan no brighter than it is, so the
// faces are drawn one by one with the coat of the house behind them.

/** Four brick faces round a box in local space. */
export function pier(k: Kit, w: number, d: number, low: number, top: number, brick: Coat) {
  for (let i = 0; i < 4; i++) {
    const [across, out] = i % 2 ? [d, w / 2] : [w, d / 2]
    k.at(0, 0, 0, (i * Math.PI) / 2, () =>
      panel(k, -across / 2, across / 2, low, top, out, i % 2 ? shaded(brick, 0.93) : brick)
    )
  }
}
/** Low wall with a coping along a line on the map. */
export function brickWall(
  k: Kit,
  line: Vec2[],
  {
    high,
    deep = 0.22,
    brick,
    coping,
    over = 0.03,
  }: { high: number; deep?: number; brick: Coat; coping: string; over?: number }
) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      n = Math.max(1, Math.round(length(a, b) / 3)),
      w = length(a, b) / n
    for (let j = 0; j < n; j++)
      onGround(
        k,
        [a[0] + ((b[0] - a[0]) * (j + 0.5)) / n, a[1] + ((b[1] - a[1]) * (j + 0.5)) / n],
        yawOf(a, b),
        () => {
          pier(k, w + 0.005, deep, -0.25, high, brick)
          k.box(0, high + 0.03, 0, w + 2 * over, 0.07, deep + 2 * over, coping)
        }
      )
  }
}
/** Rigid piece on the ground at a place on the map. */
export function onGround(k: Kit, [x, z]: Vec2, yaw: number, paint: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, paint))
}
