import { footwayBack, forecourt } from './footwayBack'
import type { P3 } from './placeParts'
import { forecourts } from './places/plans/millRoadForecourts'

type Face = (a: P3, b: P3, c: P3) => void

// Preserve the same diagonal through every dropped crossing for drawing and walking.
// The painter can yield between the five runs of shops.
export const millRoadPaving = forecourts.map(
  ({ side, from, to, fronts }) =>
    (emit: Face) =>
      forecourt(footwayBack('w143755556', side, from, to), fronts, emit)
)

export function eachMillRoadForecourt(add: Face) {
  for (const run of millRoadPaving)
    run((a, b, c) => {
      // The underlying terrain already supports the low end of a crossing.
      if (Math.max(a[1], b[1], c[1]) > 0) add(a, b, c)
    })
}
