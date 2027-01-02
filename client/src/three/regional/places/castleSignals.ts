import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { guardRail } from '../huntingdonFurniture'
import { arrow, bollard, cycle, signal } from '../madingleyFurniture'
import { bend, blisters, kerb, seg, stripe } from '../madingleyRoad'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { frameAt, type Frame } from '../solidSpans'
import { castle, castleYaw, mount, mountYaw, noses, poles, rails } from './plans/castleSignals'

// Flush through the walking line. Only the rounded noses and outside
// kerbs rise above it. Keep clear of the approach to each post.
const paving = 'asphalt:#a39f98'
const white = 'marking:#d1cfc4'
function refuge(k: Kit, ring: Vec2[]) {
  pave(k, ring, 0.003, paving)
  kerb(k, { line: ring, lift: ring.map(() => 0.31) }, 1, true)
}

function crossing(k: Kit, a: Vec2, b: Vec2) {
  for (const side of [-1, 1]) stripe(k, [a, b], 1.24 * side, 0.11, white, 0.115, 0.42)
}

function islands(k: Kit) {
  // Mount Pleasant. The stop line lies further back on the uphill side.
  const nose = bend([-6.48, -0.75, 0.72, -1.37, -1.01, 0.18, -1.88, 1.24, 0.18, -6.49, 1.83, 0.65], true)
  const tail = bend(
    [1.67, -0.82, 0.2, 5.23, -0.17, 0.55, 8.13, 1.32, 0.59, 6.94, 1.93, 0.57, 1.19, 1.01, 0.18],
    true
  )
  for (const ring of [nose, tail])
    refuge(
      k,
      ring.map(([u, v]) => mount(u, v))
    )
  crossing(k, [-440.15, -1068.56], [-428.01, -1062.01])
  blisters(k, mount(-2.72, 6.94), mount(-0.45, 6.52), 0.84)
  blisters(k, mount(-0.02, -6.57), mount(2.18, -6.32), -0.8)

  // Castle Street. The two crossings meet opposite sides of a single
  // staggered holding area, connected by w1032682170.
  const spine = bend(
    [
      -6.45, -1.29, 1.06, -1.51, -1.42, 0.25, 4.18, -1.27, 0.8, 7.92, -0.68, 1.04, 7.89, 1.87, 1.05, -6.41,
      1.38, 1.02,
    ],
    true
  )
  refuge(
    k,
    spine.map(([u, v]) => castle(u, v))
  )
  crossing(k, castle(-2.02, -6.86), castle(-2.49, -1.35))
  crossing(k, castle(2.69, 1.75), castle(1.91, 7.95))
  blisters(k, castle(-3.55, -1.31), castle(-1.36, -1.31), 0.79)
  blisters(k, castle(1.56, 1.59), castle(3.8, 1.67), -0.8)
  blisters(k, castle(-3.14, -6.95), castle(-0.94, -6.95), -0.86)
  blisters(k, castle(0.68, 8.11), castle(2.87, 8.17), 0.84)
}

// The yellow cross-hatching is visible looking both ways across the
// junction. Estimate the size from the ends of the two refuges.
function boxJunction(k: Kit) {
  const yellow = 'marking:#a18c56'
  const size = 13.1
  const at = (u: number, v: number) => castle(u - 20.12, v - 6.11)
  const line = (a: Vec2, b: Vec2) => stripe(k, [a, b], 0, 0.086, yellow)
  for (const v of [0, size]) {
    line(at(0, v), at(size, v))
    line(at(v, 0), at(v, size))
  }
  for (let i = -3; i <= 3; i++) {
    const d = (i * size) / 4
    const l = Math.max(0, d)
    const r = Math.min(size, size + d)
    line(at(l, l - d), at(r, r - d))
    line(at(l, size - l + d), at(r, size - r + d))
  }
}

// The advanced stop at n9514692003 is on the uphill side. Its nose
// follows the crossing, not the oblique line of the opposite kerb.
function stop(k: Kit, at: Frame, yaw: number, s: number, left: number, right: number) {
  const a = s - 2.11,
    b = s + 2.11
  pave(k, [at(a, left), at(b, left), at(b, right), at(a, right)], -0.003, 'asphalt:#aa786c')
  for (const u of [a, b]) stripe(k, [at(u, left), at(u, right)], 0, 0.2, white)
  cycle(k, ...at(s, (left + right) / 2), yaw + Math.PI / 2)
}

function markings(k: Kit) {
  boxJunction(k)
  stop(k, mount, mountYaw, 4.59, 2.09, 6.93)
  stop(k, castle, castleYaw, 6.73, 2.24, 7.82)
  // A second advanced stop on Huntingdon Road before the Victoria
  // Road turn. The advisory lane runs along the college side.
  const approach = frameAt([-437.2, -1080.6], -0.632)
  stop(k, approach, -0.632, -30.63, -3.8, 3.67)
  stripe(k, [approach(-3, 2.43), approach(-28.5, 2.43)], 0, 0.092, white, 1.57, 1.8)
  stripe(k, [approach(-4, -0.72), approach(-28.48, -0.72)], 0, 0.103, white, 2.8, 2.6)
  arrow(k, ...approach(-21.3, 0.83), Math.PI / 2 - 0.632, 0)
  arrow(k, ...approach(-21.3, -2.23), Math.PI / 2 - 0.632, 1)
  const inbound = seg(-462.7, -1111.4, -432.94, -1088.4)
  stripe(k, inbound, 0, 0.11, white, 3.3, 2.32)
  stripe(k, seg(-430.66, -1091.17, -435.01, -1085.45), 0, 0.215, white)
  stripe(k, [castle(-5.87, -5.65), castle(-2.06, -5.76), castle(10.15, -4.45)], 0, 0.094, white, 1.51, 1.89)
  stripe(k, [castle(8.98, 4.93), castle(19.65, 4.9)], 0, 0.105, white, 2.8, 2.16)
}

export default {
  *paint(k) {
    // Join the one-way ribbons at grade where they diverge at the fork.
    pave(
      k,
      [
        [-468.4, -1105],
        [-471.54, -1101.51],
        [-471.1, -1101.05],
        [-467.92, -1104.42],
      ],
      -0.012,
      'asphalt:#a8a69f'
    )
    pave(
      k,
      [
        [-468.7, -1104.4],
        [-462.7, -1111.4],
        [-429.3, -1085.6],
        [-415.4, -1076.8],
        [-403.9, -1067.4],
        [-396.7, -1059.3],
        [-400.8, -1056.2],
        [-426.5, -1073.4],
        [-437.2, -1080.6],
      ],
      -0.011,
      'asphalt:#a9a59e'
    )
    terrain(k, () => islands(k))
    yield
    terrain(k, () => markings(k))
    yield
    terrain(k, () => {
      for (const [p, angle] of poles) signal(k, ...p, angle)
      for (const [p, angle] of noses) bollard(k, ...p, angle)
    })
    yield
    for (const line of rails) {
      terrain(k, () => {
        for (let i = 1; i < line.length; i++) guardRail(k, line[i - 1], line[i])
      })
      yield
    }
  },
} satisfies Place
