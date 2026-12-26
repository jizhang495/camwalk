import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { bays, drives, kerbs, lines, mouths } from './plans/belgraveRoad'

// The road, the kerbs and both pavements of Belgrave Road, with its yellow lines and bays.
const [edges] = Object.values(kerbs)
const sides = { [-1]: kerbOf(edges[-1], mouths[-1], drives), 1: kerbOf(edges[1], mouths[1], []) }

export default {
  ribbon(k, f, index, section) {
    if (!index) kerbMarks(k, f.id, edges, lines, bays, sides)
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
} satisfies Place
