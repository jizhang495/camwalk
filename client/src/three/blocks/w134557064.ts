import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { lights, onEdge, opening, sill, wall, type Opening, type Site } from '../regional/gwydirParts'
import { coat, panel, sheet, type Point } from '../regional/homeFinish'
import { facultyBlock } from './aruCampus'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

const silver = 'metal:#c6c7b8'
const bronze = 'metal:#706a55'
const bronzeTrim = 'metal:#464234'
const vine = 'metal:#3f3a2d'

// The Sinclair name sits on a grid of bronze-coloured square panels,
// just below the only pair of lights on this face.
// https://woodvineblog.wordpress.com/locations/ (14 May 2016)
function cladding(k: Kit, s: Site, i: number) {
  const front = i === 0
  const a = s.ring[i],
    b = s.ring[(i + 1) % s.ring.length]
  const pair = opening(5.175, 2.057, 3.125, 4.715, 0.087)
  const foot = s.foot(a, b)
  wall(k, s, a, b, { tops: 7.19, bands: [[7.19, coat('zinc:#857e67')]], ops: front ? [pair] : [] }, (w) => {
    if (front) {
      lights(k, pair, { parts: 2, frame: bronze, glass: 'glass:#596561' })
      k.sign(5.116, 2.579, 0.035, 1.683, 0.579, 'Sinclair', 'transparent', '#272521', 0, { border: false })
    }
    for (let x = 0; x < w; x += 1.039) {
      const top = front && x > 4.057 && x < 6.19 ? 3.104 : 7.19
      k.box(x, (top + foot) / 2, 0.002, 0.016, top - foot, 0.026, bronzeTrim)
      if (top < 7) k.box(x, 5.955, 0.002, 0.016, 2.471, 0.026, bronzeTrim)
    }
    for (const y of [1.563, 3.119, 4.731, 6.279, 7.19]) k.box(w / 2, y, 0.006, w, 0.021, 0.027, bronzeTrim)
    k.box(w / 2, 7.196, 0.013, w + 0.076, 0.073, 0.113, bronze)
  })
}

const red = coat('brick:#9e5e48')
const stock = coat('gault:#d2ba87')
const eaves = 6.716
const peak = 8.683

// Two red string courses, a checked frieze and a shallow arch of
// splayed red bricks over each opening in the former water works.
function header(k: Kit, o: Opening) {
  const arch = (i: number, outer: boolean): Point => {
    const u = (2 * i) / 11 - 1
    return [
      o.x + (o.w / 2 + (outer ? 0.126 : 0.019)) * u,
      o.top + 0.146 * (1 - u * u) + (outer ? 0.189 : 0.014),
      0.027,
    ]
  }
  for (let i = 0; i < 11; i++) {
    const a = arch(i, false),
      b = arch(i + 1, false),
      d = arch(i, true),
      c = arch(i + 1, true)
    const tint = ['#9c5a42', '#96543d', '#aa6248', '#a05b45'][i % 4]
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
}

function works(k: Kit, s: Site, i: number) {
  const p = s.ring[i],
    q = s.ring[i + 1]
  const w = Math.hypot(p[0] - q[0], p[1] - q[1])
  const gable = i === 3
  const ops = (gable ? [2.717] : [1.871, 5.629]).flatMap((x) => [
    opening(x, 1.16, 1.378, 2.919, 0.19),
    opening(x, 1.16, 4.34, 5.887, 0.19),
  ])
  wall(
    k,
    s,
    p,
    q,
    {
      tops: gable
        ? [
            [0, eaves],
            [w / 2, peak],
            [w, eaves],
          ]
        : [
            [0, eaves],
            [w, 6.961],
          ],
      bands: [
        [2.919, stock],
        [3.097, red],
        [4.166, stock],
        [4.34, red],
        [5.921, stock],
        [6.049, red],
        [6.263, stock],
        [6.391, red],
        [9, stock],
      ],
      ops,
    },
    () => {
      const n = Math.round(w / 0.36)
      for (let i = 0; i < n; i++) {
        const x = (i * w) / n
        panel(k, x, x + 0.173, 6.05, 6.262, 0.006, red)
      }
      for (const o of ops) {
        lights(k, o, { parts: 1, frame: vine, transom: o.low + 0.716, glass: 'glass:#363630' })
        sill(k, o, '#615243', 0.061, 0.086, 0.042)
        header(k, o)
      }
      if (gable) {
        const angle = Math.atan2(peak - eaves, w / 2)
        for (const d of [-1, 1])
          k.box(
            w / 2 + (d * w) / 4,
            (peak + eaves) / 2,
            0.138,
            Math.hypot(w / 2, peak - eaves) + 0.276,
            0.136,
            0.176,
            '#e2daca',
            0,
            0,
            -d * angle
          )
        k.box(w - 0.454, 6.012, 0.179, 0.144, 0.145, 0.384, '#c5b8a3')
        k.cyl(w - 0.454, 5.933, 0.332, 0.093, 0.113, 0.121, '#383734', 8)
      } else {
        k.box(w / 2, 6.725, 0.115, w + 0.238, 0.176, 0.242, vine, 0, 0, 0.033)
        k.cyl(0.063, 3.224, 0.103, 0.069, 0.069, 6.843, vine, 7)
      }
    }
  )
}

// The glazed link turns in plan and the same panes roll over the roof.
// Keep the foot of the glass on the two mapped chords. Only the glass
// above the door head projects beyond them.
function atrium(k: Kit, s: Site) {
  const line = (a: Point, b: Point, w = 0.027) => k.rod(...a, ...b, w, silver, 5)
  const pane = (a: Point, b: Point, c: Point, d: Point, paint: string) => {
    k.tri(a, b, c, paint)
    k.tri(a, c, d, paint)
  }
  const sill = 2.098,
    last = -24.708
  const arc: Vec2[] = [s.ring[1]]
  for (const a of [1.102, 0.811, 0.527, 0.164, -0.042])
    arc.push([5.402 + 3.457 * Math.cos(a), -10.785 + 3.457 * Math.sin(a)])
  arc.push(s.ring[3])
  const crown = (x: number) => 7.459 + 2.577 * Math.sqrt(Math.max(0, 1 - ((x - 5.868) / 2.991) ** 2))
  const top = arc.map(([x, z]): Point => [x, crown(x), z])
  const ribbons = [sill, 3.176, 4.679, 6.203, 7.294]
  for (const i of [1, 2]) {
    const p = s.ring[i],
      q = s.ring[i + 1]
    onEdge(k, p, q, (w) => {
      sheet(k, 0, w, s.foot(p, q), 0.131, 0, bronzeTrim)
      lights(k, opening(w / 2, w, 0.128, sill, 0.051), {
        parts: i === 1 ? 3 : 2,
        glass: clearPane,
        frame: silver,
      })
      if (i === 1) {
        k.box(w / 2, 1.134, 0.01, 0.966, 2.042, 0.045, 'glass:#35484a')
        for (const dx of [-0.484, 0.484]) k.box(w / 2 + dx, 1.116, 0.024, 0.064, 2.062, 0.093, silver)
        k.box(w / 2 + 0.334, 1.012, 0.107, 0.036, 0.341, 0.057, bronze)
      }
    })
  }

  for (let i = 1; i < arc.length; i++) {
    const [x, z] = arc[i - 1],
      [u, v] = arc[i]
    const a = top[i - 1],
      b = top[i]
    const left = (y: number): Point => [x, y, z],
      right = (y: number): Point => [u, y, v]
    pane(left(sill), right(sill), b, a, i === 1 || i === 5 ? 'glass:#4b605e' : clearPane)
    for (const y of ribbons) line(left(y), right(y))
    for (const y of [8.204, 9.083]) {
      if (a[1] <= y) continue
      const t = b[1] >= y ? 1 : (y - a[1]) / (b[1] - a[1])
      line(left(y), [x + t * (u - x), y, z + t * (v - z)])
    }
    line(left(sill), a)
    if (i === arc.length - 1) line(right(sill), b)
    line(a, b, 0.041)
    k.tri(left(sill), right(sill), [5.883, sill, -11.572], bronze)

    if (i === arc.length - 1) continue
    pane(a, b, [u, b[1], last], [x, a[1], last], 'glass:#73898b')
    for (let end = -11.572; end > last; end -= 1.119) line([x, a[1], end], [u, b[1], end], 0.038)
    line(a, [x, a[1], last])
    const end: Point = [x, 7.406, last]
    pane(end, [u, 7.406, last], [u, b[1], last], [x, a[1], last], 'glass:#526463')
  }
  const [x, y, z] = top[5]
  line([x, y, z], [x, y, last])
  pane([x, 7.359, z], [x, y, z], [x, y, last], [x, 7.359, last], 'glass:#536568')
  k.box(5.881, 8.683, -16.036, 0.047, 2.654, 17.348, 'glass:#495c5d')

  // A shallow, shaded stair well seen through the outer glass. The
  // innermost partition closes the view into the IT rooms.
  k.box(5.856, 3.697, -11.741, 0.063, 7.529, 8.816, '#3a4541')
  k.box(7.364, 3.703, -15.995, 3.063, 7.47, 0.061, '#4a5149')
  k.box(8.73, 3.705, -13.837, 0.063, 7.41, 4.514, '#64604d')
  k.box(7.31, 0.055, -13.728, 2.829, 0.076, 4.391, '#554e3d')
  for (const [i, v] of arc.slice(1).entries()) {
    k.tri([arc[i][0], 0.091, arc[i][1]], [v[0], 0.091, v[1]], [5.881, 0.091, -11.579], '#554e3d')
  }
  for (const floor of [0, 3.153]) {
    k.box(7.386, floor + 3.087, -10.745, 2.756, 0.141, 0.59, '#676152')
    k.box(7.355, floor + 1.547, -13.914, 2.653, 0.129, 1.163, '#676152')
    for (let j = 0; j < 10; j++) {
      k.box(7.762, floor + 0.134 + j * 0.154, -10.699 - j * 0.278, 1.119, 0.091, 0.289, '#968870')
      k.box(6.579, floor + 3.02 - j * 0.154, -10.699 - j * 0.278, 1.119, 0.091, 0.289, '#968870')
    }
    for (const x of [6.071, 8.293]) {
      const first = x < 7 ? 3.02 : 0.134
      const rise = x < 7 ? -0.154 : 0.154
      const step = (j: number, offset: number): Point => [
        x,
        floor + first + j * rise + offset,
        -10.699 - j * 0.278,
      ]
      k.rod(...step(-0.5, -0.105), ...step(9.5, -0.105), 0.109, '#716955', 5)
      line(step(0, 0.969), step(9, 0.969))
      for (const j of [0, 3, 6, 9]) line(step(j, 0.021), step(j, 0.97), 0.019)
    }
  }
}

export default {
  id: 'w134557064',
  name: 'The Sinclair Building',
  view: [1119.619, 153.505, 1105.2, 138.2, 4.153],
  mass(k, site) {
    return facultyBlock(k, site, 9, [9, 0, 1, 2, 3, 4], (s) => {
      cladding(k, s, 9)
      cladding(k, s, 0)
      atrium(k, s)
      works(k, s, 3)
      works(k, s, 4)
    })
  },
} satisfies BuildingDetail
