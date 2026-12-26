import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { along, arcade, ashlar, eaves, ketton, lead, lights, range, ridge, slate } from './nevileCourt'
import type { BuildingDetail } from './types'

// The same range has two very different public faces. James Essex's
// court is on the north. Wilkins gave the reverse its Roman cement,
// battlements and six arches when building New Court in the 1820s.
// https://historicengland.org.uk/listing/the-list/list-entry/1106371
// https://www.cambridge2000.com/cambridge2000/html/0006/P6171361.html
const cement = 'plaster:#ccbfa9'
const dress = 'portland:#ccbaa0'
const reveal = 'portland:#988363'
type Point = [number, number, number]

function parapet(k: Kit, w: number, gableCentre?: number) {
  k.box(w / 2, 11.269, -0.064, w, 0.405, 0.256, cement)
  k.box(w / 2, 11.055, 0.066, w + 0.038, 0.123, 0.233, dress)
  const n = Math.round(w / 1.282)
  for (let i = 0; i < n; i++) {
    const x = (w * (i + 0.5)) / n
    if (gableCentre !== undefined && Math.abs(x - gableCentre) < 1.917) continue
    k.box(x, 11.713, -0.063, 0.686, 0.504, 0.278, cement)
    k.box(x, 11.98, -0.061, 0.746, 0.075, 0.333, dress)
  }
}

function turret(k: Kit, x: number) {
  k.cyl(x, 6.732, -0.315, 0.511, 0.511, 14.135, cement, 8)
  for (const y of [0.529, 4.248, 8.118, 11.379, 13.765]) k.cyl(x, y, -0.315, 0.561, 0.561, 0.147, dress, 8)
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4
    k.box(x + 0.457 * Math.sin(a), 14.05, -0.315 + 0.457 * Math.cos(a), 0.239, 0.479, 0.139, ashlar, 0, a)
  }
}

// The moulded hood has a shallow point and a pair of steeper haunches.
// Carry the light stone round the head of the central arcade and oriels.
function pointed(k: Kit, x: number, spring: number, half: number, rise: number, glass?: string) {
  const foot: Point = [x, spring - 0.02, 0.035]
  for (const side of [-1, 1]) {
    const at = (i: number, trim: number): Point => {
      const a = (Math.PI * i) / 12
      return [
        x + side * (half + trim) * (0.65 * Math.cos(a) + 0.35 * (1 - i / 6)),
        spring + (rise + trim) * (0.72 * Math.sin(a) + (0.28 * i) / 6),
        0.035 + trim * 0.8,
      ]
    }
    // Unroll each half of the intrados from its spring to the crown.
    let u = x
    for (let i = 0; i < 6; i++) {
      const a = at(i, 0),
        b = at(i + 1, 0),
        c = at(i, 0.127),
        d = at(i + 1, 0.127)
      if (glass) k.tri(foot, a, b, glass)
      else {
        const e: Point = [a[0], a[1], -0.52]
        const f: Point = [b[0], b[1], -0.52]
        const next = u + Math.hypot(b[0] - a[0], b[1] - a[1])
        k.tri(a, b, e, reveal, [
          [u, a[2]],
          [next, b[2]],
          [u, e[2]],
        ])
        k.tri(e, b, f, reveal, [
          [u, e[2]],
          [next, b[2]],
          [next, f[2]],
        ])
        u = next
        const g: Point = [c[0], 4.014, 0]
        const h: Point = [d[0], 4.014, 0]
        k.tri(c, g, d, cement)
        k.tri(d, g, h, cement)
      }
      k.tri(a, c, b, dress)
      k.tri(b, c, d, dress)
    }
  }
}

function gable(k: Kit, x: number, w: number, y: number, rise: number) {
  k.tri([x - w / 2, y, 0.026], [x + w / 2, y, 0.026], [x, y + rise, 0.026], cement)
  for (const side of [-1, 1])
    k.box(
      x + (side * w) / 4,
      y + rise / 2,
      0.017,
      Math.hypot(w / 2, rise) + 0.119,
      0.146,
      0.262,
      dress,
      0,
      0,
      -side * Math.atan2(2 * rise, w)
    )
  k.cyl(x, y + rise + 0.139, 0.016, 0.157, 0.182, 0.734, ashlar, 8)
  k.cyl(x, y + rise + 0.535, 0.016, 0.221, 0.221, 0.105, dress, 8)
}

// Oriel with a pierced band of saltire panels, framed by octagonal
// turrets. The gable and chimney rise through the battlement line.
function oriel(k: Kit, x: number) {
  k.box(x, 5.699, -0.031, 4.079, 11.863, 0.196, cement)
  for (const side of [-1, 1]) turret(k, x + side * 1.897)
  k.at(x, 0, 0.072, 0, () => {
    gable(k, 0, 3.46, 11.111, 1.296)
    lights(k, 0, 2.048, 1.891, 2.116, 3, dress)
    lights(k, 0, 6.011, 1.983, 2.504, 3, dress)
    lights(k, 0, 9.451, 1.574, 1.692, 3, dress, false)
    pointed(k, 0, 10.329, 0.836, 0.567, 'glass:#34454f')
    for (const y of [4.166, 7.956]) {
      panel(k, 0, y, 0.048, 2.174, 0.462, '#6b5a46')
      for (let i = -2; i <= 2; i++)
        for (const side of [-1, 1]) k.box(i * 0.423, y, 0.093, 0.062, 0.601, 0.069, dress, 0, 0, side * 0.782)
      for (const side of [-1, 1]) k.box(0, y + side * 0.25, 0.087, 2.315, 0.127, 0.156, ashlar)
    }
  })
}

function flank(k: Kit, w: number, west: boolean) {
  const x = west ? w - 2.426 : 2.426
  parapet(k, w, x)
  k.box(w / 2, 0.078, 0.021, w, 0.727, 0.128, reveal)
  for (const y of [4.011, 8.032]) k.box(w / 2, y, 0.024, w, 0.152, 0.209, dress)
  const n = west ? 3 : 4
  for (let i = 0; i < n; i++) {
    const u = ((w - 4.604) * (i + 0.5)) / n + (west ? 0 : 4.604)
    lights(k, u, 2.074, 1.576, 2.015, 2, dress)
    lights(k, u, 6.136, 1.328, 2.166, 2, dress)
    lights(k, u, 9.612, 1.293, 1.277, 2, dress, false)
    if (i % 2 === 0) {
      k.box(u, 12.729, -2.142, 0.936, 3.403, 0.824, cement)
      k.box(u, 14.439, -2.142, 1.096, 0.16, 0.933, dress)
      for (const side of [-1, 1]) k.cyl(u + side * 0.212, 14.657, -2.142, 0.1, 0.141, 0.338, lead, 6)
    }
  }
  oriel(k, x)
}

// The empty niche runs across the string course. Its pale canopy projects
// well past the two bracketed jambs, with dark recesses between pendants.
function niche(k: Kit) {
  const stone = 'portland:#f5ebcc'
  let u = 0
  for (let i = 0; i < 6; i++) {
    const edge = (j: number, y: number): Point => {
      const a = (j * Math.PI) / 6
      return [0.415 * Math.cos(a), y, 0.426 - 0.257 * Math.sin(a)]
    }
    const a = edge(i, 5.922),
      b = edge(i + 1, 5.922)
    const c = edge(i, 9.487),
      d = edge(i + 1, 9.487)
    const next = u + Math.hypot(b[0] - a[0], b[2] - a[2])
    const lower: [number, number] = [next, b[1]]
    const upper: [number, number] = [u, c[1]]
    k.tri(a, c, b, dress, [[u, a[1]], upper, lower], [0.91, 0.34, 0.91])
    k.tri(b, c, d, dress, [lower, upper, [next, d[1]]], [0.91, 0.34, 0.34])
    u = next
  }
  k.box(0, 5.909, 0.227, 0.865, 0.107, 0.477, dress)
  for (const s of [-1, 1]) {
    const x = s * 0.422
    k.cyl(x, 5.891, 0.333, 0.167, 0.096, 0.35, stone, 8)
    k.cyl(x, 6.082, 0.333, 0.163, 0.163, 0.103, stone, 8)
    k.box(x, 7.644, 0.206, 0.112, 3.118, 0.437, stone)
    k.cyl(x, 7.645, 0.429, 0.049, 0.049, 3.145, stone, 8)
    k.cyl(x, 7.271, 0.429, 0.099, 0.099, 0.139, stone, 8)
  }
  k.box(0, 9.536, 0.286, 1.046, 0.395, 0.625, stone)
  k.box(0, 9.808, 0.291, 1.118, 0.149, 0.674, stone)
  for (const x of [-0.414, 0, 0.414]) {
    k.cyl(x, 9.116, 0.542, 0.117, 0.031, 0.648, stone, 6)
    k.cyl(x, 10.007, 0.507, 0.037, 0.134, 0.3, stone, 6)
  }
}

function arcadeReturn(k: Kit, w: number) {
  parapet(k, w, w / 2)
  // The six arches face New Court. Keep the recessed wall within the
  // same solid plan as the covered walk on the other side.
  k.box(w / 2, 7.534, -1.007, w, 7.132, 2.014, cement)
  k.box(w / 2, 1.835, -1.884, w, 4.34, 0.179, 'plaster:#726855')
  k.box(w / 2, -0.118, -0.913, w, 0.492, 1.959, 'flags:#b1a58c')
  for (const x of [0.063, w - 0.063]) k.box(x, 2.021, -0.964, 0.126, 3.962, 1.955, reveal)
  const step = w / 6
  for (let i = 0; i < 6; i++) {
    const x = (i + 0.5) * step
    const half = step / 2 - 0.237
    pointed(k, x, 2.79, half, 0.733)
    k.box(i * step, 3.404, -0.206, 0.224, 1.24, 0.481, cement)
    k.box(i * step, 1.26, -0.163, 0.474, 3.148, 0.562, dress)
    k.box(i * step, 2.706, -0.151, 0.518, 0.093, 0.704, ashlar)
    lights(k, x, 6.196, 1.238, 2.118, 2, dress)
    lights(k, x, 9.612, 1.183, 1.277, 2, dress, false)
    k.box(x, 7.411, 0.026, 1.688, 0.085, 0.181, dress)
  }
  k.box(w - 0.059, 3.404, -0.206, 0.153, 1.24, 0.481, cement)
  k.box(w - 0.083, 1.26, -0.163, 0.364, 3.148, 0.562, dress)
  k.box(w / 2, 3.993, 0.054, w, 0.136, 0.321, lead)
  k.box(w / 2, 8.054, 0.054, w, 0.143, 0.191, dress)
  k.at(w / 2, 0, 0.087, 0, () => gable(k, 0, 4.943, 10.985, 1.798))
  for (const side of [-1, 1]) {
    const flue = w / 2 + side * 0.228
    k.cyl(flue, 13.104, -0.162, 0.217, 0.217, 2.402, dress, 8)
    k.cyl(flue, 14.248, -0.162, 0.244, 0.258, 0.218, ashlar, 8)
    k.box(w / 2 + side * step, 7.634, 0.052, 0.19, 7.211, 0.279, dress)
    k.cyl(w / 2 + side * step, 11.845, 0.046, 0.142, 0.191, 1.808, ashlar, 8)
  }
  k.at(w / 2, 0, 0, 0, () => niche(k))
}

export default {
  id: 'r9449787',
  name: 'Trinity College · Nevile’s Court south range',
  view: [-136.619, -332.471, -141.811, -304.896, 5.71],
  wall: ketton,
  roof: slate,
  eaves,
  mass(k, site) {
    const p = site.points
    // Follow the two inset returns to New Court. The court arcade runs
    // continuously from the old kitchen at its east to Wren at its west.
    range(
      k,
      site,
      [p[11], p[5], p[4], p[3], p[2], p[1], p[0], p[18], p[17], p[15], p[14], p[13], p[12]],
      eaves,
      cement,
      [0, 6]
    )
    along(k, p[11], p[5], (w) => {
      arcade(k, w, 0.209, [5.79, 12.98, 23.75, 43.88, 51.28])
      ridge(k, w, 7.204, eaves, 1.916)
    })
    along(k, p[2], p[1], (w) => flank(k, w, true))
    along(k, p[17], p[15], (w) => flank(k, w, false))
    along(k, p[0], p[18], (w) => arcadeReturn(k, w))
    for (const [a, b] of [
      [p[1], p[0]],
      [p[18], p[17]],
    ])
      along(k, a, b, (w) => {
        parapet(k, w)
        lights(k, w / 2, 6.01, 1.158, 2.214, 2, dress)
        lights(k, w / 2, 9.42, 1.122, 1.282, 2, dress, false)
      })
    return true
  },
} satisfies BuildingDetail
