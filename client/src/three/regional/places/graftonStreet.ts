import { kerbside } from '../kerbside'
import { wirePole } from '../parkerFurniture'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { paintYard } from '../yardParts'
import { bays, kerbs, mouths, on, poles, street, table, yard, yellow } from './plans/graftonStreet'

// Road, kerbs, poles and garden wall of Grafton Street. The sources are in plans/graftonStreet.ts.
const sides = { [-1]: kerbOf(kerbs[-1], mouths[-1], []), 1: kerbOf(kerbs[1], mouths[1], []) } as Record<-1 | 1, ReturnType<typeof kerbOf>>
const ends = (list: [s: number, r: number, y: number][]) =>
  list.map(([s, r, y]): [number, number, number] => {
    const [x, z] = on(s, r).at
    return [x, y, z]
  })

export default {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, street, kerbs, yellow, bays, sides)
    yield
    pave(k, table[0], -0.004, 'herringbone:#a39384')
    for (const row of table.slice(1)) pave(k, row, -0.002, 'setts:#a9a297')
    yield
    yield* paintYard(k, yard)
    wirePole(k, poles[0], ends([[58, -3.3, 5], [52, -3.2, 5], [80, -2, 5.4], [88, -2, 5.4], [60, 4.4, 5.4], [70, 4.3, 5.4], [78, 4.2, 5.4]]))
    yield
    wirePole(k, poles[1], ends([[30, -3, 5], [36, -3.05, 5], [18, 5, 5.5], [26, 4.9, 5.5], [34, 4.8, 5.5], [10, -2, 5.6]]))
  },
} satisfies Place
