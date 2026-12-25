import { rng } from '../../art/pixel'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { bush } from './newnhamPlanting'
import { gateway, great, hall, place, recess, steps } from './unionPlan'

// The map draws a porch and a corner of the building where there are steps, a
// little paving and planted beds. This strip is open to walkers.
const flag = 'flags:#c2bba9',
  soil = 'aggregate:#6d5a48'
export function entranceGround(k: Kit, site: Feature) {
  const at = (u: number, d: number): Vec2 => place(hall, u, d),
    sill = 1.0,
    middle = (steps.from + steps.to) / 2,
    [fx, fz] = at(middle, steps.front - 0.2),
    ground = k.scope === 'building' ? 0.72 : walkHeight(fx, fz) - foundationLevel(site)
  // Three broad steps rise to the door.
  const rise = (sill - ground) / 3
  for (let i = 0; i < 3; i++) {
    const front = steps.front + i * 0.36,
      [x, z] = at(middle, (front + gateway.front + 0.1) / 2)
    k.at(x, 0, z, Math.atan2(-hall.along[1], hall.along[0]), () =>
      k.box(
        0,
        ground + rise * (i + 0.5) - 0.1,
        0,
        steps.to - steps.from - i * 0.24,
        rise + 0.2,
        gateway.front + 0.1 - front,
        '#a29b8d'
      )
    )
  }
  if (k.scope === 'building') return
  terrain(k, () => {
    const pave = (ring: Vec2[], y: number, tint: string) => k.convexGround(ring, y, tint)
    pave([at(5.9, -4.6), at(5.9, -1.6), at(9, -1.6), at(9, -4.2)], 0.012, flag)
    pave([at(9, -5), at(9, -2.4), at(14.3, -2.4), at(14.3, -4.6)], 0.012, flag)
    pave([at(14.3, -4.6), at(14.3, -3.4), at(20.6, -2.6), at(20.6, -3.4)], 0.012, flag)
    pave([at(14.3, -3.4), at(14.3, great.front), at(20.6, great.front), at(20.6, -2.6)], 0.03, soil)
    for (const u of [0.5, 3.5, 6.7])
      pave(
        [
          at(u, recess.lower - 0.62),
          at(u, recess.lower),
          at(u + 2.1, recess.lower),
          at(u + 2.1, recess.lower - 0.62),
        ],
        0.03,
        soil
      )
  })
  const r = rng(1866)
  for (const [u, d, w, h] of [
    [15.1, -1.7, 0.9, 0.75],
    [16.6, -1.55, 0.6, 0.45],
    [18.3, -1.7, 0.75, 0.6],
    [19.9, -1.6, 1.0, 1.1],
    [0.95, -1.95, 0.5, 0.7],
    [4.4, -1.95, 0.45, 0.4],
    [7.3, -1.95, 0.45, 0.4],
    [8.1, -1.95, 0.5, 0.75],
  ])
    bush(k, r, ...at(u, d), w, h)
}
