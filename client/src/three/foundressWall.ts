import type { Vec2 } from '../geo'
import type { Kit } from './kit'

// Pembroke's grey gault wall with semicircular brick coping.
// https://historicengland.org.uk/listing/the-list/list-entry/1332191
// The rounded corner, street plate and pale projecting tiles follow John
// Sutton's views of 12 August 2019. Height, radius and gauge are estimates.
// https://www.geograph.org.uk/photo/6236289
// https://www.geograph.org.uk/photo/6236285
export const foundressCoping = { id: 'w136601353', top: 2.9 } as const

type Point = [number, number, number]
type Section = (out: number, high: number) => Point

function direction(a: Vec2, b: Vec2): Vec2 {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  const length = Math.hypot(dx, dz)
  return [dx / length, dz / length]
}

// A short arc tangent to both surveyed runs. Its outer face still covers
// the sharp corner of the centreline used for walking and camera collision.
function sections(a: Vec2, b: Vec2, c: Vec2) {
  const [u, v] = direction(a, b),
    [p, q] = direction(b, c)
  const r = 0.39,
    turn = Math.acos(u * p + v * q)
  const back = r * Math.tan(turn / 2)
  const x = b[0] - back * u - r * v,
    z = b[1] - back * v + r * u
  const run: Section[] = [(out, y) => [a[0] + out * v, y, a[1] - out * u]]
  for (let i = 0; i <= 7; i++) {
    const angle = Math.atan2(-u, v) + (turn * i) / 7
    run.push((out, y) => [x + (r + out) * Math.cos(angle), y, z + (r + out) * Math.sin(angle)])
  }
  run.push((out, y) => [c[0] + out * q, y, c[1] - out * p])
  return run
}

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[2] - b[2])

// Sweep one strip of the profile. Measure the two edges separately so
// that the inside and outside courses continue round the bend in metres.
function strip(
  k: Kit,
  run: Section[],
  a: Vec2,
  b: Vec2,
  finish: string,
  lo = 1,
  hi = 1,
  uv: (s: number, t: number) => Vec2 = (s, t) => [s, a[1] + t]
) {
  let u = 0,
    v = 0
  const topY = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (let i = 1; i < run.length; i++) {
    const p = run[i - 1](...a),
      q = run[i - 1](...b)
    const r = run[i](...b),
      s = run[i](...a)
    const end = u + distance(p, s),
      top = v + distance(q, r)
    k.tri(p, q, r, finish, [uv(u, 0), uv(v, topY), uv(top, topY)], [lo, hi, hi])
    k.tri(p, r, s, finish, [uv(u, 0), uv(top, topY), uv(end, 0)], [lo, hi, lo])
    u = end
    v = top
  }
}

export function foundressWall(k: Kit, points: Vec2[]) {
  // The first 1.38 m exactly coincides with the service entrance in
  // w140358944. The ashlar and recessed door already close that side.
  const [, a, b, c] = points
  const run = sections(a, b, c)
  const base = k.ground(...b)
  const radius = 0.155,
    spring = foundressCoping.top - radius
  const bed = spring - 0.066
  const gault = 'stock:#e2fbe7:#7d785d:0.92'
  // One stretcher per 23 cm tile. Use the central part of a single
  // course for both facets, keeping the perpend joints in register.
  const tile = 'brick:#d5ffff:#382f23:0.37'
  const joint = (s: number, t: number): Vec2 => [s, 0.014 + t]
  k.place(base, () => {
    for (const sign of [1, -1]) {
      const side = sign === 1 ? run : run.slice().reverse()
      const face = sign * radius,
        lip = sign * 0.195
      strip(k, side, [face, -0.22], [face, 0.45], gault, 0.31, 1.03)
      strip(k, side, [face, 0.45], [face, bed - 0.26], gault, 1.03, 1.12)
      strip(k, side, [face, bed - 0.26], [face, bed], gault, 1.12, 0.37)
      strip(k, side, [face, bed], [lip, bed], '#463c32')
      strip(k, side, [lip, bed], [lip, bed + 0.043], tile, 2.12, 2.55, joint)
      strip(k, side, [lip, bed + 0.043], [face, spring], tile, 2.55, 2.95, joint)
    }
    const cap = (i: number): Vec2 => [
      radius * Math.cos((i * Math.PI) / 8),
      spring + radius * Math.sin((i * Math.PI) / 8),
    ]
    // Close the exposed west end where the wall projects slightly past
    // the ashlar. The north end is buried in the service entrance reveal.
    const end = run[run.length - 1]
    const close = (left: Vec2, right: Vec2, finish: string) => {
      const a: Vec2 = [-left[0], left[1]],
        b: Vec2 = [-right[0], right[1]]
      k.tri(end(...a), end(...left), end(...right), finish, [a, left, right])
      k.tri(end(...a), end(...right), end(...b), finish, [a, right, b])
    }
    close([radius, -0.22], [radius, bed], gault)
    close([0.195, bed], [0.195, bed + 0.043], '#d3b990')
    close([0.195, bed + 0.043], [radius, spring], '#e1c59a')
    const step = 2 * radius * Math.sin(Math.PI / 16)
    for (let i = 0; i < 8; i++) {
      const a = cap(i),
        b = cap(i + 1)
      // Run the short dimension of the dark coping bricks along the wall.
      strip(k, run, a, b, 'stock:#39454c:#292921:1', 1, 1, (s, t) => [i * step + t, s])
      k.tri(end(0, spring), end(...a), end(...b), '#353631')
    }

    // Street name on the straight, west of the rounded return.
    const [p, q] = direction(b, c)
    k.at(b[0] + 2.2 * p, 1.5, b[1] + 2.2 * q, Math.atan2(q, -p), () => {
      k.box(0, 0, 0.166, 1.78, 0.168, 0.03, 'enamel:#363632')
      k.sign(0, 0, 0.186, 1.75, 0.145, 'TENNIS COURT TERRACE', '#ebe8d3', '#292720', 0, {
        border: true,
        height: 0.88,
        weight: 800,
        font: 'Arial, sans-serif',
        pixelsPerMetre: 445,
      })
    })
  })
}
