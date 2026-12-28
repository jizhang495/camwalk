import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import type { Vec2 } from '../../geo'
import { masonry, opening, panel, sheet, type Point } from './botolphMasonry'
import { whewellOriel } from './whewellOriel'

// Whewell's Court, east range. OSM gives both corner points and the entrance.
// The tower looks across the bend of Bridge Street towards Jesus Lane.
// https://historicengland.org.uk/listing/the-list/list-entry/1331806
// https://www.cambridge2000.com/cambridge2000/html/0008/P8292230.html
// https://www.geograph.org.uk/photo/4033240
const oak = '#554239',
  iron = 'metal:#343432',
  dark = 'metal:#292828'
const ashlar = 'stone:#dfc8a4',
  pale = 'stone:#ecd8b8',
  sill = 'stone:#baaa90'
const start: Vec2 = [136.59, -393.39],
  end: Vec2 = [114.61, -425.13]
const width = length(start, end)
const entrance = length(start, [123.41, -412.19])

function lights(k: Kit, x: number, y: number, n: number, h: number, step = 0.614, hood = true) {
  const w = step * n,
    spring = y + h * 0.5 - 0.253
  k.box(x, y, 0.06, w + 0.126, h + 0.159, 0.126, ashlar)
  for (let i = 0; i < n; i++) {
    const u = x + step * (i - (n - 1) / 2)
    k.box(u, y - 0.133, 0.145, step - 0.085, h - 0.252, 0.071, 'glass:#414744')
    k.tri(
      [u - step * 0.432, spring - 0.015, 0.181],
      [u + step * 0.432, spring - 0.015, 0.181],
      [u, spring + 0.223, 0.181],
      'glass:#454948'
    )
    for (const s of [-1, 1]) {
      if (i === 0 || s === 1) k.box(u + (s * step) / 2, y - 0.115, 0.196, 0.087, h - 0.23, 0.182, pale)
      k.rod(u + s * step * 0.455, spring - 0.043, 0.191, u, spring + 0.231, 0.191, 0.043, pale, 6)
    }
    for (const d of [-0.13, 0.182]) k.box(u, y + d * h, 0.194, step - 0.076, 0.018, 0.037, iron)
  }
  k.box(x, y - h / 2 - 0.084, 0.186, w + 0.259, 0.134, 0.23, sill)
  if (hood) {
    k.box(x, y + h / 2 + 0.123, 0.174, w + 0.448, 0.091, 0.281, pale)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.163), y + h / 2 - 0.012, 0.206, 0.111, 0.266, 0.166, pale)
  }
}

// The lower run is weathered up to the stringcourse. The paler storey
// above follows the gables. Both use the same three lights as the base,
// set back behind a continuous ashlar face rather than a projected strip.
function southBays(k: Kit, span: number) {
  for (const high of [false, true]) {
    const base = high ? 7.165 : 4.17,
      top = high ? 11.856 : 7.165,
      y = high ? 9.13 : 5.56,
      h = high ? 2.08 : 2.14,
      step = high ? 0.625 : 0.683,
      centres = high ? [3.146, 9.614, 16.088] : [3.412, 9.419, 15.712],
      tint = high ? 'portland:#f5edda' : 'portland:#d8c3a6'
    k.at(span / 2, 0, 0.178, 0, () => {
      const holes = centres.map((x) => opening(x - span / 2, 3 * step + 0.081, y - h / 2, y + h / 2, 0.15))
      masonry(k, span, base, top, tint, holes, 'portland:#c5b69d')
      const end = span / 2
      sheet(k, [end, base, 0], [end, base, -0.128], [end, top, -0.128], [end, top, 0], tint)
    })
    k.at(0, 0, -0.092, 0, () => {
      for (const x of centres) lights(k, x, y, 3, h, step)
    })
  }
  k.box(span / 2, 4.183, 0.13, span, 0.099, 0.179, sill)
}

// Only the end of the south return is visible in Chadwick's 2015 view.
// The two generic bays nearest the corner are omitted in Architecture.
// The narrow upper lights line up beside the downpipe, not over the pair.
function southReturn(k: Kit) {
  const width = 5.37,
    middle = width / 2
  const bottom = opening(middle - 2.46, 1.346, 2.172, 4.054)
  const lower = opening(middle - 4.31, 0.383, 5.906, 6.993)
  const upper = opening(middle - 4.31, 0.343, 9.438, 10.342)
  const warm = 'portland:#d5be9c',
    high = 'portland:#efe7d5'
  // The gable continues past the long wall gutter. Bring just the upper
  // masonry forward over it, with the setback under the stringcourse.
  const gable = 0.246
  for (const o of [lower, upper]) {
    const above = o === upper,
      z = above ? gable : 0.183,
      lo = above ? 7.761 : 0.547,
      hi = above ? 11.869 : 7.761,
      tint = above ? high : warm
    k.at(-middle, 0, z, 0, () => {
      masonry(k, width, lo, hi, tint, above ? [o] : [bottom, o], tint)
      const y = (o.head + o.sill) / 2
      panel(k, o.x, y, -o.depth, o.w, o.head - o.sill, 'glass:#2d3948')
      panel(k, o.x, y, -o.depth + 0.014, o.w, 0.026, iron)
      k.box(o.x, o.sill - 0.032, -0.056, o.w + 0.095, 0.079, 0.237, 'portland:#e8d9bd')
      sheet(k, [-middle, lo, -z], [-middle, lo, 0], [-middle, hi, 0], [-middle, hi, -z], tint)
    })
  }
  k.at(0, 0, -0.092, 0, () => lights(k, -2.46, 3.113, 2, 1.882, 0.631))
  k.box(-middle, 0.303, 0.103, width, 0.577, 0.205, 'stone:#c0b6a7')
  k.box(-middle, 0.622, 0.157, width, 0.091, 0.152, 'portland:#e8d9bd')
  k.box(-middle, 7.749, 0.16, width, 0.149, 0.291, sill)
  k.box(-middle, 7.839, 0.207, width, 0.057, 0.263, 'metal:#6d6967')
  k.rod(-4.865, 0.067, 0.304, -4.865, 11.736, 0.304, 0.049, iron, 8)
  for (const y of [0.83, 3.764, 6.713, 9.809]) k.cyl(-4.865, y, 0.304, 0.072, 0.072, 0.058, iron, 8)
  k.box(-4.865, 11.629, 0.309, 0.161, 0.196, 0.16, iron)

  const peak = 13.475,
    span = 1.816
  k.tri([-middle - span, 11.869, gable], [-middle + span, 11.869, gable], [-middle, peak, gable], high)
  for (const s of [-1, 1]) {
    k.rod(-middle + s * span, 11.849, gable + 0.011, -middle, peak, gable + 0.011, 0.067, 'metal:#625d59', 6)
    k.box(-middle + (s * (span + middle)) / 2, 11.831, gable, middle - span, 0.083, 0.12, 'metal:#625d59')
    const eave: Point = [-middle + s * span, 11.869, gable]
    const ridge: Point = [-middle, 11.869, -1.385]
    k.tri([-middle, peak, gable], s < 0 ? ridge : eave, s < 0 ? eave : ridge, 'slate:#8d8d8a')
  }
  k.box(-middle, peak + 0.08, gable - 0.032, 0.192, 0.236, 0.196, sill)
  k.cyl(-middle, peak + 0.286, gable - 0.032, 0.011, 0.121, 0.222, sill, 4)
}

// Pointed timber leaf, recessed orders of stonework and two curling straps.
function door(k: Kit) {
  k.box(0, 1.038, 0.178, 2.378, 2.073, 0.146, '#2f2621')
  for (let i = -8; i <= 8; i++) {
    const x = i * 0.132
    const h =
      2.016 + 1.134 * Math.sqrt(Math.max(0, 1 - ((Math.abs(x) + 0.351) / 1.522) ** 2)) - 0.139 * Math.abs(x)
    k.box(x, h / 2, 0.258, 0.127, h, 0.134, i % 3 ? oak : '#644d3d')
    if (i % 2 === 0) for (const y of [0.381, 1.331, 2.118]) k.ball(x, y, 0.337, 0.022, 0.021, 0.012, iron)
  }
  for (const s of [-1, 1]) {
    for (const [r, z, size] of [
      [1.159, 0.34, 0.087],
      [1.293, 0.381, 0.068],
      [1.433, 0.417, 0.093],
    ]) {
      k.box(s * r, 0.998, z, size * 1.95, 2.016, size * 2.256, pale)
      const arc = (t: number): [number, number, number] => [
        s * r * (1 - t * t),
        2.006 + r * (1.388 * t - 0.46 * t * t),
        z,
      ]
      for (let i = 0; i < 13; i++) k.rod(...arc(i / 13), ...arc((i + 1) / 13), size, pale, 7)
    }
    k.box(s * 1.317, 0.238, 0.388, 0.446, 0.496, 0.446, sill)
    k.box(s * 1.35, 2.01, 0.404, 0.449, 0.163, 0.379, ashlar)
  }
  for (const y of [0.763, 1.714]) {
    k.box(0.452, y, 0.354, 1.327, 0.072, 0.073, dark)
    for (const s of [-1, 1]) {
      let a: Vec2 = [0.457, y]
      for (let i = 1; i <= 17; i++) {
        const t = i / 17,
          r = 0.272 * (1 - 0.822 * t),
          angle = 5.341 * t
        const b: Vec2 = [0.74 - Math.cos(angle) * r, y + s * (0.185 * t + Math.sin(angle) * r)]
        k.rod(a[0], a[1], 0.369, b[0], b[1], 0.369, 0.021, dark, 5)
        a = b
      }
      k.box(0.994, y + s * 0.11, 0.366, 0.067, 0.191, 0.051, iron)
    }
  }
  k.box(-0.669, 1.119, 0.366, 0.114, 0.278, 0.061, dark)
  k.ball(-0.69, 1.168, 0.411, 0.055, 0.055, 0.055, 'metal:#a58652')
  k.box(0, 0.078, 0.36, 2.218, 0.163, 0.83, sill)
}

function tower(k: Kit) {
  k.box(1.978, 7.439, -0.15, 8.409, 14.898, 0.594, ashlar)
  k.box(0, 15.414, -0.142, 4.436, 1.057, 0.578, pale)
  k.box(5.072, 15.26, -0.174, 2.177, 0.757, 0.597, pale)
  for (const [x, y, w] of [
    [0, 15.992, 4.514],
    [3.109, 14.96, 1.869],
    [5.071, 15.68, 2.266],
    [1.958, 13.749, 8.54],
  ])
    k.box(x, y, 0.084, w, 0.143, 0.696, sill)
  k.at(0, 0, 0.075, 0, () => door(k))
  k.at(0, 0, 0.176, 0, () => {
    lights(k, 4.018, 2.354, 3, 2.123)
    lights(k, 4.018, 5.539, 2, 1.947, 0.601, false)
    lights(k, 4.018, 9.102, 2, 2.033)
    lights(k, 4.018, 12.31, 2, 1.305, 0.581, false)
    lights(k, 0, 12.31, 3, 1.332, 0.601, false)
  })
  for (const y of [3.912, 7.334, 10.934]) {
    k.box(0, y - 0.096, 0.329, 3.118, 0.213, 0.669, sill)
    for (const s of [-1, 1]) k.box(s * 0.829, y, 0.619, 1.8, 0.165, 0.821, pale, 0, s * 0.274)
  }
  k.box(0, 7.391, 0.323, 3.053, 6.922, 0.647, ashlar)
  for (const s of [-1, 1])
    k.at(s * 0.772, 0, 0.886, s * 0.268, () => {
      k.box(0, 7.418, -0.251, 1.627, 6.933, 0.552, ashlar)
      lights(k, 0, 5.621, 2, 2.373, 0.633, false)
      lights(k, 0, 9.134, 2, 2.368, 0.635, false)
      k.box(0, 10.956, 0.173, 1.738, 0.136, 0.378, pale)
    })
  k.box(0, 14.768, 0.23, 0.958, 1.685, 0.228, sill)
  k.box(0, 14.79, 0.369, 0.627, 1.276, 0.174, '#645842')
  k.cyl(0, 15.819, 0.257, 0.053, 0.707, 0.784, sill, 4)
}

export default {
  id: 'r2214089',
  name: 'Trinity College · Whewell’s Court, east range',
  view: [128.32, -416.11, 123.41, -412.19, 3.882],
  extra(k) {
    const yaw = yawOf(start, end)
    k.at(136.6, 0, -393.45, yaw - Math.PI / 2, () => whewellOriel(k))
    k.at(start[0], 0, start[1], yawOf([107.25, -373.2], start), () => southReturn(k))
    k.at(start[0], 0, start[1], yaw, () => {
      k.box(width / 2, 2.108, 0.031, width, 4.222, 0.094, 'portland:#dbc7ac')
      const half = width / 2
      southBays(k, half)
      k.box(half * 1.5, 7.978, 0.023, half, 7.851, 0.082, ashlar)
      for (const y of [0.318, 0.613, 7.165, 11.856])
        k.box(width / 2, y, 0.109, width, 0.157, 0.237, y > 7 ? sill : pale)
      for (const x of [3.412, 9.419, 15.712]) lights(k, x, 2.304, 3, 2.154, 0.683)
      for (const x of [3.146, 9.614, 16.088, 32.094, 36.85]) {
        if (x > 20) {
          lights(k, x, 2.397, 2, 2.163, 0.616)
          lights(k, x, 5.535, 2, 1.976, 0.607, false)
          lights(k, x, 9.119, 2, 2.131, 0.612)
        }
        const top = x < 20 ? 11.861 : 10.828,
          span = x > 35 ? 1.71 : 2.413
        k.tri(
          [x - span, top, 0.075],
          [x + span, top, 0.075],
          [x, top + 2.891, 0.075],
          x < 20 ? 'portland:#f5edda' : pale
        )
        for (const s of [-1, 1]) k.rod(x + s * span, top, 0.129, x, top + 2.903, 0.126, 0.066, sill, 6)
        // Small terminals break the outline of the two receding gables.
        // The exact carving is indistinct from the corner.
        if (x === 9.614 || x === 16.088) {
          k.box(x, top + 2.93, 0.074, 0.211, 0.272, 0.231, pale)
          k.cyl(x, top + 3.15, 0.074, 0.011, 0.121, 0.222, sill, 4)
          if (x === 9.614) k.rod(x, top + 3.199, 0.074, x, top + 3.66, 0.074, 0.027, iron, 6)
        }
      }
      for (const y of [2.41, 5.49]) lights(k, 34.057, y, 1, 1.981, 0.55, false)
      for (const x of [0.998, 6.397, 12.611, 19.769, 29.245, 35.254, 38.412]) {
        k.rod(x, 0.063, 0.291, x, 11.844, 0.291, 0.064, iron)
        for (let y = 0.975; y < 11.51; y += 2.314) k.cyl(x, y, 0.291, 0.092, 0.098, 0.073, iron, 8)
      }
      k.at(entrance, 0, 0, 0, () => tower(k))
    })
  },
} satisfies BuildingDetail
