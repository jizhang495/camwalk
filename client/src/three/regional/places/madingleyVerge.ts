import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { raisedFootway } from '../footways'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { footWidth, profiles } from '../roadSection'
import { strip } from '../ruralParts'

// On both sides the paths run behind the grass. On the north the shared
// path w1113776299 turns out of the road here. On the south w1065951996
// and w1113776300 pass behind the lamps by the hedge.
// North West Cambridge Transport Assessment (September 2011), pp. 25–26.
// https://eddington-cambridge.co.uk/wp-content/uploads/o1_8_1_assessment_and_figures.pdf#page=25
// The 11 December 2019 Environment Agency terrain (TL4055) is too coarse
// for exact edges under the trees. Keep the existing kerb lines.
// Estimate the four crossings of the verge from the openings and gravel
// in ladyMargaret. Metres along each section, then depth from the axis.
const drives: [from: number, to: number, depth: number][][] = [
  [
    [82.25, 86.32, 12.8],
    [112.35, 115.85, 13.8],
  ],
  [
    [5.2, 9.65, 13.7],
    [47.5, 52.72, 10.85],
  ],
]
const grass = 'grass:#809655'
const tarmac = 'asphalt:#aaa6a0'
type Point = [number, number, number]

// At the bend by x = -791 the edge of w1113776299 comes within 1.61 m
// of the kerb. Let the asphalt extend onto the back of the verge here.
// Split one level strip at its walking height, with no grass under it.
function besideTrack(k: Kit, width: number, a: Point, b: Point, c: Point, d: Point) {
  const across = (front: Point, back: Point, r: number) =>
    front.map((n, i) => n + ((back[i] - n) * r) / width) as Point
  const border = ([x]: Point) => Math.max(0.1, 0.34 - Math.abs(x + 788.99) * 0.016)
  const p = across(a, b, 0.17),
    q = across(d, c, 0.17)
  const u = across(a, b, width - border(b)),
    v = across(d, c, width - border(c))
  k.tri(p, u, v, grass)
  k.tri(p, v, q, grass)
  k.tri(u, b, c, tarmac)
  k.tri(u, c, v, tarmac)
}

export default {
  ribbon(k, f, i, section) {
    streetParking(k, f.id, i)
    const { point, d, half } = section
    const start = profiles.get(f)!.stations[i]
    // Keep the ordinary asphalt and the pitch and phase of the centre line.
    strip(k, section, -half, half, 'asphalt:#c6c1b7', -0.009)
    for (let s = Math.floor((start - 1.86) / 6) * 6 + 1.86 - start; s < d; s += 6) {
      const end = s + 1.985
      if (end > 0)
        strip(k, section, -0.055, 0.055, 'marking:#d9d7c7', -0.003, Math.max(0, s / d), Math.min(1, end / d))
    }
    const east = f.id === 'w169131674'
    for (const side of [-1, 1]) {
      if (!east && i > 1) {
        raisedFootway(f, i, side, section, k)
        continue
      }
      const paved: Vec2[] = []
      if (east && side > 0 && !i) paved.push([0, 21])
      if (east && side < 0)
        for (const [a, b, depth] of drives[i]) {
          paved.push([a, b])
          // Let the continuous footpath pass over each crossing.
          strip(k, section, -depth, -half - footWidth(f), tarmac, -0.029, a / d, b / d)
        }

      // Split the finish at the drives. The kerbstones and the walking
      // heights, including the ramps at service roads, stay the same.
      const bends = paved
        .flat()
        .filter((s) => s > 0)
        .map((s) => s / d)
      const part = bends.length ? { ...section, bends } : section
      const x = (s: number) => point(s / d, side * (half + 1), 0)[0]
      const gaps = paved.map(([a, b]) => [x(a), x(b)])
      const turf = (at: number) => !gaps.some(([a, b]) => at <= a && at >= b)
      const track = side > 0 && (!east || i === 1)
      raisedFootway(
        f,
        i,
        side,
        part,
        {
          tri(a, b, c, finish, uv) {
            if (finish === tarmac || finish.startsWith('pavement:')) {
              const high = Math.min(a[1], b[1], c[1]) > 0
              if (track && high) return
              k.tri(a, b, c, high && turf((a[0] + b[0] + c[0]) / 3) ? grass : tarmac)
            } else k.tri(a, b, c, finish, uv)
          },
          groundWall(a, b, c, d, finish) {
            const bank = !track && a[1] > 0 && d[1] > 0 && turf((a[0] + d[0]) / 2)
            k.groundWall(a, b, c, d, bank ? grass : finish)
          },
        },
        (a, b, c, d) => {
          if (track && a[1] > 0 && d[1] > 0) besideTrack(k, footWidth(f), a, b, c, d)
        }
      )
    }
  },
} satisfies Place
