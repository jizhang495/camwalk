import type { Kit } from '../kit'
import { coat, deck, endWall, front, grade, placed, range, roof, stack, type Door, type Look, type Sash, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import { pot } from '../regional/defrevilleParts'
import { face } from '../regional/homeFinish'
import { basket, hangingSign } from '../regional/mitreParts'
import { skirting } from '../regional/newmarketNorthParts'
import { pub } from '../regional/newmarketNorthPlan'
import { downpipe } from '../regional/tenisonMasonry'
import { panel, sheet, stroke, type Point } from './botolphMasonry'
import { spray } from './planting'
import type { BuildingDetail } from './types'

// The Burleigh Arms, 9 to 11 Newmarket Road.
//
// Seen: https://www.geograph.org.uk/photo/8420152 (21 August 2026: cream front, dark blue hanging signs),
// https://www.geograph.org.uk/photo/5941936 (2018: the black name board, the grey flank with its windows,
// flower baskets and boards), https://www.geograph.org.uk/photo/5365025 (2017) and
// https://www.geograph.org.uk/photo/797176 (2007).
// Measured: parapets, slates, stacks and rear parts in the Environment Agency survey of 11 December 2019.
// Estimates: the rear, curtain folds and the outline of the badge on the hanging signs.
const cream: Look = {
    brick: coat('render:#dacbac'),
    red: coat('render:#dacbac'),
    stone: '#8b8986',
    frame: '#9a9893',
  },
  grey: Look = {
    brick: coat('painted:#8d918c'),
    red: coat('painted:#858a85'),
    stone: '#7d817d',
    frame: '#d9d7cf',
  },
  rough: Look = { brick: coat('gault:#857a65'), red: coat('gault:#92866d'), stone: '#8d8471', frame: '#e9e6dc' }
const joinery = '#928a81',
  plinth = '#28282a',
  oldSlate = coat('slate:#464342'),
  sooty = coat('gault:#615b4d:#756f62:0.94'),
  sootBand = coat('gault:#444036:#585247:0.92'),
  iron = 'enamel:#25252a',
  navy = '#2c4078',
  gold = '#d9ab45'
const split = 13.1,
  W = 19.28

// Use open reveals for the street sashes. Only the middle upstairs window
// has four lights up the height. The ground floor has short roller blinds.
type Opening = Door & { draw?: number; divided?: boolean; drop?: number; vase?: boolean }

function pubSash(k: Kit, { x, w, foot, top, rise, draw, divided, drop, vase }: Opening) {
  const z = -0.11,
    h = top - foot,
    y = (foot + top) / 2,
    clear = w - 0.1,
    meeting = y + (rise ? 0.075 : 0)
  if (draw) {
    if (draw < 1) panel(k, x, y, z, w, h, '#14131c', 0.51, 0.72)
    const cloth = draw < 0.5 ? '#948999' : '#e9e1ca'
    const folds = Math.ceil((draw * clear) / 0.115) * 2
    const edge = (i: number, level: number): Point => [
      x - clear / 2 + ((clear * draw * i) / folds) * (draw < 1 && level === top ? 0.79 : 1),
      level,
      z + (i % 2 ? 0.025 : 0.005),
    ]
    for (let i = 0; i < folds; i++)
      sheet(k, edge(i, foot), edge(i + 1, foot), edge(i + 1, top), edge(i, top), cloth, i % 2 ? 0.62 : 1, 0.27)
  } else {
    // Shallow dark window boxes with a real ledge behind the pane. The
    // photographed lower lights have deep side shadows and occasional pots.
    panel(k, x, y, -0.33, w, h, '#07070b', 0.34, 0.67)
    for (const side of [-1, 1])
      k.box(x + side * (w / 2 - 0.02), y, -0.22, 0.042, h, 0.225, drop ? '#231e1b' : '#514734')
    k.box(x, foot + 0.03, -0.22, clear, 0.068, 0.23, '#594b3b')
    if (drop) {
      panel(k, x, top - drop / 2, -0.169, clear, drop, '#595655', 0.43, 0.12)
      k.box(x, top - drop, -0.167, clear, 0.025, 0.028, '#767169')
    }
    if (vase) {
      const u = x + (rise ? -0.018 : 0.123)
      k.cyl(u, foot + 0.116, -0.198, 0.072, 0.05, 0.104, '#a7885b', 6)
      spray(k, u, foot + 0.193, -0.226, 0.112)
      for (const dx of [-0.049, 0.018, 0.062])
        k.ball(u + dx, foot + 0.218 + dx * 0.33, -0.171, 0.024, 0.025, 0.023, '#e9af46')
    }
  }
  panel(k, x, y, z + 0.033, clear, h - 0.09, draw ? 'plateGlass:#565665' : 'plateGlass:#222837')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.025), y, z + 0.04, 0.05, h, 0.079, joinery)
    k.box(x, y + s * (h / 2 - 0.025), z + 0.037, clear, 0.05, 0.07, joinery)
    if (divided) k.box(x, y + s * (h / 4), z + 0.051, clear, 0.038, 0.03, '#bab2a6')
    if (!rise) k.box(x + s * (w / 2 + 0.026), y, 0.01, 0.052, h + 0.095, 0.05, '#928a80')
  }
  k.box(x, meeting, z + 0.054, clear, 0.058, 0.056, '#b9b2a7')
  if (!rise) k.box(x, top + 0.03, 0.012, w + 0.105, 0.06, 0.054, '#938b81')
  k.box(x, foot - 0.04, 0.015, w + 0.16, 0.087, 0.25, joinery)
  k.box(x, foot - 0.076, 0.135, w + 0.17, 0.023, 0.046, '#514940')
  panel(k, x, foot - 0.127, 0.007, w + 0.13, 0.095, cream.brick.tint, 0.98, 0.48)
}

function entrance(k: Kit, { x, w, foot, top }: Door) {
  const h = 2.4 - foot
  k.box(x, foot + h / 2, -0.12, w, h, 0.05, '#88817a')
  panel(k, x, (2.4 + top) / 2, -0.135, w, top - 2.4, '#151519', 0.9, 0.34)
  panel(k, x, (2.4 + top) / 2, -0.094, w - 0.09, top - 2.4, 'plateGlass:#504d53')
  k.box(x, 2.43, -0.08, w, 0.07, 0.08, joinery)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.025), (foot + top) / 2, -0.073, 0.05, top - foot, 0.1, '#726d68')
    k.box(x + s * (w / 2 + 0.02), (foot + top) / 2, 0, 0.09, top - foot, 0.08, joinery)
    for (const [a, b] of [
      [0.071, 0.395],
      [0.47, 0.751],
      [0.807, 0.953],
    ]) {
      const u = x + s * 0.178,
        v = foot + (h * (a + b)) / 2,
        length = h * (b - a)
      panel(k, u, v, -0.091, 0.296, length, '#48433f')
      panel(k, u, v, -0.086, 0.26, length - 0.039, '#90867f', 0.97, 0.61)
      panel(k, u, v - length / 2 + 0.017, -0.082, 0.279, 0.024, '#d6cbb6')
    }
  }
  k.ball(x, foot + h * 0.43, -0.055, 0.04, 0.04, 0.058, iron)
  k.box(x, top + 0.03, 0.01, w + 0.13, 0.08, 0.08, joinery)
  k.box(x, foot - 0.05, 0.06, w + 0.06, 0.12, 0.3, 'stone:#a9a294')
}

// A slight wash below the coping. The strip replaces the upper portion
// of the wall and keeps the render's metre UVs across the joint.
function coping(k: Kit, w: number, top: number, phase: number) {
  const count = Math.ceil(w / 0.16),
    low = top - 0.4
  const weather = (i: number) => 0.8 + Math.sin(i * 1.43) * 0.071 - (i % 9 === 2 ? 0.16 : 0)
  for (let i = 0; i < count; i++) {
    const l = (w * i) / count,
      r = (w * (i + 1)) / count,
      hi = top - 0.04
    face(
      k,
      [
        [l, low, 0],
        [r, low, 0],
        [r, hi, 0],
        [l, hi, 0],
      ],
      cream.brick,
      [
        [l + phase, low],
        [r + phase, low],
        [r + phase, hi],
        [l + phase, hi],
      ],
      [0.98, 0.98, weather(i + 1), weather(i)]
    )
  }
  k.box(w / 2, low + 0.04, 0.026, w, 0.085, 0.084, '#cabea5')
  k.box(w / 2, low - 0.012, 0.032, w, 0.025, 0.083, '#625b4e')
  k.box(w / 2, top - 0.046, 0.018, w, 0.045, 0.14, '#514b43')
  k.box(w / 2, top + 0.019, -0.08, w + 0.02, 0.081, 0.38, '#e2d7be')
}

// Low planting along the black plinth. The top rim stops at 0.24 m
// from the wall, within the walker's existing clearance at this front.
function trough(k: Kit, ground: (u: number) => number, x: number, w: number, teal: boolean) {
  const top = ground(x) + (teal ? 0.28 : 0.31),
    bottom = Math.min(ground(x - w / 2), ground(x + w / 2)) - 0.045,
    wood = teal ? '#23757c' : '#836340',
    rim = teal ? '#30666b' : '#a1815b'
  k.box(x, (bottom + top) / 2, 0.122, w, top - bottom, 0.204, wood)
  k.box(x, top - 0.019, 0.128, w + 0.026, 0.045, 0.224, rim)
  k.box(x, top + 0.005, 0.125, w - 0.055, 0.014, 0.155, '#382717')
  if (!teal) panel(k, x, top - 0.161, 0.228, w, 0.014, '#493321')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.043), top - 0.15, 0.225, 0.061, 0.257, 0.017, rim)
  const count = Math.ceil(w / 0.165)
  for (let i = 0; i < count; i++) {
    const u = x - w / 2 + ((i + 0.5) * w) / count,
      h = 0.126 + 0.026 * Math.sin(u * 4.21)
    spray(k, u, top + 0.056, 0.121, h)
    if (i % 3 !== 1) {
      const colour = ['#ce5358', '#edd7c1', '#c293aa', '#db935f'][Math.floor(u * 3.7) % 4]
      for (const d of [-0.035, 0.022]) {
        const v = top + h + 0.41 * d
        k.tri([u, top + 0.042, 0.124], [u + d + 0.009, v, 0.178], [u + d - 0.009, v, 0.178], '#5a6633')
        k.tri([u + d - 0.037, v, 0.199], [u + d + 0.031, v, 0.191], [u + d, v + 0.039, 0.159], colour)
        k.tri([u + d - 0.037, v, 0.199], [u + d, v - 0.023, 0.16], [u + d + 0.031, v, 0.191], colour)
      }
    }
  }
}

function west(k: Kit, ground: (u: number) => number) {
  const doors: Door[] = [0.52, 5.1, 7.5].map((x) => ({ x, w: 0.86, foot: ground(x) + 0.12, top: 2.95, deep: 0.14 })) // prettier-ignore
  const lights: Opening[] = [
    { x: 1.68, w: 0.82, foot: 1.15, top: 2.85 },
    { x: 3.3, w: 0.82, foot: 1.15, top: 2.85 },
    { x: 9.35, w: 1, foot: 1.15, top: 2.85, drop: 0.38, vase: true },
    { x: 11.3, w: 1.05, foot: 1.15, top: 2.85, drop: 0.32 },
    { x: 1.2, w: 0.78, foot: 3.9, top: 5.55, draw: 1 },
    { x: 2.95, w: 0.8, foot: 3.9, top: 5.55, draw: 0.21 },
    { x: 4.75, w: 0.85, foot: 3.9, top: 5.55, draw: 0.41, divided: true },
    { x: 7.6, w: 0.95, foot: 3.9, top: 5.55, draw: 0.57 },
    { x: 11.9, w: 1.1, foot: 3.9, top: 5.55, draw: 1 },
  ]
  front(k, [0, 0], [split, 0], 6.4, cream, {
    doors: [...doors, ...lights.map((s) => ({ ...s, deep: s.draw ? 0.11 : 0.33 }))],
    more: (w) => {
      for (const s of lights) pubSash(k, s)
      for (const door of doors) entrance(k, door)
      skirting(k, 0, w, ground, 0.34, plinth, doors.map(({ x, w: d }): Vec2 => [x - d / 2, x + d / 2])) // prettier-ignore
      k.box(w / 2, 3.35, 0.012, w, 0.09, 0.06, '#ddd6c3')
      coping(k, w, 6.8, 0)
      k.box(w / 2, 3.044, 0.021, w, 0.019, 0.022, '#736b5b')
      // The hopper and collars are dark iron against the pale render.
      downpipe(k, 5.95, 6.16, ground(5.95), iron, 0.113)
      k.cyl(5.95, 6.19, 0.113, 0.115, 0.045, 0.145, iron, 6)
      k.box(5.95, 6.32, 0.113, 0.265, 0.146, 0.216, iron)
      k.box(5.95, 6.404, 0.113, 0.302, 0.044, 0.24, iron)
      k.box(5.95, 6.496, 0.087, 0.126, 0.16, 0.128, '#ddd6c3')
      hang(k, 0.12, 5.05)
      hang(k, 9.76, 5)
      for (const x of [2.5, 4.2, 6.27, 10.47, 12.62]) flowers(k, x)
      // Menu case between the two narrow windows. The three taller boards
      // flank the entrances, with one further copy in the high east bay.
      k.box(2.5, 1.82, 0.045, 0.41, 0.6, 0.092, iron)
      panel(k, 2.5, 1.82, 0.095, 0.281, 0.458, '#e8e1d1')
      for (let i = 0; i < 5; i++)
        panel(k, 2.5, 1.97 - i * 0.057, 0.099, i ? 0.147 : 0.196, i ? 0.009 : 0.023, '#6d625b')
      notice(k, 4.18)
      notice(k, 6.68, true)
      notice(k, 8.4)
      trough(k, ground, 2.55, 1.28, true)
      trough(k, ground, 8.56, 0.66, false)
      trough(k, ground, 10.31, 0.86, true)
      trough(k, ground, 12.01, 1.57, false)
    },
  })
  roof(k, { u: [0, split], v: [0.28, 7.5], along: 'u', eaves: [6.42, 6.3], ridge: 8.35, at: 4, ends: ['plain', 'plain'], over: [0, 0.18], cover: oldSlate, gutter: '#24282a' }) // prettier-ignore
  k.box(split / 2, 8.38, -4, split, 0.09, 0.22, '#45413d')
  endWall(k, 0, -1, [[0, 6.8], [0.7, 6.8], [4, 8.35], [7.5, 6.3]], rough, -0.6) // prettier-ignore
  front(k, [split, 7.5], [0, 7.5], 6.3, rough, { sashes: [4.4, 8.2, 11].map((x) => ({ x, w: 0.95, low: 4.3, top: 5.7, cols: 3, rows: 2 })) }) // prettier-ignore
  stack(k, { u: [2.2, 4.1], v: [3.1, 4.3], foot: 7, top: 9.9, brick: sooty, red: sootBand, flare: 0.105, pots: 0 }) // prettier-ignore
  // A mixed group of buff and dark pots, and a single clay pot farther east.
  for (const [i, tint] of ['#524f4a', '#53504b', '#6c685e', '#d6b47e', '#716861', '#b9a27b'].entries())
    pot(k, 2.36 + 0.316 * i, 9.88, 3.7, [0.66, 0.62, 0.54, 0.37, 0.56, 0.52][i], tint)
  stack(k, { u: [7.5, 8.15], v: [3.5, 4.4], foot: 7.4, top: 9.7, brick: sooty, red: sootBand, flare: 0.064, pots: 1, high: 0.47, tint: '#974825' }) // prettier-ignore
  // Kitchen and store round the small yard.
  front(k, [-1.1, 7.5], [0, 7.5], 3.75, rough)
  range(k, { u: [-1.1, 6.5], v: [7.5, 11.25], look: rough, eaves: 3.75, skip: ['front'], sashes: { back: [{ x: 2, w: 1.2, low: 1.2, top: 2.4 }, { x: 5.4, w: 1.2, low: 1.2, top: 2.4 }], right: [{ x: 2, w: 0.9, low: 1.2, top: 2.4 }] } }) // prettier-ignore
  range(k, { u: [9.9, split + 0.02], v: [7.5, 12.2], look: rough, eaves: 4.05, skip: ['front', 'right'], doors: { back: [{ x: 1.6, w: 1, foot: 0, top: 2.15, deep: 0.12 }] }, more: { back: () => k.box(1.6, 1.07, -0.1, 1, 2.14, 0.05, '#4d5654') }, sashes: { left: [{ x: 2.3, w: 1, low: 1.2, top: 2.4 }] } }) // prettier-ignore
}
function flowers(k: Kit, x: number) {
  basket(k, x, 3.11, 0.42)
  k.rod(x, 3.29, 0, x, 3.53, 0.35, 0.012, iron, 4)
  for (const s of [-1, 1]) k.rod(x, 3.51, 0.42, x + s * 0.175, 3.14, 0.42, 0.007, iron, 4)
  // Small clusters set into the existing basket foliage. Folded faces keep
  // the five sprays in the same batch and catch light on either approach.
  const petals = ['#b94473', '#d58d97', '#d59e54', '#ebddbe', '#8d5c97']
  for (let i = 0; i < 19; i++) {
    const a = x * 11 + i * 2.39996,
      r = 0.084 + 0.056 * (i % 4),
      u = x + r * Math.cos(a),
      v = 3.13 + r * 0.76 * Math.sin(a),
      z = 0.59 - r * 0.22,
      size = 0.023 + 0.006 * (i % 3)
    const c = petals[(i + Math.floor(3 * x)) % petals.length]
    const left: Point = [u - size, v, z],
      right: Point = [u + size, v, z + 0.008]
    k.tri(left, right, [u + 0.007, v + size, z - 0.021], c)
    k.tri(left, [u, v - size, z - 0.048], right, c)
  }
}

function notice(k: Kit, x: number, dark = false, w = 0.58, h = 1.1) {
  const paper = dark ? '#1e1b1a' : '#e6d6bc',
    ink = dark ? '#c2a87e' : '#30231c',
    y = 1.97
  k.box(x, y, 0.023, w, h, 0.05, ink)
  panel(k, x, y, 0.052, w - 0.028, h - 0.028, paper)
  for (const s of [-1, 1]) {
    panel(k, x, y + s * h * 0.163, 0.057, w * 0.77, 0.014, ink)
    panel(k, x, y + s * h * 0.339, 0.057, w * 0.36, 0.017, ink)
    panel(k, x, y + s * h * 0.374, 0.057, w * 0.23, 0.013, ink)
  }
  const style = { font: 'Arial,sans-serif', weight: 800, height: 0.89, border: false }
  k.sign(x, y, 0.06, 0.465, 0.09, 'FRESH FOOD', 'transparent', ink, 0, style)
  k.sign(x, y + h * 0.246, 0.06, 0.45, 0.068, 'BURLEIGH ARMS', 'transparent', ink, 0, style)
  k.sign(x, y - h * 0.246, 0.06, 0.45, 0.073, 'BEER GARDEN', 'transparent', ink, 0, style)
}

/** Two-sided blue boards. Only the outline and colour of the central device
 * can be made out, so the gold and violet linework is approximate. */
function hang(k: Kit, x: number, y: number) {
  hangingSign(k, x, y, 0.95, 1.2, navy, '#161f40')
  k.box(x, y + 0.738, 0.735, 0.087, 0.183, 1.025, iron)
  k.rod(x, y - 0.645, 0, x, y - 0.645, 1.265, 0.022, iron, 5)
  for (const s of [-1, 1]) {
    k.box(x, y + s * 0.31, 0.116, 0.082, 0.14, 0.252, iron)
    k.box(x, y + 0.64, 0.735 + s * 0.32, 0.047, 0.078, 0.044, iron)
    k.at(x + s * 0.03, y, 0.735, (s * Math.PI) / 2, () => {
      k.sign(0, 0.738, 0.02, 0.846, 0.147, 'WELLS & CO', 'transparent', '#f7f1dc', 0, {
        border: false,
        height: 0.77,
        tracking: 0.057,
      })
      for (const side of [-1, 1]) {
        stroke(k, 0, 0.416, side * 0.236, 0.078, 0.002, 0.022, '#dbc285')
        stroke(k, side * 0.236, 0.078, 0, -0.174, 0.002, 0.022, '#b89ab0')
        stroke(k, 0, 0.303, side * 0.118, 0.077, 0.004, 0.026, '#ac93bb')
        stroke(k, side * 0.118, 0.077, 0, -0.056, 0.004, 0.025, '#ddbd7a')
        panel(k, side * 0.319, 0.077, 0.003, 0.042, 0.057, gold)
      }
      for (const [dy, text] of [
        [-0.294, 'BURLEIGH'],
        [-0.44, 'ARMS'],
      ] as const)
        k.sign(0, dy, 0.005, 0.695, 0.155, text, 'transparent', '#efd18b', 0, {
          font: 'Georgia,serif',
          weight: 700,
          height: 0.8,
          border: false,
        })
    })
  }
}

/** Name board with hollow corners in a moulded frame. */
function board(k: Kit, x: number, y: number, w: number, h: number) {
  const r = 0.3,
    line: Vec2[] = []
  const hollow = (cx: number, cy: number, from: number) => {
    for (let i = 0; i <= 5; i++) {
      const t = from - (i / 5) * (Math.PI / 2)
      line.push([cx + r * Math.cos(t), cy + r * Math.sin(t)])
    }
  }
  const [a, b] = [w / 2, h / 2]
  hollow(-a, -b, Math.PI / 2)
  hollow(a, -b, Math.PI)
  hollow(a, b, -Math.PI / 2)
  hollow(-a, b, 0)
  k.at(x, y, 0, 0, () => {
    line.forEach((p, i) => {
      const q = line[(i + 1) % line.length]
      k.tri([0, 0, 0.05], [...p, 0.05], [...q, 0.05], '#151617')
      const l = Math.hypot(q[0] - p[0], q[1] - p[1])
      k.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0.04, l + 0.05, 0.1, 0.1, '#e4dccb', 0, 0, Math.atan2(q[1] - p[1], q[0] - p[0])) // prettier-ignore
    })
    const style = { font: '"Gill Sans","Gill Sans MT","Trebuchet MS",sans-serif', weight: 700, border: false }
    k.sign(-0.05, 0.6, 0.062, 0.95, 0.4, 'THE', 'transparent', gold, 0, { ...style, height: 0.85 })
    k.sign(0, 0.05, 0.062, 3.05, 0.62, 'BURLEIGH', 'transparent', gold, 0, {
      ...style,
      height: 0.9,
      tracking: 0.02,
    })
    k.sign(0, -0.56, 0.062, 1.7, 0.52, 'ARMS', 'transparent', gold, 0, { ...style, height: 0.88 })
    k.rod(-1.3, b + 0.2, 0.26, 1.3, b + 0.2, 0.26, 0.045, '#1d1e1f', 6)
    for (const s of [-1, 0, 1]) k.rod(s, b + 0.22, 0, s, b + 0.2, 0.26, 0.016, '#1d1e1f', 4)
  })
}

function east(k: Kit, ground: (u: number) => number, side: (v: number) => number) {
  const top = 7.85,
    [f, r, b, l]: Vec2[] = [[split, 0], [W, 0], [18.38, 13.44], [split, 12.75]] // prettier-ignore
  const tall = (x: number, w: number, low: number, head: number): Sash => ({ x, w, low, top: head, rise: 0.09, deep: 0.1, frame: '#8b8986' }) // prettier-ignore
  const cap = (w: number, tint: string) => {
    k.box(w / 2, top, -0.08, w + 0.04, 0.12, 0.4, tint)
    k.box(w / 2, top - 0.42, 0.03, w, 0.09, 0.1, tint)
  }
  const lights: Opening[] = [2, 4.15].map((x) => ({
    x,
    w: 1.12,
    foot: 1.1,
    top: 3.2,
    deep: 0.33,
    rise: 0.09,
    drop: 0.62,
    vase: x === 2,
  }))
  front(k, f, r, top - 0.4, cream, {
    doors: lights,
    more: (w) => {
      for (const s of lights) pubSash(k, s)
      notice(k, 0.75, false, 0.788, 1.25)
      board(k, 3.1, 5.62, 3.7, 2.05)
      skirting(k, 0, w, (x) => ground(x + split), 0.34, plinth)
      coping(k, w, top, split)
      k.box(w / 2, 4.05, 0.012, w, 0.08, 0.05, '#ddd6c3')
      for (const x of [0.75, 5.6]) k.box(x, 3.85, 0.09, 0.12, 0.14, 0.18, '#3a3b3c')
    },
  })
  // Grey flank to the beer garden and Burleigh House.
  const uppers = [1.55, 3.2, 6.1, 7.55].map((x) => tall(x, 1.02, 4.15, 6.05)),
    lowers = [4.35, 6.35, 7.8].map((x) => tall(x, 1.05, 1.15, 3.1))
  front(k, r, b, top, grey, {
    sashes: [...uppers, ...lowers],
    more: (w) => {
      cap(w, '#9da19c')
      skirting(k, 0, w, side, 0.3, plinth)
      k.box(1.75, 2, 0.03, 1.55, 1.25, 0.05, '#c9cbc6')
      k.box(1.75, 2, 0.045, 1.4, 1.1, 0.04, '#9aa09a')
      downpipe(k, 5.05, top - 0.5, side(5), '#3a3d3e')
      k.box(w / 2, 3.72, 0.012, w, 0.09, 0.05, '#9da19c')
    },
  })
  front(k, b, l, top - 0.4, rough, { sashes: [1.4, 3.8].flatMap((x) => [tall(x, 1, 4.2, 5.8), tall(x, 1, 1.2, 2.9)]) }) // prettier-ignore
  front(k, l, f, top, rough)
  deck(k, [[split + 0.05, 0.1], [W - 0.05, 0.1], [18.4, 13.35], [split + 0.05, 12.7]], 7.2, '#6a6c6b') // prettier-ignore
  roof(k, { u: [split + 0.35, 18.7], v: [0.5, 9.1], along: 'v', eaves: 7.22, ridge: 9.7, at: 14.9, ends: ['hip', 'hip'], hip: 3.6, over: 0.02, cover: oldSlate, gutter: false }) // prettier-ignore
  stack(k, { u: [split + 0.1, split + 1], v: [2.9, 5.6], foot: 7.3, top: 10.7, brick: sooty, red: sootBand, flare: 0.12, pots: 8, high: 0.51, tint: '#c3a981' }) // prettier-ignore
}

export default {
  id: pub.id,
  name: 'The Burleigh Arms',
  view: [1040.2, -456.9, 1044.4, -465, 4],
  eaves: 6.8,
  roofRise: 1.6,
  aliases: ['9 to 11 Newmarket Road'],
  mass: (k, b) => {
    const g = grade(k, b, pub)
    placed(k, pub, () => {
      west(k, (u) => g(u, -0.25))
      east(
        k,
        (u) => g(u, -0.25),
        (x) => g(W + 0.3 - 0.067 * x, x)
      )
    })
    return true
  },
} satisfies BuildingDetail
