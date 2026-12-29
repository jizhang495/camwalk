import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { roadSection } from './roadSection'

// Pedestrian section from Fitzroy Street to Adam and Eve Street. The 2019
// masterplan shows continuous paving and cycle parking. The council records
// a mix of pavers and modular paving. Colour, courses and drains are estimates.
// https://www.greatercambridgeplanning.org/media/vtzjorw0/grafton-area-masterplan-spd.pdf#page=35
// https://www.cambridgeshire.gov.uk/residents/travel-roads-and-parking/highway-projects/capital-maintenance-programme/pavement-improvements
export const burleighWay = 'w134757107'

// At 17–20 the brown blocks continue to a flush grey band, with no
// continuous grille. Estimate a 3 m apron and 0.9 m band. Stop the run
// at the outer returns of nos 16 and 21, where the mapped walls change.
// https://www.geograph.org.uk/photo/7036343 (29 October 2021)
const first = 102.5,
  last = 126.9,
  bandEdge = -1.05

// The fans of grey setts cross the junction with Fitzroy Street. See
// https://www.geograph.org.uk/photo/8392589 (21 August 2026, from the
// Grafton) and /photo/7009284. Estimate the radius from the shop corner
// and the two dark insets. The brick aisle starts beyond the square.
// Station, half-width of the fans, then outer edges towards the Grafton and shops.
// Shorter intervals at the mouth follow the turning arc into the straight aisle.
const mouth = 8.4
const plaza: [number, number, number, number][] = [
  [0, 8.4, 12.6, 8.7],
  [0.9, 8.35, 13.43, 8.6],
  [1.8, 8.22, 14.25, 8.5],
  [2.66, 8, 15.04, 8.25],
  [3.5, 7.69, 15.8, 8],
  [4.2, 7.36, 15.1, 7.65],
  [4.87, 6.97, 14.43, 7.31],
  [5.5, 6.52, 13.8, 7],
  [6.1, 6, 13.2, 6.78],
  [6.66, 5.43, 12.64, 6.58],
  [7.15, 4.81, 12.15, 6.4],
  [7.55, 4.21, 11.75, 6.31],
  [7.89, 3.58, 11.41, 6.22],
  [8.17, 2.93, 11.13, 6.15],
  [mouth, 2.25, 10.9, 6.1],
]

// Station along the mapped way and distance from its axis in metres.
// Extend the edge a little under each wall.
const grafton: Vec2[] = [
  [mouth, 10.9],
  [9.6, 9.7],
  [11.8, 11.8],
  [19, 4.86],
  [22.3, 3.76],
  [26.4, 4.77],
  [47.8, 5.94],
  [51.5, 5.7],
  [first, 5.33],
  [106.5, 5.3],
  [122.6, 5.22],
  [last, 5.2],
  [150.9, 5.1],
  [163.2, 4.6],
  [163.23, 5.85],
  [179, 5.38],
]
const shops: Vec2[] = [
  [mouth, 6.1],
  [9.5, 4.02],
  [21.6, 4.34],
  [97.4, 5.13],
  [120.9, 5.03],
  [153.6, 5.22],
  [161.3, 5.13],
  [179, 5.38],
]

type Section = ReturnType<typeof roadSection>

// Use one station and texture frame along both parades. The central
// aisle and the threshold aprons partition the ground without layering
// coplanar strips. Keep it flush with the other pedestrian crossings.
export function burleighPaving(k: Pick<Kit, 'tri'>, { point, d }: Section) {
  const y = -0.004
  const metre = (s: number, r: number): Vec2 => [s, r]
  // Turn the shared diagonal bond square to the shop windows. The grey
  // course and the apron share a single laying line and physical scale.
  const square = (s: number, r: number): Vec2 => [(s - r) * Math.SQRT1_2, (s + r) * Math.SQRT1_2]
  function strip(
    s: number,
    t: number,
    left: number,
    right: number,
    finish: string,
    uv = metre,
    endLeft = left,
    endRight = right
  ) {
    const a = point(s / d, left, y),
      b = point(s / d, right, y),
      c = point(t / d, endRight, y),
      e = point(t / d, endLeft, y)
    const u = uv(s, left),
      v = uv(s, right),
      w = uv(t, endRight),
      r = uv(t, endLeft)
    k.tri(a, b, c, finish, [u, v, w])
    k.tri(a, c, e, finish, [u, w, r])
  }
  function aisle(s: number, t: number, finish: string) {
    if (s < first) strip(s, Math.min(first, t), -1.95, 1.95, finish)
    if (t > first && s < last) strip(Math.max(s, first), Math.min(t, last), bandEdge, 1.95, finish)
    if (t > last) strip(Math.max(s, last), t, -1.95, 1.95, finish)
  }
  // One continuous field over the lower approach ribbons. On this side
  // the flag aprons share its edge. No brick or drains through the setts.
  const fan = 'graniteFan:#e0d9ad'
  const flags = 'flags:#d8cdb7'
  for (let i = 1; i < plaza.length; i++) {
    const [s, a, g, p] = plaza[i - 1],
      [t, b, h, q] = plaza[i]
    strip(-t, -s, -b, b, fan, metre, -a, a)
    strip(s, t, -a, a, fan, metre, -b, b)
    strip(s, t, -g, -a, flags, metre, -h, -b)
    strip(s, t, a, p, flags, metre, b, q)
  }
  // Break the long brick field with pale crossings and narrow dark headers.
  let start = mouth
  for (const at of [22.7, 45.5, 65.2, 92, 115.4, 143.2, 171.9]) {
    aisle(start, at - 0.6, 'herringbone:#e1b49c')
    aisle(at - 0.6, at - 0.46, 'pavers:#b4a08d')
    aisle(at - 0.46, at + 0.46, 'flags:#c2b7a7')
    aisle(at + 0.46, at + 0.6, 'pavers:#b4a08d')
    start = at + 0.6
  }
  aisle(start, d, 'herringbone:#e1b49c')
  strip(first, last, -1.95, bandEdge, 'herringbone:#bccedb', square)
  for (const side of [-1, 1]) {
    function edge(a: number, b: number, tint: string) {
      if (side > 0) return strip(mouth, d, a, b, tint)
      strip(mouth, first, -b, -a, tint)
      strip(last, d, -b, -a, tint)
    }
    edge(1.95, 2.11, 'pavers:#b2a08d')
    edge(2.11, 2.204, 'grate:#928879')
    edge(2.204, 2.25, 'stone:#968a7b')
    const profile = side < 0 ? grafton : shops
    for (let i = 1; i < profile.length; i++) {
      const [s, p] = profile[i - 1],
        [t, q] = profile[i]
      const end = Math.min(t, d)
      if (side > 0) strip(s, end, 2.25, p, flags, metre, 2.25, q)
      else if (s >= first && s < last) strip(s, end, -p, -1.95, 'herringbone:#e4e1db', square, -q)
      else strip(s, end, -p, -2.25, flags, metre, -q)
    }
  }
}
