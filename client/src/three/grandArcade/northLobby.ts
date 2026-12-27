import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { escalatorBank } from './courtFurniture'
import { first } from './levels'
import { liftDoor } from './liftPlan'
import { cream, marble } from './floor'
import { north, northApron, northBend, northLiftEdge, northLobbyEdge, northTurn, rise } from './plan'
import { stairFlight } from './stairFlight'
import { stairBank } from './stairs'
import { face as panel, lift } from './southLobby'
import { northDeck, northEscalator, northHead, northLift, northMouth } from './upperNorth'

// w41529508. AccessAble's November 2017 survey shows the level lettering,
// striped ashlar, brushed steel lift doors and return to the street.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/grand-arcade
const head = 3.7
const buff = 'portland:#f4debb'
const bronze = 'metal:#49413a'
const heel = 'stone:#817264'
const copper = '#a56239'
const flags = ['#ab9c89', '#b7a89c', '#b8a996', '#b5a690', '#a39687']

const between = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

function paving(k: Kit, night: boolean, rain: boolean) {
  const next = rng(41529508)
  const [a, , c, d, e, f, g] = north
  // Break the field at the corner and both changes of grade.
  function patch(
    l: Vec2,
    r: Vec2,
    end: Vec2,
    start: Vec2,
    cols: number,
    rows: number,
    street = false,
    upper = false
  ) {
    const apron = end === d
    function at(u: number, v: number, level: number): [number, number, number] {
      const [x, s] = apron ? northApron(u, v) : between(between(l, start, v), between(r, end, v), u)
      if (level === head) return [x, head, -s]
      return [x, (upper ? first : rise(x, s)) + level + (apron ? 0.013 * u : 0), -s]
    }
    // Fade the downlights into the skirting, including the inside of the bend.
    function light(u: number, v: number) {
      const across = start[1] <= 129.5
      const edge = across ? Math.min(u, 1 - u) : l === northTurn ? Math.min(u, 1 - v) : Math.min(v, 1 - v)
      const phase = across
        ? (l[1] + v * (start[1] - l[1]) - 106.8) / 2.486
        : (l[0] + u * (r[0] - l[0]) - 74.5) / 3
      return Math.min(1, 0.51 + edge * 2.9) * ((night ? 0.77 : 0.84) + 0.064 * Math.cos(phase * Math.PI * 2))
    }
    function face(u: number, v: number, right: number, back: number, level: number, tint: string) {
      const a = at(u, v, level),
        b = at(right, v, level),
        c = at(right, back, level),
        d = at(u, back, level)
      const first = light(u, v),
        last = light(right, back)
      const ribbed = tint.startsWith('grate:')
      const near: Vec2 = [0, u * 2.35],
        far: Vec2 = [0, right * 2.35]
      k.tri(
        a,
        b,
        c,
        tint,
        ribbed ? [near, far, far] : undefined,
        level ? undefined : [first, light(right, v), last]
      )
      k.tri(
        a,
        c,
        d,
        tint,
        ribbed ? [near, far, near] : undefined,
        level ? undefined : [first, last, light(u, back)]
      )
    }
    if (!upper) face(0, 1, 1, 0, head, street ? '#756d63' : '#f4ead8')
    if (apron) {
      // Follow the nine collision panels with one last row of stone,
      // a ribbed entrance mat and a narrow channel against the street.
      for (let j = 0; j < 3; j++) {
        const v = j / 3,
          back = (j + 1) / 3
        face(0, v, 1 / 3, back, 0, 'enamel:' + flags[j])
        face(1 / 3, v, 0.354, back, 0, bronze)
        face(0.354, v, 2 / 3, back, 0, 'grate:#56535a')
        face(2 / 3, v, 0.974, back, 0, 'grate:#56535a')
        face(0.974, v, 1, back, 0, bronze)
        k.groundWall(at(1, v, 0), at(1, v, -0.04), at(1, back, -0.04), at(1, back, 0), bronze)
      }
      return
    }
    face(0, 0, 1, 1, -0.007, '#8c7860')
    for (let j = 0; j < rows; j++) {
      const palette = street ? flags : !upper && l[1] === 117 && j === 10 ? marble : cream
      for (let i = 0; i < cols; i++) {
        const tint = palette[Math.floor(next(palette.length))]
        face(i / cols, j / rows, (i + 0.993) / cols, (j + 0.992) / rows, 0, 'enamel:' + tint)
      }
    }
  }

  const [, west, corner, , turn] = northLobbyEdge
  const [, right, bank, , , , , base] = northLiftEdge
  const joint = between(base, f, (turn[1] - base[1]) / (f[1] - base[1]))
  patch(a, g, [72, 106.1], west, 6, 3)
  patch(corner, [68.95, 106.1], [68.95, 108.4], [65.75, 108.4], 5, 4)
  patch([68.95, 106.1], [72, 106.1], right, [68.95, 108.4], 5, 4)
  patch([68.95, 108.4], right, bank, [68.95, 117], 5, 16)
  patch([68.95, 117], bank, base, [68.95, 127], 5, 20)
  patch([65.75, 119.6], [68.95, 119.6], [68.95, 122], [65.75, 122], 5, 4)
  patch([68.95, 127], base, joint, [68.95, 129.5], 5, 5)
  patch(turn, joint, f, northTurn, 5, 2)
  patch(northTurn, f, northBend, c, 5, 5)
  for (const {
    points: [l, r, b, a],
    ceiling,
  } of northDeck.slabs) {
    if (ceiling)
      k.convexGround(
        [
          [l[0], -l[1]],
          [a[0], -a[1]],
          [b[0], -b[1]],
          [r[0], -r[1]],
        ],
        northHead,
        '#f4ead8'
      )
    else patch(l, r, b, a, 5, Math.max(1, Math.round((a[1] - l[1]) / 0.55)), false, true)
  }
  let x = f[0]
  for (const right of [76, 84]) {
    patch([x, e[1]], [right, e[1]], [right, d[1]], [x, d[1]], Math.round((right - x) / 0.56), 5, x >= 76)
    x = right
  }
  patch(northApron(0, 0), e, d, northApron(0, 1), 3, 3, true)

  function downlight(x: number, s: number, height = head) {
    const square = (r: number): Vec2[] => [
      [x - r, -s - r],
      [x + r, -s - r],
      [x + r, -s + r],
      [x - r, -s + r],
    ]
    const y = height - (x >= 76 ? 0.027 : 0.005)
    k.convexGround(square(0.09), y, '#534739')
    k.convexGround(square(0.066), y - 0.005, '!#fff4d9')
  }

  for (let j = 0; j < 11; j++) {
    const s = 106.8 + j * 2.486
    for (const side of [-1, 1]) {
      const x = (s < 127 ? 70.35 : 71.53) + side * 0.78
      downlight(x, s)
      if (j >= 1 && j <= 9) downlight(70.35 + side * 0.78, s, northHead)
    }
    if (j >= 1 && j <= 9) downlight(67.35, s, northHead)
  }
  downlight(67.35, 107.4)
  downlight(67.35, 120.8)
  // Close-spaced metal ceiling slats and cooler paving at the outer end.
  const soffit = night ? '#998b7d' : rain ? '#b6b4af' : '#cec3b5'
  k.box(76, 3.577, -131.73, 0.21, 0.27, 2.89, copper)
  for (let j = 0; j < 10; j++) {
    const s = e[1] + ((j + 0.5) * (d[1] - e[1])) / 10
    const w = between(e, d, (j + 0.5) / 10)[0] - 76
    k.box(76 + w / 2, head - 0.006, -s, w, 0.032, 0.267, soffit)
  }
  for (const x of [74.5, 77.5, 80.5, 83.5]) for (const s of [131.02, 132.43]) downlight(x, s)
}

function wall(k: Kit, a: Vec2, b: Vec2, paint: (width: number) => void) {
  const dx = b[0] - a[0],
    ds = b[1] - a[1]
  k.at(a[0], 0, -a[1], Math.atan2(ds, dx), () => paint(Math.hypot(dx, ds)))
}

function stone(k: Kit, l: number, r: number, brick = false) {
  const u = (l + r) / 2,
    w = r - l
  k.box(u, head / 2, -0.076, w, head + 0.02, 0.152, brick ? 'stock:#efcf9e' : buff)
  k.box(u, 0.22, -0.019, w, 0.48, 0.087, heel)
  if (!brick) for (const y of [0.83, 1.71, 2.59]) panel(k, u, y, 0.006, w, 0.39, 'portland:#ebcca4')
}

// The same limestone and copper wrap both floors. Keep the entire
// return edge open above the escalator, with the gallery behind a rail.
function well(k: Kit) {
  escalatorBank(k, northEscalator)
  stairFlight(k, stairBank.north)
  const { width, depth, run, rise, s } = northEscalator
  const start = s - depth / 2,
    end = s + depth / 2
  k.box(65.69, northHead / 2, -s, 0.12, northHead, depth, copper)
  k.box(66.875, (head + northHead) / 2, -start + 0.047, 2.25, northHead - head, 0.106, copper)
  k.box(67.35, head / 2, -end + 0.05, width, head, 0.1, copper)
  k.at(65.75, 0, -s, Math.PI / 2, () => {
    for (let j = 1; j < 16; j++) panel(k, 0, 0.542 * j, 0.006, depth, 0.012, '#74462c')
  })
  // Timber veneer beneath the climbing flight. Tuck it under the
  // stainless skirt at the same pitch as the underside of the steps.
  const bottom = s - run / 2 + 0.39,
    top = s + run / 2
  k.at(68.94, 0, -bottom, Math.PI / 2, () => {
    const w = top - bottom
    k.tri([0, 0, 0], [w, 0, 0], [w, rise - 0.25, 0], copper, undefined, [0.48, 0.51, 1.15])
    panel(k, w + (end - top) / 2, (rise - 0.25) / 2, 0, end - top, rise - 0.25, copper)
    for (let i = 1; i < 9; i++) {
      const y = i * 0.54,
        u = (y * w) / (rise - 0.25)
      panel(k, (u + end - bottom) / 2, y, 0.006, end - bottom - u, 0.011, '#74462c')
    }
  })
  function edge(a: Vec2, b: Vec2, rail = false) {
    wall(k, a, b, (w) => {
      k.box(w / 2, (first + head) / 2 - 0.006, 0, w, first - head, 0.05, copper)
      if (!rail) return
      panel(k, w / 2, first + 0.537, 0, w, 1.05, 'plateGlass:#c9d5d1')
      for (const y of [first + 0.051, first + 1.055]) k.box(w / 2, y, 0, w, 0.079, 0.08, bronze)
      const n = Math.ceil(w / 1.3)
      for (let j = 0; j <= n; j++) k.box((j * w) / n, first + 0.54, 0, 0.047, 1.04, 0.055, bronze)
    })
  }
  edge([68, start], [68.95, start], true)
  edge([68.95, start], [68.95, end], true)
  edge([65.75, end], [68.95, end])
  edge([65.75, 122], [68.95, 122])
  edge([68.95, 122], [68.95, 129.5])
  // Stair returns and the landing between the two banks.
  k.box(65.68, northHead / 2, -124.55, 0.14, northHead, 9.9, buff)
  k.box(67.35, northHead / 2, -129.565, width, northHead, 0.13, buff)
  k.box(67.35, first / 2 + 0.16, -129.49, width, 0.32, 0.027, heel)
  for (const [x, y, text] of [
    [68.15, 1.76, '←  First floor'],
    [66.55, first + 0.8, 'Ground  →'],
  ] as const) {
    k.box(x, y, -123.271, 1.22, 0.32, 0.046, '#3a3431')
    k.sign(x, y, -123.24, 1.12, 0.21, text, 'transparent', '#ffefce', 0, { font: 'Arial', weight: 600 })
  }
  for (const [y, text] of [
    [0, 'ground'],
    [first, 'first'],
  ] as const) {
    k.sign(65.77, y + 1.93, -120.8, 2.14, 0.9, text, 'transparent', '#453e37', Math.PI / 2, {
      font: 'Arial',
      weight: 400,
      height: 0.87,
    })
  }
}

// Photo-Me n14028804624, the dark curtained booth opposite the stairs.
function booth(k: Kit) {
  k.box(0, 1.09, -0.152, 2.18, 2.18, 0.35, '#39353b')
  panel(k, 0, 2.122, 0.044, 2.18, 0.149, '!#fff2e1')
  for (const x of [-0.56, 0.56]) {
    panel(k, x, 1.23, 0.038, 0.73, 1.59, '#402828')
    for (let j = -3; j <= 3; j++) k.box(x + j * 0.099, 1.243, 0.043, 0.087, 1.55, 0.036, '#814036', 0, 0.26)
  }
  k.sign(0, 1.18, 0.055, 1.51, 0.25, 'PHOTO', 'transparent', '#f8ebd3', 0, { vertical: true, font: 'Arial' })
}

// The active shaft is 1.90 m wide. Keep all landing finishes outside
// the swept volume, including the band above the moving doors.
function lifts(k: Kit, upper: boolean) {
  const { x, s, yaw } = northLift
  const y = upper ? first : 0
  k.at(x, y, -s, yaw, () => {
    stone(k, upper ? -7 : -4.5, -0.95)
    stone(k, 0.95, 1.96)
    stone(k, 3.64, 5.5)
    lift(k, liftDoor, undefined, true)
    for (const side of [-1, 1]) panel(k, side * 0.895, 1.46, 0.006, 0.11, 2.92, buff)
    panel(k, 0, 3.31, 0.006, 1.9, 0.78, buff)
    k.at(2.8, 0, 0, 0, () => lift(k))
    k.box(2.8, 3.31, -0.08, 1.68, 0.78, 0.16, buff)
    k.box(1.4, 1.46, 0.029, 0.28, 1.2, 0.047, '#363337')
    for (let j = 0; j < 7; j++) panel(k, 1.4, 1.88 - j * 0.14, 0.058, 0.18, 0.013, '#c9bfaf')
    k.box(1.4, 2.775, 0.027, 1.01, 0.341, 0.045, '#363337')
    k.sign(1.4, 2.775, 0.053, 0.91, 0.22, 'North Lifts', 'transparent', '#fff4d9', 0, { weight: 500 })
  })
  k.at(0, y, 0, 0, () => {
    wall(k, northLiftEdge[2], northLiftEdge[1], (w) => {
      stone(k, 0, w)
      if (!upper) k.at(1.24, 0, 0, 0, () => booth(k))
    })
  })
}

export function northLobby(k: Kit, night = false, rain = false) {
  const [a, , c, d, e, f, g] = north
  paving(k, night, rain)
  well(k)
  lifts(k, false)
  lifts(k, true)
  // Close the reveal between stops without intruding into the moving car.
  k.at(northLift.x, 0, -northLift.s, northLift.yaw, () => {
    panel(k, 0, (head + first) / 2, 0.004, 1.9, first - head, '#48413a')
  })
  const finish = (a: Vec2, b: Vec2) => wall(k, a, b, (w) => stone(k, 0, w))
  finish(a, northLobbyEdge[1])
  finish(northLobbyEdge[1], northLobbyEdge[2])
  finish(northLobbyEdge[2], [65.75, 108.4])
  finish([68.95, 129.5], northLobbyEdge[4])
  finish(northLobbyEdge[4], c)
  finish(northLiftEdge[1], g)
  wall(k, northMouth[0], northMouth[1], (w) => {
    k.box(w / 2, northHead + 0.28, 0.037, 3.42, 0.45, 0.072, '#373336')
    k.sign(w / 2, northHead + 0.28, 0.083, 3.22, 0.27, 'NORTH LIFTS  •  STAIRS', 'transparent', '#fff4d9', 0, {
      font: 'Arial',
      weight: 500,
      tracking: 0.07,
    })
  })
  k.at(0, first, 0, 0, () => {
    finish(northMouth[0], [68, 108.4])
    finish([68.95, 129.5], [71.75, 129.5])
    k.sign(70.35, 1.95, -129.48, 2.22, 0.36, 'Grand Arcade', 'transparent', '#53483d', 0, { weight: 500 })
  })
  // The copper transom has no door leaves. Keep the passage open at both ends.
  k.box(70.35, 3.53, -122.2, 2.8, 0.346, 0.22, copper)
  k.box(70.35, 3.34, -122.2, 2.8, 0.042, 0.23, bronze)
  wall(k, c, d, (w) => {
    stone(k, 0, 76 - c[0])
    stone(k, 76 - c[0], w, true)
    k.box(1.53, 2.21, 0.033, 2.07, 0.415, 0.058, '#373336')
    k.sign(1.37, 2.21, 0.077, 1.6, 0.27, 'Fisher Square', 'transparent', '#fff4d9', 0, {
      weight: 600,
      font: 'Arial',
    })
    panel(k, 2.34, 2.21, 0.074, 0.24, 0.034, '!#fff4d9')
    for (const side of [-1, 1])
      k.box(2.427, 2.21 + 0.042 * side, 0.075, 0.148, 0.032, 0.012, '!#fff4d9', 0, 0, -side * 0.69)
  })
  // Soften the inside of the bend. The curve is an estimate between
  // the two mapped straight runs, kept within the solid corner.
  const start = between(f, e, 0.055),
    end = between(f, northLiftEdge[7], 0.21)
  wall(k, e, start, (w) => {
    stone(k, 0, e[0] - 76, true)
    stone(k, e[0] - 76, w)
  })
  let prev = start
  for (let j = 1; j <= 5; j++) {
    const t = j / 5
    const p = between(between(start, f, t), between(f, end, t), t)
    wall(k, prev, p, (width) => stone(k, 0, width))
    const corner: Vec2[] = [
      [prev[0], -prev[1]],
      [p[0], -p[1]],
      [f[0], -f[1]],
    ]
    k.convexGround(corner, 0, 'enamel:#d7bd97')
    k.convexGround(corner.reverse(), head, '#f4ead8')
    prev = p
  }
  finish(end, northLiftEdge[7])
}
