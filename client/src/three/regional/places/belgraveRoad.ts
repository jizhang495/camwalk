import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { strip } from '../ruralParts'
import { kerbAt } from '../sturtonEdges'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { archway, bays, drives, kerbs, lines, mouths, table } from './plans/belgraveRoad'

// The road, the kerbs and both pavements of Belgrave Road, with its yellow lines and bays.
const [edges] = Object.values(kerbs)
const sides = { [-1]: kerbOf(edges[-1], mouths[-1], drives), 1: kerbOf(edges[1], mouths[1], []) }

type Ribbon = NonNullable<Place['ribbon']>
/** Raised brick table across the mouth, between the yellow lines, with a white arrow on each lane. */
function brickTable(k: Parameters<Ribbon>[0], section: Parameters<Ribbon>[3]) {
  const [from, to] = table,
    beside = (side: -1 | 1, s: number) => side * (kerbAt(edges[side], s) - 0.45),
    west = beside(-1, from),
    east = beside(1, from)
  const t = (s: number) => s / section.d
  strip(k, section, [west, beside(-1, to)], [east, beside(1, to)], 'pavers:#a39a90', -0.002, t(from), t(to))
  for (const share of [0.27, 0.77]) {
    const u = west + (east - west) * share
    strip(k, section, [u - 0.36, u], [u + 0.36, u], 'marking:#dcdad2', -0.002, t(from - 1.4), t(from - 0.2))
  }
}
/** Tarmac under the archway of No. 35, from the forecourt to the back wall. It ends below the walls beside it. */
function archWay(k: Parameters<Ribbon>[0], section: Parameters<Ribbon>[3]) {
  const [from, to] = archway
  strip(k, section, -13.7, -6.85, 'asphalt:#8f8c88', 0.012, from / section.d, to / section.d)
}

export default {
  ribbon(k, f, index, section) {
    if (!index) {
      kerbMarks(k, f.id, edges, lines, bays, sides)
      brickTable(k, section)
      archWay(k, section)
    }
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
} satisfies Place
