import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { backs, chimney, reds, sooty, terrace, whitewash, type Back, type Front, type Shell } from './cityRoadTerraces'
import { slopes, wallOn, pierced, sash } from './johnStreetParts'
import { axes } from './quaysidePlan'
import { box } from './tramYardParts'

// 11 to 14 Christchurch Street, single cottages of about 1830 to 1850 north of the gap beside 10.
// Seen from the south in the daylight report for the Grafton Centre, July 2023: 11 of grey gault with
// a blue door, the white 12 with a blue door and a long black box on its roof, 13 with a white door,
// brick again. The survey of 2019 puts the box over 12. Numbers follow the order of the doors. The
// fronts of 13 and 14 are seen at a sharp angle, and all backs and side walls are estimates.
const grey = 'gault:#a2977d',
  warm = 'gault:#a6946c'
type Cottage = { edge: number; corners: number; roof: Shell; front: Omit<Front, 'w'>; back: Back[]; from: number; pots: [number, number][]; rear: number[] }
const rows = { lower: [0.95, 0.95, 1.55], upper: [3.65, 0.88, 1.52] } as const
const cottages: Record<string, Cottage> = {
  w172147527: {
    edge: 3,
    corners: 6,
    roof: { eaves: 5.85, ridge: 6.98, rear: 5.5, at: 3.2, deep: 7.45 },
    front: { brick: grey, door: [0.66, '#2b4fa3', 'flat'], low: [2.7], high: [2.6, 4.7], cols: 1 },
    from: 7.47,
    back: [[2.5, 5.66, 13.8, 5.45, 4.9]],
    pots: [[0, 3]],
    rear: [1.3],
  },
  w172147526: {
    edge: 1,
    corners: 6,
    roof: { eaves: 5.95, ridge: 7.1, rear: 5.6, at: 3.3, deep: 7.7 },
    front: { brick: whitewash, door: [0.66, '#23458f', 'flat'], low: [3.3], high: [0.95, 3.4], cols: 1 },
    from: 7.72,
    back: [[0.05, 3.5, 13.85, 5.4, 4.9]],
    pots: [[5.1, 4]],
    rear: [4.4],
  },
  w172147511: {
    edge: 1,
    corners: 6,
    roof: { eaves: 5.8, ridge: 7.6, rear: 5.6, at: 4.3, deep: 9 },
    front: { brick: grey, door: [0.75, '#e9e7df', 'flat'], low: [3.7], high: [0.95, 3.8], cols: 2 },
    from: 9.02,
    back: [
      [0, 3.65, 16.6, 5.3, 4.5],
      [3.65, 5.75, 10.1, 3.2, 2.8],
    ],
    pots: [[5.6, 4]],
    rear: [4.8],
  },
  w171900573: {
    edge: 3,
    corners: 6,
    roof: { eaves: 5.95, ridge: 7.6, rear: 5.7, at: 4.1, deep: 8 },
    front: { brick: warm, door: [0.8, '#3a4a40', 'flat'], low: [3.6], high: [1.3, 3.9], cols: 2 },
    from: 8.02,
    back: [[2, 5.72, 12.2, 5.5, 5]],
    pots: [[5.4, 3]],
    rear: [1.1],
  },
}

export function cottage(k: Kit, site: Feature) {
  const c = cottages[site.id],
    p = site.points
  if (!c || p.length !== c.corners) return false
  const f = axes(p[c.edge], p[(c.edge + 1) % p.length])
  terrace(k, site, f, 0, c.roof, [{ ...c.front, w: f.w, foot: false }], {
    lower: [...rows.lower],
    upper: [...rows.upper],
    rear: c.rear,
  })
  for (const [s, n] of c.pots) chimney(k, f, [Math.min(f.w - 0.32, Math.max(0.32, s)), c.roof.at], c.roof.ridge, reds(n), 1.1)
  backs(k, site, f, c.from, sooty, c.back)
  if (site.id === 'w172147526') loft(k, site, f)
  return true
}

/** Black box with a level roof across most of the slates of 12. */
function loft(k: Kit, site: Feature, f: ReturnType<typeof axes>) {
  const [a, b] = [0.12, f.w - 0.12],
    [near, far] = [1.15, 5.6],
    [low, top] = [5.85, 7.85],
    black = 'metal:#2a2c2f'
  const lights = [0.28, 0.72].map((t) => ({
    ...sash((b - a) * t, 6.6, 1.35, 0.95, { cols: 1, rails: [], paint: 'enamel:#1f2123', reveal: undefined, ledge: false as const, deep: 0.05 }),
    leaves: 2,
  }))
  const corners: [number, number][] = [[a, near], [b, near], [b, far], [a, far]]
  corners.forEach((from, i) =>
    wallOn(k, site, f, from, corners[(i + 1) % 4], ({ w }) => {
      pierced(k, box(0, low, w, top), black, i % 2 ? [] : lights)
      // Upright seams.
      for (let x = 0.3; x < w - 0.1; x += 0.42) if (i % 2 || !lights.some((o) => Math.abs(o.x - x) < 0.75)) k.box(x, (low + top) / 2, 0.012, 0.025, top - low, 0.024, black)
      k.box(w / 2, top + 0.04, 0.03, w + 0.12, 0.14, 0.12, '#1f2123')
    })
  )
  slopes(k, f, [[[a - 0.05, near - 0.05, top + 0.08], [b + 0.05, near - 0.05, top + 0.08], [b + 0.05, far + 0.05, top + 0.08], [a - 0.05, far + 0.05, top + 0.08]]], 'metal:#55585b')
}
