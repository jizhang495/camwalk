import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { cutWall, front, hole, lining, louvre, pane, quad, type Point } from '../regional/sidgwickFronts'
import {
  bar,
  finish,
  footOf,
  glassDoors,
  guardRail,
  inHall,
  lettering,
  onGround,
  sheet,
} from '../regional/sidgwickHalls'
import {
  canopy,
  canopyColumns,
  columnSize,
  guards,
  littleCorners,
  porch,
  ramp,
  rampLevel,
  rampWalls,
  terraceLevel,
} from '../regional/sidgwickHallsPlan'
import { shrub } from '../regional/sidgwickPlanting'
import type { BuildingDetail } from './types'

// Little Hall, Casson, Conder and Partners, 1957 to 1960, listed Grade II with the
// Lecture Block. The south-west side with the ramp, the porch and the canopy follow
// the photographs of 12 August, 28 August and 4 September 2024. The lantern was
// measured on two of them and on the height survey of 2022. The east and south-east
// walls were not seen and repeat the west.
// https://www.accessable.co.uk/university-of-cambridge/sidgwick-site/access-guides/little-hall
// https://britishlistedbuildings.co.uk/101126005-little-hall-and-attached-lecture-theatre-block-cambridge-university-cambridge-newnham-ward
const brickTop = 2.93,
  sill = 2.99,
  lintel = 3.5,
  eaves = 3.9,
  overhang = 0.17
const roofGrey = finish.roof,
  blackFascia = 'metal:#24272a',
  clear = 'glass:#5d6f6c'
/** Foot and ridge of the glazed lantern in the frame of the plan. */
const lantern = {
  west: 81.2,
  east: 85.7,
  north: 71.2,
  south: 75.8,
  foot: 5.8,
  ridge: 10.4,
  v: 73.35,
  from: 81.5,
  to: 84.7,
}

const [sw, s1, s2, se, ne, nw] = littleCorners
type Upper = 'glass' | 'blind' | 'louvre'

/** Brick below a continuous dark band of windows under a black roof edge. */
function wall(k: Kit, a: Vec2, b: Vec2, bays: Upper[], slit?: number) {
  front(k, a, b, (w) => {
    const foot = footOf(k, a, b, terrainHeight)
    const o = slit === undefined ? [] : [hole(slit, 1, 0.6, 1.2)]
    cutWall(k, w, foot, brickTop, o, finish.brick)
    for (const h of o) {
      const deep = 0.1
      lining(k, h, deep, [finish.black, finish.black, finish.black, finish.black])
      pane(k, h.x, h.y, -deep, h.w, h.h, 'glass:#d5dbd9')
      for (const s of [0.03, h.w - 0.03]) k.box(h.x + s, h.y + h.h / 2, 0, 0.07, h.h + 0.08, 0.06, finish.black)
      for (const s of [0, h.h]) k.box(h.x + h.w / 2, h.y + s, 0, h.w + 0.04, 0.07, 0.07, finish.black)
    }
    // Thin dark sill, then pairs of panes between black posts.
    k.box(w / 2, brickTop + 0.03, -0.06, w + 0.04, 0.07, 0.24, blackFascia)
    const bay = w / bays.length
    bays.forEach((kind, i) => {
      const l = i * bay + 0.11,
        r = (i + 1) * bay - 0.11,
        z = -0.07
      if (kind === 'louvre') louvre(k, l, sill, z, r - l, lintel - sill, 0.075, 'metal:#4a5258', finish.void)
      else {
        pane(
          k,
          l,
          sill,
          z,
          r - l,
          lintel - sill,
          kind === 'glass' ? (i % 2 ? clear : 'glass:#4c5d5b') : 'enamel:#23272a'
        )
        k.box((l + r) / 2, (sill + lintel) / 2, z + 0.02, 0.045, lintel - sill, 0.05, finish.black)
      }
    })
    for (let i = 0; i <= bays.length; i++) {
      const x = Math.min(w - 0.1, Math.max(0.1, i * bay))
      k.box(x, (sill + lintel) / 2, -0.05, 0.22, lintel - sill, 0.1, finish.black)
    }
    // Deep black roof edge with its underside.
    const out = overhang
    k.box(
      w / 2,
      (lintel + eaves) / 2,
      out / 2 - 0.06,
      w + 2 * out * 0.55,
      eaves - lintel,
      out + 0.12,
      blackFascia
    )
    k.box(w / 2, eaves + 0.012, out / 2 - 0.02, w + 2 * out * 0.55 + 0.04, 0.035, out + 0.12, finish.flash)
  })
}

const at = ([u, v]: Vec2, y: number): Point => [u, y, v]
function roof(k: Kit) {
  const mid: Vec2 = [(lantern.west + lantern.east) / 2, (lantern.north + lantern.south) / 2]
  // Eaves stand out over the walls on every side.
  const eave = littleCorners.map((p): Point => {
    const d = length(mid, p),
      f = (d + overhang * 1.08) / d
    return at([mid[0] + (p[0] - mid[0]) * f, mid[1] + (p[1] - mid[1]) * f], eaves + 0.03)
  })
  const [a, b, c, d, e, f] = eave
  const { west, east, north, south, foot } = lantern
  const base: Record<string, Point> = {
    nw: at([west, north], foot),
    sw: at([west, south], foot),
    se: at([east, south], foot),
    ne: at([east, north], foot),
  }
  const pitch = 0.66
  const rib = (corners: Point[], run: Vec2) => sheet(k, corners, run, pitch, roofGrey)
  rib([f, a, base.sw], [1, 0])
  rib([f, base.sw, base.nw], [1, 0])
  rib([a, b, base.sw], [0.86, -0.5])
  rib([b, c, base.se], [0, -1])
  rib([b, base.se, base.sw], [0, -1])
  rib([c, d, base.se], [-0.86, -0.5])
  rib([d, e, base.ne], [-1, 0])
  rib([d, base.ne, base.se], [-1, 0])
  rib([e, f, base.nw], [0, 1])
  rib([e, base.nw, base.ne], [0, 1])
  for (const [p, q] of [
    [a, base.sw],
    [b, base.sw],
    [c, base.se],
    [d, base.se],
    [e, base.ne],
    [f, base.nw],
  ])
    bar(k, p, q, 0.12, 0.07, finish.flash)
  glazedLantern(k, base)
}

/** Tall lantern: glass to the south, ribbed metal on the other three sides. */
function glazedLantern(k: Kit, base: Record<string, Point>) {
  const { ridge, v, from, to } = lantern,
    p: Point = [from, ridge, v],
    q: Point = [to, ridge, v]
  const mix = (a: Point, b: Point, t: number): Point => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]
  const side = (l: Point, r: Point, tr: Point, tl: Point, tint: string) => {
    const w = length([l[0], l[2]], [r[0], r[2]]),
      t = length([tl[0], tl[2]], [tr[0], tr[2]]),
      h = Math.hypot(ridge - l[1], tl[0] - l[0], tl[2] - l[2])
    const uv: [number, number][] = [
      [0, 0],
      [w, 0],
      [w / 2 + t / 2, h],
      [w / 2 - t / 2, h],
    ]
    if (t > 0.01) quad(k, l, r, tr, tl, tint, uv)
    else k.tri(l, r, tl, tint, uv.slice(0, 3))
  }
  const { nw, sw, se, ne } = base
  side(sw, se, q, p, 'glass:#a9b9b6')
  side(nw, sw, p, p, roofGrey)
  side(ne, nw, p, q, roofGrey)
  side(se, ne, q, q, roofGrey)
  // Ribs fan out from the ridge on both gables and run straight on the north side.
  const rib = (a: Point, b: Point, wide = 0.05) => bar(k, a, b, wide, 0.075, finish.seam)
  for (let i = 1; i < 7; i++) {
    const t = i / 7,
      reach = 0.6 + 0.3 * (1 - Math.abs(2 * t - 1))
    rib(mix(nw, sw, t), mix(mix(nw, sw, t), p, reach))
    rib(mix(se, ne, t), mix(mix(se, ne, t), q, reach))
  }
  for (let i = 1; i < 8; i++) rib(mix(ne, nw, i / 8), mix(q, p, i / 8))
  // Glazing bars, a rail at two thirds and pale metal margins.
  const g = (s: number, h: number) => mix(mix(sw, se, s), mix(p, q, s), h)
  for (let i = 1; i < 6; i++) rib(g(0.06 + (0.88 * i) / 6, 0.02), g(0.06 + (0.88 * i) / 6, 0.88), 0.04)
  bar(k, g(0.05, 0.62), g(0.95, 0.62), 0.09, 0.1, finish.dark)
  const pale = 'metal:#d3d6d2'
  for (const s of [0.03, 0.97]) bar(k, g(s, 0), g(s, 1), 0.26, 0.07, pale)
  const top = [g(0, 0.88), g(1, 0.88), g(1, 1), g(0, 1)].map(([x, y, z]): Point => [x, y + 0.012, z + 0.02])
  quad(k, top[0], top[1], top[2], top[3], pale)
  for (let i = 1; i < 8; i++) rib(g(i / 8, 0.89), g(i / 8, 0.99), 0.03)
  bar(k, g(0.03, 0.88), g(0.97, 0.88), 0.07, 0.08, pale)
  bar(k, g(0, 0.01), g(1, 0.01), 0.14, 0.1, finish.dark)
  for (const [a, b] of [
    [sw, p],
    [nw, p],
    [se, q],
    [ne, q],
    [p, q],
  ])
    bar(k, a, b, 0.12, 0.1, finish.flash)
  for (const [a, b] of [
    [nw, sw],
    [ne, nw],
    [se, ne],
  ])
    bar(k, a, b, 0.16, 0.08, finish.flash)
}

/** Black timber porch with four glazed leaves, September 2024. */
function entrance(k: Kit) {
  const { west, east, front: v } = porch,
    { black } = finish,
    h = 2.12,
    top = 2.5,
    back = 67.05
  front(k, [east, v], [west, v], (w) => {
    const deep = back - v
    for (const x of [0.1, w - 0.1]) k.box(x, top / 2, -0.07, 0.2, top, 0.14, black)
    k.box(w / 2, (h + top) / 2, -0.07, w, top - h, 0.14, black)
    k.box(w / 2, top + 0.02, -deep / 2 + 0.01, w + 0.08, 0.06, deep + 0.1, 'metal:#3b3f41')
    for (const s of [0, 1]) {
      const x = s ? w : 0
      quad(
        k,
        ...((s
          ? [
              [x, -0.15, 0],
              [x, -0.15, -deep],
              [x, top, -deep],
              [x, top, 0],
            ]
          : [
              [x, -0.15, -deep],
              [x, -0.15, 0],
              [x, top, 0],
              [x, top, -deep],
            ]) as [Point, Point, Point, Point]),
        black,
        [
          [0, 0],
          [deep, 0],
          [deep, top],
          [0, top],
        ]
      )
    }
    const leaf = (w - 0.4) / 4
    glassDoors(k, 0.2, -0.03, [leaf, leaf, leaf, leaf], h, [1, 1, -1, -1])
    // Two double leaves in the middle and single ones beside them.
    lettering(k, w / 2, 2.31, 0.012, 1.52, 0.22, 'LITTLE HALL')
    // Timber lobby behind the glass.
    k.box(w / 2, 0, -deep / 2, w - 0.1, 0.05, deep, 'flags:#8d8679')
    pane(k, 0.05, 0, 0.06 - deep, w - 0.1, top - 0.02, 'matte:#6d4426')
    for (let i = 1; i < 14; i++) k.box((i * w) / 14, 1.2, 0.07 - deep, 0.012, 2.3, 0.01, 'matte:#4a2c18')
    pane(k, 0.9, 1.15, 0.075 - deep, 1.5, 0.85, 'matte:#b98a55')
    pane(k, 2.9, 0.02, 0.075 - deep, 0.9, 2.02, 'matte:#54301b')
    k.box(0.62, 0.42, -0.62, 0.62, 0.1, 0.55, 'matte:#2d5f9e')
    k.box(0.62, 0.68, -0.86, 0.62, 0.45, 0.09, 'matte:#2d5f9e')
    for (const d of [-0.33, 0.33]) k.box(0.62 + d, 0.3, -0.64, 0.05, 0.55, 0.55, 'matte:#c59a63')
    k.box(w - 0.72, 0.4, -0.55, 0.42, 0.72, 0.42, '#5d6266')
    k.box(w - 0.72, 0.79, -0.55, 0.48, 0.07, 0.48, '#3f4346')
  })
}

/** White flat roof on six concrete columns, from the terrace to the east steps. */
function flatCanopy(k: Kit) {
  const { west, east, north, south, low, top } = canopy,
    w = east - west,
    d = south - north,
    [x, z] = [(west + east) / 2, (north + south) / 2]
  const { white } = finish
  for (const s of [-1, 1]) {
    k.box(x, (low + top) / 2, z + s * (d / 2 - 0.05), w, top - low, 0.1, white)
    k.box(x + s * (w / 2 - 0.05), (low + top) / 2, z, 0.1, top - low, d - 0.2, white)
  }
  k.box(x, top + 0.02, z, w + 0.06, 0.05, d + 0.06, 'metal:#33373a')
  // White boards run along the soffit between two margins and a middle beam.
  k.box(x, low + 0.12, z, w - 0.2, 0.05, d - 0.2, 'matte:#cfcfca')
  const n = 38,
    pitch = (d - 0.9) / n
  for (let i = 0; i < n; i++)
    k.box(x, low + 0.075, z - (d - 0.9) / 2 + (i + 0.5) * pitch, w - 0.9, 0.05, pitch - 0.018, white)
  for (const s of [-1, 1]) {
    k.box(x, low + 0.04, z + s * (d / 2 - 0.27), w - 0.2, 0.09, 0.36, white)
    k.box(x + s * (w / 2 - 0.27), low + 0.04, z, 0.36, 0.09, d - 0.2, white)
  }
  const lines = [...new Set(canopyColumns.map(([u]) => u))]
  for (const u of lines) k.box(u, low + 0.03, z, 0.16, 0.1, d - 0.6, white)
  for (const u of [(lines[0] + lines[1]) / 2, (lines[1] + lines[2]) / 2, west + 1.1])
    k.box(u, low + 0.0, z, 0.16, 0.09, 1.5, 'enamel:#d7d9d2')
  for (const [u, v] of canopyColumns) {
    k.box(u, 1.05, v, columnSize, 2.9, columnSize, finish.rough)
    k.box(u, 2.66, v, columnSize - 0.09, 0.34, columnSize - 0.09, finish.black)
  }
}

/** Paved ramp down to the car park between two brick walls with level pale copings. */
function approach(k: Kit) {
  const { west, east, head, foot, coping, wall: thick } = ramp,
    { black } = finish
  const y = (u: number, v: number) => rampLevel(u, v) - terraceLevel
  quad(
    k,
    [west, y(west, foot), foot],
    [east, y(east, foot), foot],
    [east, y(east, head), head],
    [west, y(west, head), head],
    'flags:#a4a6a3',
    [
      [west, foot],
      [east, foot],
      [east, head],
      [west, head],
    ]
  )
  const low = k.ground(west, foot) - terraceLevel - 0.3,
    top = 0.18
  for (const u of rampWalls) {
    const mid = (head + foot) / 2,
      long = foot - head
    k.box(u, (low + top) / 2, mid, thick, top - low, long, finish.brick)
    k.box(u, top + coping / 2, mid, thick + 0.07, coping, long + 0.06, 'plaster:#d2d0c8')
    // Short piers close the lower ends.
    k.box(u, (low + top) / 2, foot - 0.2, thick + 0.1, top - low, 0.42, finish.brick)
    const rail = top + coping + 0.27
    k.rod(u, rail, head - 0.5, u, rail, foot - 0.02, 0.026, black, 8)
    for (let i = 0; i < 8; i++)
      k.box(u, rail - 0.14, head + 0.25 + (i * (long - 0.7)) / 7, 0.03, 0.3, 0.04, black)
    k.rod(u, rail, foot - 0.02, u, rail - 0.26, foot + 0.1, 0.026, black, 8)
  }
}

/** Weeds and seedlings at the foot of the wall beside the ramp, August 2024. */
function planting(k: Kit) {
  for (const [u, v, w, h] of [
    [76.25, 78.1, 0.42, 0.34],
    [76.7, 79.05, 0.5, 0.62],
    [77.05, 79.85, 0.36, 0.28],
    [77.55, 80.65, 0.6, 0.5],
    [77.95, 81.5, 0.44, 0.36],
    [78.3, 82.3, 0.55, 0.48],
  ] as const)
    shrub(k, u, v, w, h)
}

export default {
  id: 'w132558146',
  name: 'Little Hall',
  view: [-534, 366, -524, 357, 4],
  mass(k, site) {
    inHall(k, site, () => {
      wall(k, nw, sw, ['glass', 'glass', 'glass', 'glass'], 9.04)
      wall(k, sw, s1, ['glass', 'glass'])
      wall(k, s1, s2, ['blind', 'glass', 'glass', 'glass'])
      wall(k, s2, se, ['glass', 'glass'])
      wall(k, se, ne, ['glass', 'glass', 'glass', 'glass'], 1.1)
      wall(k, ne, nw, ['louvre', 'louvre', 'louvre', 'louvre', 'louvre', 'louvre'])
      roof(k)
      // Two cameras, a lamp and the downpipes beside the porch.
      front(k, nw, sw, () => {
        for (const x of [0.3, 0.95]) k.box(x, 2.52, 0.2, 0.09, 0.09, 0.34, 'enamel:#e6e6e0', 0.15)
        k.box(3, 2.72, 0.12, 0.28, 0.12, 0.22, 'metal:#a39c84', 0.3)
        k.box(3.1, 1.2, 0.02, 0.03, 2.9, 0.03, 'metal:#b9a88e')
      })
      front(k, ne, nw, (w) => {
        for (const x of [4.7, w - 2.5]) {
          k.rod(x, 0, 0.09, x, 2.35, 0.09, 0.05, finish.black, 8)
          k.rod(x, 2.35, 0.09, x + (x < w / 2 ? 0.8 : -0.8), 2.35, 0.09, 0.05, finish.black, 8)
        }
      })
      entrance(k)
      flatCanopy(k)
      if (k.scope === 'building') return
      for (const g of guards) if (g.hall === 'little') guardRail(k, g.u, g.v, true)
      approach(k)
    })
    onGround(k, () => planting(k))
    return true
  },
} satisfies BuildingDetail
