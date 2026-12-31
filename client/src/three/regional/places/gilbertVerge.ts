import { rigid, type Kit } from '../../kit'
import { roadStencil } from '../../roadStencil'
import type { Place } from '../placePainters'
import { lampColumn } from '../placeParts'
import { strip } from '../ruralParts'
import { eastLamp, lane, north, pole, south, vent, yaw } from './plans/gilbertVerge'

// Gilbert Road from the junction with Milton Road to the start of the
// separate Histon Road tracks w989227912 and w989227914. The December
// 2026 map gives 1.7 m in each direction on w3994632, advisory cycle
// lanes on w37632869 and no kerbside parking. The centre line was removed.
// https://www.camcycle.org.uk/magazine/newsletter96/article6/
// The 2021 protected junction supersedes the old stop line at Histon.
// https://www.greatercambridge.org.uk/projects/histon-road
// John Sutton, 4 August 2020, https://www.geograph.org.uk/photo/6559209
// David Howard, 24 October 2021, https://www.geograph.org.uk/photo/7000154
// Faded red asphalt, narrow double yellow lines and patch repairs.
// Width of the running lanes and exact paint, repairs and lamp positions
// estimated. Keep the mapped walks behind the grass verges.

// Gaps in the kerb and double yellows, in metres along each one of the
// two ways. Keep both cycle lanes continuous past the side streets.
const eastOpenings = [
  [
    [89.9, 96.2],
    [361.5, 369.8],
    [719, 726],
  ], // drive, college and Stretten
  [
    [136, 146.3],
    [263.3, 269.8],
    [369.5, 380.4],
    [719, 726],
  ], // Gurney, drive, Courtney and Carlton
]
const westOpenings = [
  [
    [0, 5.5],
    [260.8, 267.3],
  ], // Stretten and w175077687
  [
    [0, 5.5],
    [138.1, 147.7],
  ], // Carlton and Colwyn
]

// The old south-side studies take their drives to the separate walk.
// Match their centres on its street side. These flush crossings stop
// beneath the walk. The north-side studies take their own paving over
// the verge, so the street does not need to repeat it.
const eastDrives: Record<number, number[]> = {
  5: [65.5, 77.6, 88.1, 92.5, 102.4, 115.2, 123.7, 145.4, 148.9],
  6: [6.1, 15.9, 20.4, 33.8, 37.6, 55.5],
  7: [
    3.1, 15.9, 21.1, 36.9, 42.3, 55.7, 59.3, 77.4, 80.5, 94.8, 99.3, 115.3, 118.8, 129.1, 146.5, 155.4, 159.4,
    175.2, 180.5,
  ],
  8: [14.8, 19.9],
  9: [1.5, 6.3, 21.1, 25.8],
  10: [8.8, 14.4, 28.5],
}
const westDrives: Record<number, number[]> = {
  1: [4.9, 13.9, 24.3],
  2: [8.8, 18.3],
  3: [5.5],
  4: [38.2, 41.7, 56.8, 60.9, 75.9, 80.1, 94.6, 98.4, 112.4, 116.2, 133.2, 138.9, 150.7, 156.4, 168.2],
  5: [
    4.8, 17, 23, 32.3, 40.7, 55.2, 62.2, 73.9, 77.7, 93.4, 96.7, 103, 105.7, 120.4, 123.2, 131.3, 134.5, 141.7,
    144.5, 151.4,
  ],
}

// Return to the preceding and following roads at their ordinary widths.
// The ways meet at Carlton Way on a bend. Give the two ribbons the same
// bisector there, even when streamed in separate tiles.
const lanes: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const east = f.id === 'w3994632'
  const { d, half } = section
  const a = f.points[i],
    b = f.points[i + 1]
  const start = f.points
    .slice(1, i + 1)
    .reduce((s, [x, z], j) => s + Math.hypot(x - f.points[j][0], z - f.points[j][1]), 0)
  const end = start + d
  const corner = east ? i === f.points.length - 2 : i === 0
  const road = corner
    ? {
        ...section,
        point(t: number, r: number, y: number) {
          const p = section.point(t, r, y)
          const q = section.point(east ? 1 : 0, r, y)
          const [x, z] = east ? b : a
          const pull = east ? t : 1 - t
          p[0] += pull * (x + 0.4682255 * r - q[0])
          p[2] += pull * (z - 0.8853344 * r - q[2])
          return p
        },
      }
    : section
  const kerb = half + lane
  const from = east ? Math.min(d, Math.max(0, 17 - start)) : 0
  const to = !east && i === f.points.length - 2 ? d - 11.04 : d
  strip(k, road, -half, half, 'asphalt:#aaa6a2', -0.008)
  if (to <= from) return
  for (const side of [-1, 1]) {
    const inner = side * half
    const outer = side * kerb
    const red = 'asphalt:#dba18c'
    const left = Math.min(inner, outer),
      right = Math.max(inner, outer)
    const at = (t: number, r: number) => road.point(t, r, -0.006)
    if (from) k.tri(at(0, inner), at(from / d, right), at(from / d, left), red)
    strip(k, road, inner, outer, red, -0.006, from / d, to / d)
    if (to < d) k.tri(at(to / d, left), at(to / d, right), at(1, inner), red)

    const cuts = (east ? eastOpenings : westOpenings)[side < 0 ? 0 : 1]
    function edge(l: number, r: number) {
      if (r <= l) return
      strip(k, road, outer, outer + side * 0.16, 'stone:#bdb8af', 0.005, l / d, r / d)
      strip(k, road, outer, outer - side * 0.082, 'asphalt:#78716a', -0.002, l / d, r / d)
      for (const offset of [0.16, 0.276])
        strip(
          k,
          road,
          outer - side * offset,
          outer - side * (offset + 0.047),
          'marking:#b9a26d',
          0.002,
          l / d,
          r / d
        )
    }
    let cursor = from
    for (const [l, r] of cuts) {
      if (r <= start || l >= end) continue
      edge(cursor, Math.min(to, l - start))
      cursor = Math.max(cursor, r - start)
    }
    edge(cursor, to)

    for (let s = Math.floor((start + from) / 6) * 6 - start; s < to; s += 6) {
      const l = Math.max(s, from),
        r = Math.min(s + 2.6, to)
      if (r > l) strip(k, road, inner - 0.047, inner + 0.047, 'marking:#c6c3b4', 0.002, l / d, r / d)
    }
    // Estimate the stencil stations from the approach to the iron vent
    // https://www.geograph.org.uk/photo/2855617 (14 March 2012).
    for (const distance of east ? [32, 164, 357, 394, 573, 698] : [23, 123, 166, 249, 324, 414]) {
      const s = distance - start
      if (s < from || s >= to) continue
      const [x, , z] = road.point(s / d, side * (half + 0.74), 0)
      const turn = Math.atan2(a[1] - b[1], b[0] - a[0])
      k.at(x, 0, z, turn + (side > 0 ? Math.PI : 0), () => roadStencil(k, true, 0.004))
    }
  }
  // Offset to the middle of the mapped walk at each end. The walk
  // overlays the ends of these drives, so a small skew is harmless.
  const paths = east
    ? [0, 0, 0, 0, 0, 7.4, 7.3, 8.8, 7.3, 7.65, 8.25, 7.05]
    : [0, 7.7, 8.25, 8.35, 9.7, 7.48, 7.04]
  for (const s of (east ? eastDrives : westDrives)[i] ?? []) {
    const walk = paths[i] + ((paths[i + 1] - paths[i]) * s) / d
    const finish = Math.round(s) % 3 ? 'asphalt:#9d9994' : 'aggregate:#bcb4a6'
    strip(k, road, -kerb, -walk, finish, -0.026, Math.max(from, s - 1.35) / d, Math.min(to, s + 1.35) / d)
  }
  if (east && i === 7) {
    lampColumn(k, ...eastLamp, Math.atan2(124.7, -132.1), 8.06)
    telegraph(k)
  }
  if (!east && i === 4) {
    for (const [at, offset, width] of [
      [103, 0.62, 1.61],
      [111, -1.1, 1.37],
      [119, 1.41, 1.55],
      [130, 0.35, 1.68],
      [138, -1.9, 1.14],
    ]) {
      strip(k, road, offset - width / 2, offset + width / 2, 'asphalt:#c9b9ac', -0.003, at / d, (at + 1.05) / d)
    }
    strip(k, road, -1.46, -0.74, 'grate:#6c6964', 0.001, 111.18 / d, 111.87 / d)
  }
}

// Hugh Venables, 2 March 2013, https://www.geograph.org.uk/photo/3353959.
// Opposite the birch and lamp, a timber pole with a narrow head and
// wires above the approach. Estimate the drops to the nearest eaves.
function telegraph(k: Kit) {
  const [x, z] = pole
  const y = k.ground(x, z)
  const wire = 'metal:#46433e'
  rigid(k, y, () => {
    k.cyl(x, 4.13, z, 0.098, 0.139, 8.64, 'weatheredOak:#756552', 10)
    k.cyl(x, 8.21, z, 0.17, 0.17, 0.058, wire, 9)
    k.box(x, 7.92, z, 0.22, 0.35, 0.24, wire)
    for (const [u, v] of [
      [204.5, -1817.5],
      [213.9, -1809.4],
      [223.8, -1795.9],
    ]) {
      const h = k.ground(u, v) - y + 5.31
      const a = (x + u) / 2,
        b = (z + v) / 2,
        mid = (h + 8.21) / 2 - 0.31
      k.rod(x, 8.21, z, a, mid, b, 0.008, wire, 4)
      k.rod(a, mid, b, u, h, v, 0.008, wire, 4)
    }
  })
}

// Tiger, 13 June 2020, https://www.geograph.org.uk/photo/6506338.
// Fluted lower pedestal, two collars and a rust-streaked iron pipe.
// Keep the dark opening inside the flared rim at the head of the vent.
function ventilator(k: Kit) {
  const aged = 'metal:#ce9e5b',
    iron = 'metal:#945831',
    pale = 'metal:#edd197'
  const band = (y: number, h: number, bottom: number, top: number, colour: string) =>
    k.cyl(0, y + h / 2, 0, top, bottom, h, colour, 16)
  band(-0.09, 0.32, 0.2, 0.19, aged)
  band(0.23, 0.04, 0.205, 0.2, iron)
  band(0.27, 0.09, 0.17, 0.125, pale)
  band(0.36, 0.84, 0.13, 0.125, aged)
  for (let i = 0; i < 14; ++i) {
    const angle = (i * Math.PI) / 7
    const x = 0.123 * Math.cos(angle),
      z = 0.123 * Math.sin(angle)
    k.rod(x, 0.36, z, x, 1.19, z, 0.014, i % 3 ? pale : iron, 5)
  }
  for (const y of [0.32, 1.16, 1.29]) band(y, 0.044, 0.157, 0.17, iron)
  band(1.2, 0.09, 0.14, 0.177, pale)
  band(1.33, 0.1, 0.145, 0.091, aged)
  band(1.43, 4.07, 0.095, 0.089, pale)
  band(5.5, 0.16, 0.11, 0.105, iron)
  band(5.66, 4.35, 0.091, 0.083, aged)
  for (let i = 0; i < 24; ++i) {
    const a = 2.4 * i,
      bottom = i < 8 ? 1.48 + i * 0.45 : 5.64 + 0.22 * (i - 8)
    const radius = 0.091 - (0.007 * bottom) / 10
    const x = radius * Math.cos(a),
      z = radius * Math.sin(a)
    k.rod(x, bottom, z, x, Math.min(10, bottom + 0.27 + (i % 4) * 0.3), z, 0.009, i % 3 ? iron : pale, 4)
  }
  band(10.01, 0.06, 0.096, 0.124, iron)
  band(10.07, 0.13, 0.109, 0.117, pale)
  band(10.2, 0.05, 0.119, 0.146, aged)
  band(10.25, 0.02, 0.094, 0.094, 'metal:#43372f')
}

export default {
  ribbon: lanes,
  paint(k) {
    lampColumn(k, ...south, yaw, 7.76)
    lampColumn(k, ...north, yaw + Math.PI, 7.96)
    rigid(k, k.ground(...vent), () => k.at(vent[0], 0, vent[1], 0, () => ventilator(k)))
  },
} satisfies Place
