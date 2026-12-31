import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { disc, noEntry } from '../regentRoad'
import { tuft } from '../ruralParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { kerbs, mouths, noEntryPost, way } from './plans/norfolkTerrace'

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
    disc(k, noEntryPost, 2.774, 'enamel:#aa2532', noEntry, '', 2.921)
    // Weeds at the foot of the front wall of Alex Wood Hall.
    for (const [x, z, h] of [
      [1344.494, -62.118, 0.238],
      [1342.008, -62.43, 0.197],
      [1341.36, -62.564, 0.287],
      [1340.667, -62.658, 0.31],
      [1340.423, -62.629, 0.277],
      [1338.532, -62.881, 0.226],
      [1337.751, -62.98, 0.263],
      [1344.909, -60.366, 0.305],
    ])
      tuft(k, x, z, h, '#697048')
    yield
  },
} satisfies Place
