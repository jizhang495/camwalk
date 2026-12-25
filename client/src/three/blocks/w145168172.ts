import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archRing, panelledDoor } from '../regional/jesusLaneHouses'
import { churchGround } from '../regional/unitarianGround'
import {
  archedWindow,
  ashlar,
  both,
  cames,
  churchBrick,
  churchSlate,
  courses,
  curvedPane,
  dentils,
  downpipe,
  gauged,
  keystone,
  lead,
  leadedSash,
  offsetRing,
  ovalFill,
  plinthStone,
  returns,
  ringWalls,
  rusticated,
  weathered,
  white,
  whiteShade,
  type Course,
} from '../regional/unitarianParts'
import { prism, slope } from '../regional/wesleyCourt'
import { masonry, mix, opening, panel, sheet, stroke, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Cambridge Unitarian Memorial Church, 1927, by Ronald Potter Jones, after
// Wren’s chapel at Pembroke College. Seen from the street in every direction
// except the east end, whose bare canted apse is an estimate.
// Front, 16 July 2023: https://www.geograph.org.uk/photo/7818047
// Victoria Street side, 16 July 2023: https://www.geograph.org.uk/photo/7818044
// Forecourt side, 22 February 2008: https://www.geograph.org.uk/photo/711183
// History: https://www.cambridgeunitarian.org/history-philosophy/
//
// The outline is about as wide as the cornice in the photographs, so the brick
// stands a little inside it. Heights come from the front view, scaled to the
// ridge at 9.8 to 10 m and the eaves at 7.3 to 7.8 m of the airborne survey.
const inside = 0.2,
  over = 0.42
const plinth = 1.7,
  wallTop = 6.88,
  eaves = 7.8,
  pitch = 0.48
/** The lantern stands on the ridge this far behind the front. */
const lantern = 2.75

const entablature = (stone: string): Course[] => [
  [6.88, 6.97, 0.05, stone],
  [6.97, 7.07, 0.07, stone],
  [7.07, 7.18, 0.12, stone],
  [7.18, 7.42, 0.04, stone],
]
const cornice: Course[] = [
  [7.42, 7.47, 0.1, white],
  [7.47, 7.6, 0.08, whiteShade],
  [7.6, 7.66, 0.27, white],
  [7.66, 7.75, 0.38, white],
  [7.75, eaves, over, white],
]
const base = (foot: number): Course[] => [
  [foot, 0.6, 0.17, plinthStone],
  [0.6, 1.52, 0.1, plinthStone],
  [1.52, 1.66, 0.17, plinthStone],
  [1.66, plinth, 0.13, plinthStone],
]

/** The three bays of a long side, measured from the street front. */
export const sideBays = { arch: 2.5, pier: [4, 5], lights: [5.85, 7.8, 9.75], east: [10.6, 11.6], last: 13.1 }
const quoin = 0.95

/** Middle of the front, its half width and the direction of the ridge. */
export function churchPlan(points: Vec2[]) {
  const wall = offsetRing(points, -inside),
    edge = offsetRing(points, over - inside)
  const front = mix(wall[6], wall[7], 0.5),
    back = mix(wall[5], wall[0], 0.5)
  const half = Math.hypot(wall[7][0] - wall[6][0], wall[7][1] - wall[6][1]) / 2
  const run = Math.hypot(back[0] - front[0], back[1] - front[1])
  const ridge = eaves + (half + over) * pitch
  const along = (d: number) => mix(front, back, d / run)
  return { wall, edge, half, ridge, along, run }
}

function doorway(k: Kit) {
  // Two leaves of dark oak, well back in a stone frame, under a glazed top.
  const w = 1.72,
    head = 3.2,
    z = -0.62,
    sill = 0.27
  for (const s of both) {
    k.box(s * (w / 2 + 0.11), (head + 0.12) / 2, 0.09, 0.22, head + 0.12, 0.24, ashlar)
    // Dressed stone on the deep sides of the doorway.
    k.box(s * (w / 2 - 0.01), head / 2, -0.31, 0.05, head, 0.64, ashlar)
    const x = (s * w) / 4
    panelledDoor(k, x, sill, w / 2 - 0.02, head - sill, z, '#4b2a1f', [[0.05, 0.36]], '#2c1812')
    k.box(x, sill + 1.95, z + 0.035, w / 2 - 0.2, 1.62, 0.02, '#2c1812')
    panel(k, x, sill + 1.95, z + 0.047, w / 2 - 0.26, 1.56, 'glass:#2a3034')
    for (let i = 1; i < 4; i++) panel(k, x, sill + 1.17 + i * 0.39, z + 0.051, w / 2 - 0.26, 0.02, '#4b2a1f')
    panel(k, x, sill + 1.95, z + 0.051, 0.02, 1.56, '#4b2a1f')
  }
  // Two worn steps.
  k.box(0, sill / 2 - 0.05, -0.28, w, sill + 0.1, 0.72, plinthStone)
  k.box(0, 0.05, 0.22, w + 0.34, 0.24, 0.42, plinthStone)
  // Carved panel over the door. The two words are cut into the stone.
  k.box(0, 3.6, 0.02, 2.08, 0.82, 0.12, 'portland:#7d6f57')
  k.box(0, 3.62, 0.06, 1.8, 0.62, 0.08, ashlar)
  const cut = { font: 'Georgia,serif', weight: 500, height: 0.82, border: false, tracking: 0.1 }
  k.sign(0, 3.75, 0.103, 1.24, 0.21, 'MEMORIAL', 'transparent', '#6f5b3c', 0, cut)
  k.sign(0, 3.49, 0.103, 1.02, 0.21, 'CHURCH', 'transparent', '#6f5b3c', 0, cut)
  // Flat hood on two scrolled consoles.
  for (const s of both) {
    const x = s * 1.05
    k.box(x, 3.62, 0.17, 0.19, 0.78, 0.2, white)
    k.box(x, 3.84, 0.27, 0.19, 0.34, 0.24, white)
    k.cyl(x, 3.92, 0.36, 0.12, 0.12, 0.2, white, 12, 0, 0, Math.PI / 2)
    k.cyl(x, 3.24, 0.23, 0.095, 0.095, 0.2, white, 12, 0, 0, Math.PI / 2)
    k.box(x, 3.6, 0.285, 0.09, 0.56, 0.03, whiteShade)
  }
  k.box(0, 4.09, 0.2, 2.36, 0.1, 0.38, white)
  for (let i = 0; i < 19; i++) k.box((i - 9) * 0.115, 4.06, 0.4, 0.06, 0.08, 0.05, whiteShade)
  k.box(0, 4.19, 0.25, 2.52, 0.1, 0.52, white)
  k.box(0, 4.28, 0.27, 2.66, 0.08, 0.6, white)
  k.box(0, 4.33, 0.26, 2.6, 0.025, 0.58, 'metal:#8d918c')
}

/** Engaged Ionic column on a stone pedestal. */
function column(k: Kit, x: number, foot: number) {
  const stone = weathered
  k.box(x, (foot + 0.6) / 2, 0.14, 0.86, 0.6 - foot, 0.42, plinthStone)
  k.box(x, 1.06, 0.12, 0.76, 0.92, 0.36, plinthStone)
  k.box(x, 1.59, 0.14, 0.86, 0.18, 0.42, plinthStone)
  k.box(x, 1.77, 0.1, 0.8, 0.18, 0.42, stone)
  k.cyl(x, 1.9, 0.06, 0.36, 0.38, 0.09, stone, 20)
  k.cyl(x, 1.98, 0.06, 0.32, 0.34, 0.08, stone, 20)
  k.cyl(x, 2.05, 0.06, 0.33, 0.35, 0.06, stone, 20)
  k.cyl(x, 4.35, 0.05, 0.27, 0.31, 4.6, stone, 20)
  k.cyl(x, 6.66, 0.05, 0.3, 0.27, 0.07, stone, 20)
  const dark = 'portland:#8c7f68'
  k.box(x, 6.74, 0.09, 0.62, 0.12, 0.4, dark)
  for (const s of both) {
    k.cyl(x + s * 0.31, 6.7, 0.12, 0.105, 0.105, 0.42, dark, 14, Math.PI / 2)
    k.cyl(x + s * 0.31, 6.7, 0.335, 0.045, 0.045, 0.02, stone, 10, Math.PI / 2)
  }
  k.box(x, 6.84, 0.1, 0.78, 0.08, 0.48, dark)
}

/** Large oval light, laid on its side, with radiating leads. */
function ovalWindow(k: Kit, y: number) {
  const a = 0.8,
    b = 0.53,
    depth = 0.16,
    z = -depth
  ovalFill(k, 0, y, a, b, depth, churchBrick, whiteShade)
  curvedPane(k, 0, y, a, b, z, true)
  for (const s of both) k.at(0, y, 0, 0, () => ovalRing(k, s, a, b))
  for (let i = 0; i < 18; i++) {
    const t = (i * Math.PI) / 9
    const [c, d] = [Math.cos(t), Math.sin(t)]
    stroke(k, 0.12 * c, y + 0.08 * d, (a - 0.1) * c, y + (b - 0.1) * d, z + 0.006, 0.012, cames)
  }
  const n = 24
  for (let i = 0; i < n; i++) {
    const [t, u] = [i, i + 1].map((j) => (j * 2 * Math.PI) / n)
    for (const f of [0.16, 0.6])
      stroke(
        k,
        f * a * Math.cos(t),
        y + f * b * Math.sin(t),
        f * a * Math.cos(u),
        y + f * b * Math.sin(u),
        z + 0.006,
        0.013,
        cames
      )
  }
}
function ovalRing(k: Kit, s: number, a: number, b: number) {
  const n = 18
  for (let i = 0; i < n; i++) {
    const [t, u] = [i, i + 1].map((j) => s * ((j * Math.PI) / n))
    const at = (r: number, e: number, z: number): Point => [(a + r) * Math.cos(e), (b + r) * Math.sin(e), z]
    const p = [at(-0.09, t, 0.012), at(0.05, t, 0.012), at(0.05, u, 0.012), at(-0.09, u, 0.012)]
    const q = [p[3], p[0], at(-0.09, t, -0.15), at(-0.09, u, -0.15)]
    if (s < 0) {
      p.reverse()
      ;[q[0], q[1], q[2], q[3]] = [q[1], q[0], q[3], q[2]]
    }
    sheet(k, p[0], p[1], p[2], p[3], white)
    sheet(k, q[0], q[1], q[2], q[3], white, 0.9, 0.7)
  }
}

/** Framed notice under a small lead hood. The posters change, so both boards stay blank. */
function notice(k: Kit, x: number, tint: string) {
  k.box(x, 2.72, 0.05, 1.3, 1.1, 0.1, '#4a2a26')
  k.box(x, 2.72, 0.085, 1.14, 0.94, 0.05, tint)
  k.box(x, 3.36, 0.1, 1.5, 0.05, 0.24, '#8f9799', 0.18)
}

/** Flat oval on the wall, centred over the door. */
function oval(k: Kit, y: number, a: number, b: number, z: number, tint: string) {
  const n = 24,
    at = (i: number): Point => [a * Math.cos((i * 2 * Math.PI) / n), y + b * Math.sin((i * 2 * Math.PI) / n), z]
  for (let i = 0; i < n; i++) k.tri([0, y, z], at(i), at(i + 1), tint)
}

function pediment(k: Kit, half: number, ridge: number) {
  const angle = Math.atan(pitch),
    reach = half + over
  // Brick field, with an oval cartouche on a dark stone.
  k.tri([-half, eaves - 0.05, 0], [half, eaves - 0.05, 0], [0, eaves + half * pitch, 0], churchBrick)
  const y = eaves + 0.86
  k.box(0, y, 0.02, 0.82, 0.5, 0.06, 'portland:#7a705e')
  oval(k, y, 0.38, 0.225, 0.07, '#a89f8c')
  oval(k, y, 0.31, 0.165, 0.074, '#554d41')
  oval(k, y, 0.27, 0.13, 0.078, '#a89671')
  // Raking cornice. `down` is the distance under the top line of the slope.
  const length = reach / Math.cos(angle)
  for (const s of both) {
    const layer = (down: number, thick: number, out: number, tint: string, cut = 0) => {
      const d = down + thick / 2,
        l = length - cut
      // From the apex down the slope.
      const u = l / 2,
        x = s * (u * Math.cos(angle) - d * Math.sin(angle)),
        yy = ridge - u * Math.sin(angle) - d * Math.cos(angle)
      k.box(x, yy, (out - 0.22) / 2, l, thick, out + 0.22, tint, 0, 0, -s * angle)
    }
    layer(0, 0.05, over, 'metal:#7d8285')
    layer(0.05, 0.09, 0.38, white)
    layer(0.14, 0.06, 0.27, white, 0.15)
    layer(0.2, 0.13, 0.08, whiteShade, 0.35)
    layer(0.33, 0.05, 0.1, white, 0.55)
    const n = Math.floor((length - 0.6) / 0.2)
    for (let i = 0; i < n; i++) {
      const u = 0.16 + i * 0.2,
        d = 0.265
      k.box(
        s * (u * Math.cos(angle) - d * Math.sin(angle)),
        ridge - u * Math.sin(angle) - d * Math.cos(angle),
        0.14,
        0.104,
        0.12,
        0.12,
        white,
        0,
        0,
        -s * angle
      )
    }
  }
}

function frontWall(k: Kit, w: number, foot: number, ends: [number, number], ridge: number) {
  const half = w / 2
  const holes: Opening[] = [
    opening(0, 1.72, foot, 3.2, 0.66),
    ...both.map((s) => opening(s * 2.8, 1.12, 4.2, 6.05, 0.13)),
    opening(0, 1.6, 5.05, 6.11, 0.16),
  ]
  masonry(k, w, foot, wallTop + 0.02, churchBrick, holes, churchBrick)
  // The stone foot stops at the door. Columns stand on its projecting blocks.
  for (const s of both) {
    const l = half - 1.08,
      out = s < 0 ? ends[0] : ends[1]
    for (const [low, high, d, tint] of base(foot)) {
      const right = half + out * d
      k.box(
        (s * (1.08 + right)) / 2,
        (low + high) / 2,
        (d - 0.12) / 2,
        right - 1.08,
        high - low,
        d + 0.12,
        tint
      )
    }
    if (l > 0) column(k, s * 1.5, foot)
    rusticated(k, s * (half - 0.435 + 0.03), 0.87 + 0.06, plinth, wallTop, 0.06, weathered)
    const o = holes[s < 0 ? 1 : 2]
    leadedSash(k, o, [5.15])
    k.box(o.x, o.head + 0.13, 0.01, 0.16, 0.36, 0.05, gauged)
    // Aprons of cut brick hang under both sills.
    k.box(o.x, 3.96, 0.012, 1.04, 0.24, 0.05, churchBrick)
    for (const t of both) k.box(o.x + t * 0.37, 3.8, 0.012, 0.2, 0.1, 0.05, churchBrick)
    notice(k, s * 2.8, s < 0 ? '#c6c8c4' : '#c9bf9f')
  }
  doorway(k)
  ovalWindow(k, 5.58)
  keystone(k, 0, 6.16, wallTop, 0.24, 0.42, 0.07, weathered)
  keystone(k, 0, 4.36, 5.02, 0.36, 0.2, 0.05, weathered)
  courses(k, w, ends, entablature(weathered))
  courses(k, w, ends, cornice)
  dentils(k, -half - 0.1, half + 0.1, 7.535, 0.14)
  pediment(k, half, ridge)
  // The south pipe comes round from the eaves in the forecourt.
  downpipe(k, half - 0.98, 0.1, 6.98, 0.16)
  k.box(half - 0.46, 7.23, 0.16, 1.06, 0.09, 0.12, 'metal:#2c2b29')
}

/** Brown plate with the name on two lines. */
function namePlate(k: Kit, x: number) {
  k.box(x, 2.68, 0.09, 0.86, 0.5, 0.03, '#4a2422')
  const style = { font: 'Georgia,serif', weight: 600, height: 0.8, border: false, tracking: 0.06 }
  k.sign(x, 2.79, 0.108, 0.8, 0.2, 'UNITARIAN', '#4a2422', '#c9b99c', 0, style)
  k.sign(x, 2.57, 0.108, 0.8, 0.2, 'CHURCH', '#4a2422', '#c9b99c', 0, style)
}

function sideWall(k: Kit, w: number, foot: number, ends: [number, number], north: boolean) {
  // Bays are measured from the street, which is on the right of the north side.
  const at = (t: number) => (north ? w / 2 - t : t - w / 2)
  const { arch, pier, lights, east, last } = sideBays
  const arches = [
    opening(at(arch), 1.86, north ? 1.84 : 2.2, 6.2, 0.2),
    ...(north ? [opening(at(last), 1.86, 2.2, 6.2, 0.2)] : []),
  ]
  const squares = lights.map((t) => opening(at(t), 1.02, north ? 2.24 : 1.75, 5.3, north ? 0.16 : 0.07))
  masonry(k, w, foot, wallTop + 0.02, churchBrick, [...arches, ...squares], churchBrick)
  courses(k, w, ends, base(foot))
  for (const [i, o] of arches.entries()) {
    archedWindow(k, o, i ? [3.95] : north ? [4.15, 3.1, 2.48] : [4.3])
    keystone(k, o.x, 6.22, wallTop, 0.24, 0.42, 0.07)
  }
  for (const o of squares) {
    if (north) leadedSash(k, o, [3.95, 4.78])
    else panel(k, o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, churchBrick, 0.9)
    k.box(o.x, 5.62, -0.008, 0.05, 0.64, 0.03, 'stock:#8f7670')
  }
  const strip = ([a, b]: number[], out = 0.06) => rusticated(k, at((a + b) / 2), b - a, plinth, wallTop, out)
  strip([-0.06, quoin])
  strip(pier)
  strip(east)
  strip([w - quoin, w + 0.03])
  courses(k, w, ends, entablature(ashlar))
  courses(k, w, ends, cornice)
  dentils(k, -w / 2, w / 2, 7.535, 0.14)
  namePlate(k, at(0.5))
  if (north) {
    downpipe(k, at(4.02), 0.05, 6.55, 0.2)
    k.rod(at(4.02), 6.86, 0.2, at(4.16), 7.5, 0.46, 0.05, 'metal:#2c2b29', 8)
    // Street name on the head of the stone foot, as in 2023.
    k.box(at(1.35), 1.6, 0.19, 1.26, 0.17, 0.03, '#e8e2c8')
    k.sign(at(1.35), 1.6, 0.207, 1.2, 0.14, 'VICTORIA STREET', '#e8e2c8', '#2b2a26', 0, {
      font: 'Arial,sans-serif',
      weight: 700,
      height: 0.66,
      border: false,
      tracking: 0.04,
    })
  } else {
    // Timber trellis on the pier beside the shrubs, 2008 and 2023.
    for (let i = 0; i < 9; i++) k.box(at(3.75 + i * 0.22), 1.3, 0.2, 0.03, 2.2, 0.02, '#6d5b48')
    for (let i = 0; i < 9; i++) k.box(at(4.63), 0.4 + i * 0.24, 0.215, 1.9, 0.03, 0.02, '#6d5b48')
  }
}

function apseWall(k: Kit, w: number, foot: number, ends: [number, number]) {
  masonry(k, w, foot, wallTop + 0.02, churchBrick)
  courses(k, w, ends, base(foot))
  for (const s of both) rusticated(k, s * (w / 2 - 0.19), 0.42, plinth, wallTop, 0.05)
  courses(k, w, ends, entablature(ashlar))
  courses(k, w, ends, cornice)
  dentils(k, -w / 2, w / 2, 7.535, 0.14)
}

/**
 * White timber lantern on a lead drum, with a lead dome. Four wide sides hold open
 * arches, and the narrow sides between them have a column at each edge.
 */
function belfry(k: Kit, y: number) {
  const wide = 0.72,
    apothem = 0.63,
    corner = Math.atan2(wide / 2, apothem),
    reach = Math.hypot(wide / 2, apothem),
    narrow = (apothem - wide / 2) * Math.SQRT2,
    narrowOut = (apothem + wide / 2) / Math.SQRT2
  const plan = (r: number): [number, number][] =>
    Array.from({ length: 8 }, (_, i) => {
      const t = (i % 2 ? -corner : corner) - (Math.floor(i / 2) * Math.PI) / 2
      return [r * Math.cos(t), r * Math.sin(t)]
    })
  const ring = (r: number, low: number, high: number, tint: string) =>
    prism(k, plan(r), y + low, y + high, tint, true)
  ring(0.9, -0.9, 0.42, lead)
  ring(0.95, 0.42, 0.5, white)
  ring(0.9, 0.5, 0.8, white)
  ring(0.96, 0.8, 0.88, white)
  ring(0.88, 0.88, 0.95, white)
  const low = y + 0.95,
    top = y + 2.12
  for (let i = 0; i < 8; i++) {
    const turn = (i * Math.PI) / 4,
      out = i % 2 ? narrowOut : apothem
    k.at(out * Math.sin(turn), 0, out * Math.cos(turn), turn, () => {
      if (i % 2) {
        // The narrow sides are closed, with a sunk panel.
        panel(k, 0, (low + top) / 2, 0, narrow, top - low, white)
        panel(k, 0, (low + top) / 2, 0.004, narrow - 0.2, top - low - 0.24, whiteShade)
        return
      }
      const w = wide,
        a = 0.19,
        spring = top - 0.36
      for (const s of both) {
        k.box(s * (w / 4 + a / 2), (low + spring) / 2, -0.035, w / 2 - a, spring - low, 0.07, white)
        panel(k, s * (w / 4 + a / 2), spring + a / 2, 0, w / 2 - a, a, white)
        k.box(s * (a + 0.02), spring, 0, 0.08, 0.05, 0.1, white)
      }
      ovalFill(k, 0, spring, a, a, 0.07, white, whiteShade, true)
      panel(k, 0, (spring + a + top) / 2, 0, w, top - spring - a, white)
      archRing(k, 0, spring, a, a, 0.045, 0.012, white)
      k.box(0, low + 0.03, -0.02, w, 0.06, 0.12, white)
    })
    // One column stands before each corner.
    const t = Math.floor((i + 1) / 2) * (Math.PI / 2) + (i % 2 ? -corner : corner),
      [x, z] = [(reach + 0.02) * Math.sin(t), (reach + 0.02) * Math.cos(t)]
    k.cyl(x, (low + top) / 2, z, 0.062, 0.074, top - low, white, 10)
    k.box(x, low + 0.04, z, 0.18, 0.08, 0.18, white, 0, t)
    k.box(x, top - 0.03, z, 0.18, 0.06, 0.18, white, 0, t)
  }
  // Seen from below through the arches.
  const cap = plan(reach).map(([u, v]): Point => [u, top - 0.02, v])
  for (let i = 2; i < 8; i++) k.tri(cap[0], cap[i - 1], cap[i], whiteShade)
  ring(0.84, 2.12, 2.24, white)
  ring(0.81, 2.24, 2.32, whiteShade)
  ring(0.93, 2.32, 2.38, white)
  ring(1, 2.38, 2.45, white)
  // Ogee dome in lead, then the ball and spike.
  const dome: [number, number][] = [
    [0.85, 2.45],
    [0.62, 2.51],
    [0.61, 2.64],
    [0.55, 2.79],
    [0.43, 2.93],
    [0.27, 3.03],
    [0.12, 3.1],
    [0.06, 3.2],
    [0.05, 3.3],
  ]
  const n = 16
  for (let j = 1; j < dome.length; j++) {
    const [p, q] = [dome[j - 1], dome[j]]
    for (let i = 0; i < n; i++) {
      const point = ([rad, h]: [number, number], e: number): Point => {
        const t = -((e + 0.5) * 2 * Math.PI) / n
        return [rad * Math.cos(t), y + h, rad * Math.sin(t)]
      }
      sheet(k, point(p, i), point(p, i + 1), point(q, i + 1), point(q, i), lead)
    }
  }
  k.ball(0, y + 3.36, 0, 0.09, 0.09, 0.09, 'metal:#6d7274')
  k.cyl(0, y + 3.58, 0, 0.008, 0.03, 0.4, 'metal:#5a5f61', 8)
}

function roof(k: Kit, plan: ReturnType<typeof churchPlan>) {
  const { edge, ridge, along, run } = plan
  const eave = ([x, z]: Vec2): Point => [x, eaves + 0.01, z],
    top = ([x, z]: Vec2): Point => [x, ridge - 0.03, z]
  const r0 = top(along(-0.05)),
    r1 = top(along(run - 1.1))
  slope(k, churchSlate, eave(edge[5]), eave(edge[6]), r0, r1)
  slope(k, churchSlate, eave(edge[7]), eave(edge[0]), r1, r0)
  for (let i = 0; i < 5; i++) slope(k, churchSlate, eave(edge[i]), eave(edge[i + 1]), r1)
  const lift = 0.02
  k.rod(r0[0], r0[1] + lift, r0[2], r1[0], r1[1] + lift, r1[2], 0.07, 'slate:#9a9b9c', 8)
  for (let i = 0; i < 6; i++) {
    const [x, y, z] = eave(edge[i])
    k.rod(x, y + 0.01, z, r1[0], r1[1], r1[2], 0.035, 'slate:#9a9b9c', 6)
  }
}

const model: BuildingDetail = {
  id: 'w145168172',
  name: 'Cambridge Unitarian Church',
  aliases: ['Unitarian Church', 'Memorial Church (Unitarian)'],
  view: [566, -140, 581.3, -127.9, 5],
  wall: churchBrick,
  roof: churchSlate,
  eaves,
  roofRise: 2.4,
  mass(k, site) {
    const plan = churchPlan(site.points)
    ringWalls(k, site, plan.wall, (i, w, foot) => {
      const ends = returns(plan.wall, i)
      if (i === 6) frontWall(k, w, foot, ends, plan.ridge)
      else if (i > 4) sideWall(k, w, foot, ends, i === 5)
      else apseWall(k, w, foot, ends)
    })
    roof(k, plan)
    const [x, z] = plan.along(lantern),
      [a, b] = [plan.wall[6], plan.wall[7]]
    k.at(x, 0, z, Math.atan2(a[1] - b[1], b[0] - a[0]), () => belfry(k, plan.ridge))
    if (k.scope !== 'building') churchGround(k, site)
    return true
  },
}
export default model
