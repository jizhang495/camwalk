import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { plate } from './magdaleneRiver'
import { stack } from './parkerParts'
import { downpipe } from './quaysideParts'
import {
  black,
  box,
  crest,
  darkGlass,
  doors,
  eachWall,
  gabled,
  glaze,
  gutter,
  scanOf,
  slopes,
  tinted,
  walling,
  type Light,
} from './tramYardParts'
import { along } from './wallFrame'
import { cottage, cottageRail, houseDoor, malting, yard, type Box } from './warkworthPlan'

// 43 Warkworth Street and the two houses of the Old Maltings beside it.
//
// No. 43, a white cottage with green joinery and a blank brick gable with two tie plates:
// https://www.geograph.org.uk/photo/6248570 (27 August 2019), the front to Mud Lane
// https://www.geograph.org.uk/photo/6867734 (14 June 2021), the gable, lamp and garden wall
// Its rear is an estimate.
//
// The corner house, built between 2011 and 2013: buff brick with a gable and two bronze boxes that
// stand out over a brick base and an open porch.
// https://www.geograph.org.uk/photo/7129537 (27 March 2022), from Prospect Row
// https://www.geograph.org.uk/photo/3820956 (21 October 2013), along Warkworth Street
// The house behind it is known from the 2022 height survey only. Its walls and windows are estimates.
const white = 'paintedStock:#eeece4',
  gable = 'gault:#b9ab8c',
  green = 'enamel:#1f4a3a',
  tile = 'slates:#77706a',
  chalk = '#efede6'
const cottageEaves = 4.8

export function warkworthCottage(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  const { f, front, back } = cottage,
    w = f.w
  const ring = ([[0, front], [w, front], [w, back], [0, back]] as Vec2[]).map((p) => f.map(p))
  const sash = (x: number, sill: number, wide: number, h: number): Light => ({
    x,
    sill,
    w: wide,
    h,
    cols: 3,
    rows: 4,
    rails: [0.5],
    paint: chalk,
    deep: 0.12,
    rim: 0.055,
    ledge: false,
    fill: (kit, o) => {
      glaze(kit, o)
      // Dark green lining round the white sash.
      for (const s of [-1, 1]) kit.box(o.x + s * (o.w / 2 - 0.025), o.sill + o.h / 2, -0.04, 0.05, o.h, 0.1, green)
      kit.box(o.x, o.sill + o.h - 0.025, -0.04, o.w, 0.05, 0.1, green)
      kit.box(o.x, o.sill - 0.03, 0.03, o.w + 0.16, 0.07, 0.17, green)
    },
  })
  eachWall(k, site, ring, (size, i, base, ground) => {
    if (i === 0) {
      const foot = ground(5.05) + 0.12
      walling(k, box(0, base, size, cottageEaves), white, [
        sash(1.65, 2.95, 1, 1.35),
        sash(4.35, 2.95, 1, 1.35),
        sash(3.2, 0.95, 1.05, 1.35),
        {
          x: 5.02,
          sill: foot,
          w: 0.86,
          h: 2.02,
          deep: 0.14,
          fill: (kit, o) => doors(kit, o, { paint: green, glass: 0.98, cols: 1, rows: 1 }),
        },
      ])
      k.box(5.02, foot - 0.07, 0.12, 1.05, 0.14, 0.34, 'stone:#b8ae9c')
      // Shutters, flower boxes and the green pipe at the corner.
      for (const s of [-1, 1]) {
        k.box(3.2 + s * 0.79, 1.62, 0.03, 0.5, 1.46, 0.05, green)
        for (const y of [1.28, 1.96]) k.box(3.2 + s * 0.79, y, 0.06, 0.36, 0.52, 0.012, '#285a48')
      }
      for (const [x, bloom] of [
        [1.65, '#7d9a55'],
        [4.35, '#b5483a'],
      ] as [number, string][]) {
        k.box(x, 2.83, 0.16, 1.12, 0.2, 0.2, green)
        for (let j = 0; j < 7; j++)
          k.ball(x + (j - 3) * 0.15, 2.98 + 0.03 * (j % 2), 0.17, 0.1, 0.1, 0.1, j % 3 ? 'foliage:#5a7d42' : 'enamel:' + bloom)
      }
      k.box(3.05, 4.2, 0.05, 0.2, 0.26, 0.1, '#e9e8e2')
      gutter(k, size, cottageEaves - 0.12, 0.2, black, 0.05)
      downpipe(k, size - 0.09, ground(size - 0.1), cottageEaves - 0.15, green)
      return
    }
    const plain = (x: number, sill: number): Light => ({ x, sill, w: 0.95, h: 1.2, cols: 2, rows: 2, paint: chalk })
    walling(
      k,
      box(0, base, size, cottageEaves),
      i === 2 ? white : gable,
      i === 2 ? [plain(1.5, 3), plain(4.2, 3), plain(1.6, 0.95)] : []
    )
    if (i === 2) gutter(k, size, cottageEaves - 0.12, 0.2, black, 0.05)
    // Round plates of the ties through the gable.
    if (i === 1)
      for (const x of [2.25, 4.1]) {
        k.cyl(x, 3.05, 0.02, 0.17, 0.17, 0.05, 'metal:#5e6c72', 14, Math.PI / 2)
        k.cyl(x, 3.05, 0.05, 0.05, 0.05, 0.05, 'metal:#3f484c', 8, Math.PI / 2)
      }
  })
  gabled(k, f, [0, front, w, back], 's', cottageEaves, 6.6, { roof: tile, brick: gable, verge: 'matte:#2d2a28', over: 0.12 })
  const mid = (front + back) / 2
  crest(k, f, [-0.1, mid, 6.62], [w + 0.1, mid, 6.62], 'matte:#6f6058', 0.09)
  const [x, z] = f.map([0.42, mid - 0.35])
  k.at(x, 0, z, yawOf(f.map([0, 0]), f.map([1, 0])), () =>
    stack(k, [0, 0], [0.62, 1.2], 5.2, 7.75, scanOf('gault:#8f836c'), ['matte:#b5573d', 'matte:#b5573d', 'matte:#d6c08e', 'matte:#b5573d'], 0.5)
  )
  // Pointed green railings with a gate-wide gap before the door.
  const level = foundationLevel(site)
  for (let i = 1; i < cottageRail.length; i++) {
    const [a, b] = [f.map(cottageRail[i - 1]), f.map(cottageRail[i])]
    const foot = k.scope === 'building' ? 0 : walkHeight((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) - level
    along(k, a, b, (size) => rails(k, size, foot, 1.02, green))
  }
  return true
}

/** Upright bars between two rails, from the left end of a wall frame. */
export function rails(k: Kit, w: number, foot: number, high: number, tint: string, step = 0.13, point = true) {
  for (const y of [0.12, high - 0.16]) k.box(w / 2, foot + y, 0, w, 0.03, 0.03, tint)
  const n = Math.max(1, Math.round(w / step))
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * w,
      post = i === 0 || i === n
    k.box(x, foot + high / 2 - 0.05, 0, post ? 0.045 : 0.017, high + 0.1, post ? 0.045 : 0.017, tint)
    if (point) k.cyl(x, foot + high + 0.04, 0, 0.002, 0.022, 0.09, tint, 4)
  }
}

const brick = 'gault:#cdb28f',
  slate = 'slates:#6b6e72',
  bronze = 'matte:#4b3a35',
  seam = 'matte:#3d2f2b',
  grey = 'enamel:#8d9496',
  post = 'metal:#5b6b7c'
const eaves = 5.5,
  ridge = 7.7
/** Boxes: underside of the bronze, lower edge of their roofs and ridge. */
const low = malting.floor,
  dip = 5.55,
  peak = 6.95

const casement = (x: number, sill: number, w: number, h: number): Light => ({
  x,
  sill,
  w,
  h,
  leaves: w > 1.1 ? 2 : 1,
  rails: h > 1.5 ? [0.42] : [],
  paint: '#a4aaa9',
  deep: 0.1,
  rim: 0.06,
  ledge: 'stone:#cfc7b6',
  head: brick,
})

/** Walls of a box from the ground or a given height, each with its own openings. */
function walls(
  k: Kit,
  [l, n, r, f]: Box,
  from: number,
  to: number,
  tint: string,
  lights: Partial<Record<0 | 1 | 2 | 3, Light[]>> = {},
  skip: number[] = []
) {
  const ring: Vec2[] = [
    [l, n],
    [r, n],
    [r, f],
    [l, f],
  ]
  ring.forEach((p, i) => {
    if (skip.includes(i)) return
    along(k, yard.map(p), yard.map(ring[(i + 1) % 4]), (w) =>
      walling(k, box(0, from, w, to), tint, lights[i as 0 | 1 | 2 | 3])
    )
  })
}

/** Bronze front with its own gable: standing seams or level boards. */
function bronzeBox(k: Kit, [l, n, r, f]: Box, level: boolean) {
  const w = r - l
  const top = (x: number) => dip + (peak - dip) * (1 - Math.abs((2 * x) / w - 1))
  const light: Light = level
    ? { x: 2.1, sill: 4.42, w: 2.5, h: 0.62, leaves: 3, paint: '#8e9697', deep: 0.05, rim: 0.05, ledge: false }
    : { x: w - 0.56, sill: 3.55, w: 1.08, h: 1.62, paint: '#8e9697', deep: 0.03, rim: 0.06, ledge: false }
  along(k, yard.map([l, n]), yard.map([r, n]), () => {
    walling(
      k,
      [
        [0, low],
        [w, low],
        [w, dip],
        [w / 2, peak],
        [0, dip],
      ],
      bronze,
      [light]
    )
    const clear = (x: number, y: number) => Math.abs(x - light.x) > light.w / 2 + 0.03 || y < light.sill || y > light.sill + light.h
    if (level)
      for (let y = low + 0.3; y < peak - 0.15; y += 0.3) {
        const inset = y > dip ? ((y - dip) / (peak - dip)) * (w / 2) : 0
        const parts = clear(light.x, y)
          ? [[inset, w - inset]]
          : [
              [inset, light.x - light.w / 2 - 0.04],
              [light.x + light.w / 2 + 0.04, w - inset],
            ]
        for (const [a, b] of parts) if (b > a) k.box((a + b) / 2, y, 0.008, b - a, 0.028, 0.03, seam)
      }
    else
      for (let x = 0.32; x < w - 0.05; x += 0.4) {
        const parts = clear(x, light.sill + 0.5)
          ? [[low, top(x)]]
          : [
              [low, light.sill - 0.04],
              [light.sill + light.h + 0.04, top(x)],
            ]
        for (const [a, b] of parts) k.box(x, (a + b) / 2, 0.02, 0.026, b - a - 0.02, 0.045, seam)
      }
    // Verge boards along the gable, and the pale edge of the floor.
    const slant = Math.atan2(peak - dip, w / 2),
      long = Math.hypot(peak - dip, w / 2)
    for (const s of [-1, 1])
      k.box(w / 2 + (s * w) / 4, (dip + peak) / 2 + 0.02, 0.03, long + 0.04, 0.11, 0.08, seam, 0, 0, -s * slant)
    k.box(w / 2, low - 0.03, -0.02, w, 0.07, 0.12, '#cfccc2')
  })
  // Roof with its slates, back to the brick house.
  const mid = (l + r) / 2
  slopes(
    k,
    yard,
    [
      [[l, f, dip], [l, n - 0.04, dip], [mid, n - 0.04, peak], [mid, f, peak]],
      [[r, n - 0.04, dip], [r, f, dip], [mid, f, peak], [mid, n - 0.04, peak]],
    ],
    slate
  )
}

function maltingCorner(k: Kit, site: Feature) {
  const { house, first, second, gate } = malting,
    [l, n, r, f] = house
  const datum = foundationLevel(site)
  const ground = (p: Vec2) => (k.scope === 'building' ? 0 : walkHeight(...yard.map(p)) - datum)
  const base = Math.min(ground([r, n]), ground([first[0], first[1]]), ground([r, f])) - 0.25,
    g = ground([r + 0.4, 14])
  // The height survey and the drawing are measured from the ground at the corner.
  k.at(0, g, 0, 0, () => {
    const foot = base - g
    walls(k, house, foot, eaves, brick, {
      0: [casement(4.05, 3.15, 0.8, 1.55), casement(4.05, 0.62, 0.8, 1.1)],
      1: [
        casement(1.5, 3.1, 1, 1.65),
        casement(5.1, 3.1, 0.8, 1.65),
        casement(7.7, 3.1, 0.95, 1.65),
        casement(1.5, 0.45, 0.95, 1.7),
        casement(7.6, 0.45, 0.85, 1.7),
        {
          x: houseDoor - n,
          sill: 0.1,
          w: 0.98,
          h: 2.1,
          deep: 0.14,
          fill: (kit, o) => doors(kit, o, { paint: 'enamel:#e6e5df', glass: 0.55, cols: 1, rows: 2 }),
        },
      ],
      2: [],
      3: [casement(2, 3.1, 1.1, 1.3), casement(5.6, 3.1, 0.9, 1.3), casement(2.4, 0.5, 1.6, 1.7)],
    })
    k.at(0, 0, 0, 0, () =>
      gabled(k, yard, house, 'd', eaves, ridge, { roof: slate, brick, verge: 'matte:#4a4c4e', over: 0.07 })
    )
    crest(k, yard, [(l + r) / 2, n, ridge + 0.02], [(l + r) / 2, f, ridge + 0.02])
    const yaw = yawOf(yard.map([0, 0]), yard.map([1, 0]))
    for (const [d, y] of [
      [n + 0.42, 8.95],
      [f - 0.5, 8.8],
    ]) {
      const [x, z] = yard.map([(l + r) / 2, d])
      k.at(x, 0, z, yaw, () =>
        stack(k, [0, 0], [1.25, 0.62], ridge - 1, y, scanOf('gault:#b3a083'), ['matte:#c4653f', 'matte:#c4653f'], 0.32)
      )
    }
    along(k, yard.map([r, n]), yard.map([r, f]), (w) => {
      gutter(k, w, eaves - 0.08, 0.14, 'metal:#4a4c4e', 0.02)
      downpipe(k, 0.12, g - g, eaves - 0.1, 'metal:#6e7476')
    })

    // Brick base under the first box, with a pale coping, and a slit of shade under the bronze.
    const [bl, bn, br, bf] = first
    walls(k, [bl, bn, br, n], foot, low - 0.42, brick, {}, [2])
    for (const [a, b] of [
      [[bl, bn], [br, bn]],
      [[br, bn], [br, n]],
      [[bl, n], [bl, bn]],
    ] as [Vec2, Vec2][])
      along(k, yard.map(a), yard.map(b), (w) => {
        k.box(w / 2, low - 0.38, -0.1, w + 0.08, 0.09, 0.3, 'stone:#d3cbb9')
        k.box(w / 2, low - 0.19, -0.36, w, 0.34, 0.06, 'matte:#23211f')
        for (const x of [0.5, w - 0.5]) k.box(x, low - 0.19, -0.2, 0.16, 0.34, 0.16, post)
      })
    bronzeBox(k, first, false)
    bronzeBox(k, second, true)
    // North side of the first box with the other half of the corner window, and the south side.
    along(k, yard.map([br, bn]), yard.map([br, bf]), (w) => {
      walling(k, box(0, low, w, dip), bronze, [
        { x: 0.56, sill: 3.55, w: 1.08, h: 1.62, paint: '#8e9697', deep: 0.03, rim: 0.06, ledge: false },
      ])
      for (let x = 1.3; x < n - bn; x += 0.4) k.box(x, (low + dip) / 2, 0.02, 0.026, dip - low, 0.045, seam)
      gutter(k, n - bn, dip - 0.03, 0.12, 'metal:#4a4c4e', 0.02)
    })
    const [sl, sn, sr, sf] = second
    along(k, yard.map([sl, sf]), yard.map([sl, sn]), (w) => {
      walling(k, box(0, low, w, dip), bronze)
      for (let y = low + 0.3; y < dip; y += 0.3) k.box(w / 2, y, 0.008, w, 0.028, 0.03, seam)
      gutter(k, w, dip - 0.03, 0.12, 'metal:#4a4c4e', 0.02)
    })
    // Rear of both boxes where they reach past the brick house.
    along(k, yard.map([first[0] + 0.6, sf]), yard.map([sl, sf]), (w) => {
      const p = (first[0] - sl) / 2
      walling(k, [[0, low], [w, low], [w, dip], [w - p, peak], [w - 2 * p, dip], [0, dip + 0.4]], bronze)
    })
    // Ceiling of the porch, then its rooms with a grey gate, piers and one steel column.
    const lid = (a: Vec2, b: Vec2, y: number, tint: string) => {
      const [p, q, s, t] = [a, [b[0], a[1]] as Vec2, b, [a[0], b[1]] as Vec2].map((c) => yard.map(c))
      tinted(k, tint, (scan) => {
        k.tri([p[0], y, p[1]], [q[0], y, q[1]], [s[0], y, s[1]], scan)
        k.tri([p[0], y, p[1]], [s[0], y, s[1]], [t[0], y, t[1]], scan)
      })
    }
    lid([sl, sn], [sr, sf], low - 0.02, 'matte:#c9c6bc')
    lid([bl, bn], [br, n], low - 0.03, 'matte:#8f8a80')
    walls(k, [sl, gate, sr, sf], foot, low, brick, {
      0: [
        {
          x: 2.2,
          sill: 0.05,
          w: 2.3,
          h: 2.35,
          deep: 0.1,
          fill: (kit, o) => {
            plate(kit, box(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h), [], 'matte:#3a3d3e', -0.12)
            for (let i = 0; i <= 14; i++)
              kit.box(o.x + (i / 14 - 0.5) * (o.w - 0.06), o.sill + o.h / 2, -0.05, 0.035, o.h, 0.04, grey)
            for (const y of [0.12, 1.2, 2.25]) kit.box(o.x, o.sill + y, -0.045, o.w, 0.07, 0.05, grey)
          },
        },
      ],
    })
    const at = (p: Vec2, paint: () => void) => {
      const [x, z] = yard.map(p)
      k.at(x, 0, z, yaw, paint)
    }
    at([14.5, 6.35], () => k.cyl(0, low / 2 - 0.1, 0, 0.09, 0.09, low + 0.2, post, 12))
    at([15.9, 7.4], () => k.cyl(0, low / 2 - 0.1, 0, 0.09, 0.09, low + 0.2, post, 12))
  })
}

/** House behind the corner, from the survey: a high south front and a long slope to the north. */
function maltingInner(k: Kit) {
  const [l, n, r, f] = malting.inner,
    south = 6.9,
    top = 8.7,
    at = 5.4,
    north = 3.9
  const profile = (from: number, to: number): Vec2[] => [
    [0, from],
    [r - l, from],
    [r - l, to === 1 ? north : south],
    [to === 1 ? at - l : r - at, top],
    [0, to === 1 ? south : north],
  ]
  // East and west gables follow both slopes.
  along(k, yard.map([l, n]), yard.map([r, n]), () =>
    walling(k, profile(-0.3, 1), brick, [
      casement(2.3, 3.2, 1.1, 1.4),
      casement(5.6, 3.2, 1.1, 1.2),
      casement(2.4, 0.6, 1.6, 1.8),
      casement(3.1, 6, 0.8, 1.2),
    ])
  )
  along(k, yard.map([r, f]), yard.map([l, f]), () =>
    walling(k, profile(-0.3, -1), brick, [casement(7.6, 3.2, 1.1, 1.4), casement(7.4, 0.6, 1.4, 1.5)])
  )
  along(k, yard.map([l, f]), yard.map([l, n]), (w) => {
    walling(
      k,
      box(0, -0.3, w, south),
      brick,
      [1.7, 5.4, 9.1].flatMap((x) => [casement(x, 0.4, 1.6, 2), casement(x, 3.1, 1.2, 1.5), casement(x, 5.3, 1.2, 1.1)])
    )
    gutter(k, w, south - 0.12, 0.2, 'metal:#4a4c4e', 0.05)
  })
  along(k, yard.map([r, n]), yard.map([r, f]), (w) => {
    walling(k, box(0, -0.3, w, north), brick, [casement(2, 0.9, 1.1, 1.3), casement(8.6, 0.9, 1.1, 1.3)])
    gutter(k, w, north - 0.12, 0.2, 'metal:#4a4c4e', 0.05)
  })
  const fallS = (top - south) / (at - l),
    fallN = (top - north) / (r - at),
    o = 0.15
  slopes(
    k,
    yard,
    [
      [[l - o, f + o, south - o * fallS], [l - o, n - o, south - o * fallS], [at, n - o, top], [at, f + o, top]],
      [[r + o, n - o, north - o * fallN], [r + o, f + o, north - o * fallN], [at, f + o, top], [at, n - o, top]],
    ],
    slate
  )
  crest(k, yard, [at, n - o, top + 0.02], [at, f + o, top + 0.02])
  for (const d of [20.5, 25]) {
    const s = 8.2,
      y = top - (s - at) * fallN + 0.05,
      [x, z] = yard.map([s, d])
    k.at(x, y, z, yawOf(yard.map([0, 0]), yard.map([0, 1])), () =>
      k.box(0, 0, 0, 1.1, 0.08, 1.2, darkGlass, -Math.atan(fallN))
    )
  }
}

export function oldMaltings(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  maltingInner(k)
  maltingCorner(k, site)
  return true
}
