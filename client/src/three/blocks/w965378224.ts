import type { Vec2 } from '../../geo'
import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import { rng } from '../../art/pixel'
import { panelledDoor } from '../regional/jesusLaneHouses'
import { leads } from '../regional/jesusLaneWest'
import { slope } from '../regional/wesleyCourt'
import { spray } from '../XuGarden'
import { elevation, masonry, opening, sheet, stroke, type Point } from './botolphMasonry'
import { roofHeight, type Pitch } from './roofPitches'
import type { BuildingDetail } from './types'

// 7a Jesus Lane, the Roman Bath of 1863 by Sir Matthew Digby Wyatt and then the
// University Pitt Club. A stucco temple front stands behind a shallow forecourt
// between the brick flanks of Nos 7 and 8. Historic England 1099104.
// https://www.geograph.org.uk/photo/8224272 (26 December 2025, from in front)
// https://www.geograph.org.uk/photo/5903017 (22 April 2018, from the west)
// https://www.geograph.org.uk/photo/5223200 (18 June 2016)
// https://www.geograph.org.uk/photo/4336099 (7 December 2014)
// Heights and spacings are scaled from the first of these. The Environment
// Agency surface shows nothing above 5 m behind the pediment, so it stands as a
// shallow front with low roofs and a taller hall behind.
const stucco = '#f3f1ea',
  shade = '#dfdcd3',
  joint = '#c4c0b6',
  lead = 'matte:#83888a',
  step = 'stone:#b3a891',
  iron = 'metal:#292829',
  door = 'enamel:#28322e',
  slates = 'slate:#6b6b75'
const both = [-1, 1]
// Metres above the pavement, and metres behind it.
const floor = 0.31,
  beam = 3.91,
  cornice = 4.82,
  apex = 6.82,
  wing = 5.12
const rail = 0.52,
  front = 1.12,
  screen = 1.42,
  wall = 3.4
const flat = 3.86
const columns = [-3.3, -1.1, 1.1, 3.3]

/** A flat band between two circles, facing the street. */
function ring(k: Kit, x: number, y: number, [r, z]: Vec2, [R, Z]: Vec2, tint: string, n = 28) {
  for (let i = 0; i < n; i++) {
    const [t, u] = [i, i + 1].map((j) => (2 * Math.PI * j) / n)
    const at = (q: number, d: number, e: number): Point => [x + q * Math.cos(e), y + q * Math.sin(e), d]
    sheet(k, at(R, Z, t), at(R, Z, u), at(r, z, u), at(r, z, t), tint)
  }
}

// Low relief of a head in profile, looking west. Each outline rises to one
// point, so daylight picks out the brow, the jaw and the drapery.
const head: Vec2[] = [
  [-0.04, -0.2],
  [0.09, -0.17],
  [0.082, -0.05],
  [0.1, 0],
  [0.132, 0.06],
  [0.127, 0.15],
  [0.075, 0.222],
  [0.005, 0.247],
  [-0.055, 0.232],
  [-0.092, 0.19],
  [-0.108, 0.132],
  [-0.103, 0.104],
  [-0.148, 0.045],
  [-0.112, 0.026],
  [-0.121, 0.006],
  [-0.107, -0.006],
  [-0.115, -0.022],
  [-0.104, -0.04],
  [-0.11, -0.072],
  [-0.076, -0.098],
  [-0.046, -0.112],
]
const shoulders: Vec2[] = [
  [-0.045, -0.165],
  [-0.12, -0.215],
  [-0.142, -0.262],
  [-0.03, -0.318],
  [0.1, -0.29],
  [0.165, -0.225],
  [0.125, -0.165],
  [0.085, -0.13],
]
const hair: Vec2[] = [
  [0.07, -0.03],
  [0.102, 0],
  [0.134, 0.06],
  [0.129, 0.151],
  [0.076, 0.224],
  [0.005, 0.249],
  [-0.045, 0.236],
  [-0.03, 0.195],
  [0.012, 0.168],
  [0.02, 0.118],
  [0.045, 0.085],
  [0.04, 0.03],
]
function relief(k: Kit, x: number, y: number, z: number, line: Vec2[], [u, v]: Vec2, deep: number) {
  const area = line.reduce((s, [a, b], i) => {
    const [c, d] = line[(i + 1) % line.length]
    return s + a * d - b * c
  }, 0)
  const round = area > 0 ? line : line.slice().reverse()
  round.forEach(([a, b], i) => {
    const [c, d] = round[(i + 1) % round.length]
    const p: Point = [x + a, y + b, z + deep * 0.55],
      q: Point = [x + c, y + d, z + deep * 0.55]
    k.tri([x + u, y + v, z + deep], p, q, stucco)
    sheet(k, [p[0], p[1], z], [q[0], q[1], z], q, p, joint)
  })
}

function plaque(k: Kit, y: number, z: number) {
  ring(k, 0, y, [0.445, z + 0.075], [0.5, z], stucco)
  ring(k, 0, y, [0.395, z + 0.06], [0.445, z + 0.075], stucco)
  ring(k, 0, y, [0.36, z + 0.012], [0.395, z + 0.06], shade)
  ring(k, 0, y, [0, z + 0.012], [0.36, z + 0.012], '#e9e6de')
  relief(k, 0.01, y + 0.02, z + 0.014, shoulders, [0.01, -0.23], 0.07)
  relief(k, 0.01, y + 0.02, z + 0.02, head, [0.01, 0.04], 0.07)
  relief(k, 0.01, y + 0.02, z + 0.046, hair, [0.075, 0.12], 0.026)
  k.ball(0.028, y + 0.055, z + 0.078, 0.018, 0.026, 0.01, stucco)
}

/** One Ionic volute seen from the street, wound from the top. */
function volute(k: Kit, x: number, y: number, z: number, deep: number, s: number) {
  const r = 0.098
  k.cyl(x, y, z - deep / 2, r, r, deep, stucco, 16, Math.PI / 2)
  const at = (i: number): Vec2 => {
    const t = Math.PI / 2 - s * i * 0.72,
      q = r * (0.98 - 0.088 * i)
    return [x + q * Math.cos(t), y + q * Math.sin(t)]
  }
  for (let i = 0; i < 10; i++) stroke(k, ...at(i), ...at(i + 1), z + 0.003, 0.018, joint)
}

/** Capital, 0.24 m deep in all, below the beam. */
function capital(k: Kit, x: number, z: number, w: number, deep: number) {
  const y = beam - 0.15
  k.box(x, beam - 0.03, z, w + 0.1, 0.06, deep + 0.05, stucco)
  k.box(x, beam - 0.09, z, w + 0.06, 0.07, deep, stucco)
  k.box(x, beam - 0.165, z, w - 0.06, 0.08, deep - 0.04, shade)
  for (const s of both) volute(k, x + s * (w / 2 + 0.015), y, z + deep / 2 + 0.006, deep + 0.012, s)
}

function column(k: Kit, x: number) {
  const z = -front - 0.235
  const low = floor + 0.19,
    high = beam - 0.24,
    third = low + (high - low) / 3
  for (const [y, r, h] of [
    [floor + 0.04, 0.285, 0.08],
    [floor + 0.1, 0.245, 0.05],
    [floor + 0.15, 0.262, 0.05],
    [floor + 0.18, 0.23, 0.03],
  ])
    k.cyl(x, y, z, r * 0.97, r, h, stucco, 20)
  k.cyl(x, (low + third) / 2, z, 0.209, 0.215, third - low, stucco, 20)
  k.cyl(x, (third + high) / 2, z, 0.178, 0.209, high - third, stucco, 20)
  k.cyl(x, high + 0.02, z, 0.205, 0.182, 0.05, stucco, 20)
  capital(k, x, z, 0.4, 0.37)
}

// Square piers stand against the ends of the colonnade, with pilasters to
// match on the wall behind.
function pier(k: Kit, x: number, z: number, w: number, d: number, volutes: boolean) {
  k.box(x, (floor + beam) / 2 - 0.1, z, w, beam - floor - 0.2, d, stucco)
  for (const [y, h, e] of [
    [floor + 0.06, 0.12, 0.09],
    [floor + 0.15, 0.06, 0.05],
  ])
    k.box(x, y, z, w + e, h, d + e, stucco)
  if (volutes) capital(k, x, z, w, d)
  else
    for (const [y, h, e] of [
      [beam - 0.05, 0.1, 0.1],
      [beam - 0.13, 0.05, 0.05],
    ])
      k.box(x, y, z, w + e, h, d + e, stucco)
}

/** Festoon between two knots, above each side door. */
function swag(k: Kit, x: number, y: number, z: number) {
  const n = 9
  for (const [drop, r] of [
    [0.31, 0.02],
    [0.25, 0.024],
    [0.19, 0.022],
    [0.13, 0.018],
  ]) {
    const at = (i: number): Vec2 => {
      const t = (2 * i) / n - 1
      return [x + 0.42 * t, y + 0.17 - drop * (1 - t * t)]
    }
    for (let i = 0; i < n; i++) k.rod(...at(i), z + r, ...at(i + 1), z + r, r, stucco, 6)
  }
  for (const s of both) {
    k.ball(x + s * 0.42, y + 0.17, z + 0.03, 0.045, 0.045, 0.03, stucco)
    for (const [u, h] of [
      [0.4, 0.3],
      [0.435, 0.38],
      [0.47, 0.34],
    ])
      k.box(x + s * u, y + 0.15 - h / 2, z + 0.015, 0.03, h, 0.03, stucco)
  }
}

function doorway(k: Kit, x: number, w: number, high: number, leaves: number) {
  const top = floor + high,
    arch = 0.19
  for (const [e, d] of [
    [arch, 0.05],
    [arch * 0.45, 0.075],
  ]) {
    for (const s of both) k.box(x + s * (w / 2 + e / 2), (floor + top + e) / 2, d / 2, e, high + e, d, stucco)
    k.box(x, top + e / 2, d / 2, w, e, d, stucco)
  }
  // Dark double doors behind a deep reveal.
  const leaf = w / leaves
  for (let i = 0; i < leaves; i++)
    panelledDoor(k, x + (i + 0.5 - leaves / 2) * leaf, floor + 0.02, leaf - 0.012, high - 0.02, -0.24, door, [
      [0.05, 0.36],
      [0.47, 0.95],
    ])
  k.box(x, floor + 0.02, -0.1, w, 0.05, 0.3, step)
}

/** The wall at the back of the portico. Its face is at z = 0. */
function backWall(k: Kit) {
  const side = 2.42
  const holes = [
    opening(0, 1.3, floor, floor + 2.7, 0.22),
    ...both.map((s) => opening(s * side, 1.08, floor, floor + 2.3, 0.22)),
  ]
  masonry(k, 8.04, floor - 0.02, 4.1, stucco, holes, shade)
  doorway(k, 0, 1.3, 2.7, 2)
  for (const s of both) {
    doorway(k, s * side, 1.08, 2.3, 1)
    const y = 3.4
    for (const v of both) {
      k.box(s * side, y + v * 0.31, 0.018, 1.2, 0.035, 0.036, stucco)
      k.box(s * side + v * 0.6, y, 0.018, 0.035, 0.65, 0.036, stucco)
    }
    swag(k, s * side, y + 0.02, 0.004)
    k.box(s * side, 3.8, 0.06, 1.36, 0.05, 0.12, stucco)
    k.box(s * side, 3.85, 0.09, 1.44, 0.05, 0.18, stucco)
    pier(k, s * 1.14, 0.05, 0.32, 0.1, false)
    pier(k, s * 3.84, 0.05, 0.32, 0.1, false)
  }
  // The address sits on a plain panel under a flat hood.
  k.box(0, 3.42, 0.03, 1.72, 0.44, 0.06, stucco)
  k.box(0, 3.72, 0.1, 1.86, 0.06, 0.2, stucco)
  k.box(0, 3.78, 0.13, 1.96, 0.06, 0.26, stucco)
  k.sign(0, 3.42, 0.064, 1.3, 0.2, '7A JESUS LANE', 'transparent', '#33312e', 0, {
    font: 'Arial,sans-serif',
    weight: 500,
    height: 0.56,
    tracking: 0.12,
    border: false,
    pixelsPerMetre: 420,
  })
  k.sign(0, floor + 2.5, -0.13, 0.54, 0.2, 'KIBOU', '#57564c', '#c9b78a', 0, {
    font: 'Arial,sans-serif',
    weight: 400,
    height: 0.62,
    tracking: 0.08,
    border: false,
    pixelsPerMetre: 420,
  })
  k.box(3.28, 1.98, 0.008, 0.26, 0.11, 0.016, 'metal:#b99a57')
  k.box(1.02, 3.44, 0.09, 0.26, 0.3, 0.1, '#e9e9e4')
}

/** Mouldings and teeth of one straight cornice, centred on local x with its top at y = 0. */
function mouldings(k: Kit, w: number, teeth: number) {
  // Out to the drip, then the bed moulding and the dentils below it.
  k.box(0, -0.03, -(0.68 + screen + 0.36) / 2, w, 0.06, screen + 0.36 - 0.68, stucco)
  k.box(0, -0.125, -(0.76 + screen + 0.36) / 2, w - 0.05, 0.13, screen + 0.36 - 0.76, stucco)
  k.box(0, -0.215, -front + 0.09, w - 0.5, 0.05, 0.24, stucco)
  const n = Math.round(teeth / 0.112)
  for (let i = 0; i < n; i++)
    k.box(((i + 0.5) / n - 0.5) * teeth, -0.285, -front + 0.055, 0.066, 0.09, 0.11, stucco)
  k.box(0, -0.35, -front + 0.02, teeth + 0.05, 0.045, 0.07, stucco)
}

function portico(k: Kit, w: number) {
  const half = 4.02,
    out = 4.5
  // Beam, frieze and the ceiling behind it.
  k.box(0, beam + 0.1, -front - 0.23, 2 * half, 0.2, 0.46, stucco)
  k.box(0, beam + 0.225, -front - 0.2, 2 * half + 0.05, 0.05, 0.47, stucco)
  k.box(0, (beam + 0.25 + cornice) / 2, -front - 0.23, 2 * half, cornice - beam - 0.25, 0.46, stucco)
  k.box(0, 4.14, -(front + wall) / 2, 2 * half, 0.1, wall - front - 0.02, shade)
  for (const x of columns) column(k, x)
  for (const s of both) pier(k, s * 3.83, -front - 0.2, 0.36, 0.38, true)
  k.at(0, cornice, 0, 0, () => mouldings(k, 2 * out, 2 * half))
  // The pediment stands alone, so its back is rendered as well.
  const rise = apex - cornice,
    turn = Math.atan2(rise, out),
    run = Math.hypot(rise, out)
  const back = -screen - 0.3
  k.tri([-half, cornice, -front], [half, cornice, -front], [0, apex - 0.18, -front], stucco)
  k.tri([out - 0.1, cornice - 0.02, back], [0.1 - out, cornice - 0.02, back], [0, apex - 0.05, back], shade)
  for (const s of both)
    k.at((s * out) / 2, cornice + rise / 2, 0, 0, () => {
      const tilt = (y: number, z: number, l: number, h: number, d: number, tint: string, along = 0) =>
        k.box(
          along * Math.cos(turn) * s - y * -Math.sin(turn) * s,
          -along * Math.sin(turn) + y * Math.cos(turn),
          z,
          l,
          h,
          d,
          tint,
          0,
          0,
          -s * turn
        )
      const deep = screen + 0.36
      tilt(0.012, -(0.66 + deep) / 2, run + 0.04, 0.024, deep - 0.66, lead)
      tilt(-0.03, -(0.68 + deep) / 2, run, 0.06, deep - 0.68, stucco)
      tilt(-0.125, -(0.76 + deep) / 2, run - 0.06, 0.13, deep - 0.76, stucco)
      tilt(-0.215, -front + 0.09, run - 0.62, 0.05, 0.24, stucco, -0.22)
      const l = run - 0.9,
        n = Math.round(l / 0.112)
      for (let i = 0; i < n; i++)
        tilt(-0.285, -front + 0.055, 0.066, 0.09, 0.11, stucco, ((i + 0.5) / n - 0.5) * l - 0.29)
      tilt(-0.35, -front + 0.02, l, 0.045, 0.07, stucco, -0.29)
    })
  plaque(k, 5.52, -front + 0.002)
  k.rod(0.02, apex - 0.42, -front + 0.05, 0.2, apex - 0.62, -front + 0.4, 0.012, '#55585a', 5)
  k.box(0.21, apex - 0.64, -front + 0.42, 0.12, 0.05, 0.09, '#6b6e70')
  // Screen walls close the gap on either side. They are lined out as ashlar.
  for (const s of both) {
    // No. 8 leans away from the front, so the east wall runs on to meet it.
    const wide = w / 2 - half + (s > 0 ? 0.22 : 0),
      x = s * (half + wide / 2)
    k.box(x, (floor + wing) / 2 - 0.1, -(screen + wall) / 2, wide, wing - floor + 0.2, wall - screen, stucco)
    k.box(x, wing + 0.02, -(screen + wall) / 2, wide + 0.02, 0.05, wall - screen + 0.08, lead)
    for (let y = floor + 0.32; y < wing - 0.1; y += 0.32)
      k.box(x, y, -screen + 0.001, wide, 0.012, 0.004, joint)
  }
  k.box(4.42, 3.42, -screen + 0.05, 0.3, 0.24, 0.1, '#e4e4de')
}

/** A thin bush of small leaves on several stems, about 2.2 m high with its pot. */
function olive(k: Kit, x: number, z: number, seed: number) {
  const random = rng(seed),
    leaves = ['#a3a878', '#b7b78c', '#8d9668', '#a89a76']
  const n = 26
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      a = i * 2.39996,
      y = floor + 0.85 + 1.05 * t,
      r = 0.4 * Math.sqrt(Math.sin(Math.PI * (0.12 + 0.8 * t))) * (0.45 + random(0.6))
    const tip: Point = [x + r * Math.cos(a), y, z + 0.8 * r * Math.sin(a)]
    if (i % 3 === 0) k.rod(x, floor + 0.38 + 0.5 * t, z, ...tip, 0.008, '#6d5a45', 4)
    spray(k, random, tip, 0.17 + random(0.07), leaves, 5)
  }
}

/** Black iron with a hoop over every second pair of bars and a spear between. */
function hoops(k: Kit, from: number, to: number) {
  const bar = 0.016,
    top = 0.93,
    n = Math.max(2, Math.round((to - from) / 0.37)),
    step = (to - from) / n
  const y = floor
  for (const v of [0.13, 0.86]) k.box((from + to) / 2, y + v, -rail, to - from, 0.014, 0.03, iron)
  for (let i = 0; i < n; i++) {
    const x = from + (i + 0.5) * step,
      r = 0.075
    for (const s of both) k.box(x + s * r, y + top / 2 + 0.03, -rail, bar, top - 0.06, bar, iron)
    const at = (j: number): Vec2 => [
      x + r * Math.cos((j * Math.PI) / 5),
      y + top + r * Math.sin((j * Math.PI) / 5),
    ]
    for (let j = 0; j < 5; j++) k.rod(...at(j), -rail, ...at(j + 1), -rail, bar / 2, iron, 5)
    if (i) {
      const u = from + i * step
      k.box(u, y + 0.45, -rail, bar, 0.9, bar, iron)
      k.cyl(u, y + 0.95, -rail, 0.002, 0.017, 0.11, iron, 5)
    }
  }
}

function forecourt(k: Kit, w: number, base: number) {
  const ends = w - 0.02
  k.box(0, (0.155 + base) / 2, -0.24, ends, 0.155 - base, 0.48, step)
  k.box(
    0.06,
    (floor - 0.04 + base) / 2,
    -(0.36 + wall) / 2,
    ends + 0.12,
    floor - 0.04 - base,
    wall - 0.36,
    step
  )
  k.box(0.06, floor - 0.02, -(0.33 + wall) / 2, ends + 0.12, 0.04, wall - 0.33, 'flags:#c3b79e')
  const gate = 0.8
  for (const s of both) {
    const [a, b] = [s * gate, s * (w / 2 - 0.05)]
    hoops(k, Math.min(a, b), Math.max(a, b))
    k.box(s * gate, floor + 0.5, -rail, 0.032, 1, 0.032, iron)
    k.rod(s * gate, floor + 0.72, -rail, s * (gate + 0.42), floor + 0.02, -rail - 0.3, 0.011, iron, 5)
    // Each leaf stands open towards the portico.
    k.at(s * gate, 0, -rail - 0.02, (s * Math.PI) / 2, () => {
      for (const v of [0.13, 0.86]) k.box(s * 0.29, floor + v, 0, 0.56, 0.014, 0.03, iron)
      for (let i = 0; i < 4; i++) k.box(s * (0.06 + i * 0.155), floor + 0.47, 0, 0.016, 0.9, 0.016, iron)
    })
    // Olive trees in terracotta pots, with a menu on a stand in front.
    const x = s * 1.25,
      z = -rail - 0.33
    k.cyl(x, floor + 0.19, z, 0.2, 0.15, 0.36, 'matte:#9a5b41', 14)
    k.cyl(x, floor + 0.36, z, 0.225, 0.215, 0.07, 'matte:#a5644a', 14)
    k.cyl(x, floor + 0.39, z, 0.19, 0.19, 0.02, '#3a2f28', 12)
    olive(k, x, z, s > 0 ? 71 : 38)
    const u = s * 1.02
    k.box(u, floor + 0.5, -rail - 0.12, 0.035, 1, 0.035, iron)
    k.at(u, floor + 1.18, -rail - 0.1, 0, () => {
      k.box(0, 0, 0, 0.36, 0.46, 0.035, '#1d1d1c', -0.12)
      k.box(0, 0.002, 0.017, 0.29, 0.38, 0.012, '#eeece4', -0.12)
    })
  }
}

const model: BuildingDetail = {
  id: 'w965378224',
  name: '7a Jesus Lane',
  aliases: ['Pitt Club', 'University Pitt Club'],
  view: [168.2, -449.5, 162.5, -455.65, 3],
  eaves: 3.86,
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[0], p[1], (w, base) => {
      forecourt(k, w, base)
      portico(k, w)
      k.at(0, 0, -wall, 0, () => backWall(k))
      // Local frame of the site behind the front. The party walls lean a little.
      const mid = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2]
      const t = [(p[1][0] - p[0][0]) / w, (p[1][1] - p[0][1]) / w]
      const local = ([x, z]: Vec2): Vec2 => [
        (x - mid[0]) * t[0] + (z - mid[1]) * t[1],
        -(x - mid[0]) * t[1] + (z - mid[1]) * t[0],
      ]
      const west = local(p[3]),
        east = local(p[2])
      const inset = 0.03
      const left = (d: number) => -w / 2 + inset + ((west[0] + w / 2) * d) / -west[1]
      const right = (d: number) => w / 2 - inset + ((east[0] - w / 2) * d) / -east[1]
      // The rear wall is not quite square to the street.
      const far = { left: -west[1] - inset, right: -east[1] - inset }
      const last = (far.left + far.right) / 2
      const [low, hall] = [7.3, 11.3]
      // Portico roof, then the low range behind it.
      const top = 4.62,
        // The upright behind stands a finger clear of the wall at the back of the portico.
        rear = wall + 0.012
      leads(k, lead, [
        [-4.05, top, 0.2 - screen],
        [4.05, top, 0.2 - screen],
        [4.05, top, -rear],
        [-4.05, top, -rear],
      ])
      sheet(
        k,
        [w / 2, flat - 0.2, -rear],
        [-w / 2, flat - 0.2, -rear],
        [-w / 2, top + 0.02, -rear],
        [w / 2, top + 0.02, -rear],
        shade
      )
      leads(k, lead, [
        [left(wall), flat, -wall],
        [right(wall), flat, -wall],
        [right(low), flat, -low],
        [left(low), flat, -low],
      ])
      const ridge = (d: number) => (left(d) + right(d)) / 2 - 0.4
      const crown = 5.1,
        meet = hall + 0.45
      const up = (x: number, y: number, d: number): Point => [x, y, -d]
      k.tri(up(left(low), flat, low), up(right(low), flat, low), up(ridge(low), crown, low), stucco)
      slope(
        k,
        slates,
        up(left(low), flat, low),
        up(left(meet), flat, meet),
        up(ridge(meet), crown, meet),
        up(ridge(low), crown, low)
      )
      slope(
        k,
        slates,
        up(right(low), flat, low),
        up(right(meet), flat, meet),
        up(ridge(meet), crown, meet),
        up(ridge(low), crown, low)
      )
      k.rod(ridge(low), crown + 0.02, -low - 0.02, ridge(meet), crown + 0.02, -meet, 0.06, lead, 6)
      // The hall is hipped to the front and gabled against the college range.
      const eave = 4.4,
        high = 8,
        hip = hall + 1.95
      sheet(
        k,
        up(left(hall), flat - 0.1, hall),
        up(right(hall), flat - 0.1, hall),
        up(right(hall), eave, hall),
        up(left(hall), eave, hall),
        stucco
      )
      const spine = (d: number) => (left(d) + right(d)) / 2 + 0.1
      const roofs: Point[][] = [
        [up(left(hall), eave, hall), up(right(hall), eave, hall), up(spine(hip), high, hip)],
        [
          up(left(hall), eave, hall),
          up(left(far.left), eave, far.left),
          up(spine(last), high, last),
          up(spine(hip), high, hip),
        ],
        [
          up(right(hall), eave, hall),
          up(right(far.right), eave, far.right),
          up(spine(last), high, last),
          up(spine(hip), high, hip),
        ],
      ]
      for (const face of roofs) slope(k, slates, ...face)
      k.rod(spine(hip), high + 0.02, -hip, spine(last), high + 0.02, -last, 0.07, lead, 6)
      for (const r of [left, right])
        k.rod(r(hall), eave + 0.02, -hall, spine(hip), high + 0.02, -hip, 0.055, lead, 6)
      k.tri(
        up(right(far.right), eave, far.right),
        up(left(far.left), eave, far.left),
        up(spine(last), high, last),
        shade
      )
      // Plain party walls close the shell where a neighbour is lower.
      const render = 'plaster:#d8d4ca'
      for (const [r, s, end] of [
        [left, -1, far.left],
        [right, 1, far.right],
      ] as const)
        for (const [a, b, y] of [
          [wall, hall, flat],
          [hall, end, eave],
        ]) {
          const q = [up(r(a), base, a), up(r(b), base, b), up(r(b), y, b), up(r(a), y, a)]
          const uv = (v: Point): Vec2 => [-s * v[2], v[1]]
          const order = s < 0 ? [1, 0, 3, 2] : [0, 1, 2, 3]
          for (const [i, j, m] of [
            [0, 1, 2],
            [0, 2, 3],
          ]) {
            const f = [q[order[i]], q[order[j]], q[order[m]]]
            k.tri(f[0], f[1], f[2], render, [uv(f[0]), uv(f[1]), uv(f[2])])
          }
        }
      sheet(
        k,
        up(right(far.right), base, far.right),
        up(left(far.left), base, far.left),
        up(left(far.left), eave, far.left),
        up(right(far.right), eave, far.right),
        render
      )
      if (k.scope === 'district') {
        // Sight lines pass over the open forecourt and the low roofs.
        const map = ([x, y, z]: Point): Point => [mid[0] + x * t[0] - z * t[1], y, mid[1] + x * t[1] + z * t[0]]
        const pitches: Pitch[] = roofs.flatMap((f) =>
          f.slice(2).map((_, i): Pitch => [map(f[0]), map(f[i + 1]), map(f[i + 2])])
        )
        const temple: Point[] = [
          [-w / 2, wing, -screen],
          [w / 2, wing, -screen],
          [w / 2, wing, -wall],
          [-w / 2, wing, -wall],
        ]
        pitches.push(
          [map(temple[0]), map(temple[1]), map(temple[2])],
          [map(temple[0]), map(temple[2]), map(temple[3])]
        )
        const behind = roofHeight(foundationLevel(site), pitches, flat)
        roofProfiles.set(site, (x, z) => {
          const d = (x - mid[0]) * t[1] - (z - mid[1]) * t[0]
          return d < screen ? foundationLevel(site) + floor : behind(x, z)
        })
      }
    })
    return true
  },
}
export default model
