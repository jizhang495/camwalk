import type { Kit } from '../kit'
import { paint } from '../regional/jesusLaneHouses'
import {
  downpipe,
  eaves,
  gardenWalls,
  gault,
  gutter,
  raked,
  red,
  ridge,
  roofFaces,
  sashWindow,
  stack,
  pavedFoot,
} from '../regional/emmanuelRoadParts'
import { emmanuelRoadWalls } from '../regional/emmanuelRoadPlan'
import { pave } from '../regional/placeParts'
import { climber, evergreen } from '../regional/newnhamPlanting'
import { elevation, masonry, opening, panel, sheet, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 13 Emmanuel Road, the north end pavilion of the grooms’ cottages that
// Charles Humfrey built in 1826 to 1828. The range between it and No. 5 has
// gone. Its pedimented gable faces a garden behind blue gates. The gable to
// Earl Street was rebuilt in mixed pinkish brick with small modern windows.
// https://www.geograph.org.uk/photo/1182387 (17 February 2009, garden and gates)
// https://www.geograph.org.uk/photo/1182394 (17 February 2009, Earl Street gable)
// The dates come from the council's Kite appraisal of 2014. The low bay is
// half hidden by the garden wall. The north wing follows the 2022 survey.
const mixed = 'stock:#bdb3a7',
  rubbed = 'stock:#d2cdb9',
  tile = 'brick:#9a5b47',
  lining = '#ddd8c9'
const top = 4.6,
  crest = 5.8,
  over = 0.2
/** Plan in metres from the south-west corner: u to the east, v to the north. */
const pavilion = 6.71,
  bend = 3.05,
  spine = 5.35,
  east = 8.45,
  west = 4.11,
  back = 7.9,
  north = 10.2,
  end = 14.27,
  low = 4.52

function gardenFront(k: Kit, w: number, base: number) {
  const o = opening(3.8 - w / 2, 0.88, 3.38, 4.72, 0.1)
  // The wall runs up into the open pediment.
  const half = w / 2
  masonry(k, w, base, top, gault, [{ ...o, head: top }], lining)
  const peak = crest - 0.06,
    line = (x: number) => peak - ((peak - top) * Math.abs(x)) / half
  // Pediment field, cut round the head of the window.
  const l = o.x - o.w / 2,
    r = o.x + o.w / 2
  k.tri([-half, top, 0], [l, top, 0], [l, line(l), 0], gault)
  k.tri([r, top, 0], [half, top, 0], [r, line(r), 0], gault)
  sheet(k, [l, 4.72, 0], [r, 4.72, 0], [r, line(r), 0], [l, line(l), 0], gault)
  if (l < 0 && r > 0) k.tri([l, line(l), 0], [r, line(r), 0], [0, peak, 0], gault)
  for (const s of [-1, 1])
    sheet(
      k,
      [s < 0 ? l : r, top, s < 0 ? 0 : -0.1],
      [s < 0 ? l : r, top, s < 0 ? -0.1 : 0],
      [s < 0 ? l : r, 4.72, s < 0 ? -0.1 : 0],
      [s < 0 ? l : r, 4.72, s < 0 ? 0 : -0.1],
      lining
    )
  sheet(k, [r, 4.72, 0], [l, 4.72, 0], [l, 4.72, -0.1], [r, 4.72, -0.1], lining, 0.7, 0.4)
  sashWindow(k, o)
  k.box(o.x, 3.44, 0.12, 0.8, 0.15, 0.16, '#8f4a37')
  // Stone cornice along both slopes with short returns at the foot.
  const tilt = Math.atan2(peak - top, half),
    run = Math.hypot(half, peak - top) + 0.2
  for (const s of [-1, 1]) {
    k.box((s * half) / 2, (peak + top) / 2 + 0.03, 0.09, run, 0.13, 0.2, 'stone:#a3977f', 0, 0, -s * tilt)
    k.box(
      (s * half) / 2,
      (peak + top) / 2 + 0.13,
      0.13,
      run + 0.06,
      0.08,
      0.3,
      'stone:#93886f',
      0,
      0,
      -s * tilt
    )
    k.box(s * (half - 0.24), top - 0.02, 0.09, 0.62, 0.13, 0.2, 'stone:#a3977f')
  }
  k.box(0, 2.34, 0.02, w, 0.08, 0.06, 'stock:#aca797')
  bay(k, -0.05, 3.5, base)
  if (k.scope === 'building') return
  climber(
    k,
    1301,
    [-half + 0.05, -0.1],
    (x) => 4.5 + 0.22 * Math.sin(3 * x),
    [
      [o.x - 0.6, o.x + 0.6, 3.2, 4.8],
      [-1.95, 2, 0, 3.15],
    ],
    evergreen,
    {
      density: 42,
      size: 0.36,
    }
  )
  climber(
    k,
    1302,
    [1.4, half - 0.1],
    (x) => 3.7 + 0.3 * Math.sin(2.6 * x),
    [[-1.95, 1.8, 0, 3.15]],
    evergreen,
    {
      density: 26,
      size: 0.36,
    }
  )
}

/** Single-storey bay with white casements under a hipped slate roof. */
function bay(k: Kit, x: number, wide: number, base: number) {
  const reach = 1.15,
    cant = 0.55,
    head = 2.5,
    sill = 0.95
  const face = wide - 2 * cant,
    slant = Math.hypot(cant, reach),
    turn = Math.atan2(reach, cant)
  for (const [u, z, yaw, w, lights] of [
    [x, reach, 0, face, 4],
    [x - (face + cant) / 2, reach / 2, -turn, slant, 2],
    [x + (face + cant) / 2, reach / 2, turn, slant, 2],
  ] as [number, number, number, number, number][])
    k.at(u, 0, z, yaw, () => {
      const o = opening(0, w - 0.36, sill, head - 0.12, 0.08)
      masonry(k, w, base, head, gault, [o], paint)
      panel(k, 0, (sill + head - 0.12) / 2, -0.08, o.w, o.head - o.sill, 'glass:#3d4a50', 1, 0.75)
      const pitch = o.w / lights
      for (let i = 0; i <= lights; i++)
        k.box(i * pitch - o.w / 2, (sill + o.head) / 2, -0.03, i % 2 ? 0.05 : 0.09, o.head - sill, 0.07, paint)
      for (const y of [sill + 0.04, o.head - 0.04]) k.box(0, y, -0.03, o.w, 0.09, 0.08, paint)
      for (const y of [1.44, 1.9]) panel(k, 0, y, -0.05, o.w, 0.026, paint)
      k.box(0, sill - 0.04, 0.03, o.w + 0.14, 0.09, 0.18, paint)
      k.box(0, head + 0.03, 0.08, w + 0.14, 0.1, 0.16, '#e4dfd2')
    })
  const y = head + 0.09,
    e = 0.16,
    l = x - wide / 2 - e,
    r = x + wide / 2 + e
  const p: Point[] = [
      [l, y, 0],
      [l + cant, y, reach + e],
      [r - cant, y, reach + e],
      [r, y, 0],
    ],
    a: Point = [l + 1.15, y + 0.62, 0],
    b: Point = [r - 1.15, y + 0.62, 0]
  roofFaces(k, [
    [p[0], p[1], a],
    [p[1], p[2], b, a],
    [p[2], p[3], b],
  ])
  ridge(k, p[1], a, 'metal:#a5a9ac', 0.05)
  ridge(k, p[2], b, 'metal:#a5a9ac', 0.05)
  k.box(x, y + 0.65, 0.03, wide - 1.8, 0.1, 0.07, 'metal:#a5a9ac')
}

/** Plain white modern light in a brick reveal with a red tile sill. */
function modern(k: Kit, o: Opening, bars: number, split = false) {
  const { x, w, sill, head, depth } = o,
    y = (sill + head) / 2,
    h = head - sill
  panel(k, x, y, -depth, w, h, 'glass:#3b474e', 1, 0.7)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.03), y, 0.04 - depth, 0.065, h, 0.07, '#f0efea')
    k.box(x, y + s * (h / 2 - 0.03), 0.04 - depth, w, 0.065, 0.07, '#f0efea')
  }
  for (let i = 1; i < bars; i++)
    k.box(x + (i / bars - 0.5) * w + 0.12, y, 0.04 - depth, 0.07, h, 0.07, '#f0efea')
  if (split) k.box(x, y, 0.045 - depth, w, 0.05, 0.07, '#f0efea')
  k.box(x, sill - 0.035, 0.02 - depth / 2, w + 0.12, 0.07, depth + 0.1, tile)
}

function earlStreet(k: Kit, w: number, base: number) {
  const at = (u: number) => u - w / 2
  const sash = opening(at(1.2), 0.82, 0.62, 2.24, 0.1)
  k.at(at(bend / 2), 0, 0, 0, () =>
    masonry(k, bend, base, top, gault, [{ ...sash, x: sash.x - at(bend / 2) }], lining)
  )
  sashWindow(k, sash, { columns: 2, arch: rubbed })
  k.box(at(2.35), (1.35 + base) / 2, 0.012, 1.2, 1.35 - base, 0.03, 'plaster:#b7a88a')
  downpipe(k, at(0.12), top, base)
  eaves(k, at(0) - 0.05, at(bend - 0.25), top, over)
  // Rebuilt gable. Short steps of brickwork follow its two slopes.
  const holes = [
    opening(4.7, 0.52, 3.74, 4.38, 0.12),
    opening(4.28, 1.38, 1.86, 2.44, 0.12),
    opening(5.8, 0.42, 0.5, 1.6, 0.14),
    opening(7.65, 0.42, 0.5, 1.6, 0.14),
    opening(7.3, 0.62, 2.9, 4.3, 0.12),
  ].map((o) => ({ ...o, x: at(o.x) }))
  const wide = w - bend,
    mid = at((w + bend) / 2)
  k.at(mid, 0, 0.015, 0, () =>
    masonry(
      k,
      wide,
      base,
      low,
      mixed,
      holes.map((o) => ({ ...o, x: o.x - mid })),
      mixed
    )
  )
  k.at(0, 0, 0.015, 0, () => {
    const left = 4.72
    k.tri([at(bend), low, 0], [at(east), low, 0], [at(spine), crest + 0.02, 0], mixed)
    k.tri([at(bend), low, 0], [at(spine), crest + 0.02, 0], [at(bend), left, 0], mixed)
  })
  // Reused bricks of several colours among the gault ones, clear of the openings.
  const slope = (u: number) =>
    u < spine
      ? 4.72 + ((crest - 4.72) * (u - bend)) / (spine - bend)
      : crest + ((low - crest) * (u - spine)) / (east - spine)
  for (let i = 0; i < 230; i++) {
    const u = bend + 0.2 + (wide - 0.4) * ((i * 0.61803) % 1),
      y = 0.4 + 0.075 * Math.round(((i * 0.75488) % 1) * 72)
    if (y > slope(u) - 0.16) continue
    if (holes.some((o) => Math.abs(at(u) - o.x) < o.w / 2 + 0.13 && y > o.sill - 0.14 && y < o.head + 0.06))
      continue
    const tint = ['#a2705a', '#b59a7c', '#8b6a59', '#b0826a', '#6d6157', '#aa9c84'][i % 6]
    panel(k, at(u), y, 0.018, i % 3 ? 0.2 : 0.1, 0.054, tint)
  }
  holes.forEach((o, i) => modern(k, o, i === 1 ? 2 : 1, i > 1))
  for (const [u, h, v, y] of [
    [bend, 4.72, spine, crest],
    [spine, crest, east, low],
  ]) {
    const run = Math.hypot(v - u, y - h)
    k.box(
      at((u + v) / 2),
      (h + y) / 2 + 0.05,
      -0.03,
      run,
      0.07,
      0.3,
      u === bend ? 'stone:#9c9484' : gutter,
      0,
      0,
      Math.atan2(y - h, v - u)
    )
  }
  // Four stepped courses at the foot, darker than the wall.
  for (let i = 0; i < 4; i++) k.box(mid, 0.02 + i * 0.085, 0.05 - i * 0.012, wide, 0.075, 0.07, 'stock:#8a8174')
  if (base < -0.03) k.box(mid, (base - 0.02) / 2, 0.04, wide, -0.02 - base, 0.08, 'stock:#8a8174')
  downpipe(k, at(bend) - 0.02, 4.6, base)
  downpipe(k, at(w - 0.08), 4.4, base)
}

/** Roofs in the frame of the Earl Street wall. */
function roofs(k: Kit, w: number) {
  const at = (u: number, v: number, y: number): Point => [u - w / 2, y, -v]
  const eave = top + 0.05,
    half = pavilion / 2,
    // Where the slopes of the pavilion and the spine cross at the eaves.
    fall = (crest - 4.72) / (spine - bend),
    cross = spine - (crest - eave) / fall
  const crown = at(spine, half, crest)
  roofFaces(k, [
    [at(-0.24, -over, eave), at(cross, -over, eave), crown, at(-0.24, half, crest)],
    [at(-0.24, pavilion + over, eave), at(cross, pavilion + over, eave), crown, at(-0.24, half, crest)],
    [at(spine, -0.02, crest), crown, at(cross, -over, eave)],
    [crown, at(spine, pavilion + over, crest), at(cross, pavilion + over, eave)],
    [
      at(west - over, pavilion, crest - fall * (spine - west + over)),
      at(west - over, back + 0.1, crest - fall * (spine - west + over)),
      at(spine, back + 0.1, crest),
      at(spine, pavilion, crest),
    ],
    [
      at(east + over, -0.02, low - 0.04),
      at(east + over, back + 0.1, low - 0.04),
      at(spine, back + 0.1, crest),
      at(spine, -0.02, crest),
    ],
  ])
  ridge(k, at(-0.24, half, crest), crown)
  ridge(k, at(spine, 0, crest), at(spine, back + 0.1, crest))
  // Link and small block at the north end.
  k.box(
    (west + east) / 2 - w / 2,
    3.02,
    -(back + north) / 2,
    east - west + 0.12,
    0.12,
    north - back,
    'metal:#7c8084'
  )
  const mid = (west + east) / 2,
    eaveN = 4.05
  roofFaces(k, [
    [
      at(west - over, north - 0.1, eaveN),
      at(west - over, end + 0.12, eaveN),
      at(mid, end + 0.12, 5.05),
      at(mid, north - 0.1, 5.05),
    ],
    [
      at(east + over, north - 0.1, eaveN),
      at(east + over, end + 0.12, eaveN),
      at(mid, end + 0.12, 5.05),
      at(mid, north - 0.1, 5.05),
    ],
  ])
  ridge(k, at(mid, north - 0.1, 5.05), at(mid, end + 0.12, 5.05))
  const x = (u: number) => u - w / 2
  stack(k, x(3.35), -1.75, [0.98, 0.66], 4.8, 7.55, gault, [])
  k.box(x(3.35), 6.98, -1.75, 1.06, 0.08, 0.74, gault)
  k.cyl(x(3.6), 7.9, -1.75, 0.13, 0.15, 0.7, '#c2502f', 10)
  k.cyl(x(3.12), 7.68, -1.75, 0.12, 0.14, 0.28, '#8e4632', 8)
  // Twin shafts on the rebuilt gable.
  stack(k, x(4.75), -0.42, [0.56, 0.6], 5, 7.3, 'stock:#bdb8a6', [[red, 2, 0.4]])
  stack(k, x(5.42), -0.46, [0.86, 0.72], 5, 7.6, 'stock:#a39d8d', [[red, 2, 0.46]])
  k.rod(x(4.05), 7.2, -1.75, x(4.05), 9.4, -1.75, 0.018, 'metal:#5e6263', 5)
}

/** The later wing behind the pavilion. Windows are estimates. */
function wing(k: Kit, w: number) {
  const x = (u: number) => u - w / 2
  // Over the garden wall of the pavilion the spine roof shows a small cheek.
  k.at(x(west / 2), 0, -pavilion - 0.01, Math.PI, () => {
    const u = (n: number) => west / 2 - n
    k.tri(
      [u(west), top, 0],
      [u(2.85), top, 0],
      [u(west), crest - ((crest - 4.72) / (spine - bend)) * (spine - west), 0],
      gault
    )
  })
  // North gable of the spine above the flat link.
  k.at(x((west + east) / 2), 0, -back, Math.PI, () => {
    const u = (n: number) => (west + east) / 2 - n,
      left = crest - ((crest - 4.72) / (spine - bend)) * (spine - west)
    raked(k, u(east), u(spine), 0, low, crest, gault)
    raked(k, u(spine), u(west), 0, crest, left, gault)
  })
  // South gable of the small block.
  k.at(x((west + east) / 2), 0, -north, 0, () => {
    const half = (east - west) / 2
    panel(k, 0, 3.5, 0, 2 * half, 1.1, gault)
    k.tri([-half, 4.05, 0], [half, 4.05, 0], [0, 5.05, 0], gault)
  })
}

const model: BuildingDetail = {
  id: 'w172397102',
  name: '13 Emmanuel Road',
  view: [606, -180, 619.8, -185.6, 3],
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[4], p[5], (w, base) => gardenFront(k, w, base))
    elevation(k, site, p[5], p[0], (w, base) => {
      earlStreet(k, w, base)
      roofs(k, w)
      wing(k, w)
    })
    elevation(k, site, p[3], p[4], (w, base) => {
      const o = opening(0.4, 0.9, 1, 2.3, 0.1)
      masonry(k, w, base, top, gault, [o], lining)
      sashWindow(k, o, { columns: 2, rows: 1, arch: rubbed })
      eaves(k, -w / 2, w / 2 + 0.05, top, over)
    })
    // West and east walls step down to the flat link and up again.
    for (const i of [2, 0])
      elevation(k, site, p[i], p[i + 1], (w, base) => {
        // Distance from the south end of the building to local x.
        const at = (v: number) => (i ? w / 2 + pavilion - v : v - w / 2)
        const parts: [number, number, number, Opening[]][] = [
          [
            i ? pavilion : 0,
            back,
            i ? 5.18 : low,
            i ? [] : [opening(2.4, 0.95, 3, 4.2, 0.1), opening(5.6, 0.95, 3, 4.2, 0.1)],
          ],
          [back, north, 2.98, []],
          [north, end, 4.05, [opening(12.2, 0.9, 2.7, 3.7, 0.1), opening(12.2, 0.95, 0.9, 2.1, 0.1)]],
        ]
        for (const [a, b, h, lights] of parts) {
          const mid = at((a + b) / 2)
          const holes = lights.map((o) => ({ ...o, x: at(o.x) - mid }))
          k.at(mid, 0, 0, 0, () => {
            masonry(k, b - a, base, h, gault, holes, lining)
            for (const o of holes) sashWindow(k, o, { columns: 2, rows: 1, arch: rubbed, high: 0.22 })
            eaves(k, (a - b) / 2, (b - a) / 2, h, i ? over - 0.04 : over)
          })
        }
      })
    elevation(k, site, p[1], p[2], (w, base) => {
      masonry(k, w, base, 4.05, gault)
      k.tri([-w / 2, 4.05, 0], [w / 2, 4.05, 0], [0, 5.05, 0], gault)
    })
    gardenWalls(k, 'w172397102')
    const wall = emmanuelRoadWalls.find((l) => l.id === 'thirteen')!
    pavedFoot(k, wall.a, wall.b, [0.6, 0])
    pavedFoot(k, p[5], p[0])
    // A car stands behind the low wall in 2009. The gravel under it is an estimate.
    if (k.scope === 'district')
      pave(
        k,
        [
          [612.15, -188.75],
          [612.95, -190.3],
          [615, -190.4],
          [617.6, -195.4],
          [620.4, -194.1],
          [615.1, -187.25],
        ],
        -0.04,
        'aggregate:#b9ab90'
      )
    return true
  },
}
export default model
