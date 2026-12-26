import { terrain } from '../kit'
import { ground } from '../regional/catharineParts'
import { forecourt, kerbSetts, north } from '../regional/cavendishPlace'
import { frontOf } from '../regional/catharinePlan'
import { onFront } from '../regional/gwydirParts'
import { northRow as plan } from '../regional/leahPlan'
import { parkedCar } from '../regional/parking'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// 1 to 17 Cavendish Place, the row across the north end of the street.
// Measured in the Environment Agency 1 m height survey of 11 December 2019: seven tall
// homes with a two-storey one at each end, 5 m deep at the back of the mapped outline,
// their ridge at 9.3 m, the steep front slope and one gable for each home at the back.
// Its slate front with a white dormer for each home shows in the distance in two pictures
// of 3 Wetenhall Road of June 2025: https://www.rightmove.co.uk/properties/161345507
// Estimates: doors, sashes and the parapet follow nos 2 to 16, as do the numbers, since
// nine odd ones remain. The back wall, the colours of the doors and the planting are guesses.
export default {
  id: 'w133496585',
  name: '1 to 17 Cavendish Place',
  view: [1899.5, 341.2, 1903.2, 332.6, 4.2],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) =>
      k.at(0, 0, -plan.front, 0, () => {
        // The same frame with the front of the tall homes at Z = 0.
        const inner = {
          ...s,
          map: (x: number, z: number) => s.map(x, z - plan.front),
          grade: (x: number, z: number) => s.grade(x, z - plan.front),
          foot: (p: [number, number], q: [number, number]) =>
            s.foot([p[0], p[1] - plan.front], [q[0], q[1] - plan.front]),
        }
        north(k, inner)
        const step = (plan.to - plan.from) / 7,
          // The pavement behind the kerb stands higher, and the blocks run on over it.
          kerb: [number, number] = [plan.front + 0.62, plan.front + 0.4],
          [west, east] = [-0.5, plan.end + 0.6]
        for (const [from, to, up] of [
          [0, 0.45, 0.072],
          [0.45, 1, 0.06],
        ]) {
          const at = (i: 0 | 1, t: number) => kerb[i] + t * (plan.front - plan.kerb[i] - kerb[i])
          ground(
            k,
            up,
            kerbSetts,
            [west, at(0, from)],
            [east, at(1, from)],
            [east, at(1, to)],
            [west, at(0, to)]
          )
        }
        forecourt(k, inner, {
          from: plan.from,
          step,
          homes: Array.from({ length: 7 }, () => ({ front: 0 })),
          window: step - 1.5,
          kerb,
          edge: 0,
          strips: ['shrubs', 'shrubs', 'hedge', 'shrubs', 'shrubs', 'hedge', 'shrubs'],
        })
        for (const [from, to] of [
          [0, plan.from],
          [plan.to, plan.end],
        ])
          forecourt(k, inner, {
            from,
            step: to - from,
            homes: [{ front: -plan.set }],
            window: from ? to - from - 1.3 : 1.3,
            kerb,
            edge: 0,
            left: from || -0.5,
            right: from ? to + 0.6 : to,
            strips: from ? [] : ['shrubs'],
          })
      })
    )
    const at = frontOf(plan.id, plan.edge)
    if (at && k.scope !== 'building') {
      const { u, v } = plan.car
      terrain(k, () =>
        parkedCar(k, { centre: at(u, v), yaw: yawOf(at(0, 0), at(1, 0)), paint: 2, scale: 1, height: 1 })
      )
    }
    return true
  },
} satisfies BuildingDetail
