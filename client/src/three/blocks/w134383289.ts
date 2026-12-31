import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, flat, type Point } from '../regional/homeFinish'
import { board, door, eavesBoard, onFront, opening, pipe, ridge, sash, sill, slope, type Bands, type Site, wall } from '../regional/gwydirParts'
import { shopWindow } from '../regional/burleighRowParts'
import { black, fascia, flank, grimy, keyed, lobby, pilaster, slates, sooty, strip } from '../regional/norfolkWestParts'
import { bag, clothesRail } from './burleighClothes'
import { counter, lining } from './displayJoinery'
import { mannequin } from './shopDisplays'
import { norfolkDoor } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// 9 Norfolk Street, Flea Vintage. The green shopfront and its lettering are in the photograph of
// January 2026 on https://capturingcambridge.org/petersfield/norfolk-street/9-norfolk-street/ and
// the upper floors with their pink heads in the one of 11 September 2020 on the same page.
// The flank with the two stacks is in the views of 5-7 Norfolk Street. Eaves and ridge follow the
// 2019 height survey. The back is an estimate.
const white = coat('painted:#efeee9'),
  green = '#1f8f67',
  cream = '#ece3c4',
  pink = '#dcb0b4',
  brown = coat('gault:#93795a'),
  pale = coat('gault:#a8916b')
const eaves = 9.85,
  top = 11.25,
  mid = -3.45,
  back = -7,
  low = 9.4

function vintage(k: Kit, floor: number) {
  const oak = '#76482e'
  const tweeds = ['#916336', '#475745', '#8b4039', '#465472', '#ccae81']
  k.at(2.19, floor, -0.034, 0, () => lining(k, 4.24, 3.18 - floor, 6.62, '#c4a887', '#966d4d'))
  // Two coat stands on a mahogany chest, separated by stacked cases.
  k.box(2.895, (1.05 + floor) / 2, -0.534, 2.189, 1.05 - floor, 0.778, oak)
  k.box(2.895, 1.078, -0.534, 2.235, 0.056, 0.794, '#b98e57')
  k.at(2.88, 1.106, -0.685, 0, () => {
    mannequin(k, -0.66, '#5c4533', false, 0)
    mannequin(k, 0.66, '#cdb892', true, 0)
    for (const j of [0, 1]) {
      k.box(0, 0.123 + j * 0.241, 0.233, 0.557 - j * 0.051, 0.236, 0.38, j ? '#88533a' : '#743133')
      for (const x of [-0.148, 0.148]) k.box(x, 0.123 + j * 0.241, 0.425, 0.038, 0.234, 0.022, '#bf975c')
    }
    bag(k, 0, 0.481, 0.247, '#4e653e')
  })
  for (const x of [2.59, 3.67]) {
    k.rod(x, 3.18, -0.892, x, 2.679, -0.892, 0.014, black, 5)
    k.ball(x, 2.642, -0.892, 0.094, 0.1, 0.094, 'light:#ffc170')
  }
  k.at(3.875, floor, -2.614, -Math.PI / 2, () => clothesRail(k, 3.182, tweeds, true))
  k.at(0.511, floor, -3.813, Math.PI / 2, () => clothesRail(k, 2.655, tweeds.slice(1)))
  k.at(0.123, floor + 1.178, -1.698, Math.PI / 2, () => {
    k.box(0, 0, 0.013, 0.941, 1.863, 0.051, oak)
    k.box(0, 0, 0.043, 0.834, 1.756, 0.022, 'glass:#b4c3bc')
  })
  k.at(2.128, floor, -5.69, 0, () => counter(k, 2.41, green, oak))
  for (const y of [0.585, 0.959]) {
    k.box(3.827, floor + y, -5.21, 0.58, 0.046, 1.451, oak)
    for (let i = 0; i < 4; i++) {
      const z = -4.752 - i * 0.31
      k.box(3.791, floor + y + 0.069, z, 0.284, 0.092, 0.113, tweeds[i])
      k.box(3.867, floor + y + 0.16, z, 0.133, 0.094, 0.115, tweeds[i])
    }
  }
}

function shop(k: Kit, s: Site) {
  const W = s.width,
    foot = s.foot([0, 0], [W, 0]),
    floor = s.grade(0.7, 0.3) + 0.24,
    head = 3.16
  const g = coat('painted:' + green)
  strip(k, s, [0, 0], [W, 0], [1.64, 4.1], { tops: 1.02, bands: [[99, g]] })
  k.at(0, 0, 0.02, 0, () => {
    shopWindow(k, [1.74, 4.02], [1.12, 2.9], { frame: green, panes: 2, clear: true })
  })
  vintage(k, floor)
  // Boards between the window and the uprights.
  for (const x of [1.67, 4.06]) k.box(x, 2.0, -0.02, 0.16, 2.1, 0.12, green)
  k.box(2.88, 3.03, 0.02, 2.5, 0.26, 0.1, green)
  k.box(2.88, 1.05, 0.07, 2.5, 0.1, 0.2, green)
  // Door on the left over one stone step.
  lobby(k, [0.26, 1.18], [floor, head], 0.1, false, { foot, floor: 'stone:#8d857b' })
  k.box(0.72, (foot + floor - 0.05) / 2, 0.12, 1.1, floor - 0.05 - foot, 0.3, 'stone:#857d74')
  const o = opening(0.72, 0.92, floor, head - 0.06, 0.08)
  norfolkDoor(k, o, head - 0.48, green, floor + 0.78, floor + 2.06)
  k.box(0.72, head - 0.03, -0.03, 1.0, 0.1, 0.1, green)
  k.box(0.72, floor + 0.62, -0.02, 0.3, 0.06, 0.03, '#b9a673')
  board(k, 0.72, head - 0.26, -0.055, 0.3, 0.28, (c, w, h) => {
    c.fillStyle = '#d9c68a'
    c.font = `700 ${Math.round(h * 0.86)}px Georgia,serif`
    c.fillText('9', w / 2, h * 0.54)
  }, { clear: true })
  k.box(0.13, (foot + head) / 2, 0.02, 0.26, head - foot, 0.14, green)
  for (const x of [1.41, W - 0.36]) pilaster(k, x, 0.42, [foot, head], green, { out: 0.1, foot: 0.85 - foot })
  k.box(W - 0.06, (foot + 3.5) / 2, -0.01, 0.12, 3.5 - foot, 0.04, white.tint)
  fascia(k, [0.02, W - 0.12], [head, 3.52], green, { out: 0.1, crown: 0.2, over: 0.2, flash: 0.22 })
  // Carved bracket at the right end of the board.
  k.box(W - 0.36, 3.4, 0.14, 0.2, 0.2, 0.12, dim(green, 0.9))
  k.cyl(W - 0.36, 3.3, 0.16, 0.07, 0.07, 0.2, dim(green, 0.85), 8, 0, 0, Math.PI / 2)
  board(k, 2.9, 3.33, 0.106, 2.5, 0.26, (c, w, h) => {
    c.fillStyle = green
    c.fillRect(0, 0, w, h)
    c.font = `700 ${Math.round(h * 0.86)}px "Copperplate","Copperplate Gothic Bold","Cinzel",Georgia,serif`
    c.fillStyle = '#23302a'
    c.fillText('FLEA VINTAGE', w / 2 + h * 0.03, h * 0.6, w * 0.97)
    c.fillStyle = '#eddcae'
    c.fillText('FLEA VINTAGE', w / 2, h * 0.56, w * 0.97)
  }, { scale: 480 })
}

function front(k: Kit, s: Site) {
  const W = s.width
  const bands: Bands = [[99, white]],
    ops = [1.0, 3.06].flatMap((x) => [opening(x, 1.0, 4.56, 6.42, 0.13, cream), opening(x, 0.98, 7.42, 9.12, 0.13, cream)])
  wall(k, s, [0, 0], [W, 0], { base: 3.55, tops: eaves, bands, ops }, () => {
    for (const o of ops) {
      sash(k, o, { frame: cream })
      keyed(k, o, pink)
      sill(k, o, '#e6e3dc', 0.09, 0.11, 0.1)
    }
    // Iron cross that carried a sign, a painted shield and two lamps.
    k.box(2.14, 5.18, 0.06, 0.05, 1.26, 0.05, black)
    k.box(2.14, 5.25, 0.06, 0.68, 0.05, 0.05, black)
    for (const a of [0, 0.79, 1.57, 2.36]) k.box(1.96, 5.62, 0.07, 0.24, 0.045, 0.03, black, 0, 0, a)
    k.box(1.88, 4.62, 0.01, 0.26, 0.3, 0.05, white.tint)
    for (const x of [0.2, 4.16]) {
      k.box(x, 4.2, 0.05, 0.12, 0.32, 0.1, '#e4e2da')
      k.cyl(x, 4.42, 0.16, 0.06, 0.07, 0.2, black, 8, Math.PI / 2)
    }
    k.box(4.45, 4.36, 0.05, 0.2, 0.24, 0.1, '#2b2c2f')
    k.box(1.13, 4.16, 0.04, 0.22, 0.32, 0.08, '#c79b2e')
  })
}

function sides(k: Kit, s: Site) {
  const [A, , C, D] = s.ring
  const xw = (z: number) => C[0] + ((D[0] - C[0]) * z) / D[1],
    xe = (z: number) => (A[0] * z) / A[1]
  const w: Vec2 = [xw(back), back],
    e: Vec2 = [xe(back), back]
  // Flank over the café, with the stack before the ridge and the taller wall behind it.
  flank(k, s, C, w, [[0, eaves], [-mid, top + 0.05], [Math.hypot(w[0] - C[0], back), low]], brown, [], (n) => {
    k.box(2.62, 11.05, -0.24, 1.86, 1.9, 0.52, sooty.tint)
    k.box(2.62, 12.03, -0.24, 1.96, 0.1, 0.62, grimy.tint)
    // Gable wall of the back rooms, a little proud of the rest and higher than the roof.
    k.at(0, 0, 0.06, 0, () => {
      const [a, m] = [3.55, 4.75]
      strip(k, s, [0, 0], [n, 0], [a, n - 0.02], { base: 7.4, tops: [[0, 11.5], [m - a, 11.72], [n - 0.02 - a, 9.9]], bands: [[99, pale]] })
      // Its top and the edge towards the street.
      for (const [x0, y0, x1, y1] of [
        [a, 11.5, m, 11.72],
        [m, 11.72, n - 0.02, 9.9],
      ])
        k.box((x0 + x1) / 2, (y0 + y1) / 2, -0.17, Math.hypot(x1 - x0, y1 - y0), 0.07, 0.36, '#8f8473', 0, 0, Math.atan2(y1 - y0, x1 - x0))
      strip(k, s, [a, -0.34], [a, 0], [0, 0.34], { base: 7.4, tops: 11.5, bands: [[99, pale]] })
    })
    // Lead where the slates of the café meet the wall.
    k.box(1.3, 7.42, 0.02, 2.95, 0.12, 0.05, '#8b8d8f', 0, 0, 0.434)
    k.box(3.0, 7.95, 0.02, 0.5, 0.12, 0.05, '#8b8d8f')
  })
  // Back wall and the low room behind it.
  const ops = [opening(1.3, 0.95, 4.6, 6.1), opening(3.3, 0.95, 4.6, 6.1), opening(2.3, 0.95, 7.3, 8.7)]
  wall(k, s, w, e, { tops: low, bands: [[99, sooty]], ops }, () => {
    for (const o of ops) {
      sash(k, o)
      sill(k, o, '#b7ad9a')
    }
  })
  const d = 3.05,
    lean = 0.13
  const yard = [opening(1.5, 1.2, 1.1, 2.2), opening(3.6, 0.9, s.grade(D[0] - 3.6, D[1] - 0.4) + 0.08, 2.2)]
  wall(k, s, D, A, { tops: 3.1, bands: [[99, sooty]], ops: yard }, () => {
    sash(k, yard[0], { lights: 3 })
    sill(k, yard[0], '#b7ad9a')
    door(k, yard[1], { paint: '#3c5348' })
  })
  wall(k, s, w, D, { tops: [[0, 3.1 + d * lean], [Math.hypot(D[0] - w[0], D[1] - w[1]), 3.1]], bands: [[99, sooty]] })
  slope(k, s, [[D[0], 3.1, D[1] - 0.12], [A[0], 3.1, A[1] - 0.12], [e[0], 3.1 + d * lean, back], [w[0], 3.1 + d * lean, back]] as Point[], flat('#6c6d6c'), 3.1)
}

function roof(k: Kit, s: Site) {
  const [A, , C, D] = s.ring
  const W = C[0],
    over = 0.3,
    t = (top - eaves) / -mid,
    b = (top - low) / (mid - back)
  const xw = W + ((D[0] - W) * back) / D[1],
    xe = (A[0] * back) / A[1]
  slope(k, s, [[0, eaves - over * t, over], [W + 0.06, eaves - over * t, over], [W + 0.06, top, mid], [(A[0] * mid) / A[1], top, mid]], slates, eaves)
  slope(k, s, [[(A[0] * mid) / A[1], top, mid], [W, top, mid], [xw, low - 0.2 * b, back - 0.2], [xe, low - 0.2 * b, back - 0.2]], slates, low)
  ridge(k, [(A[0] * mid) / A[1], top, mid], [W - 0.4, top, mid], '#4c4d50')
  eavesBoard(k, [0, 0], [W, 0], eaves, { trim: black, gutter: black, out: over, drop: over * t, ends: [0, 0.1] })
  eavesBoard(k, [xw, back], [xe, back], low, { trim: black, gutter: black, out: 0.2, drop: 0.2 * b })
  pipe(k, 0.02, 3.75, eaves - 0.2, 0.08, black)
}

const model: BuildingDetail = {
  id: 'w134383289',
  name: 'Flea Vintage',
  aliases: ['9 Norfolk Street'],
  view: [1161.4, -118.6, 1161.6, -110.9, 3.6],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      shop(k, s)
      front(k, s)
      sides(k, s)
      roof(k, s)
    })
    return true
  },
}
export default model
