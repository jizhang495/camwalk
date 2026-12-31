import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { blockPlans } from '../homeBlockPlan'
import { homePlans, toWorld, type HomePlan } from '../homePlan'
import type { Place } from '../placePainters'
import { boardFence, lampColumn, pave } from '../placeParts'
import { openings } from '../suburbanHome'
import { lamp, screen } from './plans/lilacCourt'

// The coloured horizontal panels run between the large lights only. Use the
// street study's actual reveals so changes of grade do not move the transoms.
const panels: Record<string, string> = {
  w172667568: '#943e35',
  w172667578: '#176653',
  w172667516: '#164878',
}
const white = '#eeeae3'
function elevation(k: Kit, home: HomePlan, colour: string) {
  const front = home.wings.find((w) => w.place === 'front' && !w.wing?.open)
  if (front) {
    const edge = front.edges.find((e) => e.face === 'front')!
    for (const o of openings(home, front, edge)) {
      if (o.w < 1.8) continue
      const x = edge.p[0] + o.x
      k.box(x, o.low + 0.87, 1.1, o.w, 0.052, 0.062, white)
      if (o.top > 6) continue
      k.box(x, o.top + 0.17, 1.116, o.w, 0.33, 0.042, colour)
      k.box(x, o.top + 0.036, 1.138, o.w + 0.06, 0.053, 0.09, white)
    }
    return
  }
  // White steel grilles across the stair with a pale door either side.
  const centre = home.wide / 2
  for (const sign of [-1, 1]) {
    const x = centre + sign * 1.47
    k.box(x, 1.12, 0.03, 1.02, 2.24, 0.065, white)
    k.box(x, 1.46, 0.07, 0.8, 1.05, 0.025, 'glass:#495259')
    k.box(x + sign * 0.39, 0.94, 0.103, 0.04, 0.23, 0.05, '#606262')
  }
  k.box(centre, 1.16, 0.12, 1.92, 2.25, 0.055, '#3d3934')
  for (let i = -6; i <= 6; i++) k.box(centre + i * 0.153, 1.16, 0.18, 0.042, 2.25, 0.044, white)
  for (const y of [0.14, 1, 2.28]) k.box(centre, y, 0.19, 1.93, 0.055, 0.056, white)
  k.box(centre, 2.51, 0.95, 4.85, 0.115, 0.067, '#665b51')
}

// The tarmac courts are outside the kerb, measured along the final straight
// from the bend. The wider apron turns into the long row at the south end.
function aprons(k: Kit) {
  const point = (s: number, d: number): Vec2 => [
    2295.7 - 0.26428 * s - 0.96445 * d,
    1916.4 + 0.96445 * s - 0.26428 * d,
  ]
  const court = (a: number, b: number, left: number, right: number) =>
    pave(k, [point(a, left), point(b, left), point(b, right), point(a, right)], 0.016, 'asphalt:#837e76')
  court(28.3, 40.33, 2.93, 14.12)
  court(50.6, 62, 2.93, 14)
  court(72.2, 84.59, 2.93, 14.3)
  court(89.78, 116.4, 2.93, 8.73)
  court(108.96, 115, -2.95, 2.96)
}

export default {
  *paint(k) {
    aprons(k)
    boardFence(k, screen, 1.85, '#625849')
    // The corrugated lip is dark above a faded timber fascia. Add the
    // pull rings to the ten garage shutters, leaving the cycle store clear.
    const row = blockPlans.get('w172667484')!
    const [[u0, v0], [u1, v1]] = row.site.points
    rigid(k, row.datum, () =>
      k.at(u0, 0, v0, Math.atan2(v0 - v1, u1 - u0), () => {
        const length = Math.hypot(v1 - v0, u1 - u0)
        k.box(length / 2, 2.23, 0.126, length + 0.14, 0.068, 0.096, '#292a2c')
        k.box(length / 2, 2.126, 0.127, length + 0.1, 0.12, 0.05, '#a78c72')
        for (let i = 0; i < 11; i++) {
          if (i === 5) continue
          const u = length * ((i + 0.5) / 11)
          k.box(u, 0.37, 0.008, 0.074, 0.125, 0.094, 'metal:#343937')
          k.box(u, 0.405, 0.064, 0.132, 0.028, 0.032, 'metal:#8b8e88')
        }
      })
    )
    yield
    lampColumn(k, ...lamp, -1.838, 6.4)
    yield
    for (const [id, colour] of Object.entries(panels)) {
      for (const home of homePlans.get(id)!) {
        const { frame, datum, door } = home
        rigid(k, datum, () =>
          k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => elevation(k, home, colour))
        )
        if (home.options.doorStyle === 'plank') {
          const path = (x: number, distance: number) => toWorld(frame, [door + x, -distance])
          pave(k, [path(-1.57, 0), path(1.57, 0), path(1.57, 5), path(-1.57, 5)], 0.024, 'asphalt:#988e7d')
          for (const side of [-1, 1]) {
            const [x, z] = path(side * 2.08, 1.19)
            const seed = Math.round(x * 10)
            rigid(k, k.ground(x, z), () =>
              leafyShrub(k, [x, -0.04, z], 0.83, 0.68 + (seed % 6) / 9, foliage('#546a40'), {
                seed,
                cards: 54,
                size: 0.32,
              })
            )
          }
        }
        yield
      }
    }
  },
} satisfies Place
