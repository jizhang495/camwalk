import { terrain, type Kit } from '../../kit'
import { forecourts, planting } from '../edenBackwayPlan'
import { coat } from '../homeFinish'
import { homePlans } from '../homePlan'
import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { boardFence, gardenWall, pave, shrub } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { openings } from '../suburbanHome'
import { bays, boards, frontage, kerbs, lane, laneWall, lines, mouths, pipe, street } from './plans/edenStreet'

// The road, kerbs and pavements of Eden Street, its green stinkpipe, and the walls and
// paving round the saw-tooth houses. The sources are in plans/edenStreet.ts.
const sides = {
  [-1]: kerbOf(kerbs[-1], mouths[-1], []),
  1: kerbOf(kerbs[1], mouths[1], []),
} as Record<-1 | 1, ReturnType<typeof kerbOf>>
const old = coat('gault:#a8976f').tint,
  worn = coat('gault:#93835f').tint

/** The round heads over the doors of 1 to 42 are boarded and painted white, with a small moulding inside. */
function whiteHeads(k: Kit, site: string) {
  for (const plan of homePlans.get(site) ?? []) {
    const { x, z, dx, dz } = plan.frame
    for (const edge of plan.main.edges) {
      if (edge.face !== 'front') continue
      for (const o of openings(plan, plan.main, edge)) {
        if (o.kind !== 'round') continue
        const r = o.w / 2 - 0.005,
          spring = o.top - o.w / 2,
          u = edge.p[0] + o.x
        k.at(x + u * dx, plan.datum, z + u * dz, Math.atan2(-dz, dx), () => {
          const n = 10
          for (const [size, out, tint] of [
            [r, 0.036, '#f0ede4'],
            [r - 0.13, 0.044, '#cfcbbf'],
            [r - 0.155, 0.05, '#e6e3d9'],
          ] as const)
            for (let i = 0; i < n; i++) {
              const at = (j: number): [number, number, number] => [
                -size * Math.cos((j * Math.PI) / n),
                spring + size * Math.sin((j * Math.PI) / n),
                out - o.deep,
              ]
              k.tri([0, spring, out - o.deep], at(i + 1), at(i), tint)
            }
          k.box(0, spring - 0.03, 0.045 - o.deep, 2 * r, 0.09, 0.06, '#f0ede4')
        })
      }
    }
  }
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, street, kerbs, lines, bays, sides)
    yield
    // Sewer vent of painted iron with a wide foot.
    terrain(k, () => {
      const [x, z] = pipe
      k.cyl(x, 0.4, z, 0.105, 0.115, 1, 'metal:#5f8f86', 12)
      for (const y of [0.12, 0.84]) k.cyl(x, y, z, 0.135, 0.135, 0.09, 'metal:#5a877f', 12)
      k.cyl(x, 3.4, z, 0.068, 0.075, 5.2, 'metal:#6d9e94', 12)
      k.cyl(x, 6.02, z, 0.078, 0.078, 0.08, 'metal:#5a877f', 12)
    })
    yield
    // Tarmac from wall to wall on the Backway, with a stone channel along its middle.
    for (const ring of lane.ground) pave(k, ring, 0.006, 'asphalt:#c0bab0')
    for (const ring of frontage) pave(k, ring, 0.034, 'asphalt:#aeaaa2')
    for (const ring of lane.channel) pave(k, ring, 0.03, 'stone:#9d988e')
    yield
    whiteHeads(k, 'w172031010')
    yield
    whiteHeads(k, 'w1037979572')
    yield
    for (const ring of forecourts) pave(k, ring, 0.028, 'flags:#b9b2a4')
    gardenWall(k, laneWall, 1.9, old, worn, 0.24)
    for (const b of boards) boardFence(k, b, 1.8)
    yield
    for (const { at, size, tint } of planting) shrub(k, ...at, size, tint)
  },
}
export default place
