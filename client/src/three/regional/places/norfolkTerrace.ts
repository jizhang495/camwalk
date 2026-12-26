import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { kerbs, mouths, way } from './plans/norfolkTerrace'

// Norfolk Terrace with tarmac pavements like the streets beside it, which is an estimate.
const sides = { [-1]: kerbOf(kerbs[-1], mouths[-1], []), 1: kerbOf(kerbs[1], mouths[1], []) }

export default {
  ribbon(k, f, index, section) {
    if (f.id !== way) return
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    kerbMarks(k, way, kerbs, [], [], sides)
    yield
  },
} satisfies Place
