import { roadStencil } from '../../roadStencil'
import type { Place } from '../placePainters'
import { strip } from '../ruralParts'

// Arbury Road at 171, in the 2021 Camcycle view towards Campkin Road.
// https://www.camcycle.org.uk/magazine/magazine150/article17/
// https://www.greatercambridge.org.uk/projects/arbury-road
// The separated tracks w1556155704 and w673503713 give 1.9 m. Keep
// the short bullnose kerb flush with the two mapped walks. At each
// side road the red surface continues and the yellow lines break.
// GCP confirms completion in 2021. Stencil positions are estimates.
// The 2019 GCP impact evaluation, page 6, records the 2.6 m running
// lanes. Leave the map's wider road footprint under the painted edge.
const lane = 2.6
const track = 1.9
const red = 'asphalt:#a76f68'
const yellow = 'marking:#e8ca77'
const kerb = 'stone:#c4bbb0'
const walk = 'asphalt:#95908f'

// Distances from Campkin Road to the service drives and the short
// crossing w4075951 opposite the shopping court. Split the footway
// at the drives and keep the opening across both sides at the walk.
const north = [
  [72.642, 78.739],
  [90.918, 94.561],
  [109.314, 115.393],
]
const south = [
  [55.055, 61.327],
  [90.918, 94.561],
  [142.166, 148.394],
]

export default {
  ribbon(k, f, i, section) {
    const { point, half, d } = section
    const a = f.points[i],
      b = f.points[i + 1]
    const start = f.points
      .slice(1, i + 1)
      .reduce((s, p, j) => s + Math.hypot(p[0] - f.points[j][0], p[1] - f.points[j][1]), 0)
    const end = start + d
    const turn = Math.atan2(a[1] - b[1], b[0] - a[0])
    const t = (s: number) => (s - start) / d
    // Under the two surveyed paths and garage entrances. Carry the
    // asphalt onto the adjacent kerb cuts at both ends, leaving a
    // short overlap below the flags at the eastern end.
    const back = half + track + 1.427
    strip(
      k,
      section,
      -back,
      back,
      walk,
      -0.019,
      i === 0 ? -0.4 / d : 0,
      i === f.points.length - 2 ? 1 + 1.837 / d : 1
    )
    strip(k, section, -half, half, 'asphalt:#868381', -0.008)
    // Join the red tracks at the Campkin Road stop line and narrow
    // them back into the running lanes after Arbury Court.
    const from = Math.max(start, 4.573)
    const to = Math.min(end, 201.535)
    if (to <= from) return
    for (const side of [-1, 1]) {
      const inner = side * lane,
        outer = side * (lane + track)
      const edge = outer + side * 0.144
      // Keep the full approach asphalt over the dropped Campkin kerbs
      // until the red tracks begin at the stop line.
      if (i === 0) strip(k, section, side * half, outer, 'asphalt:#868381', -0.008, 0, t(from))
      strip(k, section, inner, outer, red, -0.006, t(from), t(to))
      if (end > to) {
        const left = Math.min(inner, outer),
          right = Math.max(inner, outer)
        k.tri(point(t(to), left, -0.006), point(t(to), right, -0.006), point(1, inner, -0.006), red)
      }
      // Continuous inset projection at the edge of the red track.
      strip(k, section, inner, inner + side * 0.101, kerb, -0.002, t(from), t(to))
      const openings = side < 0 ? north : south
      const clear = (l: number, r: number) => {
        if (r <= l) return
        strip(k, section, outer, edge, kerb, 0.004, t(l), t(r))
        for (const m of [0.171, 0.306])
          strip(k, section, inner - side * m, inner - side * (m + 0.055), yellow, 0.002, t(l), t(r))
      }
      let cursor = from
      for (const [l, r] of openings) {
        if (r <= from || l >= to) continue
        clear(cursor, Math.min(to, l))
        cursor = Math.max(cursor, r)
      }
      clear(cursor, to)
      for (const s of side < 0 ? [13.254, 80.617, 150.865] : [55.738, 104.683, 180.507]) {
        if (s < from || s >= to) continue
        const [x, , z] = point(t(s), side * (lane + track / 2), 0)
        // The wheels span the lane in the view from the saddle.
        k.at(x, 0, z, turn + (side * Math.PI) / 2, () => roadStencil(k, true, 0.004))
      }
    }
  },
} satisfies Place
