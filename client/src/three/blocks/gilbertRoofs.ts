import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

// Gilbert Road. Compare the EA 2022 one-metre last-return surface with
// the two groups of mapped outlines. The flight index covers both under
// P_10771 (11 December 2019). Read relative profiles, allowing for a
// metre or two of horizontal disagreement, particularly near Stretten.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://environment.data.gov.uk/geoservices/datasets/9f0fa3fc-a860-4729-adc9-47fe53f658d0/ogc/features/v1/collections/LIDAR_Composite_1m_Last_Return_DSM_2022_extents/items?bbox=0.117,52.217,0.125,52.222&f=application%2Fgeo%2Bjson
// BNG crops E 544718–544770 N 260185–260225 and E 545135–545250
// N 259780–259910. The site records explain each interpretation.
type Point = [number, number, number]
type Quad = [Vec2, Vec2, Vec2, Vec2]

export function between(a: Vec2, b: Vec2, fraction: number): Vec2 {
  return [a[0] + fraction * (b[0] - a[0]), a[1] + fraction * (b[1] - a[1])]
}

const up = (p: Vec2, y: number): Point => [p[0], y, p[1]]
const distance = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])

export function along(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  const [x, z] = between(a, b, 0.5)
  k.at(x, 0, z, Math.atan2(a[1] - b[1], b[0] - a[0]), () => paint(distance(a, b)))
}

// Course lines follow the eave. Use the true slope length for the tile repeat.
function pitch(k: Kit, a: Point, b: Point, c: Point, cover: string, d?: Point) {
  const dx = b[0] - a[0],
    dz = b[2] - a[2],
    length = Math.hypot(dx, dz)
  const uv = ([x, y, z]: Point): Vec2 => [
    ((x - a[0]) * dx + (z - a[2]) * dz) / length,
    Math.hypot(y - a[1], ((x - a[0]) * dz - (z - a[2]) * dx) / length),
  ]
  k.tri(a, b, c, cover, [uv(a), uv(b), uv(c)])
  if (d) k.tri(a, c, d, cover, [uv(a), uv(c), uv(d)])
}

export function gable(k: Kit, w: number, h: number, rise: number, finish: string) {
  k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, h + rise, 0], finish)
  for (const s of [-1, 1]) {
    k.box(
      (s * w) / 4,
      h + rise / 2,
      0.057,
      Math.hypot(w / 2, rise) + 0.09,
      0.145,
      0.195,
      '#e7e1d3',
      0,
      0,
      -s * Math.atan2(rise, w / 2)
    )
  }
}

// A cross-gable runs into the main roof behind the eaves.
export function crossGable(
  k: Kit,
  a: Vec2,
  b: Vec2,
  x: number,
  w: number,
  h: number,
  rise: number,
  depth: number,
  finish: string,
  cover: string
) {
  along(k, a, b, () =>
    k.at(x, 0, 0, 0, () => {
      gable(k, w, h, rise, finish)
      const left: Point = [-w / 2, h, 0.14],
        right: Point = [w / 2, h, 0.14],
        peak: Point = [0, h + rise, 0.14]
      const end: Point = [0, h + rise, -depth]
      const l: Point = [-w / 2, h, -depth],
        r: Point = [w / 2, h, -depth]
      pitch(k, l, left, peak, cover, end)
      pitch(k, right, r, end, cover, peak)
      k.tri(r, l, end, finish)
      k.rod(...peak, ...end, 0.075, cover, 6)
    })
  )
}

// The first and third edges carry the eaves.
// Allow an off-centre ridge and different hip lengths at the two ends.
export function ridgeRoof(
  k: Kit,
  [a, b, c, d]: Quad,
  h: number,
  rise: number,
  cover: string,
  finish: string,
  offset: number,
  left: number,
  right: number
) {
  const l = between(a, d, offset),
    r = between(b, c, offset),
    w = distance(l, r)
  const f = up(between(l, r, left / w), h + rise),
    g = up(between(r, l, right / w), h + rise)
  pitch(k, up(a, h), up(b, h), g, cover, f)
  pitch(k, up(c, h), up(d, h), f, cover, g)
  if (left) pitch(k, up(d, h), up(a, h), f, cover)
  else along(k, d, a, (width) => gable(k, width, h, rise, finish))
  if (right) pitch(k, up(b, h), up(c, h), g, cover)
  else along(k, b, c, (width) => gable(k, width, h, rise, finish))
  k.rod(...f, ...g, 0.094, cover, 7)
}

// First edge is the outer wall of a single-storey addition.
export function lean(
  k: Kit,
  [a, b, c, d]: Quad,
  h: number,
  rise: number,
  finish: string,
  cover: string,
  cap = false
) {
  pitch(k, up(a, h), up(b, h), up(c, h + rise), cover, up(d, h + rise))
  k.tri(up(b, h), up(c, h), up(c, h + rise), finish, [
    [0, 0],
    [distance(b, c), 0],
    [distance(b, c), rise],
  ])
  k.tri(up(d, h), up(a, h), up(d, h + rise), finish, [
    [0, 0],
    [distance(d, a), 0],
    [0, rise],
  ])
  if (cap) along(k, c, d, (w) => k.box(0, h + rise / 2, -0.079, w, rise, 0.158, finish))
}

export function stack(k: Kit, a: Vec2, b: Vec2, x: number, inset: number, top: number, brick: string) {
  along(k, a, b, () => {
    k.box(x, top - 1.1, -inset, 0.86, 2.2, 0.59, brick)
    k.box(x, top - 0.19, -inset, 0.95, 0.12, 0.69, brick)
    k.box(x, top, -inset, 1.03, 0.105, 0.75, 'stone:#a99a85')
    for (const offset of [-0.205, 0.205])
      k.cyl(x + offset, top + 0.268, -inset, 0.107, 0.138, 0.45, '#854d37', 8)
  })
}
