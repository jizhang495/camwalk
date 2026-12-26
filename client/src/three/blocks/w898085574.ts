import { sheet, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The unfilled octagon beyond the tennis courts is the base of the old
// bandstand. The human sundial is a separate set of stones in the grass.
// https://www.cambridge.gov.uk/media/1750/jesus-green-site-map.pdf
// https://theedkins.co.uk/jo/walks/sculpture.htm
// https://www.theedkins.co.uk/jo/walks/u3ac-jesus.htm
const top = 0.26

export default {
  id: 'w898085574',
  name: 'Old bandstand base on Jesus Green',
  view: [179.115, -910.006, 178.32, -901.5, 0.24],
  eaves: top,
  roofRise: 0,
  wall: 'stone:#ada69b',
  mass(k, { points }) {
    // Keep the eight unequal facets, including the longer north and south
    // sides. The rise above the lawn and the edge treatment are estimates.
    const ring = (scale: number, y: number) =>
      points.map(([x, z]): P3 => [177.9 + (x - 177.9) * scale, y, -898.2 + (z + 898.2) * scale])
    const foot = ring(1, -0.18)
    const course = ring(1, 0.134)
    const lip = ring(1.008, 0.15)
    const arris = ring(1.008, top - 0.023)
    const rim = ring(1.002, top)
    const inner = ring(0.919, top)
    const deck = ring(0.914, top - 0.015)
    sheet(k, deck, 'flags:#b9b7b1')
    points.forEach((_, i) => {
      const j = (i + 1) % points.length
      const band = (a: P3[], b: P3[], finish: string) =>
        sheet(k, [a[i], a[j], b[j], b[i]], finish)
      band(foot, course, 'stone:#9e988b')
      band(course, lip, 'stone:#807a70')
      band(lip, arris, 'stone:#b9b2a7')
      band(arris, rim, 'stone:#cec8bb')
      band(rim, inner, i % 2 ? 'flags:#c6c1b2' : 'flags:#c2bdb3')
      band(inner, deck, 'stone:#938e83')
    })
    return true
  },
} satisfies BuildingDetail
