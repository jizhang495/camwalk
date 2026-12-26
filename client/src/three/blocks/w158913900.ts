import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { footOf, forecourt } from '../regional/bridgeRow'
import { shed } from '../regional/forecourtPlan'
import {
  brickStack,
  copper,
  copperDormer,
  copperShade,
  gutter,
  headerBrick,
  lanternPipe,
  maufeBrick,
  maufeStone,
  maufeTile,
  plinthStone,
  steelLight,
  type Slope,
} from '../regional/maufe'
import { pitch } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { both, light, panel, pierced, quad, type Light, type Point } from '../regional/selwynStone'
import { along, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Low range between the Forecourt of St John's College and Bridge Street, by Edward
// Maufe, 1938 to 1942. Carts and cars stand under a swept tiled roof on green posts.
// The end towards the street has a shallow pediment and small stone windows.
// https://commons.wikimedia.org/wiki/File:Forecourt_and_Porters_Lodge_-_geograph.org.uk_-_1012092.jpg (11 October 2008)
// https://www.geograph.org.uk/photo/908689 (2008, end towards the street)
// https://www.geograph.org.uk/photo/6671367 (24 September 2019)
// https://www.geograph.org.uk/photo/8247188 (4 February 2026, dormers towards Bridge Street)
// Roof heights follow the lidar survey. No photograph shows the west end beside the
// east range or the whole wall to Bridge Street, so their windows are estimates.
const rise = 1.16,
  eave = 3.66,
  top = 6.66,
  over = 0.26,
  low = 2.64,
  brim = 0.42
const main: Slope = { z: over, y: eave, rise },
  swept: Slope = { z: brim, y: low, rise }
const green = 'enamel:#2f4a42',
  doors = 'enamel:#a3c9bf',
  doorEdge = 'enamel:#7faea2',
  oak = 'matte:#3f2d1e',
  dark = '#2b2724',
  leadGrey = 'metal:#8b9093'

type Low = { x: number; w: number; sill: number; head: number; n: number; rows?: number }
const hole = ({ x, w, sill, head }: Low): Light => light(x, w, sill, head, 0, 0)
/** Low window in a flush stone frame with square mullions. */
function stoneLights(k: Kit, { x, w, sill, head, n, rows = 3 }: Low) {
  const jamb = 0.13,
    post = 0.12,
    deep = 0.2,
    y = (sill + head) / 2,
    z = 0.015 - deep / 2
  for (const s of both) k.box(x + s * (w / 2 - jamb / 2), y, z, jamb, head - sill, deep, maufeStone)
  k.box(x, head - jamb / 2, z + 0.004, w, jamb, deep, maufeStone)
  k.box(x, sill + 0.05, z + 0.02, w + 0.06, 0.12, deep + 0.03, maufeStone)
  const clear = (w - 2 * jamb - (n - 1) * post) / n
  for (let i = 0; i < n; i++) {
    const l = x - w / 2 + jamb + i * (clear + post)
    steelLight(k, l, l + clear, sill + 0.11, head - jamb, -0.12, clear > 0.7 ? 3 : 2, rows, i + Math.round(x))
    if (i) k.box(l - post / 2, y, z - 0.006, post, head - sill - 0.1, deep, maufeStone)
  }
}

export default {
  id: 'w158913900',
  name: "Forecourt range, St John's College",
  partOf: 'w158913951',
  view: [25.5, -488, 36.5, -502.5, 3],
  mass(k, site) {
    const p = site.points
    if (p.length !== 9) return false
    const n = p.length,
      side = (i: number): [Vec2, Vec2] => [p[i], p[(i + 1) % n]],
      foot = (i: number) => footOf(k, site, ...side(i))
    /** How far the roof of each side has come in from its wall at a height. */
    const inset = (i: number, y: number) =>
      i === 7 ? 0 : i === 1 ? (y - swept.y) / rise - swept.z : (y - main.y) / rise - main.z
    /** Where the roofs of side i - 1 and side i meet at a height, or one roof and the WALL of a side. */
    const corner = (i: number, y: number, wall?: number): Point => {
      const [f, g] = [(i + n - 1) % n, i % n].map((j) => {
        const [a, b] = side(j),
          w = Math.hypot(b[0] - a[0], b[1] - a[1]),
          u = [(b[0] - a[0]) / w, (b[1] - a[1]) / w],
          d = j === wall ? 0 : inset(j, y)
        return { x: a[0] + d * u[1], z: a[1] - d * u[0], u }
      })
      const t = ((g.x - f.x) * g.u[1] - (g.z - f.z) * g.u[0]) / (f.u[0] * g.u[1] - f.u[1] * g.u[0])
      return [f.x + t * f.u[0], y, f.z + t * f.u[1]]
    }

    /** Brick wall with a stone plinth, small windows and a gutter. */
    const wall = (
      i: number,
      list: Low[],
      { dormers = [], pipes = [], door }: { dormers?: [number, number][]; pipes?: number[]; door?: number } = {}
    ) =>
      along(k, ...side(i), (w) => {
        const g = foot(i),
          cut = door === undefined ? [] : [light(door, 1.62, g, 2.42, 0, 0)]
        pierced(k, 0, w, g, eave + 0.04, maufeBrick, [...list.map(hole), ...cut])
        for (const o of list) stoneLights(k, o)
        const runs =
          door === undefined
            ? [[0, w]]
            : [
                [0, door - 0.98],
                [door + 0.98, w],
              ]
        for (const [a, b] of runs)
          if (b > a + 0.05) k.box((a + b) / 2, (g + 0.34) / 2, 0.012, b - a, 0.34 - g, 0.05, plinthStone)
        for (const [x, size] of dormers) copperDormer(k, x, size, 4.42, 5.72, main)
        for (const x of pipes) lanternPipe(k, x, g + 0.1, 2.75)
        // Beside the shed the eave runs on over the lower roof until it meets it.
        const { local } = axes(...side(i)),
          past = (c: number) => {
            const [q, v] = [corner(c, eave), corner(c, eave, i)].map(([x, , z]) => local([x, z])[0])
            const e = c === i ? 0 : w
            k.tri([e, swept.y + brim * rise, 0], [v, eave, 0], [e, eave, 0], maufeBrick)
            return q
          },
          l = i === 2 ? past(2) : -0.1,
          r = i === 0 ? past(1) : w + 0.1
        gutter(k, l, r, eave - 0.06, over + 0.05)
        quad(
          k,
          [r, eave - 0.03, over],
          [l, eave - 0.03, over],
          [l, eave - 0.03, 0],
          [r, eave - 0.03, 0],
          '#4b3830'
        )
      })
    const width = (i: number) => Math.hypot(side(i)[1][0] - side(i)[0][0], side(i)[1][1] - side(i)[0][1])

    openShed(k)
    wall(2, [{ x: 1.75, w: 1.5, sill: 1.35, head: 2.2, n: 3 }], { pipes: [0.28] })
    wall(3, [{ x: 4.25, w: 2.35, sill: 1.4, head: 2.22, n: 3 }], {
      dormers: [[1.75, 1.75]],
      pipes: [5.95],
      door: 1.25,
    })
    along(k, ...side(3), () => porch(k, 1.25, foot(3)))
    wall(4, [
      { x: 2.1, w: 1.7, sill: 1.35, head: 2.2, n: 2 },
      { x: width(4) / 2, w: 1.7, sill: 0.9, head: 3.05, n: 2, rows: 7 },
      { x: width(4) - 2.1, w: 1.7, sill: 1.35, head: 2.2, n: 2 },
    ])
    pediment(k)
    wall(5, [{ x: width(5) / 2, w: 2.3, sill: 1.5, head: 2.35, n: 3 }], { dormers: [[width(5) / 2, 1.9]] })
    const long = width(6),
      bays = 12,
      spot = (i: number) => 2 + (i * (long - 4)) / (bays - 1)
    wall(
      6,
      Array.from({ length: 6 }, (_, i) => ({
        x: (spot(2 * i) + spot(2 * i + 1)) / 2,
        w: 1.5,
        sill: 1.6,
        head: 2.35,
        n: 2,
      })),
      { dormers: Array.from({ length: bays }, (_, i) => [spot(i), 1.95]), pipes: [0.4, long / 2, long - 0.5] }
    )
    wall(
      8,
      [
        { x: 2.3, w: 1.5, sill: 1.35, head: 2.2, n: 2 },
        { x: 6.4, w: 1.5, sill: 1.35, head: 2.2, n: 2 },
      ],
      { dormers: [[4.4, 1.6]] }
    )
    wall(0, [{ x: width(0) / 2, w: 1.1, sill: 1.35, head: 2.2, n: 2 }])

    // Tiled slopes on every side but the west, round a flat roof of lead.
    for (const i of [0, 2, 3, 4, 5, 6, 8])
      pitch(k, [corner(i, eave), corner(i + 1, eave), corner(i + 1, top), corner(i, top)], maufeTile)
    along(k, ...side(1), (w) => {
      for (const [x, size] of [
        [2.9, 1.5],
        [7.45, 1.95],
        [17.3, 1.95],
      ])
        copperDormer(k, x, size, 3.62, 4.86, swept)
      gutter(k, -0.18, w + 0.5, low - 0.07, brim + 0.04)
    })
    {
      const [a, b] = side(1),
        w = width(1),
        u = [(b[0] - a[0]) / w, (b[1] - a[1]) / w],
        // The low eave runs on until it meets the taller walls at both ends.
        at = (s: number, z: number): Point => [
          a[0] + s * u[0] - z * u[1],
          low + (brim - z) * rise,
          a[1] + s * u[1] + z * u[0],
        ],
        turn = (i: number) => {
          const [c, d] = side(i),
            t = Math.atan2(d[1] - c[1], d[0] - c[0]) - Math.atan2(b[1] - a[1], b[0] - a[0])
          return brim / Math.tan(Math.abs(t))
        }
      pitch(
        k,
        [
          at(-turn(0), brim),
          at(w + turn(2), brim),
          at(w, 0),
          corner(2, eave, 2),
          corner(2, eave),
          corner(2, top),
          corner(1, top),
          corner(1, eave),
          corner(1, eave, 0),
          at(0, 0),
        ],
        maufeTile
      )
    }
    const flat = p.map((_, i) => corner(i, top))
    for (const [a, b, c] of ShapeUtils.triangulateShape(
      flat.map(([x, , z]) => new Vector2(x, z)),
      []
    ))
      k.tri(flat[a], flat[c], flat[b], leadGrey)
    flat.forEach((a, i) => {
      const b = flat[(i + 1) % n]
      if (i !== 7) strip(k, [a[0], top + 0.03, a[2]], [b[0], top + 0.03, b[2]], 0.13, 0.2, copperShade)
    })
    along(k, ...side(4), (w) =>
      brickStack(k, w / 2 + 1.5, -6.2, 0.95, 1.5, top + 0.2, 8.9, { z: 0, y: top - 7, rise: 1.16 })
    )

    /** Cart bays, then sliding doors, under a timber beam. */
    function openShed(k: Kit) {
      const { l, r, end, deep, posts, half } = shed,
        g = foot(1),
        head = 2.5
      forecourt(k, ...side(1), 0, r + 0.1, brim, -deep - 0.05, 'setts:#a9a59c')
      along(k, ...side(1), (w) => {
        const mid = (l + r) / 2
        // Back and ends are limewashed. The ceiling is boarded.
        panel(k, l, r, g, head + 0.12, -deep, 'paintedStock:#dcd6c6')
        k.at(l, 0, 0, Math.PI / 2, () => panel(k, 0, deep, g, head + 0.12, 0, maufeBrick))
        k.at(r, 0, 0, -Math.PI / 2, () => panel(k, -deep, 0.02 - 2 * half, g, head + 0.12, 0, maufeBrick))
        quad(
          k,
          [l, head + 0.1, -deep],
          [r, head + 0.1, -deep],
          [r, head + 0.1, 0],
          [l, head + 0.1, 0],
          'matte:#8b7a62'
        )
        for (let s = 1.35; s < r; s += 1.2)
          k.box(s, head + 0.02, -deep / 2 - 0.1, 0.1, 0.16, deep - 0.25, 'matte:#5d4c3a')
        k.box(w / 2, head + 0.08, -half, w - 0.02, 0.34, 2 * half - 0.02, green)
        k.box(w / 2, (head + low) / 2 + 0.17, brim / 2 - 0.02, w, 0.05, brim, '#4b3830')
        panel(k, 0, w, head + 0.2, low + brim * rise - 0.02, 0.004, '#4b3830')
        k.box(l / 2, (g + head) / 2, -0.1, l, head - g, 0.2, maufeBrick)
        for (const s of posts) {
          k.box(s, (g + head) / 2, -half, 2 * half - 0.04, head - g, 2 * half - 0.04, green)
          k.box(s, g + 0.2, -half, 2 * half, 0.5, 2 * half, plinthStone)
          k.box(s, head - 0.12, -half, 0.9, 0.16, 0.18, green)
        }
        for (const s of [l + 2.4, ...posts.map((v) => v + 2.35)]) {
          k.box(s, head - 0.09, -deep / 2, 0.16, 0.08, 1.1, 'light:#f2ead2')
          k.box(s, 1.1, -deep + 0.05, 2.1, 0.14, 0.06, 'matte:#6d5a45')
        }
        // Boarded doors slide behind the beam.
        const cuts = [r, (r + end) / 2, end]
        for (const s of cuts) {
          k.box(Math.min(s + half, w - half), (g + head) / 2, -half, 2 * half, head - g, 2 * half - 0.02, green)
        }
        for (const [a, b] of [
          [cuts[0] + 2 * half, cuts[1]],
          [cuts[1] + 2 * half, w - 2 * half],
        ]) {
          const m = Math.round((b - a) / 0.19)
          k.box((a + b) / 2, (g + 0.06 + head) / 2, -0.24, b - a, head - g - 0.06, 0.05, doors)
          for (let i = 1; i < m; i++)
            k.box(a + ((b - a) * i) / m, (g + 0.1 + head) / 2, -0.212, 0.022, head - g - 0.16, 0.012, doorEdge)
          for (const s of [a + (b - a) / 2])
            for (const e of both) k.box(s + e * 0.16, 1.05, -0.19, 0.035, 0.3, 0.04, 'metal:#4a4f50')
          k.box((a + b) / 2, (g + 0.1 + head) / 2, -0.21, 0.03, head - g - 0.16, 0.02, dark)
          k.box((a + b) / 2, g + 0.1, -0.21, b - a, 0.18, 0.02, doorEdge)
        }
      })
    }
    /** Oak doors in a stone frame under a sheet of copper. */
    function porch(k: Kit, x: number, g: number) {
      const h = 2.42
      for (const s of both) {
        k.box(x + s * 0.89, (g + h) / 2, -0.08, 0.18, h - g, 0.26, maufeStone)
        k.box(x + s * 0.4, (g + 0.05 + h) / 2, -0.29, 0.79, h - g - 0.05, 0.06, oak)
        for (const y of [0.55, 1.25, 1.95]) k.box(x + s * 0.4, y, -0.25, 0.7, 0.52, 0.03, 'matte:#4a3625')
        k.box(x + s * 0.09, 1.08, -0.22, 0.035, 0.3, 0.05, 'metal:#a08a5a')
      }
      k.box(x, h + 0.07, -0.08, 1.96, 0.16, 0.26, maufeStone)
      k.box(x, g + 0.06, 0.0, 1.62, 0.14, 0.62, plinthStone)
      k.box(x, h + 0.26, 0.32, 2.3, 0.1, 0.72, copper)
      k.box(x, h + 0.32, 0.3, 2.36, 0.03, 0.78, copperShade)
      k.box(x, h + 0.2, 0.3, 2.1, 0.03, 0.62, '#d8d2c4')
    }
    /** Shallow pediment across the end towards the street, with a round window. */
    function pediment(k: Kit) {
      along(k, ...side(4), (w) => {
        const mid = w / 2,
          apex = 5.15,
          back = over - (apex - eave) / rise,
          z = 0.1
        k.box(mid, eave - 0.06, 0.1, w + 0.5, 0.12, 0.34, maufeStone)
        k.box(mid, eave + 0.03, 0.15, w + 0.66, 0.08, 0.46, maufeStone)
        k.tri([0, eave, z], [w, eave, z], [mid, apex - 0.05, z], headerBrick)
        for (const s of both) {
          const e = mid + s * (w / 2 + 0.34)
          strip(k, [e, eave + 0.1, z + 0.08], [mid, apex + 0.04, z + 0.08], 0.17, 0.42, maufeStone)
          strip(k, [e, eave + 0.2, z + 0.1], [mid, apex + 0.14, z + 0.1], 0.05, 0.52, copper)
          const a: Point = [e, eave + 0.18, z],
            b: Point = [mid, apex + 0.12, z],
            c: Point = [mid, apex + 0.12, back - 0.15]
          pitch(k, s < 0 ? [a, b, c] : [b, a, c], copperShade)
        }
        const y = eave + 0.62,
          r = 0.3
        for (let i = 0; i < 20; i++) {
          const [a, b] = [i, i + 1].map((j) => (j * Math.PI) / 10),
            o = (t: number, q: number, h: number): Point => [mid + q * Math.cos(t), y + q * Math.sin(t), z + h]
          quad(k, o(a, r, 0.05), o(a, r + 0.13, 0.05), o(b, r + 0.13, 0.05), o(b, r, 0.05), maufeStone)
          quad(k, o(a, r + 0.13, 0.05), o(a, r + 0.13, 0), o(b, r + 0.13, 0), o(b, r + 0.13, 0.05), maufeStone)
          k.tri([mid, y, z + 0.02], o(a, r, 0.02), o(b, r, 0.02), 'glass:#354153')
        }
        for (const t of [0, Math.PI / 2])
          k.box(mid, y, z + 0.03, t ? 0.03 : 2 * r, t ? 2 * r : 0.03, 0.02, 'enamel:#1f2a2c')
      })
    }
    return true
  },
} satisfies BuildingDetail
