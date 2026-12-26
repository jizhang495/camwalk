import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import {
  both,
  lapped,
  lights,
  paintedSash,
  slope,
  stage,
  tarred,
  type Hole,
  type P2,
  type Stage,
  type V3,
} from '../regional/laneStage'
import type { BuildingDetail } from './types'

// The Punter, 3 Pound Hill. White painted brick over a tarred foot, bright blue
// joinery and slate. The Nag's Head of 1851, later the Rose and Crown.
// https://capturingcambridge.org/projects/castle/pound-hill/ (front, 2020 or 2021)
// https://www.geograph.org.uk/photo/6886320 (6 June 2021), front, gable and board
// https://www.geograph.org.uk/photo/7796817 (27 April 2024), front, yard and range
// https://www.geograph.org.uk/photo/6444828 (17 April 2020), Northampton Street side
// https://www.geograph.org.uk/photo/6444823 (17 April 2020), range, gates and sign
// https://www.geograph.org.uk/photo/7102740 (22 February 2022), corner
// https://www.geograph.org.uk/photo/4434680 (18 April 2015), wall to the lane
//
// Openings of the front come from the square view, to about 0.1 m, the others from
// oblique views to about 0.3 m. Roofs follow the 1 m survey. The walls round the yard
// and the low roofs behind the bar are hardly seen, so their openings are estimates.
//
// The frame runs along Pound Hill from the yard gate, with z towards the street.
const white = 'paintedStock:#f3f3ee',
  blue = '#4f86bd',
  slate = coat('slate:#6a6863').tint,
  felt = 'matte:#55575a',
  grimy = coat('gault:#8d7e69').tint,
  black = 'metal:#1f2224',
  buff = '#c9a26c',
  crest = 'slate:#8b8983'

const eaves = 4.65,
  ridge = 6.05,
  rear = 5,
  deep = 5.1,
  peak = 2.65,
  gable = 9.95,
  low = 2.42,
  high = 3.75
/** Ends of the mapped edges, in the frame of the front. */
const corner: Record<string, P2> = {
  street: [13.2, 0],
  bend: [13.97, -9.25],
  gate: [12.13, -9.3],
  house: [12.11, -11.2],
  party: [0.93, -10.94],
  lane: [0.69, -17.88],
  shed: [-12.33, -17.66],
  range: [-12.37, -0.4],
  yard: [-2.53, -0.49],
  yardBack: [-2.51, -3.96],
  stable: [-5.76, -4.33],
  stableBack: [-6.12, -11.83],
  kitchen: [-1.93, -12.36],
  kitchenFront: [-2.05, -7.83],
  bar: [0.7, -7.83],
}

function pot(k: Kit, x: number, y: number, z: number, h: number, tint = buff, r = 0.115) {
  k.cyl(x, y + h / 2, z, r * 0.82, r, h, tint, 10)
  k.cyl(x, y + h - 0.05, z, r * 0.98, r * 0.98, 0.07, tint, 10)
  k.cyl(x, y + h + 0.004, z, r * 0.6, r * 0.6, 0.01, '#26221f', 8)
}

/** Painted stack with two oversailing courses near the top. */
function chimney(k: Kit, x: number, z: number, w: number, d: number, from: number, top: number) {
  k.box(x, (from + top) / 2, z, w, top - from, d, white)
  k.box(x, top - 0.3, z, w + 0.07, 0.09, d + 0.07, white)
  k.box(x, top - 0.09, z, w + 0.13, 0.17, d + 0.13, white)
  k.box(x, top + 0.02, z, w, 0.06, d, '#9a9a94')
}

/** Canted window on a brick foot under a lead top, with sashes in front and at the sides. */
function bay(k: Kit, x: number, grade: number, foot: number) {
  const half = 1,
    face = 0.63,
    out = 0.45,
    sill = 0.86,
    head = 2.42
  const plan: P2[] = [
    [x - half, 0],
    [x - face, out],
    [x + face, out],
    [x + half, 0],
  ]
  for (let i = 1; i < 4; i++) {
    const [a, b] = [plan[i - 1], plan[i]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      k.tri([-w / 2, foot, 0], [w / 2, foot, 0], [w / 2, sill, 0], white)
      k.tri([-w / 2, foot, 0], [w / 2, sill, 0], [-w / 2, sill, 0], white)
      const tar = grade + 0.2
      k.box(0, (foot + tar) / 2, 0.004, w + 0.01, tar - foot, 0.02, 'matte:#26272a')
      const main = i === 2,
        post = main ? 0.15 : 0.1
      for (const s of both) k.box(s * (w / 2 - post / 2), (sill + head) / 2, -0.02, post, head - sill, 0.08, blue)
      k.box(0, head - 0.1, -0.018, w, 0.22, 0.09, blue)
      k.box(0, sill + 0.05, -0.018, w, 0.1, 0.09, blue)
      paintedSash(k, { x: 0, y: sill + 0.1, w: w - 2 * post, h: head - sill - 0.31 }, blue, { cols: 1, net: 0.46, sill: false, z: 0.03, edge: 0.05 })
      k.box(0, sill - 0.02, 0.03, w + 0.08, 0.08, 0.16, blue)
      k.box(0, head + 0.03, 0.03, w + 0.09, 0.09, 0.15, blue)
      k.box(0, head + 0.09, 0.05, w + 0.13, 0.05, 0.2, blue)
    })
  }
  // Lead roof with a fall to the street
  const top = head + 0.115,
    lead = 'metal:#6d7477'
  const ring: V3[] = plan.map(([u, v]) => [x + (u - x) * 1.09, top, v ? v + 0.12 : 0])
  const back: V3[] = [
    [x + half * 1.02, top + 0.13, 0],
    [x - half * 1.02, top + 0.13, 0],
  ]
  k.tri(ring[1], ring[2], back[0], lead)
  k.tri(ring[1], back[0], back[1], lead)
  k.tri(ring[0], ring[1], back[1], lead)
  k.tri(ring[2], ring[3], back[0], lead)
}

/** Timber trough of grasses and trailing green on a bay. */
function trough(k: Kit, x: number, y: number, seed: number) {
  const random = rng(seed)
  for (const e of [0.055, 0.165]) k.box(x, y + e, 0.36, 1.25, 0.1, 0.03, 'wood:#a37b55')
  for (const s of both) k.box(x + s * 0.61, y + 0.11, 0.22, 0.03, 0.22, 0.25, 'wood:#94704e')
  k.box(x, y + 0.13, 0.22, 1.2, 0.16, 0.24, '#3b3026')
  const greens = ['#6d8a45', '#87994f', '#4f6e38', '#a9a75c']
  for (let i = 0; i < 26; i++) {
    const u = x + (random() - 0.5) * 1.2,
      size = 0.1 + random(0.09),
      fall = random() < 0.4,
      v = fall ? 0.4 : 0.14 + random(0.22),
      h = fall ? y + 0.04 + random(0.14) : y + 0.26 + random(0.16),
      turn = random(6.28)
    const p: V3[] = [
      [-1, -0.7],
      [1, -0.7],
      [1, 0.7],
      [-1, 0.7],
    ].map(([a, b]) => [
      u + size * (a * Math.cos(turn) - b * Math.sin(turn)),
      h + size * (a * Math.sin(turn) + b * Math.cos(turn)),
      v + 0.3 * size * a,
    ])
    const tint = 'xuLeaves:' + greens[i % 4]
    k.tri(p[0], p[1], p[2], tint, [[0, 0], [1, 0], [1, 1]])
    k.tri(p[0], p[2], p[3], tint, [[0, 0], [1, 1], [0, 1]])
  }
}

function frontDoor(k: Kit, x: number, step: number, ground: number) {
  const oak = 'wood:#5f4a37',
    top = 2.31,
    h = top - step
  k.box(x, step + h / 2, -0.12, 1, h, 0.03, 'wood:#43352a')
  for (let i = 0; i < 6; i++) k.box(x + (i - 2.5) * 0.147, step + h / 2 - 0.02, -0.095, 0.138, h - 0.08, 0.035, i % 2 ? oak : 'wood:#66503c')
  for (const s of both) k.box(x + s * 0.47, step + h / 2, -0.08, 0.06, h, 0.09, 'wood:#4d3c2e')
  k.box(x, top - 0.03, -0.08, 0.9, 0.06, 0.09, 'wood:#4d3c2e')
  // Letter plate, knocker and the number of the house, which the photograph shows
  k.box(x, step + 0.98, -0.072, 0.36, 0.09, 0.02, black)
  k.cyl(x, step + 1.62, -0.07, 0.045, 0.045, 0.03, black, 8, Math.PI / 2)
  k.sign(x, step + 1.27, -0.0755, 0.11, 0.17, '3', 'transparent', '#1f1b18', 0, { font: 'Georgia', height: 0.95, border: false, pixelsPerMetre: 1000 })
  // Two worn stone steps
  const flag = 'stone:#807a70'
  k.box(x, (ground - 0.1 + step) / 2, 0.08, 1.16, step - ground + 0.1, 0.42, flag)
  k.box(x, (ground + step) / 2 - 0.13, 0.36, 1.22, (step - ground) / 2 + 0.12, 0.3, flag)
}

function hangingSign(k: Kit) {
  // The bracket stands out from the wall near the yard corner and the board hangs
  // square to the street, so both faces read along Pound Hill.
  const x = 0.42,
    y = 4.32
  k.box(x, y - 0.15, 0.03, 0.05, 0.75, 0.04, black)
  k.rod(x, y, 0, x, y, 1.28, 0.024, black, 6)
  k.rod(x, y + 0.02, 0.9, x, y + 0.2, 0.06, 0.014, black, 5)
  for (let i = 0; i < 5; i++) {
    const t = (i + 0.5) / 5
    k.rod(x, y + 0.02, 0.2 + t * 0.7, x, y + 0.17 - t * 0.12, 0.13 + t * 0.7, 0.009, black, 4)
  }
  for (const z of [0.4, 1.06]) k.rod(x, y, z, x, y - 0.17, z, 0.01, black, 4)
  k.box(x, y - 0.64, 0.73, 0.05, 0.96, 0.78, 'enamel:#8b9aa3')
  for (const s of both) {
    const yaw = (s * Math.PI) / 2
    k.sign(x + s * 0.0265, y - 0.64, 0.73, 0.74, 0.92, ' ', '#94a3ab', '#56646c', yaw, { height: 0.1, border: false })
    k.sign(x + s * 0.0285, y - 0.76, 0.73, 0.34, 0.15, 'THE', 'transparent', '#4c5a62', yaw, { font: 'Georgia', height: 0.92, border: false, pixelsPerMetre: 700 })
    k.sign(x + s * 0.0285, y - 0.92, 0.73, 0.66, 0.16, 'PUNTER', 'transparent', '#4c5a62', yaw, { font: 'Georgia', height: 0.92, border: false, pixelsPerMetre: 700 })
  }
  // Small lamp over the board
  k.box(x, y + 0.08, 0.5, 0.1, 0.1, 0.14, black)
}

function mainFront(s: Stage) {
  const { k } = s
  const sashes: Hole[] = [1.6, 4.5, 7.4].map((x) => ({ x, y: 3.16, w: 0.9, h: 1.35 }))
  const step = 0.34,
    door = { x: 4.5, y: step - 0.04, w: 1, h: 2.35 - step, deep: 0.16 }
  s.wall(
    {
      a: [0, 0],
      b: corner.street,
      top: [
        [0, eaves],
        [gable, eaves],
        [gable, high],
        [corner.street[0], low],
      ],
      tint: white,
      holes: [...sashes, door],
    },
    (w, grade) => {
      const u = (x: number) => x - w / 2
      sashes.forEach((o) => paintedSash(k, { ...o, x: u(o.x) }, blue, { net: 0.7 }))
      tarred(k, w, grade, s.foot, 0.2, [[u(3.95), u(5.05)]])
      k.at(-w / 2, 0, 0, 0, () => {
        frontDoor(k, 4.5, step, s.ground(4.5, 0.3))
        for (const x of [1.6, 7.45]) {
          bay(k, x, s.ground(x, 0.5), s.foot)
          trough(k, x, 2.6, x * 10)
        }
        for (const t of both) {
          k.cyl(4.5 + t * 0.9, 1.97, 0.09, 0.055, 0.055, 0.3, 'metal:#4a4e52', 10)
          k.box(4.5 + t * 0.9, 1.97, 0.02, 0.05, 0.12, 0.05, 'metal:#4a4e52')
        }
        const brown = '#43302a'
        k.sign(4.5, 2.88, 0.032, 2.56, 0.31, 'THE PUNTER', 'transparent', '#211915', 0, { font: 'Georgia', weight: 700, height: 0.9, border: false, pixelsPerMetre: 420, tracking: 0.03 })
        k.sign(4.488, 2.892, 0.05, 2.56, 0.31, 'THE PUNTER', 'transparent', brown, 0, { font: 'Georgia', weight: 700, height: 0.9, border: false, pixelsPerMetre: 420, tracking: 0.03 })
        k.box(9.2, 2.62, 0.012, 1.1, 0.2, 0.02, '#1f2022')
        k.sign(9.2, 2.62, 0.024, 1.08, 0.18, 'POUND HILL', '#eceae2', '#1f2022', 0, { font: 'Georgia', height: 0.66, border: false, pixelsPerMetre: 500 })
        // Blue plate of the water main
        k.box(11.2, 0.86, 0.012, 0.2, 0.22, 0.02, 'enamel:#3f74ad')
        for (const x of [2.55, 8.95]) k.box(x, 3.1 + (x > 5 ? 1.05 : 0), 0.04, 0.08, 0.1, 0.07, '#dcdcd6')
        k.rod(gable - 0.12, eaves - 0.42, 0.02, gable - 0.12, high + 0.05, 0.02, 0.012, '#e8e8e2', 5)
        hangingSign(k)
      })
    }
  )
  // Gutter in front of a dark board. The yard corner has the downpipe.
  k.box(gable / 2 - 0.05, eaves - 0.04, 0.035, gable + 0.1, 0.17, 0.05, '#2a2827')
  k.rod(-0.15, eaves - 0.02, 0.15, gable + 0.13, eaves - 0.02, 0.15, 0.055, black, 8)
  k.rod(0.1, eaves - 0.05, 0.13, 0.1, eaves - 0.3, 0.06, 0.036, black, 6)
  k.rod(0.1, eaves - 0.3, 0.06, 0.1, s.ground(0.1, 0.2), 0.06, 0.036, black, 6)
}

/** Low range along Northampton Street, under one slope of slate. */
function streetSide(s: Stage) {
  const { k } = s,
    { street, bend, gate, house } = corner
  const holes: Hole[] = [
    { x: 2.65, y: 0.72, w: 0.9, h: 1.55 },
    { x: 5.97, y: 0.84, w: 0.9, h: 1.3 },
    { x: 8.45, y: 0.86, w: 0.68, h: 1.22 },
  ]
  s.wall({ a: street, b: bend, top: low, tint: white, holes }, (w, grade) => {
    holes.forEach((o) => paintedSash(k, { ...o, x: o.x - w / 2 }, blue, { net: 0.5 }))
    tarred(k, w, grade, s.foot, 0.24)
    k.rod(-w / 2 - 0.1, low - 0.04, 0.16, w / 2 + 0.3, low - 0.04, 0.16, 0.055, black, 8)
    k.box(0, low - 0.05, 0.03, w, 0.14, 0.05, '#2a2827')
    k.rod(4.1 - w / 2, low - 0.05, 0.12, 4.1 - w / 2, s.ground(13.6, -4), 0.07, 0.038, black, 6)
    // Trough on the sill of the first window
    k.box(2.65 - w / 2, 0.82, 0.12, 0.84, 0.16, 0.18, '#33373a')
    for (let i = 0; i < 9; i++)
      k.ball(2.65 - w / 2 + (i - 4) * 0.09, 0.93 + (i % 3) * 0.03, 0.12 + (i % 2) * 0.04, 0.09, 0.08, 0.08, i % 2 ? '#4f6b3c' : '#6b8449')
    k.box(1.35 - w / 2, low - 0.32, 0.06, 0.2, 0.26, 0.12, '#3b3f42')
  })
  // End wall with the half-glazed door, then the yard wall and its blue gate
  const at = 0.92,
    floor = s.ground(13.1, -9.6) + 0.1
  s.wall({ a: bend, b: gate, top: low, tint: white, holes: [{ x: at, y: floor, w: 0.98, h: 2.22 - floor }] }, (w, grade) => {
    const x = at - w / 2,
      h = 2.22 - floor
    tarred(k, w, grade, s.foot, 0.2, [[x - 0.49, x + 0.49]])
    for (const t of both) k.box(x + t * 0.455, floor + h / 2, -0.05, 0.07, h, 0.1, blue)
    k.box(x, 2.185, -0.05, 0.84, 0.07, 0.1, blue)
    k.box(x, floor + h / 2 - 0.02, -0.075, 0.84, h - 0.05, 0.03, blue)
    for (const t of both) k.box(x + t * 0.19, floor + 0.45, -0.055, 0.28, 0.62, 0.02, '#4377ab')
    k.box(x, floor + 1.45, -0.057, 0.66, 0.98, 0.012, 'glass:#4b5963')
    for (let i = 0; i < 3; i++) k.box(x + (i - 1) * 0.33, floor + 1.45, -0.048, 0.03, 0.98, 0.02, blue)
    for (let i = 0; i < 4; i++) k.box(x, floor + 0.96 + i * 0.327, -0.048, 0.66, 0.03, 0.02, blue)
    k.box(x + 0.33, floor + 0.88, -0.04, 0.03, 0.12, 0.04, black)
    k.box(x, floor - 0.06, 0.05, 1.04, 0.12, 0.34, 'stone:#a49d90')
  })
  s.wall({ a: gate, b: [9.3, -9.3], top: low, tint: white })
  // Black boards close the end of the slope above the door.
  const start = 9.3,
    run = bend[0] - start
  s.wall({ a: [bend[0], -9.27], b: [start, -9.3], from: low, top: [[0, low], [run, 4]], tint: 'matte:#202224' }, (w) =>
    lapped(k, (y) => [((y - low) / (4 - low)) * run - w / 2, w / 2], low + 0.02, 3.95, 'matte:#2b2d2f')
  )
  const tall = 2.15
  s.wall({ a: gate, b: [12.12, -10.42], top: tall, tint: white }, (w, grade) => tarred(k, w, grade, s.foot, 0.2))
  s.wall({ a: [11.9, -10.42], b: [11.91, -9.3], top: tall, tint: white })
  k.box(12.01, tall + 0.03, -9.86, 0.3, 0.07, 1.16, '#d9d9d3')
  k.box(12.01, tall / 2 - 0.2, -10.42, 0.22, tall + 0.4, 0.02, white)
  const g = s.ground(12.4, -10.8)
  k.box(12.06, g + 0.95, -10.81, 0.05, 1.75, 0.76, blue)
  for (let i = 0; i < 6; i++) k.box(12.092, g + 0.95, -10.5 - i * 0.125, 0.014, 1.72, 0.11, i % 2 ? blue : '#4a80b6')
  k.box(12.08, g + 0.95, house[1] + 0.03, 0.1, 1.95, 0.08, blue)

  // Slates from the gables down to the street
  const over = 0.24,
    fall = (high - low) / (street[0] - gable) // steepest at the corner
  slope(k, [[gable, high, 0.12], [street[0] + over, low - over * fall, 0.12], [13.62 + over, low - over * fall, -deep], [gable, high, -deep]], slate)
  slope(k, [[9.3, 4.01, -deep], [13.62 + over, low - over * fall, -deep], [bend[0] + over + 0.03, low - over * fall, -9.6], [9.3, 4.01, -9.6]], slate)
  slope(k, [[9.3, 4.01, -deep], [gable, high, -deep], [13.62 + over, low - over * fall, -deep]], slate)
  k.box((bend[0] + 9.3) / 2 + 0.12, 3.17, -9.61, Math.hypot(run + 0.3, 1.62), 0.14, 0.03, '#232527', 0, 0, -Math.atan2(4.01 - low + over * fall, run + over))
}

function mainRoofs(s: Stage) {
  const { k } = s
  const tilt = (ridge - eaves) / peak,
    fall = (ridge - rear) / (deep - peak)
  // Gable to Northampton Street with the painted board and the two flues
  s.wall({ a: [gable, 0], b: [gable, -deep], top: [[0, eaves], [peak, ridge], [deep, rear]], tint: white }, (w) => {
    const u = (v: number) => v - w / 2
    k.box(u(1.24), 4.17, 0.04, 1.1, 0.74, 0.06, 'wood:#3e2d22')
    k.box(u(1.24), 4.17, 0.073, 1.02, 0.66, 0.012, 'wood:#9a6f3a')
    // Weathered picture of a punt. Only its dark outline still reads.
    k.box(u(1.24), 3.98, 0.081, 0.66, 0.05, 0.006, '#5a3a22')
    k.box(u(1.05), 4.16, 0.081, 0.09, 0.34, 0.006, '#6b4526')
    k.rod(u(1.12), 3.92, 0.085, u(1.42), 4.45, 0.085, 0.008, '#4c3220', 4)
    for (const x of [1, 1.45]) {
      k.rod(u(x), 4.72, 0, u(x), 4.76, 0.34, 0.013, black, 5)
      k.box(u(x), 4.72, 0.4, 0.2, 0.09, 0.14, black, 0.5)
    }
    k.box(u(2.6), 5.28, 0.19, 0.86, 4.2, 0.38, white)
    k.box(u(2.6), 7.05, 0.19, 0.93, 0.09, 0.45, white)
    k.box(u(2.6), 7.28, 0.19, 0.98, 0.17, 0.5, white)
    k.box(u(2.6), 7.39, 0.19, 0.84, 0.06, 0.36, '#9a9a94')
    k.box(u(4.3), 4.35, 0.05, 0.1, 0.12, 0.08, '#dcdcd6')
  })
  pot(k, gable + 0.19, 7.4, -2.4, 0.42, '#a7714f', 0.13)
  pot(k, gable + 0.19, 7.4, -2.82, 0.3, '#b58d62', 0.1)
  chimney(k, 9.36, -2.3, 0.72, 0.62, 5.6, 6.95)
  pot(k, 9.2, 6.97, -2.3, 0.62)
  k.cyl(9.2, 7.72, -2.3, 0.12, 0.12, 0.26, '#7b5b45', 10)
  pot(k, 9.54, 6.97, -2.3, 0.4)

  // Yard gable and its stack
  s.wall({ a: [0.46, -deep], b: [0, 0], top: [[0, rear], [deep - peak, ridge], [deep, eaves]], tint: white }, (w, grade) =>
    tarred(k, w, grade, s.foot, 0.2)
  )
  chimney(k, 0.52, -peak, 0.62, 1, 5.4, 7)
  for (const [z, h] of [
    [-2.32, 0.52],
    [-2.65, 0.6],
    [-2.98, 0.66],
  ])
    pot(k, 0.52, 7.02, z, h, h > 0.62 ? '#7d6450' : buff)
  k.rod(0.86, 6.2, -3.05, 0.86, 9.2, -3.05, 0.018, '#8d9296', 5)
  for (const [y, l] of [
    [9.05, 0.55],
    [8.55, 0.8],
  ])
    k.rod(0.86 - l / 2, y, -3.05 - l * 0.3, 0.86 + l / 2, y, -3.05 + l * 0.3, 0.01, '#8d9296', 4)
  s.wall({ a: [gable, -deep], b: [0.46, -deep], top: rear, tint: white, from: 2 })
  const e = -0.18,
    f = -deep - 0.16
  slope(k, [[-0.1, eaves + e * tilt, -e], [gable + 0.09, eaves + e * tilt, -e], [gable + 0.09, ridge, -peak], [0.14, ridge, -peak]], slate)
  slope(k, [[gable + 0.09, rear - 0.16 * fall, f], [0.38, rear - 0.16 * fall, f], [0.14, ridge, -peak], [gable + 0.09, ridge, -peak]], slate)
  k.rod(0.14, ridge + 0.01, -peak, gable + 0.09, ridge + 0.01, -peak, 0.085, crest, 8)
  for (const x of [-0.03, gable + 0.08])
    k.box(x, (eaves + ridge) / 2 - 0.09, -peak / 2, 0.03, 0.1, Math.hypot(peak, ridge - eaves), '#2f2d2b', Math.atan2(ridge - eaves, peak))

  // The slope runs on over the kitchen behind, with a stack of its own.
  const start = 4.4,
    end = 9.3,
    back = 9.3,
    foot = 3.2
  s.wall({ a: [end, -deep], b: [end, -back], top: [[0, rear - 0.02], [back - deep, foot]], tint: white })
  s.wall({ a: [start, -back], b: [start, -deep], top: [[0, foot], [back - deep, rear - 0.02]], tint: white, from: 2 })
  s.wall({ a: [end, -back], b: [start, -back], top: foot, tint: white, from: 2 })
  slope(k, [[end + 0.08, foot - 0.05, -back - 0.12], [start - 0.05, foot - 0.05, -back - 0.12], [start - 0.05, rear + 0.02, -deep], [end + 0.08, rear + 0.02, -deep]], slate)
  chimney(k, 8.95, -5.55, 0.62, 0.62, 4.4, 6.2)
  pot(k, 8.95, 6.22, -5.55, 0.45, '#a7714f')

  // Lean-to behind it, boarded black at the end
  const [w0, w1, z1] = [2.4, 8.3, -11.05]
  s.wall({ a: [w1, -back], b: [w1, z1], top: [[0, 3.1], [-z1 - back, 2.42]], tint: 'matte:#202224' }, (w) =>
    lapped(k, (y) => [-w / 2, w / 2 - Math.max(0, (y - 2.42) / 0.68) * w], 1.75, 3.05, 'matte:#2b2d2f')
  )
  k.box(w1 + 0.012, 0.6, (z1 - back) / 2, 0.03, 2.3, -z1 - back, white)
  s.wall({ a: [w1, z1], b: [w0, z1 + 0.05], top: 2.42, tint: white })
  slope(k, [[w1 + 0.16, 2.38, z1 - 0.08], [w0, 2.38, z1 - 0.03], [w0, 3.12, -back], [w1 + 0.16, 3.12, -back]], slate)
}

/** Flat roofs and white walls of the kitchen between the bar and the yard. */
function kitchen(s: Stage) {
  const { k } = s,
    { bar, kitchen, kitchenFront, party } = corner
  const upper = 3.4,
    lower = 2.95
  s.wall({ a: bar, b: [0.46, -deep], top: upper, tint: white })
  s.wall({ a: [0.72, -9.3], b: bar, top: upper, tint: white, from: 2.4 })
  s.wall({ a: [4.4, -9.3], b: [0.72, -9.3], top: upper, tint: white, from: 2.4 })
  slope(k, [[0.46, upper, -deep], [4.4, upper, -deep], [4.4, upper, -9.3], [0.72, upper, -9.3], [bar[0], upper, bar[1]]], felt)
  const door = { x: 1.1, y: s.ground(-1, -7.6) + 0.04, w: 0.9, h: 2 }
  s.wall({ a: kitchenFront, b: bar, top: lower, tint: white, holes: [door] }, (w, grade) => {
    tarred(k, w, grade, s.foot, 0.2, [[door.x - w / 2 - 0.45, door.x - w / 2 + 0.45]])
    k.box(door.x - w / 2, door.y + 1, -0.07, 0.9, 2, 0.05, blue)
    k.box(door.x - w / 2, door.y + 1.4, -0.042, 0.56, 0.8, 0.012, 'glass:#4b5963')
  })
  s.wall({ a: kitchen, b: kitchenFront, top: lower, tint: white }, (w, grade) => tarred(k, w, grade, s.foot, 0.2))
  slope(k, [[...up(kitchenFront, lower)], [...up(bar, lower)], [0.72, lower, -9.3], [2.4, lower, -9.3], [2.4, lower, -11.02], [party[0], lower, party[1]], [0.86, lower, -12.25], [kitchen[0], lower, kitchen[1]]], felt)
  for (const [a, b] of [
    [kitchenFront, bar],
    [kitchen, kitchenFront],
  ])
    k.rod(...up(a, lower + 0.02), ...up(b, lower + 0.02), 0.04, '#4b4d50', 5)
  // Air plant on the flat roof, under a bracket of the gable
  k.box(2.6, upper + 0.36, -7.2, 0.95, 0.68, 0.4, 'metal:#c3c7c6')
  k.cyl(2.45, upper + 0.38, -6.995, 0.24, 0.24, 0.02, 'metal:#5a5f60', 12, Math.PI / 2)
}
const up = ([x, z]: P2, y: number): V3 => [x, y, z]

/** White range along Pound Hill and the wing that runs back from it. */
function range(s: Stage) {
  const { k } = s,
    { range, yard, yardBack, stable, stableBack } = corner
  const top = 3.05,
    crown = 4.5,
    mid = -2.35,
    back = -4.25
  const holes: Hole[] = [3.7, 5.8, 7.9].map((x) => ({ x, y: 2.02, w: 0.74, h: 0.66 }))
  s.wall({ a: range, b: yard, top, tint: white, holes }, (w, grade) => {
    holes.forEach((o) => {
      const x = o.x - w / 2
      lights(k, { ...o, x }, 2, blue, { rows: 2, z: -0.075, glass: 'glass:#36424b' })
      // Shallow arched head, filled in below by the wall
      for (const t of both) k.tri([x + t * 0.37, o.y + o.h, 0.001], [x + t * 0.1, o.y + o.h, 0.001], [x + t * 0.37, o.y + o.h - 0.09, 0.001], white)
      k.box(x, o.y - 0.035, 0.03, o.w + 0.16, 0.07, 0.18, blue)
    })
    tarred(k, w, grade, s.foot, 0.26)
    k.rod(-w / 2, top - 0.03, 0.14, w / 2 + 0.06, top - 0.03, 0.14, 0.05, black, 8)
    k.box(0, top - 0.04, 0.025, w, 0.12, 0.04, '#2a2827')
  })
  // Corner stack that rises from the pavement
  const x = yard[0] - 0.33,
    z = yard[1] - 0.24
  k.box(x, (s.foot + 4.95) / 2, z, 0.68, 4.95 - s.foot, 0.62, white)
  const tar = s.ground(x, 0) + 0.26
  k.box(x, (s.foot + tar) / 2, z, 0.71, tar - s.foot, 0.65, 'matte:#26272a')
  for (const [y, more] of [
    [4.52, 0.08],
    [4.64, 0.15],
    [4.8, 0.2],
  ])
    k.box(x, y, z, 0.68 + more, more > 0.18 ? 0.2 : 0.11, 0.62 + more, white)
  k.box(x, 4.94, z, 0.72, 0.08, 0.66, '#8f8f88')
  pot(k, x, 4.96, z, 0.62, '#c9b48d', 0.13)
  // Raised gable to the yard
  s.wall({ a: yard, b: yardBack, top: [[0, top + 0.1], [1.86, crown + 0.16], [3.47, top + 0.3]], tint: white }, (w, grade) => tarred(k, w, grade, s.foot, 0.2))
  s.wall({ a: [-2.72, yardBack[1]], b: [-2.74, yard[1]], top: [[0, top + 0.3], [1.61, crown + 0.16], [3.47, top + 0.1]], tint: white, from: 2.6 })
  for (const [a, b] of [
    [up(yard, top + 0.12), [-2.62, crown + 0.18, mid]],
    [[-2.62, crown + 0.18, mid], up(yardBack, top + 0.32)],
  ] as [V3, V3][])
    k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, 0.24, 0.05, Math.hypot(b[1] - a[1], b[2] - a[2]) + 0.03, '#d5d5cf', Math.atan2(b[1] - a[1], a[2] - b[2]))
  s.wall({ a: yardBack, b: stable, top, tint: white }, (w, grade) => tarred(k, w, grade, s.foot, 0.2))
  s.wall({ a: [range[0], back], b: range, top: [[0, top], [-back + mid, crown], [-back - 0.4, top]], tint: grimy, from: 2 })
  const tilt = (crown - top) / (-mid - 0.42)
  slope(k, [[range[0] - 0.02, top - 0.16 * tilt, -0.26], [yard[0] - 0.1, top - 0.16 * tilt, -0.33], [-2.7, crown, mid], [range[0] - 0.02, crown, mid]], slate)
  slope(k, [[-2.7, top - 0.1, back - 0.12], [range[0] - 0.02, top - 0.1, back - 0.12], [range[0] - 0.02, crown, mid], [-2.7, crown, mid]], slate)
  k.rod(range[0], crown + 0.01, mid, -2.7, crown + 0.01, mid, 0.08, crest, 8)

  // Wing beside the yard, to the lane range
  const hip = 5.2,
    eave = 3.6,
    axis = -9.2,
    west = -12.36,
    end = -12.55
  const openings: Hole[] = [
    { x: 2.1, y: 1.55, w: 0.8, h: 0.9 },
    { x: 5.4, y: 1.55, w: 0.8, h: 0.9 },
  ]
  const entry = { x: 3.75, y: s.ground(-5.6, -8) + 0.05, w: 0.92, h: 2 }
  s.wall({ a: stable, b: stableBack, top: eave, tint: white, holes: [...openings, entry] }, (w, grade) => {
    openings.forEach((o) => paintedSash(k, { ...o, x: o.x - w / 2 }, blue))
    const x = entry.x - w / 2
    k.box(x, entry.y + 1, -0.07, 0.92, 2, 0.05, blue)
    for (let i = 1; i < 6; i++) k.box(x - 0.46 + i * 0.153, entry.y + 1, -0.043, 0.01, 1.96, 0.006, '#38658f')
    tarred(k, w, grade, s.foot, 0.2, [[x - 0.46, x + 0.46]])
    k.rod(-w / 2, eave - 0.05, 0.14, w / 2, eave - 0.05, 0.14, 0.05, black, 6)
  })
  s.wall({ a: [west, -4.28], b: [stable[0], -4.3], from: 2.6, top: [[0, eave], [axis - west, hip], [stable[0] - west, eave]], tint: white })
  slope(k, [[stable[0] + 0.18, eave - 0.08, -4.18], [stableBack[0] + 0.18, eave - 0.08, end], [axis, hip, end], [axis, hip, -4.18]], slate)
  slope(k, [[west, eave, end], [west, eave, -4.18], [axis, hip, -4.18], [axis, hip, end]], slate)
  k.rod(axis, hip + 0.01, -4.16, axis, hip + 0.01, end, 0.08, crest, 8)
}

/** Former loft along the cobbled lane, blank gault brick outside. */
function loft(s: Stage) {
  const { k } = s,
    { party, lane, shed } = corner
  const top = 5,
    crown = 7.1,
    axis = -15,
    inner = -12.12
  const shutter = { x: 9.8, y: 2.35, w: 0.95, h: 2, deep: 0.1 },
    light = { x: 6.3, y: 1.75, w: 0.34, h: 0.34, deep: 0.2 }
  s.wall({ a: lane, b: shed, top, tint: grimy, holes: [shutter, light] }, (w, grade) => {
    const x = shutter.x - w / 2,
      y = shutter.y + 1
    for (let i = 0; i < 6; i++) k.box(x + (i - 2.5) * 0.15, y, -0.05, 0.142, 1.92, 0.03, i % 2 ? 'wood:#a08d72' : 'wood:#93805f')
    for (const t of both) k.box(x + t * 0.45, y, -0.03, 0.06, 2, 0.06, 'wood:#6b3f33')
    k.box(x, y + 0.97, -0.03, 0.9, 0.06, 0.06, 'wood:#6b3f33')
    k.box(x, shutter.y - 0.04, 0.02, 1.12, 0.09, 0.16, 'stone:#857d70')
    k.box(light.x - w / 2, light.y + 0.17, -0.17, 0.34, 0.34, 0.02, 'glass:#2f3437')
    for (let i = 0; i < 3; i++) k.box(light.x - w / 2 + (i - 1) * 0.1, light.y + 0.17, -0.12, 0.02, 0.34, 0.02, black)
    // Air brick near the shed, soot-dark courses at the foot
    k.box(11.2 - w / 2, grade(11.2 - w / 2) + 0.85, 0.004, 0.24, 0.16, 0.012, '#4a4037')
    k.rod(-w / 2, top - 0.08, 0.17, w / 2, top - 0.08, 0.17, 0.055, black, 8)
    k.box(0, top - 0.05, 0.02, w, 0.1, 0.03, '#2f2b28')
    k.rod(-w / 2 + 0.2, top - 0.1, 0.15, -w / 2 + 0.2, grade(-w / 2 + 0.2), 0.06, 0.04, black, 6)
  })
  s.wall({ a: shed, b: [-12.35, inner], top: [[0, top], [-shed[1] + axis, crown], [-shed[1] + inner, top]], tint: grimy })
  s.wall({ a: [-12.35, inner], b: [party[0] - 0.05, -12.28], top, tint: white, from: 2 })
  s.wall({ a: [party[0] - 0.05, -12.28], b: lane, top: [[0, top], [2.72, crown], [5.6, top]], tint: grimy, from: 4 })
  const tilt = (crown - top) / (-lane[1] + axis)
  slope(k, [[lane[0] + 0.1, top - 0.2 * tilt, lane[1] - 0.2], [shed[0] - 0.06, top - 0.2 * tilt, shed[1] - 0.2], [shed[0] - 0.06, crown, axis], [lane[0] + 0.1, crown, axis]], slate)
  slope(k, [[shed[0] - 0.06, top - 0.12, inner + 0.16], [party[0], top - 0.12, inner - 0.02], [lane[0] + 0.1, crown, axis], [shed[0] - 0.06, crown, axis]], slate)
  k.rod(shed[0] - 0.05, crown + 0.01, axis, lane[0] + 0.1, crown + 0.01, axis, 0.085, crest, 8)
  // Louvred vent astride the ridge
  k.at(-5.6, 0, axis - 0.1, 0, () => {
    const dark = 'matte:#3a3632',
      wide = 1.1,
      far = 0.75
    k.box(0, 7, 0, wide, 1, 2 * far, dark)
    for (const t of both) for (let i = 0; i < 4; i++) k.box(0, 6.88 + i * 0.16, t * (far + 0.02), wide - 0.1, 0.02, 0.09, '#23211f', t * 0.6)
    for (const t of both) {
      slope(k, [[-0.72, 7.42, t * (far + 0.24)], [0.72, 7.42, t * (far + 0.24)], [0.72, 7.98, 0], [-0.72, 7.98, 0]], slate)
      k.tri([t * 0.55, 7.5, -far], [t * 0.55, 7.5, far], [t * 0.55, 7.96, 0], dark)
    }
  })
}

const model: BuildingDetail = {
  id: 'w146355866',
  name: 'The Punter',
  aliases: ['The Punter pub', '3 Pound Hill'],
  view: [-301.5, -716.5, -292, -723.4, 3],
  wall: white,
  roof: slate,
  eaves,
  mass(k, site) {
    stage(k, site, 7, 4.5, (s) => {
      mainFront(s)
      streetSide(s)
      mainRoofs(s)
      kitchen(s)
      range(s)
      loft(s)
    })
    return true
  },
}
export default model
