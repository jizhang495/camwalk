import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { axes, mainId, type Axes } from '../regional/quaysidePlan'
import {
  cornerLantern,
  downpipe,
  glassFront,
  hippedDormer,
  lead,
  leadDark,
  leaf,
  outline,
  pane,
  pierced,
  red,
  soldier,
  steel,
  tile,
  troughWindow,
  white,
  type Hole,
} from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { northFront } from '../regional/quayNorth'
import type { BuildingDetail } from './types'

// North side of the Quayside plaza, by Hughes and Bicknell with Nicholas Ray Associates, 1983-89:
// two sandstone gables over the boardwalk, then red brick with planted windows to the inner corner.
// https://cambridge2000.com/cambridge2000/html/0004/P4060546.html (6 April 2000)
// https://www.geograph.org.uk/photo/3109070 (26 August 2012)
// https://www.geograph.org.uk/photo/4344641 (10 January 2015)
// Eaves, ridges, the valley between the gables and the low east end follow the 2022 lidar surface.
// The sides towards Maltings Yard, Ship Lane and the flats have no photograph apart from a glimpse
// of arched windows and a dormer in https://www.geograph.org.uk/photo/4620860, so they are estimates.
const id = 'w698217901'
const sand = 'portland:#edd6a3',
  bed = 'portland:#d3b987',
  darkTile = 'slate:#a48b78'
// The east side of the plaza stands on a foundation 0.12 m lower. The eaves and the top are one line.
const eaves = 10.88,
  crown = 15.78,
  rise = 0.765,
  deep = (crown - eaves) / rise,
  northEaves = 12,
  northRise = 0.95,
  northDeep = (crown - northEaves) / northRise,
  eastEaves = 8.2,
  eastDeep = 11,
  eastRise = (crown - eastEaves) / eastDeep
// Sandstone for six metres. Its roof is lower and has two ridges as far as the brick gable behind.
const stone = 6,
  block = 12.2,
  ridges = [3.5, 9.4],
  valley = 6.5,
  sag = 11.6,
  peak = eaves + ridges[0] * rise
const sills = [3.93, 7.33],
  h = 2.5
const sides = [-1, 1]

/** Where two lines of the plan cross, each moved into the building by a distance. */
function meet(a: Axes, inA: number, b: Axes, inB: number): Vec2 {
  const [p, q] = [a.map([0, inA]), a.map([1, inA])],
    [f, g] = [b.local(p)[1] - inB, b.local(q)[1] - inB]
  return a.map([f / (f - g), inA])
}

/** A margin of red brick round an opening in the sandstone. */
function margin(k: Kit, { x, sill, w, h, arch = 0 }: Hole, m = 0.26) {
  const inner = outline({ x, sill, w, h, arch }),
    outer = outline({ x, sill: sill - 0.06, w: w + 2 * m, h: h + m + 0.06, arch: arch && arch + 0.05 })
  plate(k, outer, [inner], red, 0.012)
}

function ashlar(k: Kit, l: number, r: number, levels: number[]) {
  for (const y of levels) k.box((l + r) / 2, y, 0.012, r - l, 0.055, 0.05, bed)
}

function plaza(k: Kit, w: number, base: number) {
  // Sandstone bay beside the river.
  const door: Hole = { x: 2.75, sill: -0.36, w: 3.5, h: 3.5 },
    arch: Hole = { x: 2.95, sill: 3.93, w: 3, h: 3.05, arch: 0.45 },
    square: Hole = { x: 2.95, sill: 7.33, w: 1.75, h }
  pierced(k, rect(0, base, stone, 3.55), [door], sand, 0.36, red)
  pierced(k, rect(0, 3.55, stone, 10.4), [arch, square], sand, 0.14, red)
  margin(k, arch)
  margin(k, square)
  glassFront(k, {
    l: 1,
    r: 4.5,
    top: 3.14,
    foot: -0.36,
    bays: 4,
    door: 1,
    fascia: 'enamel:#192327',
    clear: true,
  })
  // Glass above a deep louvred panel, with no plants in the big window.
  troughWindow(k, { ...arch, sill: arch.sill + 0.75, h: arch.h - 0.75 }, 3, false)
  k.box(arch.x, arch.sill + 0.38, -0.12, arch.w - 0.06, 0.74, 0.03, 'enamel:#22282c')
  for (let i = 0; i < 7; i++)
    k.box(arch.x, arch.sill + 0.08 + i * 0.1, -0.09, arch.w - 0.08, 0.02, 0.09, steel, 0.6)
  troughWindow(k, square, 2)
  // Bed joints stop at the openings.
  ashlar(k, 0, stone, [3.55, 7.12, 10.3])
  for (const [y, l, r] of [
    [5.4, 1.19, 4.71],
    [8.75, 1.81, 4.09],
  ]) {
    ashlar(k, 0, l, [y])
    ashlar(k, r, stone, [y])
  }
  // The wall runs up past the brick eaves as a parapet.
  k.box(stone / 2, 11.12, -0.17, stone, 1.44, 0.34, sand)
  k.box(stone / 2, 11.88, -0.17, stone + 0.1, 0.09, 0.46, lead)

  // Six bays of brick to the inner corner.
  const xs = [6.98, 9.03, 11.08, 13.38, 15.43, 17.48],
    low = 3.55
  const shops: Hole[] = [
    { x: 9.75, sill: -0.3, w: 6.1, h: 3.45 },
    { x: 15.4, sill: -0.2, w: 3.7, h: 3.35 },
  ]
  pierced(k, rect(stone, base, w, low), shops, red, 0.34)
  glassFront(k, {
    l: 6.7,
    r: 12.8,
    top: 3.15,
    foot: -0.3,
    bays: 6,
    door: 3,
    awning: 'matte:#168b96',
    clear: true,
  })
  glassFront(k, { l: 13.55, r: 17.25, top: 3.15, foot: -0.2, bays: 4, door: 2, clear: true })
  northFront(k)
  const holes = xs.flatMap((x, i) =>
    sills.map((sill, j) => ({ x, sill, w: 1.25, h, bare: i === 5 || (i === 4 && !j) }))
  )
  pierced(k, rect(stone, low, w, eaves), holes, red)
  for (const o of holes) troughWindow(k, o, 2, !o.bare)
  for (const x of [stone + 0.13, 12.22, w - 0.14]) downpipe(k, x, base, eaves - 0.1, lead, 0.1)
  for (const s of sides) {
    k.rod(12.22, 3.55, 0.1, 12.22 + s * 0.4, 3.55, 0.24, 0.02, 'enamel:#4b5358', 6)
    k.ball(12.22 + s * 0.4, 3.45, 0.26, 0.15, 0.13, 0.15, 'enamel:#6b7479')
    k.ball(12.22 + s * 0.4, 3.39, 0.26, 0.13, 0.1, 0.13, '#f3ecd8')
  }
  for (const x of [stone + 0.3, 13.17, w - 0.6]) k.box(x, -0.02, 0.02, 0.5, 0.7, 0.08, 'portland:#d8c8a6')
  k.box((stone + w) / 2, eaves - 0.12, 0.16, w - stone, 0.24, 0.36, leadDark)
  hippedDormer(k, 14.4, 11.63, -1.1, 1.55, 1.5, 3.2, { rise: 0.7 })
  cornerLantern(k, w + 2.75, -2.9, -Math.PI / 4, 11.3, 15.6)
}

/** Two gables towards the river, with a lead canopy over the corner of the boardwalk. */
function river(k: Kit, w: number, base: number) {
  const tips = [3.1, 9.3],
    dip = 6.15,
    foot = 11.88,
    tip = 14.35
  const upper = tips.map((x): Hole => ({ x, sill: 7.33, w: 1.25, h })),
    lower = tips.map((x): Hole => ({ x, sill: 3.93, w: 1.35, h: 2.75, arch: 0.22 })),
    hall: Hole = { x: 3.1, sill: -0.2, w: 2, h: 3 },
    door: Hole = { x: 8.7, sill: -0.42, w: 2.2, h: 2.6 }
  const ring: Vec2[] = [
    [0, base],
    [w, base],
    [w, foot],
    [tips[1], tip],
    [dip, foot],
    [tips[0], tip],
    [0, foot],
  ]
  pierced(k, ring, [...upper, ...lower, hall, door], sand, 0.14, red)
  for (const o of [...upper, ...lower]) margin(k, o, 0.2)
  for (const o of upper) troughWindow(k, o, 2)
  for (const o of lower) troughWindow(k, o, 2, false)
  // Ground floor: small panes beside the walk, and a boarded door under the canopy.
  k.box(hall.x, hall.sill + hall.h / 2, -0.13, hall.w, hall.h, 0.02, steel)
  for (const s of [-1, 0, 1])
    leaf(k, hall.x + s * 0.64, hall.sill + hall.h / 2, -0.1, 0.62, hall.h - 0.08, 1, 4)
  k.box(door.x, door.sill + 1.3, -0.12, door.w, door.h, 0.04, 'matte:#4d3b2c')
  for (let i = 1; i < 14; i++)
    k.box(door.x + (i / 14 - 0.5) * door.w, door.sill + 1.3, -0.095, 0.02, 2.5, 0.02, '#3a2c20')
  ashlar(k, 0, w, [3.35, 7.05, 10.3])
  // Lead copings down both gables.
  const line: Vec2[] = [
    [w, foot],
    [tips[1], tip],
    [dip, foot],
    [tips[0], tip],
    [0, foot],
  ]
  for (let i = 0; i < 4; i++) {
    const [a, b] = [line[i + 1], line[i]],
      run = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2 + 0.05,
      -0.1,
      run + 0.08,
      0.09,
      0.44,
      'metal:#c3c8ca',
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
  k.at(8.6, 0, 1.55, 0, () => {
    const e = 1.95,
      d = 1.5,
      y = 3.6
    const c: Point[] = [
      [-e, y, d],
      [e, y, d],
      [e, y, -d],
      [-e, y, -d],
    ]
    const apex: Point = [0, y + 1.35, 0]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      pitch(k, [c[i], c[j], apex], 'metal:#a3abb0')
      k.rod(...c[i], ...apex, 0.035, lead, 6)
    }
    k.box(0, y - 0.09, 0, 2 * e, 0.16, 2 * d, 'metal:#7b858b')
    for (const s of sides)
      k.rod(s * (e - 0.15), -3.4, d - 0.15, s * (e - 0.15), y - 0.1, d - 0.15, 0.06, lead, 8)
    // Raking flue from the wall to the top of the canopy.
    k.rod(-2.3, 8.9, -1.5, -0.1, y + 1.2, -0.05, 0.12, 'metal:#aeb6ba', 10)
  })
}

/** Pairs of white casements under a low brick arch, as glimpsed from Thompson's Lane. */
function quiet(k: Kit, xs: number[], levels: number[]) {
  const holes = xs.flatMap((x) => levels.map((sill): Hole => ({ x, sill, w: 1.15, h: 1.75, arch: 0.14 })))
  return {
    holes,
    paint: () => {
      for (const o of holes) {
        const y = o.sill + 0.8
        plate(k, outline(o), [], steel, -0.11)
        // The paired leaves share a glazed backing behind the two centre stiles.
        plate(k, rect(o.x - 0.526, y - 0.753, o.x + 0.526, y + 0.753), [], pane, -0.07)
        for (const s of sides) {
          k.box(o.x + s * 0.505, y, -0.058, 0.05, 1.52, 0.05, white)
          k.box(o.x + s * 0.035, y, -0.058, 0.05, 1.52, 0.05, white)
          k.box(o.x, y + s * 0.735, -0.059, 1.019, 0.05, 0.048, white)
        }
        k.box(o.x, y, -0.064, 1.012, 0.02, 0.022, white)
        k.box(o.x, o.sill - 0.05, 0.03, 1.3, 0.09, 0.14, 'portland:#d8c8a6')
        k.box(o.x, o.sill + 1.86, 0.003, 1.42, 0.2, 0.02, soldier)
      }
    },
  }
}

const model: BuildingDetail = {
  id,
  name: 'Quayside, North Range',
  aliases: ['Las Iguanas', '1 Quayside'],
  partOf: mainId,
  view: [-20.4, -674.4, -9.8, -682.6, 6.6],
  wall: red,
  roof: tile,
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    const level = foundationLevel(site)
    const foot = (a: Vec2, b: Vec2) => (k.scope === 'building' ? -0.45 : wallProfile(a, b, level, -0.45).base)
    const F = axes(p[5], p[0]),
      S = axes(p[1], p[2]),
      E = axes(p[2], p[3]),
      N = axes(p[3], p[4]),
      W = axes(p[4], p[5]),
      // Front of the east side of the plaza, whose roof runs into this one. See w500913666.
      G = axes(p[0], [-8.3, -664.6])
    along(k, p[5], p[0], (w) => plaza(k, w, foot(p[5], p[0])))
    along(k, p[4], p[5], (w) => river(k, w, foot(p[4], p[5])))
    along(k, p[1], p[2], (w) => {
      const cut = w - (eaves - eastEaves) / eastRise
      const { holes, paint } = quiet(k, [2.2, 5.4, 8.6, 11.8], [1.2, 4.5, 7.7])
      const end = quiet(k, [15.2], [1.2, 4.5])
      pierced(
        k,
        [
          [0, foot(p[1], p[2])],
          [w, foot(p[1], p[2])],
          [w, eastEaves],
          [cut, eaves],
          [0, eaves],
        ],
        [...holes, ...end.holes],
        red
      )
      paint()
      end.paint()
      k.box(cut / 2, eaves - 0.1, 0.14, cut, 0.2, 0.3, leadDark)
      for (const x of [0.3, 10.2]) downpipe(k, x, foot(p[1], p[2]), eaves - 0.1, lead, 0.1)
      for (const x of [4, 9.4]) hippedDormer(k, x, 11.63, -1.1, 1.55, 1.5, 3.2, { rise: 0.7 })
    })
    along(k, p[2], p[3], (w) => {
      const { holes, paint } = quiet(k, [2.4, 9.7], [1.3, 4.7]),
        gate: Hole = { x: w / 2, sill: 0.52, w: 1.9, h: 2.3, arch: 0.2 }
      pierced(k, rect(0, foot(p[2], p[3]), w, eastEaves), [...holes, gate], red)
      paint()
      plate(k, outline(gate), [], '#2f4a40', -0.11)
      k.box(gate.x, gate.sill + 1.1, -0.095, 0.03, 2.2, 0.02, '#1d2f28')
      k.box(w / 2, eastEaves - 0.1, 0.14, w + 0.3, 0.2, 0.3, leadDark)
    })
    along(k, p[3], p[4], (w) => {
      const cut = (northEaves - eastEaves) / eastRise,
        base = foot(p[3], p[4])
      const xs = [6.6, 9.9, 13.2, 16.5, 19.8, 23.1, 26.2]
      const { holes, paint } = quiet(k, xs, [1.2, 4.5, 7.7]),
        end = quiet(k, [2.6], [1.3, 4.7])
      pierced(
        k,
        [
          [0, base],
          [w, base],
          [w, northEaves],
          [cut, northEaves],
          [0, eastEaves],
        ],
        [...holes, ...end.holes],
        red
      )
      paint()
      end.paint()
      k.box((cut + w) / 2, northEaves - 0.1, 0.14, w - cut, 0.2, 0.3, leadDark)
      for (const x of [4.6, 14.9, 24.7]) downpipe(k, x, base, northEaves - 0.1, lead, 0.1)
      for (const x of [9.9, 16.5, 23.1]) hippedDormer(k, x, 12.6, -0.75, 1.5, 1.4, 2.6, { rise: 0.6 })
    })

    // Roofs. Heights come from the distance to the wall below each slope.
    const south = (q: Vec2): Point => [q[0], eaves + F.local(q)[1] * rise, q[1]],
      flats = (q: Vec2): Point => [q[0], eaves + S.local(q)[1] * rise, q[1]],
      yard = (q: Vec2): Point => [q[0], northEaves + N.local(q)[1] * northRise, q[1]],
      lane = (q: Vec2): Point => [q[0], eastEaves + E.local(q)[1] * eastRise, q[1]],
      plazaEast = (q: Vec2): Point => [q[0], eaves + G.local(q)[1] * rise, q[1]],
      behind = (q: Vec2): Point => [q[0], crown - (G.local(q)[1] - 7.4) * rise, q[1]]
    const o = -0.34
    // The west wall stands askew: metres along the plaza front where a depth reaches it.
    const edge = (d: number): Vec2 => meet(F, d, W, 0.02)
    const T0 = F.map([block, deep]),
      V = meet(F, deep, G, deep),
      V2 = meet(S, deep, G, 7.4),
      topS = meet(S, deep, E, eastDeep),
      topN = meet(N, northDeep, E, eastDeep),
      T1 = meet(N, northDeep, axes(F.map([block, 0]), F.map([block, 1])), 0),
      hipS = meet(S, 0, E, (eaves - eastEaves) / eastRise),
      hipN = meet(N, 0, E, (northEaves - eastEaves) / eastRise)
    pitch(
      k,
      [
        F.map([stone, o]),
        F.map([F.w + o, o]),
        V,
        T0,
        F.map([block, ridges[0]]),
        edge(ridges[0]),
        edge(0.3),
        F.map([stone, 0.3]),
      ].map(south),
      tile
    )
    // Two ridges behind the gables.
    const wallEnd = meet(N, 0, axes(F.map([block, 0]), F.map([block, 1])), 0)
    const run = (a: Vec2, b: Vec2, c: Vec2, d: Vec2, y: [number, number]) =>
      pitch(
        k,
        [a, b, c, d].map((q, i): Point => [q[0], y[i < 2 ? 0 : 1], q[1]]),
        darkTile
      )
    run(edge(ridges[0]), F.map([block, ridges[0]]), F.map([block, valley]), edge(valley), [peak, sag])
    run(edge(ridges[1]), F.map([block, ridges[1]]), F.map([block, valley]), edge(valley), [peak, sag])
    run(edge(ridges[1]), F.map([block, ridges[1]]), wallEnd, p[4], [peak, northEaves])
    for (const d of ridges) k.rod(...spot(edge(d), peak), ...spot(F.map([block, d]), peak), 0.07, darkTile, 6)
    along(k, wallEnd, F.map([block, ridges[0]]), (w) =>
      plate(
        k,
        [
          [0, sag - 0.2],
          [w, sag - 0.2],
          [w, peak],
          [w - (deep - ridges[0]), crown],
          [northDeep, crown],
          [0, northEaves],
        ],
        [],
        red
      )
    )
    // The slopes of the east side go on to meet these in two valleys.
    pitch(k, [G.map([-0.34, 0.34]), G.map([-0.34, deep]), V].map(plazaEast), tile)
    const corner = p[1],
      far = axes(corner, [corner[0] - 0.227 * 4, corner[1] - 0.974 * 4])
    const sum = (q: Vec2) => S.local(q)[1] + G.local(q)[1] - (deep + 7.4)
    const [f, g] = [sum(corner), sum(far.map([1, 0]))]
    const M = far.map([Math.max(0.05, f / (f - g)), 0])
    pitch(k, [G.map([-0.38, 7.4]), V2, M, corner].map(behind), darkTile)
    along(k, corner, M, (w) =>
      plate(
        k,
        [
          [0, eaves - 0.2],
          [w, behind(M)[1]],
          [0, behind(corner)[1]],
        ],
        [],
        red
      )
    )
    pitch(k, [S.map([0, o]), S.map([S.local(hipS)[0], o]), hipS, topS, V2, M, corner].map(flats), darkTile)
    pitch(k, [E.map([0, o]), E.map([E.w, o]), p[3], hipN, topN, topS, hipS, p[2]].map(lane), darkTile)
    pitch(
      k,
      [N.map([N.local(hipN)[0], o]), N.map([N.local(wallEnd)[0], o]), wallEnd, T1, topN, hipN].map(yard),
      darkTile
    )
    const cap = [T0, V, G.map([-0.3, deep]), G.map([-0.3, 7.4]), V2, topS, topN, T1]
    pitch(
      k,
      cap.map((q) => spot(q, crown + 0.22)),
      lead
    )
    cap.forEach((q, i) => {
      const r = cap[(i + 1) % cap.length]
      along(k, q, r, (w) => k.box(w / 2, crown + 0.1, 0.02, w + 0.1, 0.26, 0.14, leadDark))
    })
    return true
  },
}
const spot = ([x, z]: Vec2, y: number): Point => [x, y, z]
export default model
