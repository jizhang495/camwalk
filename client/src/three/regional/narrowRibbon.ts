import type { Vec2 } from '../../geo'
import { kerbside } from './kerbside'
import { streetParking } from './parking'
import type { Place } from './placePainters'
import type { Edge } from './sturtonEdges'
import { kerbOf } from './sturtonKerb'

type Sides<T> = Record<string, Record<-1 | 1, T>>

/** The road, the kerbs and both pavements of the streets in one of the plans narrow*.ts. Kerbs are dropped at `drives`. */
export function narrowRibbon(kerbs: Sides<Edge>, mouths: Sides<Vec2[]>, drives: Partial<Sides<Vec2[]>> = {}) {
  const sides = new Map(
    Object.entries(kerbs).map(([id, edges]) => [
      id,
      { [-1]: kerbOf(edges[-1], mouths[id][-1], drives[id]?.[-1] ?? []), 1: kerbOf(edges[1], mouths[id][1], drives[id]?.[1] ?? []) },
    ])
  )
  return {
    ribbon(k, f, index, section) {
      const edges = sides.get(f.id)!
      kerbside(k, f, index, section, -1, edges[-1])
      kerbside(k, f, index, section, 1, edges[1])
      streetParking(k, f.id, index)
    },
  } satisfies Place
}
