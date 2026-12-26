import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { brandon, brandonEaves, flatRoof, riser, type Elevation } from './brandonCourt'
import { courtRing, northRing, storesDepth } from './brandonPlan'
import { axes } from './quaysidePlan'

// The two western ranges of Brandon Court. Outlines are from the map. Which blocks are two or three
// storeys high, and the way their ridges run, follow the 2022 height survey. Pairs of small windows
// and blank gables follow https://www.geograph.org.uk/photo/710692 (22 February 2008), the range
// along Prospect Row. Doors and all openings to the courts are estimates.
const tall: [number, number] = [7.75, 9.35],
  two: [number, number] = [5.35, 6.9],
  low: [number, number] = [5.35, 6.2]
const high = tall[0]

/** Pairs every 5.4 m or so, with doors half way between some of them. */
const spread = (w: number, ways: number[] = [], more: Elevation = {}): Elevation => {
  const n = Math.max(1, Math.round(w / 5.2))
  return {
    pairs: Array.from({ length: n }, (_, i) => ((i + 0.5) * w) / n).filter((x) => ways.every((d) => Math.abs(d - x) > 0.4)),
    doors: ways,
    ...more,
  }
}

/** 1 to 30: two storeys along Prospect Row, three round the north side of the court. */
export function brandonSouth(k: Kit, site: Feature) {
  const p = site.points
  if (p.length !== 34) return false
  const f = axes(p[33], p[0]),
    ring = courtRing(p)
  brandon(
    k,
    site,
    f,
    [
      [[0, 0, 9.9, 11.6], 's', two],
      [[9.9, 1.4, 32, 11.6], 's', two],
      [[-3.2, 7.9, 15.6, 14.7], 's', [5.35, 6.75]],
      [[32, 3.75, 56.5, 10.3], 's', two],
      [[30.65, 7.2, 40.1, 29.2], 'd', tall],
      [[-7.85, 18.7, 10.3, 27.4], 's', tall],
      [[0.45, 22.6, 32.2, 31.6], 's', tall],
      [[39.9, 17, 55.15, 25.8], 's', tall],
      [[54.35, 22.65, 62.5, 30.8], 's', tall],
    ],
    {
      1: spread(22.1, [11]),
      3: { pairs: [3, 8.2, 14.6, 21], doors: [11.6] },
      5: { pairs: [3, 11.5], doors: [7.4] },
      6: { high, pairs: [] },
      7: spread(15, [7.5], { high }),
      8: { high },
      9: spread(7.3, [], { high }),
      10: { high },
      11: spread(8.2, [], { high }),
      12: { high },
      13: spread(14.2, [7.1], { high }),
      14: { high },
      15: spread(7.9, [], { high }),
      16: { high },
      17: spread(31.6, [5.4, 16, 26.4], { high }),
      18: { high },
      19: spread(8.2, [], { high }),
      20: { high, pairs: [4.4] },
      21: spread(18.1, [9], { high }),
      22: { high },
      23: spread(20.3, [10.2], { high }),
      24: { high, pairs: [4, 8] },
      25: spread(15, [7.5]),
      27: spread(18.9, [6]),
      28: { pairs: [] },
      33: { pairs: [2.6, 7.3] },
    },
    undefined,
    ring
  )
  // The roof goes on over the recess in the west gable, which needs a ceiling.
  const [x, z] = f.map([1.88, 6.65]),
    [a, b] = [p[33], p[0]]
  k.at(x, 0, z, Math.atan2(a[1] - b[1], b[0] - a[0]), () => k.box(0, brandonEaves + 0.02, 0, 3.72, 0.08, 2.6, '#cfcabd'))
  // The tall link rises out of the roofs along Prospect Row.
  riser(k, f, [30.65, 7.2], [40.1, 7.2], brandonEaves - 0.4, high)
  riser(k, f, [30.65, 11.7], [30.65, 7.2], brandonEaves - 0.4, high)
  riser(k, f, [40.1, 7.2], [40.1, 10.4], brandonEaves - 0.4, high)
  return true
}

/** The range between Brandon Place and John Street, two storeys with a lower middle. */
export function brandonNorth(k: Kit, site: Feature) {
  const p = site.points
  if (p.length !== 20) return false
  const f = axes(p[1], p[2])
  const wall = 2.5
  brandon(
    k,
    site,
    f,
    [
      [[-7.6, -1.05, 0, 7.5], 's', two],
      [[0, 0, 17.8, 7.4], 's', two],
      [[17.8, -1.35, 29.2, 7.3], 's', low],
      [[29.2, 0.2, 41.2, 7.25], 's', low],
      [[41.2, -2.2, 61.8, 7.15], 's', two],
      [[61.8, -2.25, 72.9, 7.1], 's', two],
    ],
    {
      1: spread(17.8, [4.6, 13.4]),
      3: spread(11.3, [5.6]),
      5: spread(12.1, [6]),
      8: { high: wall },
      9: { high: wall, doors: [1.6, 4.8] },
      10: { high: wall },
      11: spread(12.3, [6.1]),
      12: { high: wall },
      13: { high: wall },
      14: { high: wall },
      15: spread(8.2, [4.1]),
      17: spread(80.5, [10.4, 26, 41.4, 57, 72.6]),
      18: { pairs: [] },
      19: spread(7.4),
    },
    undefined,
    northRing(p)
  )
  riser(k, f, [43, -2.2], [49.5, -2.2], wall - 0.2, brandonEaves)
  riser(k, f, [61.7, -2.2], [64.7, -2.2], wall - 0.2, brandonEaves)
  flatRoof(k, f, [43, -5.6, 49.5, -2.2], wall)
  flatRoof(k, f, [61.7, -2.2 - storesDepth, 64.4, -2.2], wall)
  return true
}
