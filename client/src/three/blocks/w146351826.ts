import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { both, lights, paintedSash, slope, stage, type Hole, type P2, type Stage, type V3 } from '../regional/laneStage'
import type { BuildingDetail } from './types'

// The former Pound Hill School with its School House, now offices called St Giles
// Hall. School of 1810 for 300 boys: tenders in July 1810, "lately established" in
// March 1811 (Royal Commission, City of Cambridge, monument 99).
// School House is listed Grade II:
// https://historicengland.org.uk/listing/the-list/list-entry/1126102
// https://capturingcambridge.org/projects/castle/pound-hill/ (about 2021), forecourt,
//   School House, both green doors, plates, and a view of 1970
// https://www.geograph.org.uk/photo/875512 (17 June 2008), from Northampton Street
// Agents' photographs of 2025, looked at only: garden front, lane, roofs from the air
//
// Plan and openings of the lane follow the measured plan of the Royal Commission and
// the floor plan of School House. Those of the forecourt come from oblique views, to
// about 0.3 m. The two eastern walls were not seen. Heights follow the 1 m survey.
//
// The frame runs along the forecourt front of the school from School House, with z
// towards Pound Hill.
const sooty = coat('gault:#998869').tint,
  warm = coat('gault:#ab8a63').tint,
  clean = coat('gault:#ad9a73').tint,
  grey = coat('slate:#6d7177').tint,
  purple = coat('slate:#71686f').tint,
  white = '#eceae3',
  black = 'metal:#232528',
  lead = 'metal:#7d8589',
  green = '#1f7a55',
  buff = 'stock:#d2bd90',
  clay = '#b8593c',
  stone = 'portland:#b0a997',
  crest = 'slate:#8a8580'

// School House: ridge a little behind the middle, then a lower slope behind it.
const west = -7.32,
  top = -4.2,
  east = -2.2,
  lane = -11.41,
  street = 2.74
const houseEaves = 5.8,
  houseRidge = 7.6,
  houseBack = 6.4
const tilt = (houseRidge - houseEaves) / (top - west)
// School and its later block at the far end
const schoolEaves = 4.85,
  schoolRidge = 7.7,
  middle = -5.7,
  schoolEnd = 20.55
const block = { l: 19.65, r: 27.54, back: -4.95, front: 5.35, wall: 4.85, eaves: 5.4, peak: 6.9 }

/** Flat arch of gauged bricks over an opening. */
function head(k: Kit, x: number, y: number, w: number, tint = buff, h = 0.27) {
  const n = Math.round((w + 0.24) / 0.085)
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5
    k.box(x + t * (w + 0.24), y + h / 2, 0.002, 0.074, h, 0.016, tint, 0, 0, -t * 0.42)
  }
}
/** Shallow arch of bricks on end over a cellar light. */
function cellar(k: Kit, x: number, y: number, w: number, open: boolean) {
  k.box(x, y, 0.004, w, 0.42, 0.012, open ? '#17181a' : warm)
  const n = 12
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5
    k.box(x + t * (w + 0.12), y + 0.3 - t * t * 0.55, 0.008, 0.078, 0.22, 0.03, sooty, 0, 0, -t * 0.9)
  }
}
/** Course of alternate bricks that carries the gutter. */
function dentils(k: Kit, x0: number, x1: number, y: number, tint: string) {
  const n = Math.round((x1 - x0) / 0.23)
  for (let i = 0; i < n; i++) k.box(x0 + ((i + 0.5) * (x1 - x0)) / n, y - 0.19, 0.045, 0.11, 0.075, 0.09, tint)
  k.box((x0 + x1) / 2, y - 0.09, 0.05, x1 - x0, 0.12, 0.1, tint)
}
function gutter(k: Kit, x0: number, x1: number, y: number, z = 0.2) {
  k.rod(x0, y, z, x1, y, z, 0.055, black, 6)
}
/** Sash of twelve panes with a white board over it and a white sill. */
function twelve(k: Kit, h: Hole, board = true) {
  paintedSash(k, h, white, { cols: 3, rows: 4, sill: false, net: 0.3, edge: 0.06 })
  k.box(h.x, h.y - 0.05, 0.04, h.w + 0.26, 0.1, 0.22, white)
  if (board) k.box(h.x, h.y + h.h + 0.045, 0.03, h.w + 0.34, 0.09, 0.09, white)
}
/** White multi-pane window of the schoolroom. */
function schoolWindow(k: Kit, h: Hole, cols: number, rows: number) {
  lights(k, h, cols, white, { rows, z: -0.08, glass: 'glass:#7c8a92', post: 0.055, edge: 0.07 })
  // White blinds behind the panes
  k.box(h.x, h.y + h.h * 0.62, -0.093, h.w - 0.16, h.h * 0.66, 0.008, '#b9bfbf')
}
function pilaster(k: Kit, x: number, w: number, y0: number, y1: number, tint: string, out = 0.1) {
  k.box(x, (y0 + y1) / 2, out / 2, w, y1 - y0, out, tint)
}
function pots(k: Kit, x: number, y: number, z: number, n: number) {
  for (let i = 0; i < n; i++) {
    const v = z + (i - (n - 1) / 2) * 0.3
    k.cyl(x, y + 0.2, v, 0.1, 0.12, 0.42, clay, 9)
    k.cyl(x, y + 0.4, v, 0.125, 0.125, 0.06, clay, 9)
  }
}
function chimney(k: Kit, x: number, z: number, w: number, d: number, y0: number, y1: number) {
  k.box(x, (y0 + y1) / 2, z, w, y1 - y0, d, sooty)
  for (const [y, out, h] of [
    [y1 - 0.3, 0.07, 0.08],
    [y1 - 0.2, 0.13, 0.12],
  ])
    k.box(x, y, z, w + out, h, d + out, sooty)
  k.box(x, y1, z, w + 0.05, 0.05, d + 0.05, '#8d8678')
}

/** White case of fluted strips under a lead hood round a green door of six panels. */
function greenDoor(k: Kit, x: number, sill: number, h: number, step: number) {
  const w = 0.92
  k.box(x, sill + h / 2, -0.1, w, h, 0.05, green)
  const dark = '#1a6949'
  for (const t of both) {
    k.box(x + t * 0.21, sill + 0.48, -0.073, 0.3, 0.55, 0.014, dark)
    k.box(x + t * 0.21, sill + 1.2, -0.073, 0.3, 0.66, 0.014, dark)
    k.box(x + t * 0.21, sill + h - 0.24, -0.073, 0.24, 0.26, 0.014, 'glass:#46525a')
    // Boards along the returns of the opening
    k.box(x + t * (w / 2 - 0.012), sill + h / 2, -0.035, 0.024, h, 0.085, white)
    // Case
    k.box(x + t * (w / 2 + 0.13), sill + h / 2 - step / 2, 0.05, 0.25, h + step, 0.1, white)
    for (let i = -1; i < 2; i++) k.box(x + t * (w / 2 + 0.13) + i * 0.065, sill + h / 2 + 0.12, 0.104, 0.022, h - 0.36, 0.014, '#cfcdc6')
    k.box(x + t * (w / 2 + 0.13), sill - step / 2 + 0.12, 0.06, 0.29, step + 0.3, 0.13, white)
  }
  k.box(x, sill + h - 0.012, -0.035, w - 0.05, 0.024, 0.085, white)
  k.box(x, sill + h + 0.09, 0.05, w + 0.52, 0.18, 0.12, white)
  k.box(x, sill + h + 0.21, 0.1, w + 0.62, 0.07, 0.24, white)
  k.box(x, sill + h + 0.265, 0.11, w + 0.68, 0.04, 0.28, lead)
  k.box(x, sill + 0.85, -0.07, 0.26, 0.055, 0.02, '#a8a59a')
  k.box(x, sill - step / 2 - 0.02, 0.1, w + 0.1, step + 0.04, 0.46, stone)
}
/** Leaves of a climbing plant against a wall, about a hand deep. */
function climber(k: Kit, x: number, y: number, half: number, high: number, n: number) {
  const greens = ['#7c9a4a', '#91ab56', '#66853f', '#a3b562']
  for (let i = 0; i < n; i++) {
    const a = i * 2.4,
      r = Math.sqrt((i + 0.5) / n),
      u = x + half * r * Math.cos(a),
      v = y + high * (0.5 + 0.5 * r * Math.sin(a)),
      z = 0.05 + (1 - r) * 0.09 + (i % 3) * 0.015,
      size = 0.12 + (i % 4) * 0.02,
      c = size * Math.cos(i * 1.7),
      d = size * Math.sin(i * 1.7)
    const p: V3[] = [
      [u - c, v - d, z],
      [u + d, v - c, z + 0.03],
      [u + c, v + d, z + 0.05],
      [u - d, v + c, z + 0.02],
    ]
    const tint = 'xuLeaves:' + greens[i % 4]
    k.tri(p[0], p[1], p[2], tint, [[0, 0], [1, 0], [1, 1]])
    k.tri(p[0], p[2], p[3], tint, [[0, 0], [1, 1], [0, 1]])
  }
}
function lantern(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.1, z, 0.16, 0.05, 0.12, black)
  k.cyl(x, y - 0.06, z + 0.06, 0.09, 0.055, 0.24, '#c9c2a4', 6)
  k.cyl(x, y + 0.1, z + 0.06, 0.02, 0.12, 0.1, black, 6)
  k.box(x, y - 0.2, z + 0.06, 0.06, 0.04, 0.06, black)
}

function schoolHouse(s: Stage) {
  const { k } = s
  const deep = street - lane
  // Garden front
  const upper: Hole[] = [1.7, 5.95, 11.9].map((x) => ({ x, y: 3.88, w: 1.15, h: 1.5 }))
  const lower: Hole[] = [5.95, 11.9].map((x) => ({ x, y: 1.5, w: 1.15, h: 1.45 }))
  const small = { x: 1.6, y: 1.9, w: 1, h: 1.05 }
  const u = 8.95,
    sill = s.ground(west, lane + u) + 0.3,
    door = { x: u, y: sill, w: 0.92, h: 2.78 - sill, deep: 0.13 }
  s.wall({ a: [west, lane], b: [west, street], top: houseEaves + 0.03, tint: clean, holes: [...upper, ...lower, small, door] }, (w, grade) => {
    const at = <T extends Hole>(h: T) => ({ ...h, x: h.x - w / 2 })
    upper.forEach((h) => twelve(k, at(h)))
    for (const h of [...lower, small]) {
      twelve(k, at(h), false)
      head(k, h.x - w / 2, h.y + h.h, h.w, clean)
    }
    greenDoor(k, u - w / 2, sill, door.h, sill - grade(u - w / 2) + 0.05)
    lantern(k, u - w / 2, 3.42, 0.06)
    for (const x of [0.24, 3.75, deep - 0.24]) pilaster(k, x - w / 2, 0.46, s.foot, houseEaves - 0.25, clean, 0.09)
    dentils(k, -w / 2, w / 2, houseEaves + 0.03, clean)
    gutter(k, -w / 2 - 0.05, w / 2 + 0.05, houseEaves - 0.02, 0.2)
    for (const x of [4.6, 3]) k.cyl(x - w / 2, 2.6, 0.03, 0.15, 0.15, 0.03, '#d8d8d2', 12, Math.PI / 2)
    k.rod(9.95 - w / 2, houseEaves - 0.1, 0.05, 9.95 - w / 2, grade(9.95 - w / 2), 0.05, 0.022, '#3a3632', 5)
    // Creeper over the door side and beside the strip
    climber(k, 7.35 - w / 2, 2.72, 1.05, 0.62, 95)
    climber(k, 4.45 - w / 2, 1.35, 0.5, 1.7, 70)
    k.rod(7.2 - w / 2, grade(7.2 - w / 2), 0.05, 7.1 - w / 2, 3.1, 0.05, 0.03, '#6b5a47', 5)
  })
  // Gable on Pound Hill and the end of the lower slope beside it
  const back = 6.2,
    foot = 5.2
  s.wall(
    {
      a: [west, street],
      b: [0.02, street],
      top: [
        [0, houseEaves],
        [top - west, houseRidge],
        [east - west, houseBack],
        [east - west + 0.01, back],
        [0.02 - west, foot],
      ],
      tint: sooty,
    },
    (w) => {
      pilaster(k, 0.24 - w / 2, 0.46, s.foot, houseEaves - 0.2, sooty, 0.06)
      const x = east - west - w / 2
      k.rod(x, houseBack - 0.2, 0.06, x, s.ground(east, street + 0.2), 0.06, 0.045, black, 6)
      k.box(x + 0.32, 3.7, 0.03, 0.08, 0.16, 0.05, black)
    }
  )
  const sash = { x: 1.25, y: 2.75, w: 0.86, h: 1.35 }
  s.wall({ a: [0.02, street], b: [0, 0], top: foot, tint: sooty, holes: [sash] }, (w) => {
    paintedSash(k, { ...sash, x: sash.x - w / 2 }, white)
    head(k, sash.x - w / 2, sash.y + sash.h, sash.w, sooty)
    gutter(k, -w / 2 - 0.1, w / 2, foot - 0.02, 0.17)
  })
  // Wall above the school and the lower slope
  s.wall({ a: [east, street], b: [east, lane], from: 4.4, top: houseBack, tint: sooty })
  // Gable on the lane with the door of the annexe
  const x = 1.35,
    grade0 = s.ground(west + 5.12 - x, lane - 0.3),
    y = grade0 + 0.12,
    h = Math.max(1.9, 3.5 - y)
  s.wall(
    {
      a: [east, lane],
      b: [west, lane],
      top: [
        [0, houseBack],
        [east - top, houseRidge],
        [east - west, houseEaves],
      ],
      tint: clean,
      holes: [{ x, y, w: 0.92, h, deep: 0.13 }],
    },
    (w) => {
      greenDoor(k, x - w / 2, y, h, 0.16)
      // Blind round arch over the hood
      const spring = y + h + 0.3,
        r = 0.56
      const n = 12
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * (i + 0.5)) / n
        k.box(x - w / 2 + (r + 0.17) * Math.cos(a), spring + (r + 0.17) * Math.sin(a), 0.004, 0.33, 0.15, 0.024, buff, 0, 0, a)
      }
      for (let i = 0; i < n; i++) {
        // Shadow of the recess, in slices
        const v = (i + 0.5) / n
        k.box(x - w / 2, spring + v * r, 0.002, 2 * r * Math.sqrt(1 - v * v), r / n + 0.004, 0.008, coat('gault:#7d6d50').tint)
      }
      lantern(k, x - w / 2, spring + 0.38, 0.03)
      pilaster(k, 0.26 - w / 2, 0.5, s.foot, houseBack - 0.25, clean, 0.12)
      pilaster(k, w / 2 - 0.24, 0.46, s.foot, houseEaves - 0.2, clean, 0.08)
      k.box(x + 1.45 - w / 2, y + 1.52, 0.015, 0.36, 0.26, 0.02, '#191a1c')
      const plain = { font: 'Arial', border: false, pixelsPerMetre: 700 }
      k.sign(x + 1.45 - w / 2, y + 1.575, 0.0265, 0.33, 0.06, 'SCHOOL HOUSE', 'transparent', '#e6e4dc', 0, { ...plain, height: 0.8 })
      k.sign(x + 1.45 - w / 2, y + 1.465, 0.0265, 0.24, 0.06, 'ANNEXE 1', 'transparent', '#e6e4dc', 0, { ...plain, height: 0.8 })
      k.box(2.25 - w / 2, 5.9, 0.006, 0.2, 0.2, 0.012, '#5d5140')
    }
  )

  // Slates, purple over the house and grey over the lower slope
  const e = 0.26,
    fall = (houseRidge - houseBack) / (east - top)
  slope(k, [[west - e, houseEaves - e * tilt, lane - 0.06], [west - e, houseEaves - e * tilt, street + 0.06], [top, houseRidge, street + 0.06], [top, houseRidge, lane - 0.06]], purple)
  slope(k, [[east + 0.14, houseBack - 0.14 * fall, street + 0.06], [east + 0.14, houseBack - 0.14 * fall, lane - 0.06], [top, houseRidge, lane - 0.06], [top, houseRidge, street + 0.06]], purple)
  k.rod(top, houseRidge + 0.01, lane - 0.06, top, houseRidge + 0.01, street + 0.06, 0.08, crest, 6)
  const low = (back - foot) / -east
  slope(k, [[0.2, foot - 0.2 * low, street + 0.05], [0.2, foot - 0.2 * low, -0.02], [-0.02, foot + 0.02 * low, -2.4], [east, back, -2.4], [east, back, street + 0.05]], grey)
  // Tiles bedded along the gables
  for (const z of [lane - 0.05, street + 0.05])
    for (const [x0, y0, x1, y1] of [
      [west - e, houseEaves - e * tilt, top, houseRidge],
      [top, houseRidge, east + 0.14, houseBack - 0.14 * fall],
    ])
      k.box((x0 + x1) / 2, (y0 + y1) / 2 - 0.05, z, Math.hypot(x1 - x0, y1 - y0), 0.09, 0.05, sooty, 0, 0, Math.atan2(y1 - y0, x1 - x0))
  skylight(k, [-1.35, back - (east + 1.35) * -low, 1.1], 0.95, 0.8, -Math.atan(low), 'x')
  chimney(k, top, street - 0.36, 1.05, 0.7, 6.6, 8.75)
  for (const [i, x] of [-0.3, 0, 0.3].entries()) {
    k.cyl(top + x, 8.96, street - 0.36, 0.1, 0.12, 0.42, clay, 9)
    k.cyl(top + x, 9.16 + (i % 2) * 0.02, street - 0.36, 0.125, 0.125, 0.06, clay, 9)
  }
  chimney(k, top, -7.4, 0.7, 1, 6.8, 8.75)
  pots(k, top, 8.76, -7.4, 3)
}

/** Roof light with its frame. The roof falls along x or along z. */
function skylight(k: Kit, [x, y, z]: V3, along: number, wide: number, angle: number, way: 'x' | 'z') {
  const [w, d, rx, rz] = way === 'x' ? [along, wide, 0, angle] : [wide, along, angle, 0]
  k.box(x, y + 0.03, z, w, 0.1, d, '#c9cdcd', rx, 0, rz)
  k.box(x, y + 0.055, z, w - 0.14, 0.1, d - 0.14, 'glass:#a9b7be', rx, 0, rz)
}

function schoolroom(s: Stage) {
  const { k } = s
  const y = schoolEaves
  // Forecourt: three great windows and two smaller ones
  const great: Hole[] = [4.6, 8.65].map((x) => ({ x, y: 1.55, w: 2.3, h: 2.8, deep: 0.12 }))
  const near = { x: 1.45, y: 2.2, w: 1.3, h: 1.85 }
  s.wall({ a: [0, 0], b: [11.2, 0], top: y + 0.02, tint: sooty, holes: [near, ...great] }, (w, grade) => {
    const at = (x: number) => x - w / 2
    twelve(k, { ...near, x: at(near.x) })
    for (const h of great) {
      schoolWindow(k, { ...h, x: at(h.x) }, 4, 6)
      k.box(at(h.x), h.y - 0.05, 0.04, h.w + 0.1, 0.09, 0.2, '#93493a')
      head(k, at(h.x), h.y + h.h, h.w, coat('gault:#b89768').tint)
    }
    // Middle bay a hand forward, with the tablet of the school above its window
    const [l, r] = [6.15, 11.15]
    pilaster(k, at((l + 7.5) / 2), 7.5 - l, s.foot, y - 0.25, sooty, 0.08)
    pilaster(k, at((9.8 + r) / 2), r - 9.8, s.foot, y - 0.25, sooty, 0.08)
    k.box(at(8.65), (s.foot + 1.5) / 2, 0.04, 2.3, 1.5 - s.foot, 0.08, sooty)
    k.box(at(4.6), 0, 0.001, 0.01, 0.01, 0.002, sooty)
    for (const x of [4.6, 8.65]) k.at(0, grade(at(x)), x > 5 ? 0.08 : 0, 0, () => cellar(k, at(x), 0.3, 0.95, false))
    k.rod(at(11.35), y - 0.1, 0.1, at(11.35), grade(at(11.1)), 0.1, 0.05, black, 6)
    dentils(k, -w / 2, w / 2, y + 0.02, sooty)
    gutter(k, -w / 2 + 0.2, w / 2, y - 0.02)
  })
  const last = { x: 2.2, y: 1.55, w: 2.3, h: 2.8, deep: 0.12 },
    side = { x: 6.75, y: 2.2, w: 1.55, h: 1.85 }
  s.wall({ a: [11.2, 0], b: [block.l, 0], top: y + 0.02, tint: warm, holes: [last, side] }, (w, grade) => {
    const at = (x: number) => x - w / 2
    schoolWindow(k, { ...last, x: at(last.x) }, 4, 6)
    k.box(at(last.x), last.y - 0.05, 0.04, last.w + 0.1, 0.09, 0.2, '#93493a')
    k.box(at(last.x), last.y + last.h + 0.13, 0.006, last.w + 0.3, 0.26, 0.018, '#a98263')
    twelve(k, { ...side, x: at(side.x) })
    for (const x of [last.x, side.x]) k.at(0, grade(at(x)), 0, 0, () => cellar(k, at(x), 0.3, 0.95, false))
    dentils(k, -w / 2, w / 2, y + 0.02, warm)
    gutter(k, -w / 2, w / 2 - 0.1, y - 0.02)
  })
  // Lane: sashes near the eaves between three strips, and the black door
  const from = schoolEnd,
    at0 = (x: number) => from - x
  const sashes: Hole[] = [1.67, 4.56, 9.25, 13.2, 18.4].map((x) => ({ x: at0(x), y: 2.98, w: 1, h: 1.36 }))
  const entry = s.ground(-1.3, lane - 0.3) + 0.08,
    door = { x: at0(-1.3), y: entry, w: 0.95, h: Math.max(1.95, 3.45 - entry), deep: 0.16 }
  s.wall({ a: [from, lane], b: [east, lane], top: y + 0.02, tint: clean, holes: [...sashes, door] }, (w, grade) => {
    const at = (x: number) => x - w / 2
    for (const h of sashes) {
      paintedSash(k, { ...h, x: at(h.x) }, white, { cols: 3, rows: 4, net: 1, sill: false, edge: 0.06 })
      k.box(at(h.x), h.y - 0.05, 0.03, h.w + 0.16, 0.09, 0.18, stone)
      head(k, at(h.x), h.y + h.h, h.w, clean, 0.24)
    }
    const x = at(door.x),
      h = door.h
    k.box(x, entry + h / 2, -0.13, 0.95, h, 0.05, '#232427')
    k.box(x, entry + h / 2, -0.1, 0.02, h, 0.02, '#101113')
    for (const t of both) k.box(x + t * 0.463, entry + h / 2, -0.055, 0.024, h, 0.09, '#1d1e21')
    for (const t of both)
      for (const [v, tall] of [
        [0.45, 0.55],
        [1.2, 0.7],
        [h - 0.25, 0.3],
      ])
        k.box(x + t * 0.225, entry + v, -0.101, 0.3, tall, 0.012, '#2f3034')
    k.box(x + 0.22, entry + 0.75, -0.09, 0.24, 0.07, 0.015, '#8d8f90')
    head(k, x, entry + h, 0.95, clean)
    k.box(x, entry - 0.075, 0.06, 1.05, 0.12, 0.4, stone)
    k.box(x - 0.1, entry + h + 0.95, 0.09, 0.22, 0.3, 0.16, '#dfe0dc')
    k.cyl(x - 0.12, entry + h + 0.42, 0.05, 0.12, 0.12, 0.09, '#e6e4d9', 12, Math.PI / 2)
    for (const p of [6.5, 11.3, schoolEnd - 0.26]) pilaster(k, at(at0(p)), 0.46, s.foot, y - 0.25, clean, 0.08)
    dentils(k, -w / 2, w / 2, y + 0.02, clean)
    gutter(k, -w / 2, w / 2, y - 0.02)
    k.rod(at(at0(11.8)), y - 0.05, 0.13, at(at0(11.8)), grade(at(at0(11.8))), 0.06, 0.045, black, 6)
    for (const v of [3, 7.3, 15.5]) k.box(at(at0(v)), grade(at(at0(v))) + 0.45, 0.004, 0.24, 0.16, 0.012, '#4d4334')
  })
  // East end to the yard
  const light = { x: 3.2, y: 2.6, w: 1, h: 1.5 }
  s.wall({ a: [schoolEnd, block.back], b: [schoolEnd, lane], top: y, tint: sooty, holes: [light] }, (w) => {
    paintedSash(k, { ...light, x: light.x - w / 2 }, white, { cols: 3, rows: 4 })
    head(k, light.x - w / 2, light.y + light.h, light.w, sooty)
    gutter(k, -w / 2, w / 2, y - 0.02)
  })

  // Hipped slates. The ridge runs into the roof of School House.
  const e = 0.24,
    pitch = (schoolRidge - schoolEaves) / -middle,
    low = schoolEaves - e * pitch,
    hip = 16.5,
    start = -4.15
  const f = e,
    b = lane - e,
    r = schoolEnd + e
  slope(k, [[east, low, f], [r, low, f], [hip, schoolRidge, middle], [start, schoolRidge, middle], [-3.2, schoolRidge - 1.25, middle + 2.5]], grey)
  slope(k, [[r, low, b], [east, low, b], [-3.2, schoolRidge - 1.25, middle - 2.5], [start, schoolRidge, middle], [hip, schoolRidge, middle]], grey)
  slope(k, [[r, low, f], [r, low, b], [hip, schoolRidge, middle]], grey)
  k.rod(start, schoolRidge + 0.01, middle, hip, schoolRidge + 0.01, middle, 0.085, crest, 6)
  for (const z of [f, b]) k.rod(r, low + 0.02, z, hip, schoolRidge + 0.01, middle, 0.075, crest, 6)
  for (const t of both) skylight(k, [4.5, schoolRidge - 2.7 * pitch, middle + t * 2.7], 1.25, 0.85, t * Math.atan(pitch), 'z')
}

function cupolaBlock(s: Stage) {
  const { k } = s,
    { l, r, back, front, wall, eaves, peak } = block
  const course = 3.32
  // Fire door over an iron landing
  const door = { x: 1.4, y: 1.92, w: 0.9, h: 2.02, deep: 0.14 }
  s.wall({ a: [l, 0], b: [l, front], top: wall + 0.02, tint: sooty, holes: [door] }, (w, grade) => {
    const at = (x: number) => x - w / 2
    k.box(at(door.x), door.y + door.h / 2, -0.11, door.w, door.h, 0.05, '#25272b')
    for (const t of both) k.box(at(door.x) + t * 0.42, door.y + door.h / 2, -0.08, 0.05, door.h, 0.05, '#1b1c1f')
    k.box(at(door.x) - 0.3, door.y + 0.98, -0.07, 0.12, 0.03, 0.04, '#a7abad')
    for (const t of both) k.box(at(door.x) + t * 0.438, door.y + door.h / 2, -0.045, 0.024, door.h, 0.07, '#1b1c1f')
    head(k, at(door.x), door.y + door.h, door.w, buff, 0.24)
    // Pale bricks let in down the jambs
    for (let i = 0; i < 9; i++) for (const t of both) k.box(at(door.x) + t * (0.57 - (i % 2) * 0.05), door.y + 0.12 + i * 0.225, 0.003, 0.22 - (i % 2) * 0.1, 0.07, 0.012, buff)
    for (const x of [2.32, 2.92]) {
      k.rod(at(x), course - 0.12, 0.09, at(x), 1.3, 0.09, 0.05, black, 7)
      k.rod(at(x), course - 0.1, 0.09, at(x), course - 0.1, 0, 0.05, black, 7)
      k.cyl(at(x), 1.28, 0.09, 0.07, 0.07, 0.12, black, 8)
    }
    for (const [a, b] of [
      [0, door.x - 0.62],
      [door.x + 0.62, w],
    ])
      if (b - a > 0.1) k.box(at((a + b) / 2), course, 0.025, b - a, 0.14, 0.05, sooty)
    k.at(0, grade(at(4)), 0, 0, () => cellar(k, at(4), 0.25, 1.1, true))
    pilaster(k, at(0.32), 0.62, s.foot, wall, sooty, 0.035)
    // Rainwater pipe in the corner with the school
    k.rod(at(0.1), wall - 0.1, 0.12, at(0.1), grade(at(0.1)), 0.12, 0.05, black, 7)
  })
  stair(s)
  // White window of three lights to Pound Hill
  const strip = { x: 3.65, y: course + 0.08, w: 3.4, h: 1.42, deep: 0.13 }
  s.wall({ a: [l, front], b: [r, front], top: wall + 0.02, tint: sooty, holes: [strip] }, (w) => {
    const at = (x: number) => x - w / 2
    for (const t of [-1, 0, 1]) paintedSash(k, { x: at(strip.x) + (t * strip.w) / 3, y: strip.y, w: strip.w / 3 - 0.02, h: strip.h }, white, { cols: 3, rows: 4, sill: false, edge: 0.07 })
    k.box(at(strip.x), strip.y - 0.05, 0.05, strip.w + 0.2, 0.1, 0.22, white)
    for (const [a, b] of [
      [0, strip.x - strip.w / 2 - 0.12],
      [strip.x + strip.w / 2 + 0.12, w],
    ])
      k.box(at((a + b) / 2), course, 0.025, b - a, 0.14, 0.05, sooty)
    for (const y of [4.45, 3.95]) k.box(at(0.62), y, 0.07, 0.16, 0.24, 0.12, '#26282b')
    k.rod(at(0.12), wall, 0.03, at(0.12), 1.2, 0.03, 0.015, black, 5)
  })
  s.wall({ a: [r, front], b: [r, back], top: wall + 0.02, tint: sooty }, (w) => {
    k.box(0, course, 0.025, w, 0.14, 0.05, sooty)
    k.rod(-w / 2 + 0.2, wall, 0.07, -w / 2 + 0.2, s.ground(r + 0.2, front - 0.2), 0.07, 0.045, black, 6)
  })
  const yard = { x: 3.4, y: s.ground(23.5, back - 0.4) + 0.1, w: 0.95, h: 2.1, deep: 0.14 },
    light = { x: 5.4, y: course + 0.1, w: 1, h: 1.25 }
  s.wall({ a: [r, back], b: [l, back], top: wall + 0.02, tint: sooty, holes: [yard, light] }, (w) => {
    k.box(yard.x - w / 2, yard.y + 1.05, -0.1, 0.95, 2.1, 0.05, '#2a2d31')
    head(k, yard.x - w / 2, yard.y + 2.1, 0.95, buff)
    paintedSash(k, { ...light, x: light.x - w / 2 }, white, { cols: 3, rows: 4 })
  })
  s.wall({ a: [l, back], b: [l, 0], from: 4, top: wall + 0.02, tint: sooty })

  // White cove under the eaves and the pyramid of slate
  const ring = (y: number, out: number): V3[] => [
    [l - out, y, front + out],
    [r + out, y, front + out],
    [r + out, y, back - out],
    [l - out, y, back - out],
  ]
  const steps: [y: number, out: number][] = [
    [wall - 0.02, 0.035],
    [wall + 0.06, 0.06],
    [wall + 0.34, 0.11],
    [wall + 0.5, 0.22],
    [eaves - 0.02, 0.33],
  ]
  for (let j = 1; j < steps.length; j++) {
    const p = ring(...steps[j - 1]),
      q = ring(...steps[j])
    for (let i = 0; i < 4; i++) {
      const n = (i + 1) % 4
      k.tri(p[i], p[n], q[n], white)
      k.tri(p[i], q[n], q[i], white)
    }
  }
  const lip = ring(eaves, 0.4),
    tip: V3 = [(l + r) / 2, peak, (front + back) / 2]
  for (let i = 0; i < 4; i++) {
    const n = (i + 1) % 4
    slope(k, [lip[i], lip[n], tip], grey)
    k.rod(...lip[i], ...lip[n], 0.06, black, 6)
    k.rod(...lip[i], ...tip, 0.06, crest, 6)
  }
  ventilator(k, tip)
}

/** Iron stair from the forecourt to the landing. */
function stair(s: Stage) {
  const { k } = s,
    z = 1.4,
    half = 0.5,
    x1 = block.l,
    x0 = x1 - 1.15,
    y = 1.9
  const ground = s.ground(15.4, z)
  const n = Math.max(4, Math.round((y - ground) / 0.2)),
    going = 0.25,
    foot = x0 - n * going
  k.box((x0 + x1) / 2, y - 0.04, z, x1 - x0, 0.07, 2 * half + 0.1, 'metal:#2b2d30')
  for (const t of both) {
    k.rod(x0, y - 0.05, z + t * half, foot, ground, z + t * half, 0.05, black, 5)
    k.rod(x0, y + 1, z + t * half, foot, ground + 1, z + t * half, 0.022, black, 6)
    k.rod(x0, y + 0.55, z + t * half, foot, ground + 0.55, z + t * half, 0.016, black, 5)
    for (const u of [0, 0.5, 1]) {
      const X = x0 + (foot - x0) * u,
        Y = y + (ground - y) * u
      k.rod(X, Y - 0.05, z + t * half, X, Y + 1, z + t * half, 0.022, black, 6)
    }
    k.rod(x0, s.ground(x0, z), z + t * half, x0, y, z + t * half, 0.035, black, 6)
  }
  // Rail of the landing on the side of the forecourt
  for (const h of [0.55, 1]) k.rod(x0, y + h, z + half, x1, y + h, z + half, 0.02, black, 6)
  for (let i = 0; i < 4; i++) k.rod(x0 + (i * (x1 - x0)) / 3.05, y, z + half, x0 + (i * (x1 - x0)) / 3.05, y + 1, z + half, 0.018, black, 5)
  for (let i = 1; i < n; i++) k.box(x0 - (i - 0.5) * going, y - (i * (y - ground)) / n, z, going + 0.02, 0.035, 2 * half, 'metal:#2b2d30')
}

/** Eight-sided louvred ventilator under a lead dome, with its vane. */
function ventilator(k: Kit, [x, y, z]: V3) {
  k.at(x, y, z, Math.PI / 8, () => {
    k.at(0, 0, 0, -Math.PI / 8, () => {
      // Lead dressed over the peak
      for (const t of both) {
        k.tri([-0.85, -0.2, t * 0.85], [0.85, -0.2, t * 0.85], [0.6, 0.22, t * 0.6], lead)
        k.tri([-0.85, -0.2, t * 0.85], [0.6, 0.22, t * 0.6], [-0.6, 0.22, t * 0.6], lead)
        k.tri([t * 0.85, -0.2, -0.85], [t * 0.85, -0.2, 0.85], [t * 0.6, 0.22, 0.6], lead)
        k.tri([t * 0.85, -0.2, -0.85], [t * 0.6, 0.22, 0.6], [t * 0.6, 0.22, -0.6], lead)
      }
      k.box(0, 0.32, 0, 1.2, 0.3, 1.2, 'metal:#5d6468')
      k.box(0, 0.48, 0, 1.26, 0.05, 1.26, lead)
    })
    const r = 0.6,
      foot = 0.5,
      high = 1.62
    k.cyl(0, foot + 0.09, 0, r + 0.02, r + 0.06, 0.2, lead, 8)
    k.cyl(0, (foot + high) / 2 + 0.05, 0, r * 0.86, r * 0.86, high - foot, '#6f7679', 8)
    const side = 2 * r * Math.sin(Math.PI / 8),
      apothem = r * Math.cos(Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8
      k.at(apothem * Math.sin(a), 0, apothem * Math.cos(a), a, () => {
        const bottom = foot + 0.19
        for (const t of both) k.box(t * (side / 2 - 0.035), (bottom + high) / 2, -0.03, 0.075, high - bottom, 0.07, white)
        k.box(0, high - 0.05, -0.03, side - 0.14, 0.12, 0.07, white)
        // Corners of the round head
        const half = side / 2 - 0.07,
          spring = high - 0.11 - half
        for (const t of both)
          for (let j = 0; j < 3; j++) {
            const [p, q] = [j / 3, (j + 1) / 3].map((v) => (v * Math.PI) / 2)
            k.tri([t * half, spring + half, 0.004], [t * half * Math.cos(p), spring + half * Math.sin(p), 0.004], [t * half * Math.cos(q), spring + half * Math.sin(q), 0.004], white)
          }
        for (let j = 0; j < 6; j++) k.box(0, bottom + 0.08 + j * 0.135, -0.045, side - 0.13, 0.105, 0.018, '#d9dad6', 0.55)
      })
    }
    for (const [v, out, h] of [
      [high + 0.02, 0.05, 0.05],
      [high + 0.08, 0.1, 0.07],
      [high + 0.15, 0.17, 0.07],
    ])
      k.cyl(0, v, 0, r + out, r + out - 0.03, h, white, 8)
    // Dome of lead sheets with rolls at the angles
    const base = high + 0.185,
      R = r + 0.19,
      profile: P2[] = [
        [R, 0],
        [R * 0.93, 0.07],
        [R * 0.84, 0.24],
        [R * 0.68, 0.4],
        [R * 0.42, 0.54],
        [0.09, 0.62],
      ]
    for (let i = 1; i < profile.length; i++) {
      const [p, q] = [profile[i - 1], profile[i]]
      k.cyl(0, base + (p[1] + q[1]) / 2, 0, q[0], p[0], q[1] - p[1] + 0.002, lead, 8)
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4,
          [c, d] = [Math.sin(a), Math.cos(a)]
        k.rod(p[0] * c, base + p[1], p[0] * d, q[0] * c, base + q[1], q[0] * d, 0.018, 'metal:#8f979a', 5)
      }
    }
    const up = base + 0.6
    k.cyl(0, up + 0.1, 0, 0.035, 0.1, 0.22, lead, 8)
    k.ball(0, up + 0.26, 0, 0.085, 0.075, 0.085, lead)
    k.rod(0, up + 0.25, 0, 0, up + 1.12, 0, 0.016, black, 6)
    k.ball(0, up + 1.14, 0, 0.04, 0.04, 0.04, black)
    k.at(0, up + 0.82, 0, 0.7, () => {
      k.rod(-0.24, 0, 0, 0.24, 0, 0, 0.012, black, 5)
      k.box(0.22, 0, 0, 0.22, 0.13, 0.012, black)
      k.tri([-0.36, 0, 0], [-0.2, 0.06, 0], [-0.2, -0.06, 0], black)
    })
  })
}

const model: BuildingDetail = {
  id: 'w146351826',
  name: 'St Giles Hall and School House',
  aliases: ['St Giles Hall', 'School House', 'Pound Hill School'],
  view: [-322, -737.5, -319.5, -751, 4],
  wall: sooty,
  roof: grey,
  eaves: schoolEaves,
  mass(k, site) {
    stage(k, site, 1, 12, (s) => {
      schoolHouse(s)
      schoolroom(s)
      cupolaBlock(s)
    })
    return true
  },
}
export default model
