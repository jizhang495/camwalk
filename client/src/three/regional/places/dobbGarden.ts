import { ShapeUtils, Vector2 } from 'three'
import type { Place } from '../placePainters'
import { walls } from '../placeParts'
import { panel, slats, wall } from '../eddingtonElevations'

// The car park podium inside S2 is one mapped storey. Its surface is a
// first floor garden, not a ground-level shortcut through the four blocks.
// JDCC, 17 Aug 2022, landscape strategy and podium access.
// https://democracy.cambridge.gov.uk/documents/s60021/21.04036.REM-EddingtonS1S2-JDCC-Report.pdf
// Estimate the deck level from the windows, garden beds and gravel margins
// from the shape of the court. The stair to the east stops outside the wall.
export default {
  homes: {
    w1463230883(k, site) {
      const deck = 3.09
      walls(k, site, deck, ({ w }, base, edge) => {
        wall(k, -w / 2, 0, w / 2, 0, base, deck, 'brick:#b5a58a')
        if (edge !== 2 && edge !== 10) return
        // The two short returns that are not up against the housing.
        panel(k, 0, 1.56, 0.02, w - 0.5, 2.48, '#37342e')
        const bays = Math.round(w / 1.4)
        const d = (w - 0.5) / bays
        for (let i = 0; i < bays; i++) {
          const a = -w / 2 + 0.25 + i * d,
            b = a + d - 0.054
          slats(k, [a, 0.32, 0.04], [b, 0.32, 0.04], [b, 2.8, 0.04], [a, 2.8, 0.04], 11, '#937c5e')
        }
        k.box(0, deck, 0, w, 0.14, 0.3, 'portland:#d1c6b0')
      })
      const ring = site.points.map(([x, z]) => new Vector2(x, z))
      for (const [a, b, c] of ShapeUtils.triangulateShape(ring, [])) {
        const at = (i: number): [number, number, number] => [ring[i].x, deck, ring[i].y]
        k.tri(at(a), at(c), at(b), 'aggregate:#d7c7ae')
      }
      function bed(x: number, z: number, wide: number, deep: number, angle: number) {
        k.at(x, deck, z, angle, () => {
          k.box(0, 0.12, 0, wide, 0.25, deep, 'matte:#8c7155')
          k.box(0, 0.255, 0, wide - 0.23, 0.04, deep - 0.23, 'grass:#879258')
          for (const s of [-1, 1]) {
            k.box(s * (wide / 2 - 1.05), 0.52, 0, 1.25, 0.53, deep - 1.8, 'foliage:#6f8145')
          }
        })
      }
      bed(-2210, -2036, 20, 21, 0.02)
      bed(-2189, -2041, 13, 16, -0.65)
      bed(-2173, -2060, 16, 19, -0.65)
      bed(-2205, -2020, 18, 5, 0.29)
    },
  },
} satisfies Place
