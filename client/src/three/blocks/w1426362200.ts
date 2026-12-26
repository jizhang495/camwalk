import { length, yawOf } from '../roadPlan'
import type { BuildingDetail } from './types'

// The public face of the pavilion looks back towards the local centre.
// Keep the projecting roof clear of both the cycle parking and field path.
// The recessed door, changing rooms and green roof are in streets/w1430844554.
// https://www.geograph.org.uk/photo/8268475 (2 March 2026)
// https://paulbashamassociates.com/case-studies/sports-and-leisure/darwin-green-sports-pavilion-cambridge/

export default {
  id: 'w1426362200',
  name: 'Darwin Green Sports Pavilion',
  view: [-1064.4, -2349.43, -1057.67, -2341.65, 2.12],
  extra(k, { points }) {
    const bronze = 'metal:#745a47'
    const soffit = 'wood:#a57a53'
    const trim = 'metal:#483d34'

    // Fold the bronze edge over the entrance, changing-room shelter and
    // glazed terrace. Downlights stay on the underside above the doors.
    const canopy = (edge: number, start: number, width: number, out: number) => {
      const a = points[edge],
        b = points[(edge + 1) % points.length]
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        const mid = start + width / 2
        k.box(mid, 3.23, out / 2, width, 0.23, out + 0.06, bronze)
        k.box(mid, 3.09, out / 2, width - 0.07, 0.06, out - 0.05, soffit)
        k.box(mid, 3.13, out, width, 0.08, 0.078, trim)
        const n = Math.ceil(width / 2.4)
        for (let i = 0; i < n; i++)
          k.box(start + ((i + 0.5) * width) / n, 3.055, out * 0.68, 0.15, 0.018, 0.15, '#e9e6d7')
      })
    }
    canopy(4, 0, length(points[4], points[5]), 2.2)
    canopy(2, 6, 14.94, 1.87)
    canopy(0, 0, 8.65, 1.39)

    const a = points[4],
      b = points[5],
      x = length(a, b) / 2
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (const side of [-1, 1]) {
        k.box(x + side * 1.095, 1.36, 0.06, 0.13, 2.78, 0.21, trim)
        for (let i = 0; i < 8; i++) k.box(x + side * (1.33 + i * 0.205), 1.6, 0.047, 0.062, 2.9, 0.1, bronze)
      }
      k.box(x, 2.83, 0.08, 2.4, 0.38, 0.17, trim)
      k.sign(x, 2.83, 0.17, 2.18, 0.18, 'CLUBHOUSE ENTRANCE', 'transparent', '#efece2')
      k.sign(x, 3.23, 2.239, 3.84, 0.194, 'DARWIN GREEN PAVILION', 'transparent', '#faf4df')
    })
  },
} satisfies BuildingDetail
