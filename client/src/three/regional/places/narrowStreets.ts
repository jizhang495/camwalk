import { kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { kerbOf } from '../sturtonKerb'
import { kerbs, mouths } from './plans/narrowStreets'

// The road, the kerbs and both pavements of the streets in plans/narrowStreets.ts.
const sides = new Map(
  (Object.keys(kerbs) as (keyof typeof kerbs)[]).map((id) => [
    id as string,
    { [-1]: kerbOf(kerbs[id][-1], mouths[id][-1], []), 1: kerbOf(kerbs[id][1], mouths[id][1], []) },
  ])
)

export default {
  ribbon(k, f, index, section) {
    const edges = sides.get(f.id)!
    kerbside(k, f, index, section, -1, edges[-1])
    kerbside(k, f, index, section, 1, edges[1])
    streetParking(k, f.id, index)
  },
} satisfies Place
