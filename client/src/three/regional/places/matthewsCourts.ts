import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { strip } from '../madingleyRoad'
import { shrubBed } from '../matthewsBeds'
import {
  courtLamp,
  cradleSwings,
  hopscotch,
  litterBin,
  logSlide,
  slatBench,
  springRocker,
} from '../matthewsGroundParts'
import type { Place } from '../placePainters'
import * as plan from './plans/matthewsCourts'

// Play areas, paths and beds of the two courts of St Matthew's Gardens. Photographs and
// survey are listed in the plan.
const rubber = 'asphalt:#4b4a4c',
  tar = 'asphalt:#a3958c',
  edging = 'stone:#b5b1a6',
  slabs = 'flags:#b5a994'

const way = (id: string) => region.roads.find((f) => f.id === id)!.points

function* paint(k: Kit) {
  terrain(k, () => {
    // Curved paths of red-brown tarmac between concrete edgings, and slabs to the white doors.
    for (const id of ['w884149309', 'w884149317']) {
      strip(k, way(id), -0.85, 0.85, -0.013, -0.013, tar)
      for (const s of [-1, 1]) strip(k, way(id), s * 0.88 - 0.035, s * 0.88 + 0.035, -0.002, -0.002, edging)
    }
    for (const id of ['w884149308', 'w884149316']) strip(k, way(id), -0.82, 0.82, -0.016, -0.016, slabs)
    for (const [[x, z], long, deep, turn] of plan.surfaces) {
      const n = 28,
        [c, s] = [Math.cos(turn), Math.sin(turn)]
      const ring = (more: number) =>
        Array.from({ length: n }, (_, i): Vec2 => {
          const a = (i * 2 * Math.PI) / n,
            [u, v] = [(long + more) * Math.cos(a), -(deep + more) * Math.sin(a)]
          return [x + u * c + v * s, z - u * s + v * c]
        })
      k.convexGround(ring(0.09), -0.011, edging)
      k.convexGround(ring(0), -0.005, rubber)
    }
  })
  yield
  logSlide(k, ...plan.slide)
  cradleSwings(k, ...plan.swings)
  yield
  hopscotch(k, ...plan.hopscotch)
  plan.rockers.forEach((at, i) => springRocker(k, ...at, i ? 'enamel:#7a4a86' : 'enamel:#5f93b8'))
  for (const seat of plan.benches) slatBench(k, ...seat)
  for (const at of plan.bins) litterBin(k, at)
  for (const lamp of plan.lamps) courtLamp(k, ...lamp)
  yield
  yield* shrubBed(k, plan.plants)
}
export default { paint } satisfies Place
