import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { homePlans, roofHeight } from '../homePlan'
import { paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { at, rear, yard, yaw, gardenYaw } from './plans/hurstDiamonds'

// Two panes on the rear pitch and a wider light above the garden room.
function roofLight(k: Kit, x: number, y: number, z: number, rise: number, w: number, d: number) {
  const pitch = -Math.atan(rise)
  const rail = 'enamel:#514d49'
  k.box(x, y + 0.078, z, w, 0.102, d, rail, pitch)
  k.box(x, y + 0.137, z, w - 0.116, 0.036, d - 0.127, 'glass:#75818b', pitch)
  k.box(x, y + 0.161, z, w - 0.075, 0.032, 0.067, rail, pitch)
}

function seat(k: Kit) {
  const green = 'weatheredOak:#36583e'
  for (const x of [-0.674, 0.674]) {
    for (const z of [-0.269, 0.269]) k.box(x, 0.206, z, 0.079, 0.497, 0.071, green)
    k.box(x, 0.425, 0, 0.088, 0.085, 0.711, green)
    k.box(x, 0.605, -0.274, 0.075, 0.395, 0.069, green)
  }
  for (let i = -1; i <= 1; i++) k.box(0, 0.471, i * 0.158, 1.539, 0.059, 0.145, green)
  k.box(0, 0.782, -0.28, 1.564, 0.116, 0.083, green)
  for (let i = -4; i <= 4; i++) k.box(i * 0.148, 0.626, -0.27, 0.077, 0.252, 0.055, green)
}

// Circular metal seat around the young tree nearest the garden camera.
function treeSeat(k: Kit) {
  const iron = 'metal:#333934'
  for (let i = 0; i < 12; i++) {
    k.at(0, 0, 0, (Math.PI * i) / 6, () => {
      for (const r of [0.296, 0.386, 0.475, 0.564]) k.box(0, 0.465, r, r * 0.547, 0.026, 0.022, iron)
      k.box(0, 0.439, 0.43, 0.031, 0.031, 0.283, iron)
      if (i % 2 === 0) {
        k.box(0, 0.218, 0.539, 0.031, 0.471, 0.031, iron)
        k.box(0, 0.217, 0.296, 0.036, 0.474, 0.036, iron)
      }
      k.box(0, 0.042, 0.538, 0.298, 0.036, 0.036, iron)
    })
  }
}

export default {
  *paint(k) {
    const [left] = homePlans.get('w170739032')!
    const [x, z] = at(0, 0)
    k.at(x, left.datum, z, yaw, () => {
      paintStack(k, left, 7.548, 4.293, 9.529, 2)
      const h = (v: number) => roofHeight(left.main.planes, [5.432, v])
      roofLight(k, 5.432, h(6.826), -6.826, h(6.25) - h(7.25), 1.351, 2.166)
      roofLight(k, 5.174, 3.131, -9.987, 0.368, 2.108, 1.854)
      k.box(1.946, 3.574, -12.939, 0.216, 0.172, 0.171, 'metal:#35342e')
      k.box(1.946, 3.538, -13.029, 0.142, 0.109, 0.032, 'glass:#bfa367', 0.18)
      // Red brick against the buff garden return.
      const red = masonry('brick:#a85637')
      for (const a of [0.139, 3.694]) {
        k.box(a, 2.925, -12.886, 0.232, 5.765, 0.086, red)
        for (let i = 0; i < 23; i++) k.box(a, 0.186 + i * 0.242, -12.896, 0.352, 0.128, 0.079, red)
      }
    })
    yield
    yield* paintYard(k, yard)
    const [u, v] = rear(-1.142, 18.294)
    k.at(u, terrainHeight(u, v), v, gardenYaw, () => treeSeat(k))
    const [a, b] = rear(1.788, 5.173)
    k.at(a, terrainHeight(a, b), b, gardenYaw, () => seat(k))
  },
} satisfies Place
