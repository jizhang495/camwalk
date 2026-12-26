import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { concrete } from '../kimberleyBoats'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { cycles, drives, hard, joints, yard } from './plans/kimberleyEnd'

type Point = [number, number, number]

/** A light cycle along local Z that leans a little to its left. */
function cycle(k: Kit, tint: string) {
  const p = (y: number, z: number, x = 0): Point => [x - y * 0.12, y, z]
  const tube = (a: Point, b: Point, r: number, c: string) => k.rod(...a, ...b, r, c, 5)
  const [tyre, steel] = ['#2b2829', '#9b9d96']
  for (const hub of [-0.53, 0.53]) {
    const rim = (i: number, r: number) =>
      p(0.35 + r * Math.cos((i * Math.PI) / 7), hub + r * Math.sin((i * Math.PI) / 7))
    for (let i = 0; i < 14; i++) tube(rim(i, 0.33), rim(i + 1, 0.33), 0.021, tyre)
    for (let i = 0; i < 4; i++) tube(rim(i * 1.75, 0.32), rim(i * 1.75 + 7, 0.32), 0.0035, steel)
  }
  const [rear, crank, seat, head] = [p(0.35, -0.53), p(0.31, -0.05), p(0.8, -0.2), p(0.8, 0.38)]
  for (const [a, b] of [
    [rear, crank],
    [rear, seat],
    [seat, crank],
    [crank, head],
    [seat, head],
    [p(0.35, 0.53), head],
  ])
    tube(a, b, 0.016, tint)
  tube(seat, p(0.93, -0.23), 0.013, steel)
  k.ball(...p(0.95, -0.24), 0.075, 0.04, 0.13, '#2b2523')
  tube(head, p(1.02, 0.36), 0.016, steel)
  tube(p(1.04, 0.33, -0.24), p(1.04, 0.33, 0.24), 0.014, steel)
  tube(p(0.25, -0.05, 0.07), p(0.38, -0.05, -0.07), 0.011, steel)
}

function* paint(k: Kit) {
  // Over the mapped lanes, which have no edge of their own here.
  pave(k, hard, 0.003, concrete)
  for (const [[a, b], [c, d]] of joints) {
    const long = Math.hypot(c - a, d - b),
      [u, v] = [((d - b) / long) * 0.025, (-(c - a) / long) * 0.025]
    const ring: Vec2[] = [
      [a + u, b + v],
      [c + u, d + v],
      [c - u, d - v],
      [a - u, b - v],
    ]
    pave(k, ring, 0.009, 'asphalt:#97917f')
  }
  yield
  for (const ring of drives) pave(k, ring, -0.02, 'setts:#8d837a')
  for (const { at, to, tint } of cycles)
    rigid(k, k.ground(...at), () =>
      k.at(at[0], 0, at[1], Math.atan2(to[0] - at[0], to[1] - at[1]), () => cycle(k, tint))
    )
  yield* paintYard(k, yard)
}
export default { paint } satisfies Place
