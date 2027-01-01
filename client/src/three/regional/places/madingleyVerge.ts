import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { raisedFootway } from '../footways'
import { offsetAt } from '../laidStreet'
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

// Along Churchill College. Map X and the distance from the kerb to
// the near edge of the shared track w1113776299 / w80993448 or footpath
// w1113776300 / w933634064. Measure across the road at their bends.
// Where paving runs beyond this strip, its own way draws the rest.
const north: Vec2[] = [
  [-1494, 1.38],
  [-1477, 0.71],
  [-1467, 0.34],
  [-1442, 1.5],
  [-1432, 1.5],
  [-1406, 4.35],
  [-1374, 4.3],
  [-1353, 2.7],
  [-1308, 2.2],
  [-1290, 0.92],
  [-1258, 2.1],
  [-1234, 3.2],
  [-1211, 2],
  [-1184, 0.45],
  [-1147, 0.17],
  [-1115, 1.48],
  [-1040, 1.78],
  [-1033, 0.17],
  [-1015, 0.17],
  [-1000, 1.76],
  [-927, 1.78],
  [-864, 1.51],
  [-856, 1.78],
  [-818, 1.78],
]
const south: Vec2[] = [
  [-1494, 0.17],
  [-1155, 0.17],
  [-1127, 0.55],
  [-1115, 0.42],
  [-1090, 1.48],
  [-1064, 1.78],
  [-1042, 1.25],
  [-1036, 1.78],
  [-1017, 1.78],
  [-1003, 1.09],
  [-986, 1.59],
  [-951, 1.78],
  [-923, 1.45],
  [-865, 1.6],
  [-853, 0.96],
  [-831, 1.3],
  [-818, 1.78],
]

// At the bend by x = -791 the edge of w1113776299 comes within 1.61 m
// of the kerb. Let the asphalt extend onto the back of the verge here.
// Split one level strip at its walking height, with no grass under it.
function besideTrack(
  k: Kit,
  width: number,
  a: Point,
  b: Point,
  c: Point,
  d: Point,
  turf: boolean,
  widths?: Vec2[]
) {
  const across = (front: Point, back: Point, r: number) =>
    front.map((n, i) => n + ((back[i] - n) * r) / width) as Point
  const edge = ([x]: Point) =>
    widths ? offsetAt(widths, x) : width - Math.max(0.1, 0.34 - Math.abs(x + 788.99) * 0.016)
  const p = across(a, b, 0.17),
    q = across(d, c, 0.17)
  const l = turf ? edge(b) : 0.17
  const r = turf ? edge(c) : 0.17
  const u = across(a, b, Math.min(l, width))
  const v = across(d, c, Math.min(r, width))
  if (l > 0.17) k.tri(p, u, v, grass)
  if (r > 0.17) k.tri(p, v, q, grass)
  if (l < width) k.tri(u, b, c, tarmac)
  if (r < width) k.tri(u, c, v, tarmac)

  if (widths) {
    // Carry the rear lip gently down to the level of the existing
    // cycle track. Near Hedgerley Close this bank widens to 2.5 m.
    const toe = (front: Point, back: Point, w: number) => {
      const [x, , z] = across(front, back, Math.max(width + 0.32, w))
      return [x, -0.032, z] as Point
    }
    const near = toe(a, b, edge(b)),
      far = toe(d, c, edge(c))
    const cover = l + r > 2 * width ? grass : tarmac
    k.tri(b, near, far, cover)
    k.tri(b, far, c, cover)
  }
}

export default {
  ribbon(k, f, i, section) {
    streetParking(k, f.id, i)
    const { point, d, half } = section
    const start = profiles.get(f)!.stations[i]
    const east = f.id === 'w169131674'
    // Keep the ordinary asphalt and the pitch and phase of the centre line.
    strip(k, section, -half, half, 'asphalt:#c6c1b7', -0.009)
    // Stop where the hatching for the Grange Road crossing begins.
    const stop = east && i === 1 ? d - 22.1 : d
    for (let s = Math.floor((start - 1.86) / 6) * 6 + 1.86 - start; s < stop; s += 6) {
      // Longer hazards around the bend and a break for the refuge.
      // https://www.geograph.org.uk/photo/5352613
      const end = s + (i >= 13 ? 4.48 : 1.985)
      if (end > 0 && !(i === 16 && end > d - 4) && !(i === 17 && s < 4))
        strip(k, section, -0.055, 0.055, 'marking:#d9d7c7', -0.003, Math.max(0, s / d), Math.min(stop, end) / d)
    }
    // Worn double yellows in both westward views along the ditch.
    // https://www.geograph.org.uk/photo/7685495 and /photo/4350461
    for (const side of [-1, 1]) {
      // Storey's Way. The faded bus stop on the north side is visible
      // in https://www.geograph.org.uk/photo/5158451. Estimate both
      // lengths from the stop flags, clear of the Clarkson Road turn.
      if (!east && i === 4) {
        const start = side > 0 ? 1.5 : 11.8
        const mark = (a: number, b: number, left: number, right: number) =>
          strip(
            k,
            section,
            side * (half - left),
            side * (half - right),
            'marking:#bba463',
            -0.003,
            a / d,
            b / d
          )
        mark(start, start + 18, 0.14, 0.32)
        for (let a = start; a < start + 18; a += 2) mark(a, a + 1, 2.95, 3.07)
        for (const a of [start, start + 17.88]) for (const l of [0.6, 1.85]) mark(a, a + 0.12, l, l + 0.95)
      }
      if (!east && i >= (side > 0 ? 5 : 12)) {
        const from = side > 0 ? i === 5 || i === 9 : i === 14
        const to = side > 0 ? i === 8 : i === 13 || i === 17
        for (const margin of [0.16, 0.32])
          strip(
            k,
            section,
            side * (half - margin),
            side * (half - margin - 0.08),
            'marking:#c9ac5e',
            -0.003,
            from ? 5.5 / d : 0,
            to ? 1 - 5.5 / d : 1
          )
      }
      const widths = !east && i >= 2 ? (side > 0 ? north : south) : undefined
      const x = (s: number) => point(s / d, side * (half + 1), 0)[0]
      const station = (at: number) => ((at - x(0)) / (x(d) - x(0))) * d
      const paved: Vec2[] = []
      if (widths) {
        // Crossing to Clarkson Road and the drives in madingleyHomes
        // and mathsCentreGardens. Leave the centre paths continuous.
        const crossings = [-922.6, -1477.6]
        if (side > 0) crossings.push(-1224, -870.4)
        if (side < 0) crossings.push(-872, -886, -889.6, -909, -945, -970, -1002.6, -1031, -1055.5, -1067.6)
        for (const at of crossings) {
          const s = station(at)
          if (s + 2 > 0 && s - 2 < d) paved.push([Math.max(0, s - 2), Math.min(d, s + 2)])
        }
      }
      if (east && side > 0 && !i) paved.push([0, 21])
      // The signal crossing just before Grange Road.
      if (east && i === 1) paved.push([57.8, 62.2])
      if (east && side < 0)
        for (const [a, b, depth] of drives[i]) {
          paved.push([a, b])
          // Let the continuous footpath pass over each crossing.
          strip(k, section, -depth, -half - footWidth(f), tarmac, -0.029, a / d, b / d)
        }

      // Split the finish at the drives. The kerbstones and the walking
      // heights, including the ramps at service roads, stay the same.
      const bends = [...paved.flat(), ...(widths ?? []).map(([at]) => station(at))]
        .filter((s) => s > 0 && s < d)
        .map((s) => s / d)
      const part = bends.length ? { ...section, bends } : section
      const gaps = paved.map(([a, b]) => [x(a), x(b)])
      const turf = (at: number) => !gaps.some(([a, b]) => at <= a && at >= b)
      const track = !!widths || (side > 0 && (!east || i === 1))
      // The two side roads opposite the playing fields lower both kerbs.
      // Keep continuous grass on the side without an entrance.
      const field = side > 0 && (i === 10 || i === 11 || i === 13 || i === 14)
      raisedFootway(
        f,
        i,
        side,
        part,
        {
          tri(a, b, c, finish, uv) {
            if (finish === tarmac || finish.startsWith('pavement:')) {
              const high = Math.min(a[1], b[1], c[1]) > 0
              if (track && (high || field)) return
              k.tri(a, b, c, high && turf((a[0] + b[0] + c[0]) / 3) ? grass : tarmac)
            } else k.tri(a, b, c, finish, uv)
          },
          groundWall(a, b, c, d, finish) {
            const bank = !track && a[1] > 0 && d[1] > 0 && turf((a[0] + d[0]) / 2)
            k.groundWall(a, b, c, d, bank ? grass : finish)
          },
        },
        (a, b, c, d) => {
          if (!track || (!field && (a[1] <= 0 || d[1] <= 0))) return
          besideTrack(k, footWidth(f), a, b, c, d, turf((a[0] + d[0]) / 2), widths)
        }
      )
    }
  },
} satisfies Place
