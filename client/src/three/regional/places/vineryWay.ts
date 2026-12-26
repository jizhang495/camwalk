import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { kerbs, lines, mouths } from './plans/vineryWay'

// The road, the kerbs and both pavements of Vinery Way.
const [edges] = Object.values(kerbs)
const sides = { [-1]: kerbOf(edges[-1], mouths[-1], []), 1: kerbOf(edges[1], mouths[1], []) }

export default {
  ribbon(k, f, index, section) {
    if (!index) kerbMarks(k, f.id, edges, lines, [], sides)
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
} satisfies Place
