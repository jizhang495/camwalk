import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe } from '../regional/quaysideParts'
import {
  block,
  box,
  brown,
  crest,
  darkGlass,
  doors,
  eachWall,
  gutter,
  iron,
  scanOf,
  slate,
  slopes,
  walling,
  type Light,
} from '../regional/tramYardParts'
import { bay, court, courtSet, courtStart, gardenRing, towers, towerWide } from '../regional/tramYardPlan'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Garden Court, Adam and Eve Street: three storeys and an attic of pale yellow
// brick with red-brown timber windows. White bay towers with grey glazed fronts
// run up through the eaves, and zinc dormers stand behind them.
// https://www.geograph.org.uk/photo/6766239 (John Sutton, 1 March 2021)
// https://www.geograph.org.uk/photo/7028675 (Tiger, 26 November 2021)
// Both views look along the street from the south, so the number of towers and
// their spacing are scaled from them. The street front runs on to Adam & Eve
// Court, where the map leaves a notch. Eaves and ridge follow the height survey
// of 2019. The garden side and its wings are estimates.
const brick = 'gault:#e0cd9b',
  timber = 'matte:#80503a',
  shut = 'matte:#6b3a28',
  zinc = 'metal:#9aa1a5',
  dark = 'metal:#6e757a',
  side = 'render:#efeee8',
  eaves = 9.05,
  ridge = 12.45,
  /** Heights of the first and second floor. */
  floors = [2.95, 5.75]

const casement = (x: number, low: number, w = 0.95, leaves = 1): Light => ({
  x,
  sill: low,
  w,
  h: 1.45,
  leaves,
  rails: [0.68],
  paint: timber,
  ledge: 'stock:#fff0c8',
  deep: 0.09,
})

/** White side walls with a glazed front in grey panels, standing in front of the brick by D metres. */
function tower(k: Kit, x: number, deep: number, foot: number, top: number) {
  const w = towerWide,
    wall = 0.24
  for (const s of [-1, 1])
    block(k, x + s * (w / 2 - wall / 2), (foot + top) / 2, -deep / 2, wall, top - foot, deep, side)
  const [l, r] = [x - w / 2 + wall, x + w / 2 - wall],
    wide = r - l,
    z = -0.12
  // Panels and windows alternate up to the head.
  k.box(x, (2.3 + top) / 2, z - 0.05, wide, top - 2.3, 0.06, dark)
  const parts: [number, number, boolean][] = [
    [2.35, 3.55, false],
    [3.55, 5.2, true],
    [5.2, 6.35, false],
    [6.35, 8, true],
    [8, 9.05, false],
    [9.05, top - 0.1, true],
  ]
  for (const [low, high, glass] of parts) {
    const y = (low + high) / 2,
      h = high - low
    if (glass) {
      k.box(x, y, z - 0.012, wide - 0.1, h - 0.06, 0.02, darkGlass)
      for (let i = 0; i <= 3; i++) k.box(l + 0.04 + (i / 3) * (wide - 0.08), y, z + 0.02, 0.07, h, 0.07, timber)
      for (const t of [0.03, 0.62, h - 0.03]) k.box(x, low + t, z + 0.018, wide, 0.06, 0.06, timber)
    } else {
      const n = 6
      for (let i = 0; i < n; i++)
        k.box(l + ((i + 0.5) * wide) / n, y, z + 0.005, wide / n - 0.03, h - 0.03, 0.05, dark)
    }
    k.box(x, high, z + 0.02, wide, 0.04, 0.08, zinc)
  }
  // Open foot with a planter between the side walls.
  block(k, x, 2.28, -deep / 2, wide, 0.1, deep, side)
  block(k, x, (foot + 0.72) / 2, -0.2, wide, 0.72 - foot, 0.36, brick)
  k.box(x, 0.75, -0.2, wide + 0.02, 0.07, 0.42, 'stock:#fff3cf')
  for (const y of [0.95, 1.08]) k.box(x, y, -0.12, wide, 0.04, 0.04, '#e4e3dc')
  for (const t of [-0.38, 0.38]) k.box(x + t * wide, 0.93, -0.12, 0.04, 0.36, 0.04, '#e4e3dc')
  k.box(x, top + 0.04, -deep / 2 + 0.02, w + 0.1, 0.1, deep + 0.14, zinc)
}

/** Flat zinc dormer behind a tower, running back into the roof. */
function dormer(k: Kit, x: number, front: number, top: number, back: number) {
  const w = 2.1,
    low = 9.2,
    deep = back - front
  k.box(x, (low + top) / 2, -(front + back) / 2, w, top - low, deep, zinc)
  k.box(x, top + 0.03, -(front + back) / 2 + 0.06, w + 0.16, 0.08, deep + 0.2, 'metal:#7f878c')
  k.at(x, 0, -front, 0, () => {
    k.box(0, top - 0.66, 0.012, 1.1, 1, 0.03, darkGlass)
    for (const u of [-0.55, 0, 0.55]) k.box(u, top - 0.66, 0.03, 0.06, 1.06, 0.05, timber)
    for (const y of [top - 0.16, top - 1.17]) k.box(0, y, 0.03, 1.16, 0.06, 0.05, timber)
  })
}

const model: BuildingDetail = {
  id: 'w172029475',
  name: 'Garden Court',
  view: [977.6, -7.4, 988.4, -14.9, 5.6],
  wall: scanOf(brick),
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    if (site.points.length !== 13) return false
    const f = court,
      ring = gardenRing,
      last = ring.length - 1,
      long = f.w - courtStart
    const at = (s: number, d: number): Vec2 => f.map([s, d])
    // Garden side and ends: every wall that is not on the street.
    eachWall(k, site, ring, (w, i, base, ground) => {
      const g = ground(w / 2)
      if (i >= 9 && i < last) return
      const rows = (xs: number[], wide = 1.15, leaves = 2) =>
        xs.flatMap((x) =>
          [g + 0.95, floors[0] + 0.95, floors[1] + 0.95].map((y) => casement(x, y, wide, leaves))
        )
      if (i === last) {
        // Street end of the south gable: narrow windows one above the other.
        const narrow = [g + 1, floors[0] + 0.95, floors[1] + 0.95].map((y) => casement(4.75, y, 0.62))
        walling(k, box(0, base, w, eaves), brick, narrow)
        k.box(w / 2, 2.62, 0.02, w + 0.02, 0.09, 0.07, 'metal:#7f878c')
      } else if (i === 0) walling(k, box(0, base, w, eaves), brick, [...rows([2.1]), ...rows([6.2], 0.62, 1)])
      else if (i === 6 || i === 2) walling(k, box(0, base, w, eaves), brick, [])
      else if (i === 8) walling(k, box(0, base, w, eaves), brick, [])
      else if (i === 1 || i === 5) walling(k, box(0, base, w, eaves), brick, rows([w / 2], 1.6, 2))
      else if (i === 3 || i === 7) {
        const door = (x: number): Light => ({
          x,
          sill: ground(x) + 0.05,
          w: 1,
          h: 2.15,
          fill: (kit, o) => doors(kit, o, { paint: brown, glass: 0.35, cols: 1, rows: 2 }),
        })
        const xs = i === 3 ? [1.6, 5.7] : [1.5, 4.7, 7.9]
        const upper = xs.flatMap((x) => floors.map((y) => casement(x, y + 0.95, 1.4, 2)))
        walling(k, box(0, base, w, eaves), brick, [
          ...upper,
          door(xs[1]),
          casement(xs[0], g + 0.95, 1.4, 2),
          ...(xs[2] ? [casement(xs[2], g + 0.95, 1.4, 2)] : []),
        ])
      } else walling(k, box(0, base, w, eaves), brick)
      if (i !== last && i !== 0) gutter(k, w, eaves - 0.06, 0.24, iron, 0.1)
    })
    // The street front in one frame, 26.5 m from Adam & Eve Court to the south corner.
    const base = k.scope === 'building' ? -0.12 : -0.5
    along(k, at(courtStart, courtSet), at(f.w, courtSet), () => {
      const T = (s: number) => s - courtStart
      const [n1, n2] = [T(towers[0]), T(towers[1])],
        pair = [T(bay.l), T(bay.r)]
      const up = (x: number, w = 0.95) => floors.map((y) => casement(x, y + 0.9, w, w > 1.2 ? 2 : 1))
      // Brick from the first floor up, over the full width.
      const lights = [
        ...up(1.5),
        ...up(3.5),
        ...up(n1 + towerWide + 1),
        ...up(pair[0] + 1.35, 1.35),
        ...up(pair[1] - 0.75, 0.62),
        ...up(long - 1.35, 0.7),
      ]
      walling(k, box(0, 2.62, long, eaves), brick, lights)
      for (const o of lights.slice(6, 8))
        for (const s of [-1, 1]) {
          k.box(o.x + s * (o.w / 2 + 0.2), o.sill + o.h / 2, 0.03, 0.36, o.h, 0.05, shut)
          for (let i = 0; i < 9; i++)
            k.box(
              o.x + s * (o.w / 2 + 0.2),
              o.sill + 0.12 + i * 0.15,
              0.06,
              0.28,
              0.1,
              0.012,
              'matte:#7a452f',
              0.5
            )
        }
      // Black glazed stair between the two northern towers.
      const x = n2 - 1.5
      k.box(x, 5.9, 0.2, 2, 6.3, 0.4, 'metal:#3a3e41')
      for (const y of [3.9, 5.6, 7.3]) {
        k.box(x, y, 0.405, 1.7, 1.45, 0.02, darkGlass)
        for (const u of [-0.85, 0, 0.85]) k.box(x + u, y, 0.42, 0.06, 1.5, 0.05, timber)
      }
      // Street level: doors behind the planters, and the open bay for cars.
      const flat = (l: number, r: number) => {
        const door: Light = {
          x: (l + r) / 2 + 0.3,
          sill: 0.04,
          w: 0.98,
          h: 2.1,
          fill: (kit, o) => doors(kit, o, { paint: timber, glass: 0.4, cols: 1, rows: 2 }),
        }
        walling(k, box(l, base, r, 2.62), brick, r - l > 1.6 ? [door] : [])
        // Low brick planter out to the pavement, with a rail.
        const z = courtSet
        block(k, (l + r) / 2, (base + 0.72) / 2, z - 0.16, r - l, 0.72 - base, 0.3, brick)
        k.box((l + r) / 2, 0.75, z - 0.16, r - l, 0.07, 0.36, 'stock:#fff3cf')
        for (const y of [0.95, 1.08]) k.box((l + r) / 2, y, z - 0.14, r - l - 0.2, 0.04, 0.04, '#e4e3dc')
        for (const s of [-1, 1])
          k.box((l + r) / 2 + s * ((r - l) / 2 - 0.12), 0.93, z - 0.14, 0.04, 0.36, 0.04, '#e4e3dc')
      }
      flat(0, n1)
      flat(n1 + towerWide, n2)
      flat(pair[1] + towerWide, long)
      // The same wall at the foot of the towers.
      for (const s of [n1, n2, pair[1]]) walling(k, box(s, base, s + towerWide, 2.62), brick)
      // White balcony box beside the last tower, and a canopy over the middle doors.
      const e = pair[1] + towerWide
      block(k, e + 0.95, 2.95, courtSet / 2, 1.9, 1.05, courtSet, side)
      for (let i = 0; i < 7; i++) k.box(e + 0.14 + i * 0.27, 2.95, courtSet + 0.012, 0.24, 1, 0.03, dark)
      k.cyl(e + 1.7, 1.2, courtSet - 0.14, 0.05, 0.05, 2.5, '#d8d7d0', 8)
      block(k, (n1 + towerWide + n2) / 2 - 0.6, 2.6, courtSet / 2, 2, 0.35, courtSet + 0.1, side)
      const [p, q] = pair,
        deep = 4.2
      // The bay: dark soffit, brick returns and a boarded back.
      k.box((p + q) / 2, 2.63, -deep / 2 + 0.1, q - p, 0.08, deep, '#cfcbbd')
      k.box((p + q) / 2, 0.02, -deep / 2 + 0.1, q - p, 0.04, deep, 'asphalt:#a8a29a')
      block(k, (p + q) / 2, 1.3, -deep, q - p, 2.7, 0.1, brick)
      for (const u of [p, q]) block(k, u, 1.3, -deep / 2, 0.12, 2.7, deep, brick)
      k.box((p + q) / 2 - 1.1, 1.08, -deep + 0.08, 0.95, 2.1, 0.06, timber)
      for (const u of [n1 - 0.12, pair[0] + 0.14, pair[1] - 0.14, n2 - 0.14])
        downpipe(k, u, 2.7, eaves - 0.15, iron, 0.09)
      // Deep eaves between the towers.
      for (const [l, r] of [
        [0, n1],
        [n1 + towerWide, n2],
        [p, q],
        [q + towerWide, long + 0.35],
      ])
        k.at(l, 0, 0, 0, () => {
          k.box((r - l) / 2, eaves - 0.09, 0.28, r - l, 0.06, 0.56, 'matte:#7a4c38')
          k.box((r - l) / 2, eaves - 0.04, 0.6, r - l, 0.13, 0.12, iron)
        })
    })
    along(k, at(courtStart, 0), at(f.w, 0), () => {
      for (const s of towers) tower(k, s - courtStart + towerWide / 2, courtSet + 0.5, base, 10.55)
      for (const s of towers) {
        dormer(k, s - courtStart + towerWide / 2 - 0.2, 1.75, 11.75, 5.2)
        dormer(k, s - courtStart + towerWide / 2 + 1.9, 2.75, 12.1, 5.4)
      }
    })
    // Main roof: a ridge along the street, a gable to the south and a gable against the neighbour.
    const front = courtSet - 0.6,
      top = 6.25,
      fall = (ridge - eaves) / (top - courtSet),
      out = eaves - 0.6 * fall,
      rear = 11.5
    const [l, r] = [courtStart, f.w + 0.25]
    slopes(
      k,
      f,
      [
        [
          [l, front, out],
          [r, front, out],
          [r, top, ridge],
          [l, top, ridge],
        ],
        [
          [r, rear + 0.3, eaves - 0.18],
          [l, rear + 0.3, eaves - 0.18],
          [l, top, ridge],
          [r, top, ridge],
        ],
      ],
      slate
    )
    crest(k, f, [l, top, ridge + 0.02], [r, top, ridge + 0.02])
    for (const [s, light] of [
      [f.w, true],
      [courtStart, false],
    ] as const)
      along(k, at(s, courtSet), at(s, rear), (w) => {
        const tri: Vec2[] = [
          [0, eaves - 0.02],
          [w, eaves - 0.02],
          [top - courtSet, ridge - 0.05],
        ]
        k.at(0, 0, 0, 0, () => {
          if (light)
            k.at(w, 0, 0, Math.PI, () =>
              walling(k, tri.map(([x, y]): Vec2 => [w - x, y]).reverse(), brick, [
                casement(w - (top - courtSet) + 0.4, 9.75, 0.62),
              ])
            )
          else walling(k, tri, brick)
        })
      })
    // Two lower wings towards the garden, their ridges across the main one.
    for (const [a, b, back] of [
      [0.06, 5.17, 15.46],
      [12.66, 17.24, 14.72],
    ]) {
      const mid = (a + b) / 2,
        high = 11.3,
        // Where the wing ridge runs into the main slope.
        meet = rear - ((high - eaves) * (rear - top)) / (ridge - eaves)
      slopes(
        k,
        f,
        [
          [
            [a - 0.25, back + 0.25, eaves - 0.2],
            [a - 0.25, rear, eaves - 0.2],
            [mid, meet, high],
            [mid, back + 0.25, high],
          ],
          [
            [b + 0.25, rear, eaves - 0.2],
            [b + 0.25, back + 0.25, eaves - 0.2],
            [mid, back + 0.25, high],
            [mid, meet, high],
          ],
        ],
        slate
      )
      along(k, at(a, back), at(b, back), (w) =>
        walling(
          k,
          [
            [0, eaves - 0.02],
            [w, eaves - 0.02],
            [w / 2, high - 0.05],
          ],
          brick
        )
      )
    }
    return true
  },
}
export default model
