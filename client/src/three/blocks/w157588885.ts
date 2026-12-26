import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'
import { drain } from './garretWindows'

// The 1 m EA surface over CATHS027 has a roof only in the strip against
// Johns’. Keep the stepped west perimeter as the enclosing yard wall.
const brick = 'brick:#bf886f',
  coping = 'stone:#c2af90',
  timber = 'wood:#514939',
  grey = 'metal:#756d60'
export default {
  id: 'w157588885',
  name: 'St Catharine’s garage beside Johns’ Building',
  view: [-47.31, 155.174, -40.285, 159.665, 1.529],
  wall: brick,
  roof: grey,
  eaves: 2.663,
  roofRise: 0,
  shell: (b) => ({ ...b, points: b.points.filter((_, i) => i !== 3 && i !== 4) }),
  extra(k, b) {
    for (const i of [2, 3, 4]) {
      const a = b.points[i],
        c = b.points[i + 1]
      const w = length(a, c)
      k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, yawOf(a, c), () => {
        k.box(0, 0.587, -0.086, w + 0.026, 1.372, 0.212, brick)
        k.box(0, 1.298, -0.077, w + 0.031, 0.082, 0.265, coping)
        for (const x of i === 3 ? [-w / 2, 0, w / 2] : []) {
          k.box(x, 0.624, -0.05, 0.348, 1.443, 0.352, brick)
          k.box(x, 1.377, -0.05, 0.392, 0.113, 0.389, coping)
        }
      })
    }
  },
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) > 0.9) return true
    k.box(0, h - 0.108, 0.046, w, 0.217, 0.164, grey)
    k.box(0, h + 0.021, 0.067, w + 0.018, 0.063, 0.209, 'metal:#a5a297')
    if (Math.cos(yaw) < -0.9) {
      k.box(0, 1.164, 0.05, w - 0.284, 2.361, 0.147, '#372b23')
      k.box(0, 2.394, 0.072, w - 0.182, 0.149, 0.27, coping)
      for (const s of [-1, 1]) {
        k.box(s * 0.677, 1.114, 0.12, 1.33, 2.245, 0.097, timber)
        for (let i = -3; i <= 3; i++)
          k.box(s * 0.677 + i * 0.171, 1.124, 0.171, 0.154, 2.151, 0.032, 'wood:#62604f')
        for (const y of [0.352, 1.927]) k.box(s * 1.002, y, 0.185, 0.656, 0.069, 0.034, 'metal:#2a2c28')
        k.box(s * 0.104, 1.072, 0.202, 0.057, 0.197, 0.069, 'metal:#36352e')
      }
    } else if (w > 5) {
      for (const x of [-1.808, 1.494]) {
        k.box(x, 2.029, 0.067, 1.718, 0.572, 0.182, grey)
        k.box(x, 2.029, 0.159, 1.574, 0.401, 0.048, 'glass:#69777b')
        k.box(x, 2.029, 0.188, 0.076, 0.452, 0.041, grey)
      }
      drain(k, -w / 2 + 0.286, h)
    } else if (w > 3) {
      k.box(0.619, 1.107, 0.048, 1.076, 2.247, 0.154, coping)
      k.box(0.619, 1.044, 0.144, 0.888, 2.108, 0.093, timber)
      k.box(0.932, 1.051, 0.221, 0.116, 0.047, 0.079, 'metal:#c8ac77')
      for (let i = 0; i < 5; i++) k.box(-0.742, 1.861 + 0.059 * i, 0.109, 0.779, 0.044, 0.135, grey)
    }
    return true
  },
} satisfies BuildingDetail
