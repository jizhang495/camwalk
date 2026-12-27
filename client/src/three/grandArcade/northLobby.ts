import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { escalators } from './courtFurniture'
import { cream, marble } from './floor'
import { north, northApron, northBend, northCross, northTurn, rise } from './plan'
import { face as panel, lift, station } from './southLobby'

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
  const [a, b, c, d, e, f, g] = north
  // Break the field at the corner and both changes of grade.
  function patch(l: Vec2, r: Vec2, end: Vec2, start: Vec2, cols: number, rows: number, street = false) {
    const apron = end === d
    function at(u: number, v: number, level: number): [number, number, number] {
      const [x, s] = apron ? northApron(u, v) : between(between(l, start, v), between(r, end, v), u)
      if (level === head) return [x, head, -s]
      return [x, rise(x, s) + level + (apron ? 0.013 * u : 0), -s]
    }
    // Fade the downlights into the skirting, including the inside of the bend.
    function light(u: number, v: number) {
      const across = l === a || l === b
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
    face(0, 1, 1, 0, head, street ? '#756d63' : '#f4ead8')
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
      const palette = street ? flags : l === b && j === 8 ? marble : cream
      for (let i = 0; i < cols; i++) {
        const tint = palette[Math.floor(next(palette.length))]
        face(i / cols, j / rows, (i + 0.993) / cols, (j + 0.992) / rows, 0, 'enamel:' + tint)
      }
    }
  }
  patch(a, g, northCross, b, 6, 26)
  patch(b, northCross, f, northTurn, 5, 24)
  patch(northTurn, f, northBend, c, 5, 5)
  let x = f[0]
  for (const right of [76, 84]) {
    patch([x, e[1]], [right, e[1]], [right, d[1]], [x, d[1]], Math.round((right - x) / 0.56), 5, x >= 76)
    x = right
  }
  patch(northApron(0, 0), e, d, northApron(0, 1), 3, 3, true)

  function downlight(x: number, s: number) {
    const square = (r: number): Vec2[] => [
      [x - r, -s - r],
      [x + r, -s - r],
      [x + r, -s + r],
      [x - r, -s + r],
    ]
    const y = head - (x >= 76 ? 0.027 : 0.005)
    k.convexGround(square(0.09), y, '#534739')
    k.convexGround(square(0.066), y - 0.005, '!#fff4d9')
  }
  for (let j = 0; j < 11; j++) {
    const [x, s] = between([70.28, 106.8], [71.66, 131.66], j / 10)
    for (const side of [-1, 1]) downlight(x + side * 0.78, s)
  }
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

// w1539098588/9. Set the stationary pair back from the playable path
// into the timber-lined well beside JD, looking up to the first floor.
function well(k: Kit, width: number) {
  const l = 3.21,
    r = 13.27,
    w = r - l,
    x = (l + r) / 2
  stone(k, 0, l)
  stone(k, r, width)
  k.box(x, -0.052, -2.53, w, 0.096, 5.08, '#9c8976')
  k.box(x, 6.34, -2.53, w, 0.12, 5.08, '#ded5c4')
  k.box(x, 4.97, -0.095, w, 2.69, 0.19, copper)
  k.box(x, 3.51, -0.088, w, 0.28, 0.205, copper)
  k.box(x, 3.371, 0.012, w, 0.034, 0.026, bronze)
  k.box(x, 3.14, -5.1, w, 6.32, 0.16, copper)
  for (let j = 1; j < 11; j++) panel(k, x, 0.56 * j, -5.01, w, 0.012, '#74462c')
  for (const side of [l, r]) {
    k.box(side, 3.14, -2.54, 0.13, 6.32, 5.1, copper)
    k.at(side, 0, -2.53, side === l ? Math.PI / 2 : -Math.PI / 2, () => {
      for (let j = 1; j < 11; j++) panel(k, 0, 0.56 * j, 0.071, 5.01, 0.012, '#74462c')
    })
  }
  k.at(x, 0, -2.52, Math.PI / 2 + 0.22, () => {
    escalators(k, 2.5, 9.5, 4.55)
    // The upper landing and incline spring from a closed timber plinth.
    k.box(0, 2.11, 4.08, 2.46, 4.23, 1.34, copper)
    for (const side of [-1, 1]) {
      const x = side * 1.226
      k.tri([x, 0, -2.94], [x, 4.23, 3.42], [x, 0, 3.42], copper, undefined, [0.51, 1.18, 0.49])
      for (let j = 1; j < 7; j++) {
        const y = j * 0.56,
          z = -2.94 + y * 1.5
        k.box(side * 1.233, y, (z + 4.75) / 2, 0.012, 0.013, 4.75 - z, '#714027')
      }
    }
  })
  k.box(x, 0.2, 0, w, 0.4, 0.101, heel)
  panel(k, x, 0.735, 0, w, 0.68, 'plateGlass:#c9d5d1')
  k.box(x, 1.08, 0, w, 0.076, 0.089, bronze)
  for (let j = 0; j < 9; j++) k.box(l + (j * w) / 8, 0.735, 0, 0.045, 0.69, 0.056, bronze)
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

// The return stair beside the square is visible beyond the landing rail.
// https://democracy.cambridge.gov.uk/documents/s11869/PTWP%20-%20report.pdf#page=10
function stair(k: Kit) {
  const black = '#302f34',
    run = 4.45,
    landing = (5 - run) / 2,
    height = 2.58
  const angle = Math.atan2(height, run),
    length = Math.hypot(run, height)
  k.box(2.51, 2.64, -0.943, 5.03, 5.28, 0.09, '#ddd4c5')
  k.box(2.51, 5.2, -0.45, 5.03, 0.21, 0.95, '#eee7d7')
  k.box(2.51, -0.018, -0.45, 5.03, 0.03, 0.92, heel)
  for (const x of [0, 5]) k.box(x, 2.64, -0.462, 0.075, 5.28, 0.93, buff)
  k.box(2.5, 3.486, -0.08, 5, 0.455, 0.16, buff)
  k.box(2.5, height / 2 - 0.063, -0.45, length, 0.204, 0.841, black, 0, 0, angle)
  k.box(2.5, height / 2 + 0.936, -0.139, length, 0.065, 0.065, bronze, 0, 0, angle)
  k.box(5 - landing / 2, height - 0.09, -0.465, landing, 0.18, 0.86, black)
  for (let j = 0; j < 15; j++) {
    const x = landing + ((j + 0.5) * run) / 15,
      y = ((j + 1) * height) / 15
    k.box(x, y - 0.039, -0.465, run / 15, 0.078, 0.84, '#afa393')
    k.box(x, y + 0.42, -0.139, 0.028, 0.88, 0.026, black)
  }
  k.box(2.5, 0.999, 0.006, 5, 0.076, 0.06, bronze)
  for (const x of [0.05, 1.27, 2.5, 3.73, 4.95]) k.box(x, 0.49, 0.006, 0.04, 0.98, 0.04, bronze)
}

function lifts(k: Kit, w: number) {
  const mid = 8.45,
    left = mid - 1.42,
    right = mid + 1.42
  stone(k, 0, 0.46)
  k.at(0.46, 0, 0, 0, () => stair(k))
  stone(k, 5.46, left - 0.84)
  stone(k, left + 0.84, right - 0.84)
  stone(k, right + 0.84, w)
  for (const x of [left, right]) {
    k.box(x, 3.31, -0.08, 1.68, 0.78, 0.16, buff)
    k.at(x, 0, 0, 0, () => lift(k))
  }
  station(k, mid - 0.19)
  k.box(mid + 0.15, 1.46, 0.029, 0.28, 1.2, 0.047, '#363337')
  for (let j = 0; j < 7; j++) panel(k, mid + 0.15, 1.88 - j * 0.14, 0.058, 0.18, 0.013, '#c9bfaf')
  k.box(mid, 2.775, 0.027, 1.01, 0.341, 0.045, '#363337')
  k.sign(mid, 2.775, 0.053, 0.91, 0.22, 'North Lifts', 'transparent', '#fff4d9', 0, { weight: 500 })
  k.at(w - 10.63, 0, 0, 0, () => booth(k))
}

export function northLobby(k: Kit, night = false, rain = false) {
  const [a, b, c, d, e, f, g] = north
  paving(k, night, rain)
  wall(k, a, b, (w) => well(k, w))
  wall(k, b, c, (w) => {
    stone(k, 0, w)
    k.sign(2.14, 1.94, 0.014, 3.24, 1.09, 'ground', 'transparent', '#453e37', 0, {
      font: 'Arial',
      weight: 400,
      height: 0.87,
    })
  })
  // The copper transom has no door leaves. Keep the passage open at both ends.
  k.box(71.26, 3.53, -122.2, 2.96, 0.346, 0.22, copper)
  k.box(71.26, 3.34, -122.2, 2.96, 0.042, 0.23, bronze)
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
    end = between(f, g, 0.03)
  wall(k, e, start, (w) => {
    stone(k, 0, e[0] - 76, true)
    stone(k, e[0] - 76, w)
  })
  let prev = start
  for (let j = 1; j <= 5; j++) {
    const t = j / 5
    const p = between(between(start, f, t), between(f, end, t), t)
    wall(k, prev, p, (width) => stone(k, 0, width))
    prev = p
  }
  k.box(f[0] + 0.37, -0.03, -f[1] + 0.37, 0.81, 0.056, 0.78, '#d7bd97')
  k.box(f[0] + 0.37, head + 0.053, -f[1] + 0.37, 0.81, 0.1, 0.78, '#f4ead8')
  wall(k, end, g, (w) => lifts(k, w))
}
