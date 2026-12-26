import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { offset } from './yardPlan'

/**
 * Stand beside a street, `s` metres along its line and `r` to the right of it, with local +Z facing
 * the road. What is painted stands level on the ground there. +X runs to the right as seen from the road.
 */
export function roadside(k: Kit, line: Vec2[], s: number, r: number, paint: () => void, level?: number) {
  const [a, b] = [offset(line, s, r), offset(line, s + 1, r)],
    yaw = r < 0 ? yawOf(a, b) : yawOf(b, a)
  const stand = () => k.at(a[0], 0, a[1], yaw, () => rigid(k, level ?? k.ground(0, 0), paint))
  if (level === undefined) terrain(k, stand)
  else stand()
}

/** A leaf of upright boards, or a pair of them, in a wall whose face is at local z = 0. */
export function boardedDoor(k: Kit, x: number, wide: number, tall: number, paint: string, leaves = 1) {
  k.box(x, tall / 2 - 0.02, 0.01, wide + 0.12, tall + 0.1, 0.04, 'matte:#4a4640')
  k.box(x, tall / 2 - 0.02, 0.035, wide, tall + 0.02, 0.04, paint)
  const n = Math.round(wide / 0.15)
  for (let i = 1; i < n; i++) k.box(x + (i / n - 0.5) * wide, tall / 2, 0.057, 0.01, tall - 0.06, 0.006, 'matte:#23282c')
  if (leaves > 1) k.box(x, tall / 2, 0.058, 0.03, tall - 0.04, 0.012, 'matte:#23282c')
}
