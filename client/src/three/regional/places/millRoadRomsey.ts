import type { Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, terrain, type Kit } from '../../kit'
import { coat } from '../homeFinish'
import { homePlans, type HomePlan } from '../homePlan'
import { letterBox } from '../millFixtures'
import type { P3 } from '../placeParts'
import { shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { openings } from '../suburbanHome'
import { column } from '../yardParts'
import { box, lamps, shrubs } from './plans/millRoadRomsey'

// Parts of the homes of Mill Road which the kit cannot say: the pedimented door of 223, the round
// window in the gable of 251, the dark hood over 279 and 281 and the gateway beside 304. The
// photographs are named in streets/w143755556.ts. Sizes are read against the doors beside them.
const white = coat('render:#e6e1d4').tint,
  red = coat('brick:#875042').tint,
  iron = 'metal:#26292b'

/** Draw on the front of one home: X from its left end, Y over its ground, Z out of the wall. */
function onFront(k: Kit, id: string, i: number, paint: (plan: HomePlan) => void) {
  const plan = homePlans.get(id)![i],
    { frame } = plan
  rigid(k, plan.datum || foundationLevel(plan.site), () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan))
  )
}

/** Stone pediment round the arch of a door, with a rose, a carved block on the tip and a red frame. */
function pediment(k: Kit, plan: HomePlan) {
  const front = plan.main.edges.find((e) => e.face === 'front')!
  const door = openings(plan, plan.main, front).find((o) => o.kind === 'round')!
  const r = door.w / 2,
    [wide, foot, tip] = [0.94, 0.06, 1.08],
    slope = (tip - foot) / wide,
    out = 0.1
  k.at(door.x, door.top - r, 0, 0, () => {
    const quad = (a: P3, b: P3, c: P3, d: P3) => {
      k.tri(a, b, c, white)
      k.tri(a, c, d, white)
    }
    const ray = (t: number): Vec2 => {
      const [c, s] = [Math.cos(t), Math.sin(t)]
      const far = Math.min(tip / (s + slope * Math.abs(c)), Math.abs(c) > 0.01 ? wide / Math.abs(c) : 9)
      return [c * far, s * far]
    }
    const n = 16
    for (let i = 0; i < n; i++) {
      const [s, t] = [(i / n) * Math.PI, ((i + 1) / n) * Math.PI]
      const [a, b] = [ray(s), ray(t)]
      const [c, d]: Vec2[] = [
        [Math.cos(t) * r, Math.sin(t) * r],
        [Math.cos(s) * r, Math.sin(s) * r],
      ]
      quad([a[0], a[1], out], [b[0], b[1], out], [c[0], c[1], out], [d[0], d[1], out])
      // Inside of the arch, back to the ring in the wall.
      quad([d[0], d[1], out], [c[0], c[1], out], [c[0], c[1], 0], [d[0], d[1], 0])
    }
    const run = Math.hypot(wide, tip - foot),
      turn = Math.atan2(tip - foot, wide)
    for (const side of [-1, 1]) {
      const rake = (rise: number, high: number, deep: number, tint: string, more: number) =>
        k.box(
          (side * wide) / 2,
          (foot + tip) / 2 + rise,
          deep / 2,
          run + more,
          high,
          deep,
          tint,
          0,
          0,
          -side * turn
        )
      rake(0.03, 0.09, 0.19, white, 0.12)
      rake(0.17, 0.12, 0.022, red, 0.1)
      // Short uprights on corbels carry the feet.
      k.box(side * 0.735, -0.04, 0.05, 0.4, 0.2, 0.1, white)
      k.box(side * 0.73, -0.19, 0.045, 0.3, 0.1, 0.09, white)
    }
    k.cyl(0, 0.78, out + 0.012, 0.1, 0.1, 0.024, white, 12, Math.PI / 2)
    k.cyl(0, 0.78, out + 0.03, 0.045, 0.045, 0.02, white, 8, Math.PI / 2)
    k.box(0, tip + 0.27, 0.014, 0.5, 0.5, 0.028, red)
    k.box(0, tip + 0.24, 0.05, 0.28, 0.34, 0.1, white)
  })
}

/** Glass in a white ring, high in the gable towards 253. */
function roundWindow(k: Kit, { wide }: HomePlan) {
  k.at(wide - 0.16, 8.15, -4.2, Math.PI / 2, () => {
    k.cyl(0, 0, 0.02, 0.41, 0.41, 0.05, '#e9e7df', 24, Math.PI / 2)
    k.cyl(0, 0, 0.032, 0.32, 0.32, 0.05, 'glass:#4b5a66', 24, Math.PI / 2)
    k.box(0, 0, 0.06, 0.64, 0.03, 0.012, '#e9e7df')
    k.box(0, 0, 0.06, 0.03, 0.64, 0.012, '#e9e7df')
  })
}

/** One dark board with a lead top from the bay of 279 to that of 281. */
function hood(k: Kit, { wide }: HomePlan, left: boolean) {
  const [from, to] = left ? [0.06, wide] : [0, wide - 0.06]
  k.box((from + to) / 2, 3.05, 0.42, to - from, 0.32, 0.84, '#3a3c47')
  k.box((from + to) / 2, 3.225, 0.44, to - from, 0.05, 0.9, '#6b6e74')
}

/** White frame round the black doors which close the yard beside 304. */
function gateway(k: Kit) {
  for (const x of [5.02, 7.32]) k.box(x, 1.2, -0.5, 0.12, 2.6, 0.14, '#e9e7df')
  k.box(6.17, 2.56, -0.5, 2.42, 0.14, 0.14, '#e9e7df')
}

function* paint(k: Kit) {
  onFront(k, 'w134027644', 0, (plan) => pediment(k, plan))
  onFront(k, 'w134027642', 1, (plan) => roundWindow(k, plan))
  yield
  onFront(k, 'w132852506', 0, (plan) => hood(k, plan, true))
  onFront(k, 'w132852506', 1, (plan) => hood(k, plan, false))
  onFront(k, 'w134111535', 2, () => gateway(k))
  yield
  for (const [x, z, yaw] of lamps) terrain(k, () => k.at(x, 0, z, yaw, () => column(k, 7.6, iron)))
  const [x, z, yaw] = box
  terrain(k, () => k.at(x, 0, z, yaw, () => rigid(k, k.ground(0, 0), () => letterBox(k))))
  for (const [x, z, high, tint] of shrubs) shrub(k, x, z, high, tint)
}
export default { paint } satisfies Place
