import { nameplate as cast } from '../castleEndGround'
import { kerbside } from '../kerbside'
import { column, wirePole } from '../parkerFurniture'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { paintYard } from '../yardParts'
import { bays, drives, kerbs, lamps, mouths, nameplate, on, pole, street, yard, yellow } from './plans/paradiseStreet'

// Road, kerbs, yard and furniture of Paradise Street. The sources are in plans/paradiseStreet.ts.
const sides = { [-1]: kerbOf(kerbs[-1], mouths[-1], drives[-1]), 1: kerbOf(kerbs[1], mouths[1], drives[1]) } as Record<-1 | 1, ReturnType<typeof kerbOf>>
const end = (s: number, r: number, y: number): [number, number, number] => {
  const [x, z] = on(s, r).at
  return [x, y, z]
}

export default {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, street, kerbs, yellow, bays, sides)
    yield
    yield* paintYard(k, yard)
    for (const { at, yaw } of lamps) column(k, at, yaw, 6.6)
    cast(k, ...nameplate.at, nameplate.yaw, nameplate.text, nameplate.wide)
    yield
    wirePole(k, pole, [end(124, 6, 5.8), end(112, 6, 5.8), end(128, -6.2, 8), end(103, 6, 5.8), end(137.5, -7.4, 6.4)])
  },
} satisfies Place
