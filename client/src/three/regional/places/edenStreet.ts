import { terrain } from '../../kit'
import { forecourts, planting } from '../edenBackwayPlan'
import { coat } from '../homeFinish'
import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { boardFence, gardenWall, pave, shrub } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { bays, boards, kerbs, laneWall, lines, mouths, pipe, street } from './plans/edenStreet'

// The road, kerbs and pavements of Eden Street, its green stinkpipe, and the walls and
// paving round the saw-tooth houses. The sources are in plans/edenStreet.ts.
const sides = {
  [-1]: kerbOf(kerbs[-1], mouths[-1], []),
  1: kerbOf(kerbs[1], mouths[1], []),
} as Record<-1 | 1, ReturnType<typeof kerbOf>>
const old = coat('gault:#a8976f').tint,
  worn = coat('gault:#93835f').tint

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
    for (const ring of forecourts) pave(k, ring, 0.028, 'flags:#b9b2a4')
    gardenWall(k, laneWall, 1.9, old, worn, 0.24)
    for (const b of boards) boardFence(k, b, 1.8)
    yield
    for (const { at, size, tint } of planting) shrub(k, ...at, size, tint)
  },
}
export default place
