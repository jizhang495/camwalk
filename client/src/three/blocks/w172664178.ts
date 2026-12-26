import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { downpipe, gabled, openDoor, paintSide } from '../regional/estateFlats'
import type { Hole } from '../regional/homeFronts'
import { toLocal, toWorld, type Plane } from '../regional/homePlan'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// A small building of its own, a metre from the last end unit of 170–180. The
// council's site plan of September 2023 ends before it, so it stands outside
// the estate, at the foot of a garden of Neville Road. The Environment Agency
// survey flown on 11 December 2019 has walls of about 4.1 m and a ridge at 6.6 m
// from east to west, steeper than the roofs of the flats. That leaves one full
// storey with a room in the roof. No address and no photograph are known, so the
// brick, the tiles and every opening are estimates.
const low = 4.1,
  ridge = 6.6
const model: BuildingDetail = {
  id: 'w172664178',
  name: 'Building beside 170–180 Lichfield Road',
  view: [2241.5, 1815.5, 2242.6, 1807, 2.4],
  eaves: low,
  roofRise: ridge - low,
  mass(k, site) {
    const [east, , , west] = site.points
    const long = Math.hypot(east[0] - west[0], east[1] - west[1])
    // U runs along the south side from the west, V to the north.
    const frame = {
      x: west[0],
      z: west[1],
      dx: (east[0] - west[0]) / long,
      dz: (east[1] - west[1]) / long,
    }
    const plan = { frame, site }
    const [b, c, d, a] = site.points.map((p) => toLocal(frame, p))
    const ring: Vec2[] = [a, b, c, d]
    const deep = (c[1] + d[1]) / 2,
      rise = (ridge - low) / (deep / 2),
      lean = (c[1] - d[1]) / (c[0] - d[0])
    const planes: [Plane, Plane] = [
      [0, rise, low],
      [rise * lean, -rise, low + rise * (d[1] - lean * d[0])],
    ]
    const step = k.scope === 'district' ? walkHeight(...toWorld(frame, [2.1, -0.4])) - foundationLevel(site) : 0
    const pane = (x: number, w: number, foot: number, top: number, lights: number): Hole => ({
      kind: 'window',
      x,
      w,
      low: foot,
      top,
      deep: 0.08,
      lights,
    })
    const door: Hole = {
      kind: 'door',
      x: 2.1,
      w: 0.94,
      low: step + 0.03,
      top: step + 2.11,
      deep: 0.07,
      lights: 0,
    }
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      paintSide(k, plan, { from: a, to: b, planes, holes: [door, pane(5.2, 1.8, 0.98, 2.3, 3)] }, (w) => {
        openDoor(k, door, '#3a3e42', true)
        downpipe(k, w - 0.14, low, '#2b2a29')
      })
      paintSide(k, plan, { from: b, to: c, planes })
      paintSide(k, plan, { from: c, to: d, planes, holes: [pane(3.9, 1.12, 1.2, 2.3, 2)] }, () =>
        downpipe(k, 0.14, low, '#2b2a29')
      )
      paintSide(k, plan, {
        from: d,
        to: a,
        planes,
        holes: [pane(3.85, 1.8, 0.98, 2.3, 3), pane(3.85, 1.12, 3.5, 4.7, 2)],
      })
      gabled(k, plan, ring, planes, 0, [false, true, false, true])
    })
    return true
  },
}
export default model
