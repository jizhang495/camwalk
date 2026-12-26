import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  boatDoor,
  flagpole,
  lights,
  footing,
  onPlan,
  railing,
  slab,
  spiral,
  stud,
  taper,
  underside,
  yard,
  type RailLook,
} from '../regional/boathouseParts'
import { caiusSpiral, caiusWall } from '../regional/boathousePlan'
import {
  coat,
  dim,
  flat,
  lid,
  on,
  panel,
  roof,
  slope,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { sheet } from '../regional/homeFinish'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The boathouse of Gonville and Caius College. The river front, the white west
// gable and the glazed wing beside the trees follow photographs of 30 June 2017
// (https://www.geograph.org.uk/photo/5626528 and https://www.geograph.org.uk/photo/5626530), 28 August 2018
// (https://www.geograph.org.uk/photo/5999926), 28 October 2018
// (https://www.geograph.org.uk/photo/6450230) and 17 February 2019
// (https://www.geograph.org.uk/photo/6566950). The Environment Agency survey of
// 2022 gives the flat between the tiled slopes and the roof of the wing. The
// openings of the north and east walls are estimates. A picture of 28 Ferry Path
// shows the white rear gable of the wing
// (https://capturingcambridge.org/chesterton-2/ferry-path/). The relief on the
// river gable is drawn as plain shapes, and the pale plates stay blank.
const look: Look = {
  brick: coat('brick:#9a6a4e'),
  red: coat('brick:#8c583f'),
  stone: '#e8e6e0',
  frame: '#6fbdb4',
}
const teal = '#7cc6be',
  louvre = '#4f9a89',
  black = '#24262a',
  white = '#eeeeec'
const tile = coat('plain:#764a3c'),
  ridge = 'slate:#b58a75'
const slip = -0.5
const wide = 15.97,
  deep = 8.1,
  deck = 3.52
const main = { eaves: 5.6, ridge: 9.1, at: 3.7 }
/** The gabled wing stands at an angle to the front. Its own plan starts at this corner. */
const corner: Vec2 = [15.12, -3.39],
  turn = Math.atan2(-3.11, 6.05),
  broad = 6.8

function windowDoor(k: Kit, x: number) {
  // French window in turquoise with a light over it, under its own hipped hood.
  const [low, transom, top, w] = [deck + 0.06, 5.72, 6.5, 1.42]
  k.at(0, 0, 0.03, 0, () => {
    k.box(x, (low + top) / 2 + 0.03, -0.01, w + 0.34, top - low + 0.1, 0.02, black)
    sheet(k, x - w / 2, x + w / 2, low, top, 0.004, teal)
    lights(k, x, transom + 0.06, top - 0.04, w - 0.12, [1, 1], teal, {
      z: 0.01,
      edge: 0.07,
      glass: 'glass:#54646a',
    })
    for (const s of [-1, 1]) {
      lights(k, x + s * (w / 4 - 0.015), low + 0.05, transom - 0.02, w / 2 - 0.09, [1, 1], teal, {
        z: 0.01,
        edge: 0.13,
        glass: 'glass:#4a5a60',
      })
      k.box(x + s * 0.06, 4.62, 0.05, 0.03, 0.2, 0.05, '#c9cdcd')
    }
  })
  const [half, eave, peak] = [w / 2 + 0.17, 6.62, 7.82]
  const slopeV = (y: number) => ((y - main.eaves) / (main.ridge - main.eaves)) * main.at
  // Cheeks, white cornice and hood.
  for (const s of [-1, 1]) {
    const u = x + s * half
    const [a, b, c]: Point[] = [
      [u, main.eaves - 0.15, 0.01],
      [u, eave, 0.01],
      [u, eave, -slopeV(eave)],
    ]
    if (s < 0) k.tri(a, b, c, dim(teal, 0.45))
    else k.tri(a, c, b, dim(teal, 0.45))
    k.box(x + s * (half + 0.05), eave + 0.05, -0.55, 0.16, 0.16, 1.2, white)
  }
  k.box(x, eave + 0.05, 0.06, 2 * half + 0.26, 0.16, 0.16, white)
  const g = 0.36,
    y = eave + 0.12
  const [l, r, f] = [x - half - g, x + half + g, 0.42]
  const apex: Point = [x, peak, -0.72],
    back: Point = [x, peak, -slopeV(peak)]
  slope(k, [[l, y, f], [r, y, f], apex], tile)
  for (const u of [l, r]) {
    slope(k, [[u, y, f], apex, back, [u, y, -slopeV(y) - 0.05]], tile)
    k.rod(u, y + 0.03, f, apex[0], apex[1] + 0.02, apex[2], 0.06, ridge, 5)
  }
  k.rod(...apex, ...back, 0.06, ridge, 5)
  lid(
    k,
    [
      [l, f],
      [r, f],
      [r, -0.6],
      [l, -0.6],
    ],
    y - 0.02,
    '#3c3b3b',
    true
  )
  k.box(x, y, f + 0.02, r - l, 0.07, 0.06, black)
}

const windows = [2.1, 5.35, 8.55, 11.55, 14.4]
/** The eaves of the river front stop at every window. */
function eavesFront(k: Kit) {
  const out = 0.42,
    low = main.eaves - out * ((main.ridge - main.eaves) / main.at)
  const cuts = [-0.34, ...windows.flatMap((x) => [x - 0.86, x + 0.86]), wide + 0.34]
  for (let i = 0; i < cuts.length; i += 2) {
    const [a, b] = [cuts[i], cuts[i + 1]]
    slope(
      k,
      [
        [a, low, out],
        [b, low, out],
        [b, main.eaves, 0],
        [a, main.eaves, 0],
      ],
      tile
    )
    underside(
      k,
      [
        [a, low - 0.01, out],
        [b, low - 0.01, out],
        [b, low - 0.01, 0],
        [a, low - 0.01, 0],
      ],
      '#35373a'
    )
    k.box((a + b) / 2, low - 0.02, out + 0.04, b - a, 0.1, 0.1, black)
    for (const u of [a, b]) k.box(u, low + 0.1, out / 2, 0.03, 0.2, out, black)
  }
  for (const u of [-0.34, wide + 0.34])
    k.at(u, 0, 0, -Math.PI / 2, () =>
      stud(k, [out + 0.05, low - 0.13], [0, main.eaves - 0.13], 0.24, black, 0, 0.045)
    )
}

function front(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  const doors = [2.95, 8.25, 13.3]
  const widths = [3.35, 3.25, 2.95]
  const low = doors.map((x, i) => footing(grade, x, widths[i]))
  wall(k, [0, 0], [wide, 0], main.eaves, look, {
    base: foot,
    lights: doors.map(
      (x, i): Light => ({ x, w: widths[i], low: low[i], top: 3.0, panes: 'open', head: 'none', deep: 0.12 })
    ),
    more: () => {
      doors.forEach((x, i) => {
        boatDoor(k, x, low[i], 3, widths[i], teal, { z: -0.07, dark: 0.82 })
        k.box(x, 3.13, 0.03, widths[i] + 0.55, 0.26, 0.08, teal)
      })
      for (const x of [0.55, 5.35, 6.1, 10.55, 11.35, 15.45]) {
        k.box(x, (grade(x, -0.1) + deck) / 2, 0.06, 0.08, deck - grade(x, -0.1), 0.08, black)
        k.box(x, grade(x, -0.1) + 0.06, 0.06, 0.1, 0.12, 0.1, '#d8d4cc')
      }
      // White cornice blocks under the eaves and thin black pipes between the windows.
      for (const [a, b] of [
        [0.1, 1.1],
        [3.1, 4.3],
        [6.3, 7.5],
        [9.4, 10.5],
        [12.4, 13.5],
        [15.3, 15.9],
      ]) {
        k.box((a + b) / 2, 5.13, 0.05, b - a - 0.2, 0.13, 0.12, white)
        k.box((a + b) / 2, 5.24, 0.08, b - a, 0.1, 0.18, white)
        k.box((a + b) / 2, (deck + 5.1) / 2, 0.06, 0.07, 5.1 - deck, 0.07, black)
      }
      for (const x of windows) windowDoor(k, x)
      k.ball(10, 5, 0.14, 0.16, 0.12, 0.12, '#dfe3e2')
      k.box(10, 5.1, 0.12, 0.34, 0.1, 0.24, black)
    },
  })
  // Black balcony, which runs on over the entrance.
  slab(k, [-0.12, wide + 0.7], [-0.98, 0.02], deck, 0.08, '#4b4e50')
  slab(k, [-0.14, wide + 0.4], [-1.02, -0.9], deck + 0.04, 0.24, black)
  slab(k, [-0.14, -0.04], [-1.0, 0], deck + 0.04, 0.24, black)
  for (let u = 0.6; u < wide; u += 2.5) slab(k, [u - 0.04, u + 0.04], [-0.95, 0], deck - 0.06, 0.16, black)
  const rail: RailLook = { high: 1.08, bay: 2.1, bars: [0.1], every: 0.14, thick: 0.035, tint: black }
  railing(k, [0, deck, -0.94], [wide + 0.3, deck, -0.94], rail)
  railing(k, [0, deck, -0.94], [0, deck, 0], rail)
  for (const u of [2.95, 8.25, 13.3]) k.box(u, 3.36, 0.5, 0.5, 0.05, 0.12, '#c8ccc9')
}

function westGable(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  wall(k, [0, deep], [0, 0], main.eaves, look, {
    base: foot,
    more: (w) => {
      // Two shallow blind windows, lamps and a pale plate.
      for (const x of [2.15, 5.6]) {
        k.box(x, 4.2, 0.012, 1.3, 0.075, 0.035, dim(look.brick.tint.slice(6), 0.34))
        k.box(x, 5.02, 0.01, 1.42, 0.09, 0.025, dim(look.brick.tint.slice(6), 0.42))
      }
      for (const x of [2.05]) k.cyl(x, 2.05, 0.06, 0.17, 0.17, 0.08, '#e3e6e4', 14, Math.PI / 2)
      k.cyl(5.9, 2.05, 0.08, 0.07, 0.07, 0.24, '#6b7073', 10)
      k.box(6.85, grade(0, 1.2) + 0.62, 0.02, 1.25, 0.42, 0.05, '#d9cdb8')
      // Brackets in white below the gable.
      for (const [a, b] of [
        [0.1, 0.9],
        [3, 5.2],
        [w - 0.9, w - 0.1],
      ]) {
        k.box((a + b) / 2, 5.4, 0.06, b - a - 0.24, 0.14, 0.14, white)
        k.box((a + b) / 2, 5.51, 0.08, b - a, 0.1, 0.18, white)
      }
      k.box(w / 2, 5.61, 0.1, w + 0.5, 0.1, 0.24, black)
      const [l, r] = [-0.12, w + 0.12],
        m = w - main.at,
        top = main.ridge - 0.12
      k.tri([l, 5.66, 0.16], [r, 5.66, 0.16], [m, top, 0.16], '#ecedec')
      relief(k, m, 6.75)
    },
  })
}
/** Crossed oars, a shield and three letters stand out a little from the white boards. */
function relief(k: Kit, x: number, y: number) {
  const line = '#d3d5d6',
    z = 0.18
  for (const s of [-1, 1]) {
    stud(k, [x - s * 1.05, y - 0.85], [x + s * 0.8, y + 0.95], 0.045, line, z, 0.05)
    stud(k, [x + s * 0.55, y + 0.7], [x + s * 0.83, y + 0.98], 0.15, line, z, 0.05)
  }
  const arc = (cx: number, cy: number, r: number, from: number, to: number) => {
    for (let i = 0; i < 9; i++) {
      const [a, b] = [i, i + 1].map((j) => from + ((to - from) * j) / 9)
      stud(
        k,
        [cx + r * Math.cos(a), cy + r * Math.sin(a)],
        [cx + r * Math.cos(b), cy + r * Math.sin(b)],
        0.075,
        line,
        z + 0.01,
        0.05
      )
    }
  }
  arc(x - 0.62, y + 0.05, 0.21, 0.8, 5.5)
  arc(x + 0.62, y + 0.05, 0.21, 0.8, 5.5)
  k.box(x - 0.1, y - 0.62, z + 0.01, 0.075, 0.4, 0.05, line)
  arc(x - 0.06, y - 0.52, 0.1, -1.57, 1.57)
  arc(x - 0.06, y - 0.72, 0.11, -1.57, 1.57)
  k.box(x, y + 0.12, z + 0.01, 0.42, 0.34, 0.05, line)
  k.tri([x - 0.21, y - 0.05, z + 0.035], [x, y - 0.28, z + 0.035], [x + 0.21, y - 0.05, z + 0.035], line)
  k.ball(x, y + 0.48, z, 0.17, 0.12, 0.04, line)
}

/** One of the turquoise ventilators on the ridge. The first carries a clock and a weathercock. */
function ventilator(k: Kit, u: number, clock: boolean) {
  const v = main.at,
    y = main.ridge
  const pale = flat('#8fd3cb'),
    green = flat(louvre)
  taper(k, u, v, [y - 0.78, y + 0.42], [0.84, 0.92], [0.55, 0.6], pale)
  taper(k, u, v, [y + 0.4, y + 1.2], [0.57, 0.62], [0.42, 0.46], green)
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6
    k.box(u, y + 0.4 + 0.8 * t, -v, 1.18 - 0.3 * t, 0.045, 1.28 - 0.3 * t, dim(louvre, 0.42))
  }
  k.box(u, y + 1.24, -v, 1.22, 0.1, 1.28, teal)
  if (!clock) return
  taper(k, u, v, [y + 1.28, y + 2.4], [0.44, 0.47], [0.27, 0.29], flat(teal))
  k.box(u, y + 2.44, -v, 0.82, 0.1, 0.84, teal)
  k.at(u, y + 1.86, -v + 0.385, 0, () => {
    k.cyl(0, 0, 0, 0.23, 0.23, 0.07, white, 18, Math.PI / 2 - 0.16)
    k.box(0.0, 0.06, 0.05, 0.02, 0.14, 0.02, black)
    k.box(0.05, 0.0, 0.05, 0.11, 0.02, 0.02, black)
  })
  k.cyl(u, y + 2.95, -v, 0.015, 0.02, 0.95, '#3a3d40', 5)
  k.box(u, y + 2.78, -v, 0.6, 0.02, 0.02, '#3a3d40')
  k.box(u, y + 2.78, -v, 0.02, 0.02, 0.6, '#3a3d40')
  k.ball(u, y + 3.5, -v, 0.2, 0.1, 0.04, '#33363a')
  k.box(u + 0.2, y + 3.6, -v, 0.07, 0.2, 0.03, '#33363a')
  k.box(u - 0.22, y + 3.6, -v, 0.2, 0.05, 0.03, '#33363a', 0, 0, -0.6)
}

function rear(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  // A flat with turquoise edges lies between tiled slopes on three sides.
  const [low, high] = [5.5, 8.5]
  const [l, r, f, b] = [-0.35, 15.85, 4.4, 19.8]
  const [il, ir, ib] = [4.3, 12.6, 17.4]
  slope(
    k,
    [
      [l, low, -f],
      [l, low, -b],
      [il, high, -ib],
      [il, high, -f],
    ],
    tile
  )
  slope(
    k,
    [
      [l, low, -b],
      [r, low, -b],
      [ir, high, -ib],
      [il, high, -ib],
    ],
    tile
  )
  slope(
    k,
    [
      [r, low, -f],
      [r, low, -b],
      [ir, high, -ib],
      [ir, high, -f],
    ],
    tile
  )
  slope(
    k,
    [
      [il, 8.36, -f],
      [ir, 8.36, -f],
      [ir, 8.36, -ib],
      [il, 8.36, -ib],
    ],
    flat('#8b9092')
  )
  k.box(il, high + 0.05, -(f + ib) / 2 - 0.2, 0.24, 0.26, ib - f, teal)
  k.box((il + ir) / 2, high + 0.05, -ib, ir - il + 0.2, 0.26, 0.24, teal)
  k.box(ir, high + 0.05, -(5 + ib) / 2, 0.24, 0.26, ib - 5, teal)
  k.box(l - 0.03, low, -(deep + b) / 2 - 0.2, 0.1, 0.1, b - deep, black)
  // Plant on the flat: one more ventilator and a glazed ridge.
  taper(k, 5.6, 12.5, [8.36, 9.2], [0.65, 0.65], [0.5, 0.5], flat(louvre))
  k.box(5.6, 9.24, -12.5, 1.25, 0.09, 1.25, teal)
  roof(k, {
    u: [7.6, 11.2],
    v: [9.5, 11.7],
    along: 'v',
    eaves: 8.4,
    ridge: 9.15,
    ends: ['gable', 'gable'],
    over: 0.05,
    verge: 0.05,
    cover: flat(teal),
    board: teal,
    gutter: false,
  })
  railing(k, [7, 8.4, 6.6], [11.6, 8.4, 6.6], { tint: '#c5cacb', bars: [0.55], thick: 0.04 })
  // Low flat behind the last slope.
  slope(
    k,
    [
      [0.6, 5.35, -19.2],
      [15.5, 5.35, -19.2],
      [13.62, 5.35, -21.9],
      [2.39, 5.35, -21.93],
      [0.02, 5.35, -18.6],
    ],
    flat('#83888a')
  )
  const pane = (x: number, w = 1.1, low = 4, top = 5): Light => ({
    x,
    w,
    low,
    top,
    panes: [2, 1],
    head: 'brick',
  })
  wall(k, [0.02, 17.98], [0, deep], low + 0.1, look, {
    base: foot,
    more: (w) => {
      // French window at the head of the spiral stair.
      k.box(w - 3, 4.55, 0.02, 1.86, 2.1, 0.06, teal)
      for (const s of [-1, 1])
        lights(k, w - 3 + s * 0.45, 3.58, 5.5, 0.84, [1, 1], teal, { z: 0.045, edge: 0.1 })
      k.cyl(w - 4.7, 4.95, 0.06, 0.17, 0.17, 0.08, '#e3e6e4', 14, Math.PI / 2)
      downpipe(k, w - 0.15, 5.4, grade(-0.2, 8.4))
      k.box(w / 2, 5.38, 0.06, w, 0.14, 0.14, white)
    },
  })
  slab(k, [-1.35, 0], [10.4, 12], 3.52, 0.08, '#9ea4a6')
  if (k.scope === 'district') {
    spiral(
      k,
      [caiusSpiral.u, caiusSpiral.v],
      [grade(caiusSpiral.u, caiusSpiral.v), 3.52],
      caiusSpiral.r,
      [Math.PI * 2.4, Math.PI * 0.55],
      '#aab0b2',
      '#9aa0a2'
    )
    for (const v of [12])
      railing(k, [-1.35, 3.52, v], [0, 3.52, v], { tint: '#aab0b2', every: 0.14, thick: 0.035 })
    railing(k, [-1.35, 3.52, 10.9], [-1.35, 3.52, 12], { tint: '#aab0b2', every: 0.14, thick: 0.035 })
  }
  wall(k, [2.39, 21.93], [0.02, 17.98], 5.5, look, { base: foot })
  wall(k, [13.62, 21.9], [2.39, 21.93], 5.5, look, {
    base: foot,
    lights: [
      pane(2.2),
      pane(5.6),
      pane(9),
      { ...pane(2.2), low: 1.2, top: 2.4 },
      { ...pane(9), low: 1.2, top: 2.4 },
    ],
    more: () => {
      k.box(5.6, grade(8, 22.1) + 1.05, 0.02, 1.05, 2.1, 0.06, teal)
    },
  })
  wall(k, [15.51, 19.46], [13.62, 21.9], 5.5, look, { base: foot })
  wall(k, [15.34, 11.68], [15.51, 19.46], 5.5, look, { base: foot, lights: [pane(2), pane(5.4)] })
}

/** White pargetting in the rear gable of the wing, with small raised diamonds between black boards. */
function pargetting(k: Kit, x: number) {
  const [low, top] = [4.36, 6.26],
    [l, r] = [-0.42, 7]
  k.tri([l, low, 0.06], [r, low, 0.06], [x, top, 0.06], '#ecedec')
  const height = (u: number) => low + (top - low) * (u < x ? (u - l) / (x - l) : (r - u) / (r - x))
  for (let row = 0; row < 5; row++)
    for (let u = l + 0.6 + (row % 2) * 0.26; u < r - 0.4; u += 0.52) {
      const y = low + 0.3 + row * 0.3
      if (y + 0.3 < height(u)) k.box(u, y, 0.065, 0.2, 0.2, 0.03, '#dcdedf', 0, 0, Math.PI / 4)
    }
  k.box((l + r) / 2, low - 0.04, 0.08, r - l, 0.14, 0.12, black)
  for (const u of [l, r]) stud(k, [u, low + 0.02], [x, top + 0.05], 0.2, black, 0.4, 0.1)
}

function wing(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  // The clubroom wing in its own plan: a boat door below and glass under an open gable.
  const [c, s] = [Math.cos(turn), Math.sin(turn)]
  const plan = (u: number, v: number): Vec2 => [corner[0] + u * c - v * s, corner[1] + u * s + v * c]
  const land = (u: number, v: number) => grade(...plan(u, v))
  const mid = 3.45,
    out = 1.55,
    loggia = 1.75
  const [front, back] = [8.05, 7.12]
  k.at(corner[0], 0, -corner[1], turn, () => {
    const low = footing(land, 3.75, 3)
    wall(k, [0, 0], [broad, 0], deck - 0.02, look, {
      base: foot,
      lights: [{ x: 3.75, w: 3, low, top: 2.95, panes: 'open', head: 'none', deep: 0.12 }],
      more: () => {
        boatDoor(k, 3.75, low, 2.95, 3, teal, { z: -0.07, dark: 0.82 })
        k.box(3.75, 3.08, 0.03, 3.5, 0.26, 0.08, teal)
        for (const x of [0.12, broad - 0.12])
          k.box(x, (land(x, -0.1) + deck) / 2, 0.06, 0.08, deck - land(x, -0.1), 0.08, black)
        for (const x of [0.85, 6.1]) k.cyl(x, 2.35, 0.06, 0.17, 0.17, 0.08, '#e3e6e4', 14, Math.PI / 2)
      },
    })
    // The wall beside the entrance with its pale plate.
    wall(k, [0, 3.4], [0, 0], deck - 0.02, look, {
      base: foot,
      more: () => k.box(1.7, 2.1, 0.02, 0.85, 1.05, 0.05, '#cfc4b4'),
    })
    slab(k, [-0.12, broad + 0.12], [-0.12, 0.02], deck + 0.04, 0.26, black)
    slab(k, [-0.12, 0.02], [0, 3.4], deck + 0.04, 0.26, black)
    slab(k, [broad - 0.02, broad + 0.12], [0, loggia + 1.4], deck + 0.04, 0.26, black)
    slab(k, [0, broad], [0, loggia + 0.1], deck, 0.1, '#8f8c86')
    const rail: RailLook = { high: 1.08, bay: 1.7, bars: [0.1], every: 0.14, thick: 0.035, tint: black }
    railing(k, [0, deck, 0.05], [broad, deck, 0.05], rail)
    railing(k, [0.03, deck, 0.05], [0.03, deck, loggia], rail)
    railing(k, [broad - 0.03, deck, 0.05], [broad - 0.03, deck, loggia], rail)
    const under = (u: number) => front - (Math.abs(u - mid) / (mid + 0.5)) * (front - 5.2) - 0.36
    // Glass across the wing behind the open corner, in turquoise frames.
    k.at(0, 0, -loggia, 0, () => {
      const [l, r] = [0.75, 5.7]
      const glass = 'glass:#5b6a6e'
      sheet(k, 0, r, deck, 5.2, 0, glass)
      for (const [p, q] of [
        [l - 0.4, mid],
        [mid, r],
      ]) {
        const [a, b] = [under(p), under(q)]
        const m = Math.min(a, b)
        sheet(k, p, q, 5.2, m, 0, glass)
        k.tri([p, m, 0], [q, m, 0], a > b ? [p, a, 0] : [q, b, 0], glass)
      }
      panel(k, r, broad, deck, under(broad) + 0.1, 0.01, look.brick)
      const n = 6
      for (let i = 0; i <= n; i++) {
        const x = 0.05 + ((r - 0.1) * i) / n
        k.box(x, (deck + under(x)) / 2, 0.03, 0.09, under(x) - deck, 0.1, teal)
      }
      for (const y of [deck + 0.08, 5.2, 6.4]) {
        const reach = y > 6 ? 1.15 : 3
        k.box(y > 6 ? mid : r / 2, y, 0.03, y > 6 ? 2 * reach + 0.6 : r, 0.11, 0.1, teal)
      }
    })
    on(k, [0, 3.4], [0, loggia], (w) => {
      panel(k, 0, 0.5, deck, 5.25, 0, look.brick)
      lights(k, (w + 0.5) / 2, deck + 0.05, 5.2, w - 0.5, [2, 1], teal, { z: 0, edge: 0.08 })
    })
    // Its top follows the tiles, which fall to the back and bend over the ridge.
    wall(
      k,
      [broad, loggia],
      [broad, 15],
      [
        [0, 5.38],
        [11.53, 4.91],
        [12.93, 4.79],
        [15 - loggia, 4.75],
      ],
      look,
      {
        base: foot,
        more: () => {
          for (const x of [3, 6.5, 10]) lights(k, x, 3.45, 4.3, 1.2, [2, 1], teal, { z: 0.01 })
        },
      }
    )
    const eave = (v: number, y: number, u = broad + 0.5): Point => [u, y - 0.02, -v]
    underside(
      k,
      [eave(loggia, 5.015), eave(loggia, 5.38, broad), eave(15.5, 4.7, broad), eave(15.5, 4.45)],
      '#35373a'
    )
    on(k, [broad, 0], [broad, loggia], (w) => panel(k, 0, w, foot, deck, 0, look.brick))
    on(k, [broad, 15], [-4.09, 15.2], (w) => {
      panel(k, 0, w, foot, 4.35, 0, look.brick)
      // Beside the gable the wall rises to the tiles.
      panel(k, 7.1, w, 4.35, 4.61, 0, look.brick)
      lights(k, 8.6, 1.3, 2.5, 1.2, [2, 1], teal, { z: 0.01 })
      pargetting(k, broad - mid)
    })
    wall(
      k,
      [-4.09, 15.2],
      [-6.69, 13.5],
      [
        [0, 4.6],
        [3.106, 5.31],
      ],
      look,
      { base: foot }
    )
    // White posts and the trussed white soffit of the gable.
    for (const x of [0.12, broad - 0.12]) k.box(x, (deck + 5.2) / 2, -0.12, 0.13, 5.3 - deck, 0.13, white)
    const [e0, e1] = [5.15, 4.45]
    const R0: Point = [mid, front, out],
      R1: Point = [mid, back, -9.2],
      R2: Point = [mid, 6.36, -15.5],
      valley: Point = [-0.2, 4.36, -15.55]
    const [L0, L1]: Point[] = [
      [-0.55, e0, out],
      [-0.55, e0 - 0.35, -9.2],
    ]
    const [E0, E2]: Point[] = [
      [broad + 0.5, e0, out],
      [broad + 0.5, e1, -15.5],
    ]
    // The ridge falls to the back, so each side is folded along a line which keeps it convex.
    for (const face of [
      [R0, R1, E2],
      [R1, R2, E2],
      [R0, E2, E0],
      [R0, R1, L1],
      [R0, L1, L0],
      [R1, R2, valley],
      // This side runs on under the rear range, which it meets in a valley.
      [R1, valley, [-4.6, e1, -15.6], [-7, 5.14, -13.95], [-6.5, back, -9.2]],
    ] as Point[][])
      slope(k, face, tile)
    k.rod(...R0, ...R1, 0.075, ridge, 5)
    k.rod(...R1, ...R2, 0.075, ridge, 5)
    for (const s of [-1, 1]) {
      const tip = s < 0 ? -0.55 : broad + 0.5
      const d = 0.1
      underside(
        k,
        [
          [tip, e0 - d, out],
          [mid, front - d, out],
          [mid, front - d - 0.36, -loggia],
          [tip, e0 - d - 0.12, -loggia],
        ],
        '#e3e4e3'
      )
      k.at(0, 0, out, 0, () => {
        stud(k, [tip, e0 - 0.03], [mid, front - 0.03], 0.09, black, 0.03, 0.05)
        stud(k, [tip, e0 - 0.19], [mid, front - 0.19], 0.24, white, 0, 0.08)
      })
      // Rafters below the boards.
      for (const z of [0.75, 0, -0.85]) {
        const fall = 0.087 * (out - z)
        k.at(0, 0, z, 0, () =>
          stud(k, [tip, e0 - 0.24 - fall / 2], [mid, front - 0.26 - fall], 0.16, white, 0, 0.08)
        )
      }
      k.rod(mid, 6.35, 0.75, s < 0 ? 0.2 : broad - 0.2, 5.5, 0.75, 0.018, '#c8cccc', 5)
      const end = s > 0 ? [e1, 15.5] : [e0 - 0.35, 9.2]
      k.rod(tip, e0 - 0.05, out, tip, end[0] - 0.05, -end[1], 0.055, black, 5)
    }
    k.rod(mid, front - 0.3, 0.75, mid, 6.3, 0.75, 0.018, '#c8cccc', 5)
    k.ball(mid, 6.34, 0.75, 0.08, 0.08, 0.05, white)
  })
}

function link(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  // Glazed entrance between the two, and the roof which joins them.
  on(k, [15.3, -0.02], [16.77, -0.41], (w) => {
    const y = grade(16, -0.8) + 0.03
    sheet(k, 0, w, foot, 5.3, 0, 'glass:#56666a')
    for (const x of [0.06, w - 0.06]) k.box(x, (y + 5.3) / 2, 0.03, 0.13, 5.3 - y, 0.12, teal)
    k.box(w / 2 + 0.08, (y + 5.3) / 2, 0.03, 0.07, 5.3 - y, 0.1, teal)
    for (const h of [2.4, 3.4, deck + 0.12, 4.65, 5.25])
      k.box(w / 2, h, 0.03, w, 0.13, 0.11, h > 3.3 && h < 3.7 ? black : teal)
    // Door with a wide turquoise frame.
    lights(k, w / 2 + 0.38, y, 2.34, 0.78, [1, 1], teal, { z: 0.05, edge: 0.14 })
    k.box(w / 2 + 0.12, 1.15, 0.12, 0.035, 0.5, 0.05, '#d5d8d8')
  })
  slope(
    k,
    [
      [15.6, 5.35, 0.55],
      [18.6, 5.35, 0.55],
      [18.6, 7.1, -2.3],
      [15.6, 7.1, -2.3],
    ],
    tile
  )
  k.box(16.9, 5.33, 0.56, 2.4, 0.1, 0.1, black)
  // The flat ends at the slope of the rear range and at the ridge of the wing behind it.
  slope(
    k,
    [
      [14.1, 7.06, -2.3],
      [19.9, 7.06, -2.3],
      [19.9, 7.06, -4.65],
      [14.1, 7.06, -7.63],
    ],
    flat('#8b9092')
  )
  k.box(17.3, 7.13, -2.3, 3.6, 0.2, 0.16, teal)
}

const model: BuildingDetail = {
  id: 'w14021783',
  name: 'Gonville and Caius Boathouse',
  aliases: ['Caius Boathouse'],
  view: [676, -965.1, 694.3, -997.1, 3.6],
  wall: look.brick.tint,
  roof: 'slate:#9b6552',
  eaves: 5.5,
  mass(k, site) {
    onPlan(k, site, 0, slip, (grade) => {
      const foot = Math.min(-0.3, grade(0, -0.2), grade(0, 8), grade(wide, -0.2), grade(21, -6.6)) - 0.25
      front(k, foot, grade)
      westGable(k, foot, grade)
      roof(k, {
        u: [0, wide],
        v: [0, deep],
        along: 'u',
        eaves: main.eaves,
        ridge: main.ridge,
        at: main.at,
        ends: ['gable', 'gable'],
        over: 0,
        verge: 0.34,
        cover: tile,
        board: black,
        gutter: black,
      })
      eavesFront(k)
      k.box(wide / 2, main.ridge + 0.03, -main.at, wide + 0.6, 0.09, 0.22, ridge)
      wall(
        k,
        [wide, 0.2],
        [wide, deep],
        [
          [0, main.eaves],
          [main.at - 0.2, main.ridge - 0.1],
          [deep - 0.2, main.eaves],
        ],
        look,
        { base: 5 }
      )
      ;[3.85, 7.8, 11.75].forEach((u, i) => ventilator(k, u, i === 0))
      rear(k, foot, grade)
      link(k, foot, grade)
      wing(k, foot, grade)
      flagpole(k, 0.3, -1.12, deck - 0.2, 12.1)
      if (k.scope !== 'district') return
      // Low garden wall with a pale coping, and the tarmac of the slipway.
      const [a, b] = caiusWall
      on(k, a, b, (w) => {
        const y = Math.min(grade(...a), grade(...b))
        k.box(w / 2, (y - 0.2 + 0.55) / 2, 0, w, 0.95, 0.24, look.brick.tint)
        k.box(w / 2, y + 0.62, 0, w + 0.06, 0.08, 0.32, '#cfcac0')
      })
      yard(k, slip, [
        [0, 0],
        [1.2, -3.4],
        [15, -12],
        [23, -9.5],
        [16, 0],
      ])
    })
    return true
  },
}
export default model
