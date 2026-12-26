import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { broad, linkRing, road } from '../helmorePlan'
import { canopyBack, canopyEdge, known, north, west } from '../matthewSchoolPlan'
import type { Place } from '../placePainters'
import { along, hedge, pave, shrub } from '../placeParts'
import { court, guards, hedges, inner, lane, leaves, backs, mesh, panelEnd, panels, park, pitch, plate, street, wickets } from './plans/matthewSchool' // prettier-ignore

// Grounds of St Matthew's Primary School and the paved corner before the Helmore Building.
// The chain link on grey posts, the clipped hedge behind it, the trees and the timber frames on the
// lawn are in https://www.cambridge2000.com/cambridge2000/html/2014/P41364249e.html (13 April 2014).
// The panelled wall of the ball court with chain link above it is in
// https://www.geograph.org.uk/photo/5914071 (27 August 2018). The name plate, the thick shrubs at
// the corner and the paving before the Helmore Building are in https://www.geograph.org.uk/photo/3998306
// (20 April 2014). The lines of the fences follow the map and the trees the height survey of 2019.
// Estimated: the fence on Caroline Place, all gates, the low fences inside the grounds, the shrubs
// on East Road, the extent of the tarmac and the markings and goals of the ball court.
const steel = 'metal:#989fa2',
  wire = 'metal:#8e9698',
  tar = 'asphalt:#908f8e',
  flag = 'flags:#c9b9a6',
  white = 'marking:#e6e5de'

/** Chain link on steel posts. The wires stand wider than the real ones, so that they still show from the street. */
function* link(k: Kit, line: Vec2[], high: number, low = 0, gap = 0.16) {
  let n = 0
  along(k, line, 3, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.cyl(x, high / 2, 0, 0.032, 0.032, high + 0.14, steel, 6)
      k.cyl(x, high + 0.08, 0, 0.038, 0.038, 0.03, steel, 6)
    }
    const rows = Math.max(2, Math.round((high - low) / 0.32))
    for (let i = 0; i <= rows; i++) {
      const edge = i % rows ? 0.007 : 0.014
      k.box(0, low + 0.04 + ((high - low - 0.06) * i) / rows, 0.03, size, edge, edge, wire)
    }
    const cols = Math.round(size / gap)
    for (let i = 0; i < cols; i++)
      k.box(((i + 0.5) / cols - 0.5) * size, (high + low) / 2 + 0.02, 0.03, 0.007, high - low - 0.06, 0.007, wire)
    n++
  })
  yield
}

/** One leaf of a gate: a steel frame filled with upright bars. */
function leaf(k: Kit, line: Vec2[], high: number) {
  along(k, line, Infinity, (size) => {
    for (const x of [-size / 2, size / 2]) k.box(x, high / 2 + 0.05, 0, 0.06, high, 0.06, steel)
    k.box(-size / 2 - 0.07, high / 2 + 0.05, 0, 0.1, high + 0.3, 0.1, steel)
    for (const y of [0.16, high / 2 + 0.1, high]) k.box(0, y, 0, size, 0.045, 0.045, steel)
    const n = Math.round(size / 0.12)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * size, high / 2 + 0.08, 0, 0.016, high - 0.16, 0.016, steel)
  })
}

/** Concrete panels between posts under the chain link of the ball court. */
function wall(k: Kit, line: Vec2[], high: number) {
  along(k, line, 1.85, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, high / 2 - 0.05, 0.02, 0.15, high + 0.16, 0.18, 'stone:#bdb6a8')
    k.box(0, high / 2 - 0.1, 0, size, high + 0.1, 0.07, 'stone:#9b9182')
    k.box(0, high - 0.02, 0.01, size, 0.09, 0.13, 'stone:#bdb6a8')
    // Joints between the upright slabs.
    const n = Math.round(size / 0.3)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * size, high / 2 - 0.1, 0.037, 0.018, high - 0.06, 0.006, '#6f675b')
  })
}

function stripe(k: Kit, a: Vec2, b: Vec2, wide = 0.07) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [((b[1] - a[1]) / l) * (wide / 2), ((a[0] - b[0]) / l) * (wide / 2)]
  pave(
    k,
    [
      [a[0] + u, a[1] + v],
      [b[0] + u, b[1] + v],
      [b[0] - u, b[1] - v],
      [a[0] - u, a[1] - v],
    ],
    -0.012,
    white
  )
}

function* paving(k: Kit) {
  // Tarmac under the canopy and a metre and a half beyond it.
  if (known) {
    const rim = canopyEdge.map(([x, z], i): Vec2 => {
      const [u, v] = [x - canopyBack[i][0], z - canopyBack[i][1]],
        l = Math.hypot(u, v)
      return [x + (u / l) * 1.5, z + (v / l) * 1.5]
    })
    pave(k, [west.map([37.6, 15.2]), west.map([37.6, 20.5]), ...rim.slice(1), north.map([-0.32, 2.3]), ...canopyBack.slice(0, -1).reverse()], -0.029, tar) // prettier-ignore
    yield
    // Playground and yard, from the canopy round the older ranges to the gates on Caroline Place.
    pave(
      k,
      [
        north.map([-0.32, 2.3]),
        rim[rim.length - 1],
        [1146.8, -39.4],
        [1178.5, -28.2],
        [1172.8, -11.1],
        [1174, -9.6],
        [1178, -8.8],
        [1180.8, -15.8],
        [1186.6, -13.6],
        [1195.6, -28.6],
        [1207.2, -26.9],
        [1209.4, -27.6],
        [1210.3, -31.3],
        [1205.1, -33.2],
        [1209.7, -47.9],
        [1202.3, -50.7],
        [1203.8, -57.1],
        [1194.6, -60.4],
        [1185, -58],
        [1192.3, -77.6],
        [1195.6, -77.9],
        [1197, -81.8],
        [1194.3, -82.8],
        [1195.8, -87.3],
        [1190.5, -89.2],
        [1189.1, -85],
        [1182.7, -87.2],
        [1180.9, -81.9],
        [1170.6, -85.3],
        [1166, -72],
        [1157, -62],
      ],
      -0.03,
      tar
    )
    yield
  }
  pave(k, pitch, -0.028, 'asphalt:#7d8781')
  yield
  // Before the Helmore Building the flags run from its walls to the pavements of both streets.
  const end = road.local(linkRing[3])[0]
  pave(
    k,
    [
      road.map([end, -0.1]),
      road.map([end, -9.6]),
      road.map([-5.2, -9.2]),
      road.map([-5.2, -7.6]),
      broad.map([broad.w + 0.6, -5.4]),
      broad.map([0, -5.2]),
      broad.map([0, 0.1]),
      broad.map([broad.w, 0.1]),
    ],
    -0.031,
    flag
  )
  yield
}

/** White lines and two goals with a basket above each. */
function* games(k: Kit) {
  const [a, b] = panels,
    l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  const at = (x: number, y: number): Vec2 => [a[0] + u * x + v * y, a[1] + v * x - u * y]
  const run = (points: Vec2[]) => points.slice(1).forEach((p, i) => stripe(k, at(...points[i]), at(...p)))
  const [x0, x1, y0, y1] = [2.2, 30.4, 2, 15.6],
    mid = (y0 + y1) / 2
  run([
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
    [x0, y0],
  ])
  run([
    [(x0 + x1) / 2, y0],
    [(x0 + x1) / 2, y1],
  ])
  yield
  run(Array.from({ length: 19 }, (_, i): Vec2 => [(x0 + x1) / 2 + 1.8 * Math.cos((i * Math.PI) / 9), mid + 1.8 * Math.sin((i * Math.PI) / 9)]))
  yield
  for (const [x, s] of [
    [x0, 1],
    [x1, -1],
  ]) {
    run(Array.from({ length: 11 }, (_, i): Vec2 => [x + s * 4.4 * Math.sin((i * Math.PI) / 10), mid - 4.4 * Math.cos((i * Math.PI) / 10)]))
    const [px, pz] = at(x - s * 0.7, mid)
    terrain(k, () =>
      k.at(px, 0, pz, yawOf(at(0, 0), at(0, -s)), () => {
        for (const e of [-1.5, 1.5]) k.box(e, 1, 0, 0.08, 2, 0.08, '#d9dbd8')
        k.box(0, 2, 0, 3.08, 0.08, 0.08, '#d9dbd8')
        k.cyl(0, 1.75, -0.1, 0.055, 0.06, 3.5, steel, 8)
        k.box(0, 3.35, 0.08, 1.2, 0.8, 0.04, '#e8e8e2')
        k.box(0, 3.05, 0.3, 0.44, 0.03, 0.44, '#c25b30')
      })
    )
    yield
  }
}

/** Shrubs along a line: spacing, least and greatest size, metres to its right. */
function* thicket(k: Kit, line: Vec2[], step: number, small: number, great: number, inside: number) {
  const greens = ['#5a7440', '#6d8248', '#4d6a3a', '#7b8a4e', '#56703f']
  let n = 0
  for (const [i, b] of line.slice(1).entries()) {
    const a = line[i],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    for (let s = step / 2; s < l; s += step, n++) {
      const size = small + ((n * 7) % 5) * ((great - small) / 4),
        off = inside + size * 0.35 + ((n * 3) % 4) * 0.18
      shrub(k, a[0] + u * s - v * off, a[1] + v * s + u * off, size, greens[n % 5])
      yield
    }
  }
}

export default {
  *paint(k) {
    yield* paving(k)
    yield* games(k)
    for (const run of [street, lane, backs]) yield* link(k, run, mesh.street)
    for (const run of court) yield* link(k, run, mesh.court)
    for (const run of [panels, panelEnd]) {
      wall(k, run, mesh.panel)
      yield* link(k, run, mesh.court, mesh.panel)
    }
    for (const run of inner) yield* link(k, run, mesh.low, 0, 0.2)
    for (const run of park) yield* link(k, run, 1.8, 0, 0.2)
    for (const run of leaves) leaf(k, run, 2)
    for (const run of wickets) leaf(k, run, 1.9)
    yield
    for (const [run, height, depth] of hedges) {
      hedge(k, run, height, depth, '#566b3a')
      yield
    }
    // Loose shrubs on Broad Street, a thick screen at the corner and gaps along East Road.
    yield* thicket(k, [[1117, -31], [1104.6, -35.6]], 1.9, 0.9, 1.5, 0.5)
    yield* thicket(k, [...street.slice(3, 7)], 1.8, 2, 3.1, 0.7)
    yield* thicket(k, street.slice(6, 10), 3.6, 1.2, 2.2, 0.6)
    yield* thicket(k, [lane[0], lane[1], [1160, -89]], 4.6, 0.9, 1.6, 0.6)
    for (const [x, z] of guards) {
      terrain(k, () =>
        k.at(x, 0, z, 0.35, () => {
          for (const s of [-1, 1]) {
            for (const t of [-1, 1]) k.box(s * 0.6, 0.6, t * 0.6, 0.08, 1.25, 0.08, 'matte:#b4935f')
            for (const y of [0.5, 1.15]) {
              k.box(0, y, s * 0.6, 1.2, 0.09, 0.04, 'matte:#bd9c68')
              k.box(s * 0.6, y, 0, 0.04, 0.09, 1.2, 'matte:#bd9c68')
            }
          }
        })
      )
    }
    yield
    along(k, plate, 2, (size) => {
      for (const s of [-1, 1]) k.box(s * 0.4, 0.3, -0.02, 0.05, 0.75, 0.04, '#222326')
      k.box(0, 0.68, 0.01, size, 0.19, 0.03, '#e8e7e1')
      k.box(0, 0.68, 0.005, size + 0.03, 0.22, 0.026, '#222326')
      k.sign(0, 0.68, 0.028, size - 0.04, 0.16, 'BROAD STREET', '#e8e7e1', '#1b1c1e', 0, { height: 0.62 })
    })
  },
} satisfies Place
