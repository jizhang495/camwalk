import { absolute, terrain, type Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { border } from '../regional/newCourtBorder'
import { gate } from '../regional/newCourtGate'
import { cloister, datum, gatehouse, origin, paved, steps, yaw } from '../regional/newCourtPlan'
import { cloisterWalk } from '../regional/newCourtWalk'
import type { BuildingDetail } from './types'

// The cloister and gatehouse of New Court, by Rickman and Hutchinson, 1829–31.
// https://historicengland.org.uk/listing/the-list/list-entry/1332178
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
export default {
  id: 'w158913917',
  name: 'New Court cloister, St John’s College',
  partOf: 'w158913912',
  // From the lawn of the Backs, straight up to the gate and the eagle.
  view: [-184.2, -477.2, -175.5, -505.3, 4.5],
  wall: 'stone:#f0eef0',
  eaves: 6.7,
  mass(k, site) {
    k.at(origin[0], 0, origin[1], yaw, () => {
      const shift = k.scope === 'district' ? datum - foundationLevel(site) : 0
      k.at(0, shift, 0, 0, () => {
        for (const _ of cloisterWalk(k));
        for (const _ of gate(k));
      })
      if (k.scope === 'district') absolute(k, () => k.at(0, datum, 0, 0, () => paving(k)))
      else k.at(0, shift, 0, 0, () => paving(k))
      if (k.scope !== 'district') return
      const { west, east, south } = cloister
      for (const _ of border(k, west + 0.3, gatehouse.west - 1.1, south + 0.62, 6.75, 5));
      for (const _ of border(k, gatehouse.east + 1.1, east - 0.3, south + 0.62, 6.75, 61));
      // Gravel runs from the path on the lawn to the foot of the steps.
      terrain(k, () =>
        k.convexGround(
          [
            [gatehouse.middle - 3, steps.foot],
            [gatehouse.middle - 4.6, 8.6],
            [gatehouse.middle + 4.6, 8.6],
            [gatehouse.middle + 3, steps.foot],
          ],
          0.014,
          'aggregate:#baa382'
        )
      )
    })
    return true
  },
} satisfies BuildingDetail

const flag = 'flags:#cdbfa9',
  riser = 'stone:#cbbda6'
/** York stone through the walk and the gate, with three steps down to the gravel. */
function paving(k: Kit) {
  const { west, east, south, north, thick } = cloister
  const plate = (l: number, r: number, n: number, s: number) => {
    const p = (u: number, v: number): [number, number, number] => [u, paved(u), v]
    k.tri(p(l, s), p(r, s), p(r, n), flag)
    k.tri(p(l, s), p(r, n), p(l, n), flag)
  }
  const edge = (l: number, r: number, v: number) => {
    const p = (u: number, y: number): [number, number, number] => [u, y, v]
    k.tri(p(l, -0.4), p(r, -0.4), p(r, paved(r)), riser)
    k.tri(p(l, -0.4), p(r, paved(r)), p(l, paved(l)), riser)
  }
  const { west: w, east: e, middle } = gatehouse
  for (const [l, r] of [
    [west + 0.02, w],
    [e, east - 0.02],
  ]) {
    plate(l, r, north - 0.1, south - thick + 0.02)
    edge(l, r, north - 0.1)
  }
  plate(w, e, gatehouse.north - 0.35, gatehouse.south - 0.6)
  edge(w, e, gatehouse.north - 0.35)
  plate(middle - 2.6, middle + 2.6, gatehouse.south - 0.6, steps.top)
  const lawn = -0.17,
    rise = (paved(0) - lawn) / steps.count
  for (let i = 0; i < steps.count; i++) {
    // The middle of each tread lies on the slope that walkers follow.
    const top = paved(0) - i * rise,
      front = steps.top + 0.06 + i * steps.tread,
      back = front - (i ? steps.tread : 0.3),
      half = steps.half + 0.1
    k.box(middle, top - 0.3, (front + back) / 2, half * 2, 0.6, front - back, riser)
    k.box(
      middle,
      top - 0.02,
      (front + back) / 2 + 0.02,
      half * 2 + 0.03,
      0.045,
      front - back + 0.03,
      'stone:#ddd0b9'
    )
  }
}
