import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { sashWindow } from './sashWindow'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { axes, mainId } from '../regional/quaysidePlan'
import {
  black,
  cantedBay,
  cornerLantern,
  downpipe,
  glassFront,
  hippedDormer,
  lead,
  leadDark,
  leadHopper,
  leaf,
  outline,
  pierced,
  red,
  slate,
  smallPanes,
  tile,
  troughWindow,
  york,
  type Hole,
} from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Quayside, built for Magdalene College and dated 1989 on its own plaque.
// One outline holds three fronts on the quay: an orange-red corner towards the
// plaza, a darker red gabled front, and a white one with small-paned windows
// that turns the corner to Bridge Street.
// https://www.geograph.org.uk/photo/6024715 (12 January 2019)
// https://www.geograph.org.uk/photo/744001 (22 March 2008)
// https://www.geograph.org.uk/photo/4357770 (10 January 2015)
// https://www.geograph.org.uk/photo/5224718 (18 June 2016)
// https://www.geograph.org.uk/photo/3109070 (26 August 2012)
// Roofs follow the 2022 lidar surface. The breaks between the three fronts,
// the number of windows towards the plaza and all rear walls are estimates.
const dark = 'brick:#ab7a70',
  render = 'matte:#efece4',
  cream = 'matte:#d3bd98',
  board = 'enamel:#25282a',
  tileTop = 'slate:#a48b78'
/** Breaks between the fronts on the quay, in metres from the plaza corner. */
const breaks = [6.5, 15.5]
const eaves = 11,
  rise = 0.765,
  mitre = 0.569,
  top = eaves + 6.8 * rise,
  curb = top + 0.55
/** Paved ground between this block and the arch house, in map metres. */
const yardGround: Vec2[][] = [
  [
    [-24.3, -634.2],
    [-21.7, -636.4],
    [-19.7, -653.3],
    [-32, -642.9],
  ],
  [
    [-21.7, -636.4],
    [-19.2, -632.9],
    [-3.4, -639.5],
    [0.3, -648],
    [-19.7, -653.3],
  ],
]
const foot = (k: Kit) => (k.scope === 'building' ? -0.12 : -0.75)
const at = (s: number, h: number, d: number): Point => [s, h, -d]
const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]

/** The orange-red corner: an arched window under a stepped parapet. */
function pavilion(k: Kit, base: number) {
  const w = breaks[0]
  const shop: Hole = { x: 2.45, sill: -0.33, w: 3.5, h: 3.75 }
  const low = 3.6
  pierced(k, rect(0, base, w, low), [shop], red, 0.34)
  k.at(0, 0, 0, 0, () => glassFront(k, { l: 0.7, r: 4.2, top: 3.42, foot: -0.33, bays: 3, door: 0 }))
  const holes: Hole[] = [
    { x: 1.45, sill: 4.25, w: 1.35, h: 2.5 },
    { x: 3.45, sill: 4.25, w: 1.35, h: 2.5 },
    { x: 2.5, sill: 7.55, w: 2.1, h: 2.75, arch: 0.42 },
    { x: 5.65, sill: 4.25, w: 0.85, h: 2.5 },
    { x: 5.65, sill: 7.6, w: 0.85, h: 2.5 },
  ]
  pierced(
    k,
    [
      [0, low],
      [w, low],
      [w, 11.55],
      [3.95, 11.55],
      [3.95, 11.95],
      [1.05, 11.95],
      [1.05, 11.45],
      [0.45, 11.45],
      [0.45, 11.05],
      [0, 11.05],
    ],
    holes,
    red
  )
  troughWindow(k, holes[0])
  troughWindow(k, holes[1])
  troughWindow(k, holes[2], 3)
  troughWindow(k, holes[3], 1)
  troughWindow(k, holes[4], 1)
  // A second ring of brick over the arch, and its keystone.
  plate(k, arc(2.5, 9.88, 1.28, 0.52, 0.2), [], 'brick:#dba994', 0.03)
  k.box(2.5, 10.62, 0.03, 0.34, 0.36, 0.08, york)
  k.box(2.5, 7.5, 0.05, 2.5, 0.09, 0.16, leadDark)
  k.box(2.45, 5.05, 0.02, 0.5, 0.2, 0.03, 'portland:#e9e4d6')
  for (const [l, r, y] of [
    [0, 0.5, 11.05],
    [0.4, 1.1, 11.45],
    [1, 4, 11.95],
    [3.9, w, 11.55],
  ])
    k.box((l + r) / 2, y + 0.03, -0.12, r - l, 0.07, 0.42, lead)
  leadHopper(k, 0.12, base, 10.85, 0.9)
  leadHopper(k, 4.72, base, 10.95)
  hippedDormer(k, 2.5, 11.5, -0.75, 2.2, 1.75, 3, { rise: 0.95 })
}

/** A segmental ring over an opening, from its springing line. */
function arc(x: number, y: number, half: number, up: number, thick: number): Vec2[] {
  const curve = (h: number, r: number, base: number) => {
    const R = (h * h + r * r) / (2 * r),
      a = Math.asin(h / R)
    return Array.from({ length: 11 }, (_, i): Vec2 => {
      const t = a - (2 * a * i) / 10
      return [x + R * Math.sin(t), base + r - R + R * Math.cos(t)]
    })
  }
  return [...curve(half + thick, up + thick, y), ...curve(half, up, y).reverse()]
}

/** The dark red front with stone dressings and two gablets. */
function gabled(k: Kit, base: number) {
  const w = breaks[1] - breaks[0],
    cols = [2.45, 6.45],
    low = 4.1
  const door: Hole = { x: cols[1], sill: -0.32, w: 2.3, h: 3.72 },
    window: Hole = { x: cols[0], sill: 0.45, w: 2, h: 2.95 }
  pierced(k, rect(0, base, w, low), [door, window], dark, 0.24)
  k.at(0, 0, 0.1, 0, () =>
    glassFront(k, { l: door.x - 1.15, r: door.x + 1.15, top: 3.4, foot: -0.32, bays: 2 })
  )
  for (const s of [-1, 1]) sashWindow(k, window.x + s * 0.5, 1.92, -0.2, 0.96, 2.9, 2)
  const first = cols.map((x): Hole => ({ x, sill: 4.6, w: 2.05, h: 2.4 })),
    second = cols.map((x): Hole => ({ x, sill: 8.2, w: 2, h: 2.2, arch: 0.14 })),
    third = cols.map((x): Hole => ({ x, sill: 11.45, w: 0.84, h: 1.6, arch: 0.16 }))
  const crest: Vec2[] = []
  for (const x of cols.slice().reverse())
    crest.push([x + 0.92, 12.75], [x + 0.92, 13.15], [x, 14.75], [x - 0.92, 13.15], [x - 0.92, 12.75])
  pierced(
    k,
    [[0, low], [w, low], [w, 12.75], ...crest, [0, 12.75]],
    [...first, ...second, ...third],
    dark,
    0.14
  )
  for (const x of cols) {
    // First floor: tall paired sashes under a carved segmental head.
    for (const s of [-1, 1]) sashWindow(k, x + s * 0.515, 5.8, -0.13, 1, 2.36, 2)
    k.box(x, 4.53, 0.05, 2.4, 0.13, 0.2, york)
    plate(k, arc(x, 7.12, 1.22, 0.42, 0.2), [], york, 0.09)
    plate(k, arc(x, 7.12, 1.02, 0.28, 0.12), [], 'stone:#c9b27c', 0.05)
    k.box(x, 7.06, 0.07, 2.86, 0.12, 0.16, york)
    k.box(x, 7.62, 0.1, 0.3, 0.46, 0.14, york)
    for (const s of [-1, 1]) k.box(x + s * 1.3, 6.95, 0.06, 0.2, 0.26, 0.14, york)
    // Second floor: pairs with a dark mullion under a gauged stone arch.
    for (const s of [-1, 1]) sashWindow(k, x + s * 0.51, 9.22, -0.13, 0.9, 2.04, 2)
    k.box(x, 9.22, -0.08, 0.12, 2.04, 0.1, black)
    plate(
      k,
      [
        [x - 1, 10.26],
        [x - 0.5, 10.36],
        [x, 10.4],
        [x + 0.5, 10.36],
        [x + 1, 10.26],
        [x + 1.22, 10.62],
        [x, 10.78],
        [x - 1.22, 10.62],
      ],
      [],
      york,
      0.05
    )
    k.box(x, 8.14, 0.05, 2.3, 0.11, 0.18, 'stone:#a58d72')
    // Top floor: one sash in the foot of each gablet.
    sashWindow(k, x, 12.17, -0.13, 0.82, 1.42, 2)
    k.box(x, 11.39, 0.05, 1.05, 0.1, 0.16, 'stone:#a58d72')
    plate(
      k,
      [
        [x - 0.42, 12.9],
        [x, 13.06],
        [x + 0.42, 12.9],
        [x + 0.56, 13.18],
        [x + 0.3, 13.44],
        [x - 0.3, 13.44],
        [x - 0.56, 13.18],
      ],
      [],
      york,
      0.04
    )
    for (const s of [-1, 1]) {
      strip(k, [x + s * 0.98, 13.15, -0.12], [x, 14.86, -0.12], 0.13, 0.42, 'stone:#b39c78')
      k.box(x + s * 1, 13, 0.02, 0.3, 0.42, 0.42, york)
      // A little tiled roof behind each gablet.
      pitch(
        k,
        [at(x, 14.7, 0.2), at(x, 14.7, 4.7), at(x + s * 0.92, 13.1, 2.7), at(x + s * 0.92, 13.1, 0.2)],
        tile
      )
    }
    k.box(x, 14.92, -0.12, 0.2, 0.24, 0.3, york)
  }
  // Stone bands, the ledge under the top floor and the parapet.
  for (const [y, h, out] of [
    [3.72, 0.24, 0.05],
    [6.3, 0.14, 0.035],
    [10.32, 0.16, 0.035],
  ])
    for (const [l, r] of [
      [0, cols[0] - 1.22],
      [cols[0] + 1.22, cols[1] - 1.22],
      [cols[1] + 1.22, w],
    ])
      k.box((l + r) / 2, y, 0, r - l, h, out * 2, york)
  for (const x of cols)
    plate(
      k,
      [
        [x - 1.15, 3.42],
        [x + 1.15, 3.42],
        [x + 1.45, 3.9],
        [x - 1.45, 3.9],
      ],
      [],
      york,
      0.05
    )
  k.box(w / 2, 10.93, 0.07, w, 0.16, 0.3, 'stone:#9c7f69')
  k.box(w / 2, 10.82, 0.03, w, 0.1, 0.16, dark)
  for (const [l, r] of [
    [0, cols[0] - 0.95],
    [cols[0] + 0.95, cols[1] - 0.95],
    [cols[1] + 0.95, w],
  ]) {
    k.box((l + r) / 2, 12.72, 0.05, r - l, 0.18, 0.34, york)
    k.box((l + r) / 2, 12.85, 0, r - l, 0.09, 0.42, 'stone:#a58d72')
    k.box((l + r) / 2, 12.3, 0.02, r - l - 0.2, 0.09, 0.08, dark)
  }
  for (const x of [0.1, w - 0.1]) k.box(x, (base + 12.7) / 2, 0.03, 0.42, 12.7 - base, 0.1, dark)
}

/** The white front to the quay, 14.5 m, in the frame of the whole wall. */
function whiteQuay(k: Kit, base: number) {
  const [l, r] = [breaks[1], 30],
    low = 3.35,
    jut = 9.4,
    out = 0.28,
    ridges = [18.05, 27.2],
    valley = [20.75, 24.45],
    mid = 22.6
  const shops: Hole[] = [
    { x: 17.7, sill: -0.32, w: 2.5, h: 3.4 },
    { x: 22, sill: -0.32, w: 1.5, h: 3.4 },
    { x: 24.6, sill: -0.32, w: 1.5, h: 3.4 },
    { x: 27.7, sill: -0.32, w: 2.6, h: 3.4 },
  ]
  pierced(k, rect(l, base, r, low), shops, cream, 0.34)
  for (const s of shops)
    glassFront(k, { l: s.x - s.w / 2, r: s.x + s.w / 2, top: 3.08, foot: -0.32, fascia: board })
  for (const x of [16.05, 19.6, 20.9, 26.05, 29.65]) k.box(x, 1.6, 0.05, 0.34, 3.1 - base * 0.2, 0.12, cream)
  fascia(k, l, r)
  plate(k, rect(l, low, r, jut + 0.02), [], render)
  // Lower windows, and the canted bays that carry the middle part.
  smallPanes(k, 18.05, 4.75, 2, 1.55, 5)
  smallPanes(k, 18.05, 7.7, 2, 1.5, 5)
  smallPanes(k, 27.2, 4.75, 1.05, 1.55, 2)
  smallPanes(k, 27.2, 7.7, 2.05, 1.5, 4)
  cantedBay(k, mid, 7.65, 3, 1.55, 0.62, 3, render, { foot: 6.35, head: jut, cheek: 2 })
  cantedBay(k, mid, 4.75, 3, 1.55, 0.62, 3, render, { foot: 4.1, head: 6.36, cheek: 2 })
  // The top storey stands out on a dark moulding.
  k.at(0, 0, out, 0, () => {
    plate(
      k,
      [
        [l, jut],
        [r + out, jut],
        [r + out, eaves + 0.1],
        [ridges[1], 14.85],
        [valley[1], eaves + 0.2],
        [valley[0], eaves + 0.2],
        [ridges[0], 14.65],
        [l, eaves + 0.05],
      ],
      [],
      render
    )
    for (const x of ridges) smallPanes(k, x, 10.62, 2.5, 1.5, 5)
    k.box((l + r + out) / 2, jut + 0.02, 0.01, r + out - l, 0.09, 0.05, 'enamel:#d8d4ca')
    gable(k, ridges[0], 14.72, 2.95, eaves - 0.05)
    gable(k, ridges[1], 14.92, 3.05, eaves - 0.05)
  })
  pitch(k, [at(l, jut, -out), at(r + out, jut, -out), at(r, jut, 0), at(l, jut, 0)].reverse(), 'matte:#c4c0b5')
  downward(k, [at(l, jut, -out), at(r + out, jut, -out), at(r + out, jut, 0), at(l, jut, 0)], 'matte:#c4c0b5')
  // A small gabled dormer between the two.
  littleDormer(k, mid, 10.35, out + 0.02)
  for (const x of valley) {
    downpipe(k, x, 3.9, jut, black, 0.09)
    downpipe(k, x, jut, eaves + 0.1, black, out + 0.09)
    k.box(x, eaves + 0.12, out + 0.1, 0.24, 0.2, 0.2, black)
  }
}

/** A soffit seen from below. */
function downward(k: Kit, [a, b, c, d]: Point[], tint: string) {
  k.tri(a, c, b, tint)
  k.tri(a, d, c, tint)
}

/** Dark bargeboards along both rakes of a gable. */
function gable(k: Kit, x: number, apex: number, half: number, low: number, z = 0.22) {
  for (const s of [-1, 1]) {
    strip(k, [x + s * half, low, z], [x, apex, z], 0.24, 0.07, black)
    k.box(x + s * (half - 0.35), low + 0.42, 0.1, 0.12, 0.12, 0.24, black)
  }
}

function littleDormer(k: Kit, x: number, sill: number, z: number, deep = 2.2) {
  const w = 1.16,
    h = 1.32,
    apex = sill + h + 1.05
  plate(
    k,
    [
      [x - w / 2 - 0.14, sill - 0.1],
      [x + w / 2 + 0.14, sill - 0.1],
      [x + w / 2 + 0.14, sill + h + 0.1],
      [x, apex],
      [x - w / 2 - 0.14, sill + h + 0.1],
    ],
    [],
    render,
    z
  )
  smallPanes(k, x, sill, w, h, 2, { z, rows: 3 })
  for (const s of [-1, 1]) {
    const e = w / 2 + 0.36
    k.at(0, 0, z, 0, () => strip(k, [x + s * e, sill + h - 0.1, 0.2], [x, apex + 0.12, 0.2], 0.17, 0.06, black))
    pitch(
      k,
      [
        [x + s * e, sill + h - 0.06, z + 0.22],
        [x, apex + 0.16, z + 0.22],
        [x, apex + 0.16, z - deep - 0.7],
        [x + s * e, sill + h - 0.06, z - deep + 0.55],
      ],
      slate
    )
    k.at(x + s * (w / 2 + 0.14), 0, z, (s * Math.PI) / 2, () =>
      plate(
        k,
        s > 0 ? rect(0, sill - 0.2, deep, sill + h + 0.1) : rect(-deep, sill - 0.2, 0, sill + h + 0.1),
        [],
        leadDark
      )
    )
  }
}

/** A dark board over the shopfronts, with its light strip. No name: tenants change. */
function fascia(k: Kit, l: number, r: number) {
  k.box((l + r) / 2, 3.72, 0.12, r - l, 0.78, 0.26, board)
  k.box((l + r) / 2, 4.14, 0.2, r - l + 0.04, 0.07, 0.44, leadDark)
  k.box((l + r) / 2, 3.5, 0.255, r - l - 0.6, 0.05, 0.03, 'enamel:#c9c6bb')
}

/** The white front to Bridge Street. */
function whiteStreet(k: Kit, w: number, base: number) {
  const low = 3.35,
    jut = 6.36,
    out = 0.28,
    cols = [2.6, 6.2, 9.3]
  const shops: Hole[] = [
    { x: 1.9, sill: 0, w: 2.5, h: 3.1 },
    { x: 5.4, sill: 0, w: 1.6, h: 3.1 },
    { x: 8.6, sill: 0.05, w: 3.2, h: 3.05 },
  ]
  pierced(k, rect(0, base, w, low), shops, cream, 0.34)
  for (const s of shops)
    glassFront(k, { l: s.x - s.w / 2, r: s.x + s.w / 2, top: 3.1, foot: s.sill, fascia: board })
  fascia(k, -0.12, w)
  plate(k, rect(0, low, w, jut + 0.02), [], render)
  for (const x of [cols[0], cols[2]])
    cantedBay(k, x, 4.65, 2.75, 1.5, 0.4, 4, render, { foot: 4.12, head: jut, cheek: 1 })
  smallPanes(k, cols[1], 4.65, 1.75, 1.5, 3)
  k.at(0, 0, out, 0, () => {
    plate(k, rect(-out, jut, w, eaves + 0.12), [], render)
    k.box((w - out) / 2, jut + 0.03, 0.01, w + out, 0.09, 0.05, 'enamel:#d8d4ca')
    smallPanes(k, cols[0], 7.75, 1.02, 1.5, 2)
    smallPanes(k, cols[1], 7.75, 2.05, 1.5, 4)
    smallPanes(k, cols[2], 7.75, 1.02, 1.5, 2)
    for (const x of [4.55, 7.65]) downpipe(k, x, jut, eaves, black, 0.09)
    k.box(w / 2, eaves + 0.02, 0.2, w + 0.5, 0.13, 0.14, black)
    // Rafter ends under the slates.
    for (let x = 0.2; x < w; x += 0.62) k.box(x, eaves - 0.05, 0.12, 0.08, 0.1, 0.24, black)
  })
  for (const x of [4.55, 7.65]) downpipe(k, x, 4.1, jut)
  downward(k, [at(-out, jut, -out), at(w, jut, -out), at(w, jut, 0), at(-out, jut, 0)], 'matte:#c4c0b5')
  // The end of the wall that stands out, next to the arch.
  k.at(w, 0, out / 2, Math.PI / 2, () => plate(k, rect(-out / 2, jut, out / 2, eaves + 0.1), [], render))
  for (const x of [6.35, 9.45]) littleDormer(k, x, 10.75, -0.12, 1.5)
}

/** Clustered red stack behind the ridge. */
function cluster(k: Kit, x: number, z: number, low: number, high: number) {
  const brick = 'brick:#c9998a'
  k.box(x, (low + high) / 2, z, 1.25, high - low, 0.72, brick)
  for (const s of [-1, 0, 1]) k.box(x + s * 0.42, (low + high) / 2 + 0.3, z, 0.3, high - low - 0.6, 0.92, brick)
  for (const [y, w] of [
    [high - 0.3, 0.12],
    [high - 0.18, 0.22],
    [high - 0.06, 0.3],
  ])
    k.box(x, y, z, 1.25 + w, 0.12, 0.92 + w, brick)
  for (const s of [-1, 0, 1]) k.cyl(x + s * 0.4, high + 0.18, z, 0.11, 0.13, 0.36, '#9a5a44', 8)
}

/** Three storeys of planted windows to the plaza, over glazed shops. */
function plaza(k: Kit, w: number, base: number) {
  const xs = [1.35, 3.65, 5.95, 9.05, 11.35, 13.65],
    low = 3.7
  const shops: Hole[] = [
    { x: 3.65, sill: -0.2, w: 5.9, h: 3.5 },
    { x: 11.35, sill: -0.24, w: 5.9, h: 3.5 },
  ]
  pierced(k, rect(0, base, w, low), shops, red, 0.34)
  glassFront(k, { l: 0.7, r: 6.6, top: 3.3, foot: -0.2, awning: 'matte:#31423a', door: 1 })
  glassFront(k, { l: 8.4, r: 14.3, top: 3.26, foot: -0.24, awning: 'matte:#2b2d2e', door: 3 })
  const holes = xs.flatMap((x): Hole[] => [
    { x, sill: 4.05, w: 1.35, h: 2.5 },
    { x, sill: 7.45, w: 1.35, h: 2.5 },
  ])
  pierced(k, rect(0, low, w, eaves), holes, red)
  for (const o of holes) troughWindow(k, o)
  for (const x of [0.35, 7.5]) downpipe(k, x, base, eaves - 0.1, lead, 0.1)
  // Stone feet of the brick piers.
  for (const x of [0.35, 7.5, 14.85]) k.box(x, 0.1, 0.02, x === 7.5 ? 1.8 : 0.7, 0.7, 0.08, 'portland:#cfc0a2')
  k.box(w / 2, eaves - 0.12, 0.16, w, 0.22, 0.36, leadDark)
}

const plainWindow = (k: Kit, x: number, sill: number, w = 1.1, h = 1.4) => {
  k.box(x, sill + h / 2, 0.01, w + 0.12, h + 0.12, 0.06, 'enamel:#3c454c')
  for (const s of [-1, 1]) leaf(k, x + (s * w) / 4, sill + h / 2, 0.035, w / 2 - 0.02, h, 1, 2)
  k.box(x, sill - 0.09, 0.05, w + 0.2, 0.08, 0.14, 'portland:#cfc0a2')
}

const model: BuildingDetail = {
  id: mainId,
  name: 'Quayside, Cambridge',
  aliases: ['Quayside'],
  view: [-43.8, -661.85, -34.4, -657.8, 7],
  wall: red,
  roof: tile,
  eaves,
  mass(k, site) {
    const p = site.points,
      base = foot(k)
    const [corner, end, back, inner, rear, south, east, north] = [
      p[7],
      p[8],
      p[0],
      p[1],
      p[2],
      p[3],
      p[4],
      p[5],
    ]
    const quay = axes(corner, end),
      front = axes(p[6], corner)
    const L = front.w

    // The service yard behind the arch, paved between the walls.
    if (k.scope !== 'building')
      terrain(k, () => {
        for (const ring of yardGround) k.convexGround(ring, -0.04, 'asphalt:#b5afa6')
      })
    // The wing along the quay, seen from the river.
    along(k, corner, end, () => {
      pavilion(k, base)
      k.at(breaks[0], 0, 0, 0, () => gabled(k, base))
      whiteQuay(k, base)
      const [a, b] = breaks
      const m = (d: number) => mitre * d
      pitch(k, [at(m(0.3), 11.23, 0.3), at(b, 11.23, 0.3), at(b, top, 6.8), at(m(6.8), top, 6.8)], tile)
      pitch(k, [at(m(9.2), top, 9.2), at(b, top, 9.2), at(b, 13.3, 12.97), at(8.09, 12.8, 13.45)], tileTop)
      k.box((m(8) + b - 0.02) / 2, (top + curb) / 2, -8, b - 0.02 - m(8), curb - top + 0.02, 2.4, lead)
      k.box((m(8) + b) / 2, curb + 0.03, -8, b - m(8) + 0.1, 0.06, 2.6, leadDark)
      // A step in the walls, and a blank end above the lower slates.
      along(k, [b, 0], [b, -13], () =>
        plate(
          k,
          [
            [0, 9],
            [12.97, 9],
            [12.97, 13.3],
            [9.2, top],
            [9.2, curb],
            [6.8, curb],
            [6.8, top],
            [0.42, 11.35],
            [0.42, 12.85],
            [0, 12.85],
          ],
          [],
          dark
        )
      )
      along(k, [a, -0.42], [a, 0], () => plate(k, rect(0, 11.3, 0.42, 12.85), [], dark))
      // White part: two gables to the river, a ridge along the front and one behind it.
      const lean = (s: number) => 11.39 + (30.13 - s) * 0.172
      const R = 27.2,
        apex = 14.95,
        steep = 1.36
      const o = 0.52
      pitch(
        k,
        [
          at(30.62, apex - 3.42 * steep, -o),
          at(30.62, apex - 3.42 * steep, 11.3),
          at(R, apex, lean(R)),
          at(R, apex, -o),
        ],
        slate
      )
      pitch(
        k,
        [
          at(24.1, apex - 3.1 * steep, -o),
          at(R, apex, -o),
          at(R, apex, lean(R)),
          at(24.1, apex - 3.1 * steep, 12.35),
        ],
        slate
      )
      const g = 18.05,
        high = 14.75
      pitch(
        k,
        [at(g, high, -o), at(g, high, 5), at(20.95, high - 2.9 * 1.33, 5), at(20.95, high - 2.9 * 1.33, -o)],
        slate
      )
      pitch(
        k,
        [
          at(g, high, -o),
          at(g, high, 5),
          at(b - 0.12, high - 2.67 * 1.33, 5),
          at(b - 0.12, high - 2.67 * 1.33, -o),
        ],
        slate
      )
      along(k, [21, -5], [b, -5], () =>
        plate(
          k,
          [
            [0, high - 3.92],
            [5.5, high - 3.4],
            [21 - g, high - 0.02],
          ],
          [],
          leadDark
        )
      )
      pitch(k, [at(b, 11.1, -0.42), at(26, 11.1, -0.42), at(26, 14.2, 4.1), at(b, 14.2, 4.1)], slate)
      pitch(k, [at(b, 14.2, 4.1), at(26.4, 14.2, 4.1), at(26.4, 11.3, 8.2), at(b, 11.3, 8.2)], slate)
      pitch(k, [at(b, 11.3, 8.2), at(26.4, 11.3, 8.2), at(26.4, 14, 10.6), at(b, 14, 10.6)], slate)
      pitch(k, [at(b, 14, 10.6), at(26, 14, 10.6), at(24.17, 12.35, 12.5), at(b, 12.35, 13.05)], slate)
      k.box(R, apex + 0.03, -5.6, 0.24, 0.1, 12.2, leadDark)
      k.box(20.7, 14.24, -4.1, 10.2, 0.1, 0.24, leadDark)
      for (const [s, h] of [
        [20.95, 11.05],
        [24.1, 10.9],
      ])
        k.box(s, h, -3.6, 0.3, 0.07, 7.6, lead)
      k.at(R, 0, -6.1, Math.PI / 2, () => cluster(k, 0, 0, 13.6, 17.3))
    })
    along(k, end, back, (w) => whiteStreet(k, w, base))
    // Against the arch house, and the yard side.
    along(k, back, inner, (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, 12.3],
          [w - 0.3, 11.6],
          [2.92, 14.9],
          [0, 11.1],
        ],
        [],
        render
      )
    )
    along(k, inner, rear, (w) => {
      const s = 24.17 - breaks[1]
      plate(k, rect(0, base, s, 12.35), [], 'matte:#ddd6c5')
      plate(
        k,
        [
          [s, base],
          [w, base],
          [w, 12.8],
          [s, 13.3],
        ],
        [],
        red
      )
      for (const x of [2.4, 6.2]) for (const y of [4.6, 7.8]) plainWindow(k, x, y)
      for (const x of [10.6, 13.8]) for (const y of [1.4, 4.6, 7.8]) plainWindow(k, x, y)
      k.box(1.2, 1.05, 0.02, 1, 2.1, 0.08, 'enamel:#2f5a86')
    })
    along(k, rear, south, (w) => yard(k, w, base, 12.68))
    along(k, south, east, (w) => {
      const s = 4.87
      yard(k, s, base, 12.68, 1)
      plate(k, rect(s, base, w, 9.2), [], red)
      for (const x of [6.6, 9.4, 12.2]) for (const y of [1.2, 4.1, 6.8]) plainWindow(k, x, y, 1.1, 1.3)
    })
    along(k, east, north, (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, 9.2],
          [w / 2, 14.4],
          [0, 9.2],
        ],
        [],
        red
      )
    )
    along(k, north, p[6], (w) => {
      const s = w - 5.4
      plate(k, rect(0, base, s, 9.2), [], red)
      plate(k, rect(s, base, w, eaves), [], red)
      for (const x of [1.8, 4.8, 7.8]) for (const y of [1.2, 4.1, 6.8]) plainWindow(k, x, y, 1.1, 1.3)
      for (const y of [4.6, 7.8]) plainWindow(k, 12.2, y)
      k.box(s / 2, 9.12, 0.12, s, 0.16, 0.26, leadDark)
      k.box(s + 2.7, eaves - 0.1, 0.14, 5.4, 0.2, 0.3, leadDark)
    })

    // The long wing between the plaza and the yard.
    const visible = L - axes(p[6], corner).local([-8.3, -664.6])[0]
    along(k, p[6], corner, (w) => {
      k.at(w - visible, 0, 0, 0, () => plaza(k, visible, base))
      plate(k, rect(0, 9, w - visible, eaves), [], red)
      const m = (d: number) => w - mitre * d,
        e = -5.4
      const over = -0.34
      pitch(
        k,
        [
          at(e, eaves + over * rise, over),
          at(m(over), eaves + over * rise, over),
          at(m(6.8), top, 6.8),
          at(e, top, 6.8),
        ],
        tile
      )
      pitch(k, [at(e, top, 9.2), at(m(9.2), top, 9.2), at(20.16, 12.8, 13.83), at(e, 12.68, 13.8)], tileTop)
      k.box((m(8) + e - 0.02) / 2, (top + curb) / 2, -8, m(8) - e + 0.02, curb - top + 0.02, 2.4, lead)
      k.box((m(8) + e) / 2, curb + 0.03, -8, m(8) - e + 0.1, 0.06, 2.6, leadDark)
      // Plant and stair behind the ridge, clad in lead.
      k.box(1.08, 15.05, -10.35, 13, 4.7, 6.7, lead)
      k.box(1.1, 17.44, -10.35, 13.2, 0.08, 6.9, leadDark)
      k.box(1.4, 18.4, -11.05, 3.4, 2, 5.1, lead)
      k.box(1.4, 19.44, -11.05, 3.6, 0.08, 5.3, leadDark)
      // The lower end towards Thompson's Lane.
      pitch(k, [at(e, 9, -0.27), at(-14.95, 9, 0.1), at(-15.02, 14.4, 6.95), at(e, 14.4, 6.95)], tile)
      pitch(k, [at(e, 14.4, 6.95), at(-15.02, 14.4, 6.95), at(-15.1, 9.1, 13.95), at(e, 9.1, 13.95)], tileTop)
      along(k, [e, -13.8], [e, 0], () =>
        plate(
          k,
          [
            [0, 8.9],
            [13.8, 8.9],
            [13.8, eaves],
            [7, top],
            [7, 17.4],
            [0.12, 17.4],
          ],
          [],
          red
        )
      )
      hippedDormer(k, w - 3.6, 12.1, -1.55, 1.5, 1.45, 3)
      hippedDormer(k, w - 8.2, 12.1, -1.55, 1.5, 1.45, 3)
      cornerLantern(k, w - visible - 2.9, -2.9, Math.PI / 4, 11.4, 15.5)
    })
    return true
  },
}

/** Plain brick to the service yard. Windows and blue doors are estimates. */
function yard(k: Kit, w: number, base: number, high: number, n = Math.round(w / 3.2)) {
  plate(k, rect(0, base, w, high), [], red)
  for (let i = 0; i < n; i++) {
    const x = (w * (i + 0.5)) / n
    for (const y of [4.6, 7.8]) plainWindow(k, x, y)
    if (i % 2) k.box(x, 1.05, 0.02, 1, 2.1, 0.08, 'enamel:#2f5a86')
    else plainWindow(k, x, 1.3)
  }
  k.box(w / 2, high - 0.06, 0.12, w, 0.16, 0.26, leadDark)
}
export default model
