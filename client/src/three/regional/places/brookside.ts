import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { panel, stroke } from '../../blocks/botolphMasonry'
import { collegeGlazing, foldedPane } from '../../blocks/collegeGlazing'
import { rigid, type Kit } from '../../kit'
import { dress, gault, red, white } from '../brooksideParts'
import { archRing, gabled, handrails, pediment, rubbed, street, town, type Town } from '../brooksideFronts'
import { fringe, stream } from '../brooksideGrounds'
import * as plans from '../brooksideWalls'
import type { Place } from '../placePainters'
import { footWidth, roadSection } from '../roadSection'
import { pave, sheet, shrub, type P3 } from '../placeParts'
import {
  architrave,
  band,
  canted,
  chimney,
  deep,
  door,
  dormer,
  facing,
  flatArch,
  flight,
  guard,
  iron,
  lead,
  pipe,
  plain,
  railings,
  range,
  ridged,
  row,
  sash,
  slates,
  wall,
  type Hole,
} from '../trumpingtonFronts'
import { beside, brook, east, gate, outlet, schoolRail, west } from './plans/brookside'

// Brookside from Bateman Street to Pemberton Terrace: Nos 2 to 19, the strip
// with the brook, and the front areas.
// Forms, bays, doors and materials: New Town and Glisson Road Conservation Area
// Appraisal, Cambridge City Council, draft of February 2012, and photographs on Wikimedia
// Commons of No. 8 (2021), Nos 3 to 6 (2023), No. 2, and the railings and
// planting beside the road. Heights: Environment Agency 1 m
// survey, December 2019, which also shows most fronts standing 1.5 to 3 m behind
// their mapped outlines. They are drawn there, with the front area before them.
// Estimated: the heights of the storeys, all backs, door colours except those of
// Nos 5 and 8, the exact course and width of the brook, and the planting.
const paving = 'flags:#cfc6b5',
  gravel = 'aggregate:#b9ab8d',
  black = '#1f2225',
  blue = '#24467a',
  green = '#2c463c',
  wine = '#6b2a2c',
  turquoise = 'enamel:#55bbc1'

type Row = (typeof plans.higher)[number]

// Nos 8 to 12: door on the left and a stone bay from the basement to the first floor.
const tall = ({ from, floor, door: entry, bays }: Row, i: number): Town => ({
  line: [from, from + 6.85],
  size: [9.6, 13, 15.4],
  floor,
  door: { ...entry, paint: [green, black, wine, black, blue][i], head: 'canopy' },
  bays: [
    {
      ...bays[0],
      top: 8.95,
      floors: [
        [0.2, 0.85],
        [2.25, 2.15],
        [6, 2.05],
      ],
    },
  ],
  open: [
    { at: [from + 1.2], y: 6, w: 1.05, h: 2 },
    { at: [from + 1.2, from + 4.6], y: 9.75, w: 1.1, h: 1.8 },
  ],
  bands: [[5.25, gault]],
  dormers: { at: [from + 4.4], wide: 1.9, high: 1.25, kind: 'flat' },
  stacks: [[from + 6.85, 4.6, 0.72, 2.3, 17.3]],
  ends: gault,
  rear: [2.4, 6, 9.6],
})
// Nos 13 and 14: a little lower, with a bay for the two lower floors.
const low = ({ from, floor, door: entry, bays }: Row, i: number): Town => ({
  line: [from, from + 6.25],
  size: [9.6, 11.9, 14],
  floor,
  door: { ...entry, paint: [black, wine][i], head: 'canopy' },
  bays: [
    {
      ...bays[0],
      top: 5.2,
      floors: [
        [0.2, 0.85],
        [2.2, 2.05],
      ],
    },
  ],
  open: [
    { at: [from + 1.2, from + 4.25], y: 5.95, w: 1.1, h: 1.9 },
    { at: [from + 1.2, from + 4.25], y: 9, w: 1.05, h: 1.6 },
  ],
  panes: [2, 1],
  stacks: [[from + 6.25, 4.6, 0.72, 2, 16]],
  ends: gault,
  rear: [2.4, 5.8, 8.9],
})
// Nos 15 and 16: broad houses with their doors side by side.
const wide = ({ from, floor, door: entry, bays }: Row, left: boolean): Town => {
  const at = (u: number) => (left ? from + u : from + 10 - u)
  return {
    line: [from, from + 10],
    size: [9.4, 13, 15.6],
    floor,
    door: { ...entry, paint: left ? green : black, head: 'pediment' },
    bays: [
      {
        ...bays[0],
        top: 8.9,
        floors: [
          [0.2, 0.8],
          [2.15, 2.15],
          [5.9, 2.05],
        ],
      },
    ],
    open: [
      { at: [at(3.9)], y: 2.15, w: 1.1, h: 2.1 },
      { at: [at(1.35), at(3.9)], y: 5.9, w: 1.05, h: 2 },
      { at: [at(1.35), at(3.9), at(7.2)], y: 9.7, w: 1.05, h: 1.8 },
    ],
    dormers: { at: [at(3), at(7.2)], wide: 1.5, high: 1.2, kind: 'flat' },
    stacks: [[left ? from + 10 : from, 4.6, 0.72, 2.3, 17.6]],
    ends: gault,
    rear: [2.4, 5.9, 9.5],
  }
}
// No. 17: brown brick of the early twentieth century behind a parapet.
const georgian: Town = {
  line: [0, 12.3],
  size: [9.2, 12.6, 14.8],
  brick: 'stock:#a98f7c',
  floor: plans.seventeen.floor,
  door: { ...plans.seventeen.door, high: 2.9, paint: black, head: 'canopy' },
  open: [
    { at: [1.6, 3.9, 8.4, 10.7], y: 1.75, w: 1.2, h: 2.2 },
    { at: [1.6, 3.9, 6.15, 8.4, 10.7], y: 5.6, w: 1.2, h: 2.2 },
    { at: [1.6, 3.9, 6.15, 8.4, 10.7], y: 9, w: 1.15, h: 1.6 },
  ],
  panes: [4, 3],
  arches: dress,
  roof: 'parapet',
  ends: gault,
  rear: [2, 5.6, 9],
}
function terrace(k: Kit) {
  facing(k, ...plans.fronts.terrace.line, () => {
    town(k, georgian)
    for (const [i, h] of plans.paired.entries()) town(k, wide(h, i === 1))
    for (const [i, h] of plans.lower.entries()) town(k, low(h, i))
    for (const [i, h] of plans.higher.entries()) town(k, tall(h, i))
    // Free end to the south, and lower rooms of each house up to the mapped back wall
    range(k, [0, plans.fronts.terrace.w], [0, -9.6], [deep, 13], gault, 'r', '')
    for (const { from: x } of [...plans.lower, ...plans.higher]) {
      const back = -9.55 - (x - 0.2) * 0.034
      range(k, [x, x + 3.3], [-9.6, back], [deep, 7.9], gault, 'rbl')
      facing(k, [x + 3.3, back], [x, back], () => [2.4, 5.6].forEach((y) => plain(k, 1.65, y, 1, 1.6)))
    }
  })
}

// No. 7: five bays with red dressings, tall stacks on both gables and four dormers.
const seven: Town = {
  line: [0, 15.4],
  size: [10.9, 13.3, 17],
  floor: 1.3,
  door: { x: 1.9, wide: 1.6, high: 3.2, paint: black, arch: true, reach: 2.6, head: 'ring' },
  bays: [
    {
      x: 11.6,
      size: [2.3, 1.45, 1],
      top: 5.4,
      floors: [
        [0.2, 0.85],
        [2.3, 2.2],
      ],
    },
  ],
  open: [
    { at: [4.9, 7.7], y: 2.3, w: 1.15, h: 2.2 },
    { at: [1.9, 4.9, 7.7, 10.5, 13.4], y: 6.2, w: 1.15, h: 2.1 },
    { at: [1.9, 4.9, 7.7, 10.5, 13.4], y: 9.8, w: 1.1, h: 1.9 },
  ],
  arches: red,
  bands: [
    [5.5, red],
    [9.1, red],
  ],
  dormers: { at: [2.2, 5.9, 9.6, 13.2], wide: 1.35, high: 1.35, kind: 'gable' },
  stacks: [
    [0.5, 4, 0.9, 3, 19.4],
    [14.9, 4, 0.9, 3, 19.4],
  ],
  ends: gault,
  rear: [2.4, 6.2, 9.8],
}

// Nos 5–6, N Chadwick, 16 July 2023, Geograph 7780757 (CC BY-SA 2.0).
// The EA 2019 section gives two high southern stacks over the exposed stair,
// a low wing reaching nearly to No. 5 and a second pitch behind its mansard.
const greyStock = 'mixedStock:#e3e5dd:#aba791:0.85',
  yellowStock = 'mixedStock:#ffffd9:#b7ad90:1',
  paleStock = 'stock:#ffffea:#d6c3a2:0.66',
  weathered = 'stock:#c3c4b8:#8d8879:0.97',
  coping = 'portland:#c7bfa6',
  moulding = 'honedStone:#e9d6b6',
  rails = 'enamel:#292b2c'
const bayFloors: Vec2[] = [
  [0.55, 1.7],
  [3, 2.7],
  [6.38, 3.35],
]
const escapeRise = 2.2,
  escapeDepth = 5
const six: Town = {
  line: [0, plans.fronts.six.w],
  size: [plans.school.depth, 15.1, 18.6],
  brick: greyStock,
  floor: plans.six.floor,
  door: { ...plans.six.door, high: 3.1, paint: black, arch: true, head: 'ring' },
  bays: [
    {
      ...plans.six.bays[0],
      top: 10.4,
      floors: bayFloors,
    },
  ],
  open: [
    { at: [5.5], y: 3, w: 1.25, h: 2.7 },
    { at: [2, 5.5], y: 6.45, w: 1.2, h: 3 },
    { at: [2, 5.5, 9], y: 11.1, w: 1.3, h: 2.05 },
  ],
  bands: [
    [5.95, coping],
    [13.85, rubbed],
  ],
  arches: dress,
  dormers: { at: [2, 5.5, 9], wide: 1.25, high: 1.24, kind: 'gable' },
  stacks: [[0.45, 5, 0.8, 2.6, 20]],
  ends: rubbed,
  rear: [2.6, 6.6, 11.1],
}

// The escape turns through three visible flights. The treads meet the
// landings at the inner edge of each turn. Rises and handrail radii estimated.
function escapeStair(k: Kit, w: number) {
  const x = w + 3.55,
    z = -escapeDepth,
    radius = 0.82,
    foot = plans.school.link.high,
    rise = escapeRise,
    count = 13
  const point = (i: number): P3 => {
    const t = Math.PI + (2 * Math.PI * i) / count
    return [x + radius * Math.cos(t), foot + (rise * i) / count + 1, z - radius * Math.sin(t)]
  }
  k.rod(x, foot, z, x, foot + 3 * rise + 1, z, 0.055, rails, 6)
  for (let i = 1; i <= 3 * count; i++) {
    const angle = Math.PI + (2 * Math.PI * i) / count
    const [u, h, v] = point(i)
    k.at(x, h - 1, z, angle, () => k.box(0.42, 0, 0, 0.84, 0.042, 0.31, rails))
    k.rod(u, h - 1, v, u, h, v, 0.012, rails, 4)
    k.rod(...point(i - 1), u, h, v, 0.022, rails, 4)
  }
  // Projecting landings return along the gable between the chimney breasts.
  for (let i = 1; i <= 3; i++) {
    const y = foot + i * rise,
      run = x - w - radius + 0.13
    k.box(w + run / 2, y - 0.065, z, run, 0.13, 1.1, iron)
    for (const a of [z - 0.53, z + 0.53]) {
      k.box(w + run / 2, y + 1, a, run, 0.034, 0.034, 'metal:#666760')
      k.rod(w, y - 0.85, a, w + run * 0.55, y - 0.06, a, 0.035, rails, 4)
      k.box(w + 0.035, y - 0.48, a, 0.085, 0.95, 0.085, rails)
      for (let j = 1; j <= 5; j++) k.box(w + (run * j) / 5, y + 0.5, a, 0.024, 1, 0.024, rails)
    }
  }
  // Short guard along the exposed edge of the roof access.
  const end = x - radius
  k.box((w + end) / 2, foot + 1, z + 0.7, end - w, 0.035, 0.035, rails)
  for (let i = 1; i <= 7; i++) k.box(w + ((end - w) * i) / 7, foot + 0.5, z + 0.7, 0.022, 1, 0.022, rails)
}

function sixth(k: Kit) {
  facing(k, ...plans.fronts.six.line, (w) => {
    const { depth, link } = plans.school
    town(k, six)
    range(k, [0, w], [0, -depth], [deep, 15.1], rubbed, 'l', '')
    pipe(k, w - 0.46, 14.75)
    for (const y of [10.52, 13.72, 14.56]) band(k, [0, w], [y, y + 0.08], 0.12, greyStock)
    // The stone bay has narrow mouldings above its lights and short sill guards.
    const bay = plans.six.bays[0]
    k.at(bay.x, 0, bay.size[2], 0, () => {
      for (const [y, h] of bayFloors) {
        const o = { x: 0, y, w: 1.2, h }
        architrave(k, o, 0.09, coping)
        if (y > 2) guard(k, o, 0.12, 0.34)
      }
    })
    for (const [at, top] of [
      [3.45, 19.6],
      [8.9, 19.4],
    ]) {
      chimney(k, [w - 0.15, -at], [0.81, 2.05], [link.high, top], rubbed, 0)
      k.box(w - 0.15, top - 0.65, -at, 0.94, 0.13, 2.16, weathered)
      k.box(w - 0.15, top - 0.29, -at, 0.9, 0.18, 2.12, greyStock)
      k.box(w + 0.23, 10.27, -at, 0.16, 0.12, 2.13, coping)
    }
    facing(k, [w, 0], [w, -depth], () => {
      const doors = [1, 2, 3].map((i) => ({ x: escapeDepth, y: link.high + i * escapeRise, w: 0.9, h: 2 }))
      wall(k, [0, depth], [deep, 15.1], rubbed, doors)
      // The escape doors are edge-on from the street. Keep the brick
      // reveals, panelled leaves and projecting handles, omitting the
      // buried backs and sides of the timber mouldings.
      for (const { x, y, w, h } of doors) {
        panel(k, x, y + h / 2, -0.12, w, h, white)
        panel(k, x, y + (h - 0.07) / 2, -0.11, w - 0.14, h - 0.07, '#505553')
        for (const s of [-1, 1])
          for (let j = 0; j < 3; j++) panel(k, x + s * 0.175, y + 0.4 + j * 0.6, -0.098, 0.26, 0.46, '#595d5a')
        k.box(x + 0.3, y + 1.02, -0.073, 0.05, 0.07, 0.05, 'metal:#b99a55')
      }
      band(k, [0, 4.4], [10.22, 10.34], 0.08, coping)
    })
    k.at(w, 0, link.out, 0, () => {
      const pair = [1.38, 4.18],
        span: Vec2 = [0, link.wide]
      const upper = row(pair, 2.88, 1.18, 2.05)
      const lower = row(pair, 0.36, 0.97, 1.45)
      wall(k, span, [deep, 2.43], weathered, lower)
      wall(k, span, [2.43, link.high], paleStock, upper)
      for (const o of lower) {
        sash(k, o, { cols: 2, rows: 1, sill: dress })
        flatArch(k, o, greyStock)
      }
      for (const [i, o] of upper.entries()) schoolLight(k, o, i, true)
      band(k, span, [2.36, 2.46], 0.08, coping)
      band(k, span, [link.high, link.high + 0.16], 0.07, coping)
      pipe(k, 0.18, 5.25)
      range(k, span, [0, -link.back - link.out], [deep, link.high], weathered, 'rb')
      k.box(link.wide - 0.07, link.high + 0.08, -link.back / 2, 0.24, 0.16, link.back, coping)
      range(k, [0, 0.12], [0, -link.out], [deep, link.high], greyStock, 'l', '')
    })
    escapeStair(k, w)
  })
}

// The link's sashes have two meeting rails. Those below No. 5's pediments
// have one high transom and a central stile.
function schoolLight(k: Kit, { x, y, w, h }: Hole, i: number, link = false) {
  const mid = y + h / 2
  const rail = link ? 0.77 : 0.68
  collegeGlazing(k, x, mid, -0.106, w, h, {
    style: 'sash',
    seed: (link ? 5 : 11) + i,
    curtain: 'none',
    rail,
  })
  // A narrow folded curtain in the left link window and a pale pane in
  // the middle room of No. 5. Keep the reflection behind the glazing bars.
  if (link && !i) foldedPane(k, x - w / 2 + 0.08, mid, -0.1, 0.24, h - 0.12, 'glass:#afbbb4')
  if (!link && i === 1) foldedPane(k, x - w / 2 + 0.08, y + 0.34 * h, -0.1, w / 2 - 0.1, h * 0.64)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.04), mid, -0.075, 0.08, h, 0.09, white)
    panel(k, x, mid + s * (h / 2 - 0.035), -0.04, w - 0.12, 0.07, white)
  }
  if (link) {
    for (const f of [0.23, rail]) k.box(x, y + h * f, -0.068, w - 0.12, 0.052, 0.07, white)
  } else {
    k.box(x, mid, -0.066, 0.093, h - 0.12, 0.075, white)
    k.box(x, y + h * rail, -0.052, w - 0.12, 0.132, 0.09, white)
    panel(k, x, y + h * 0.35, -0.044, w - 0.13, 0.032, white)
  }
  k.box(x, y - 0.05, 0, w + 0.2, 0.1, 0.3, dress)
}

// Iron uprights stand against the white-painted, pierced foot of each guard.
function sillGuard(k: Kit, o: Hole) {
  guard(k, o, 0.22, 0.43, 0.16)
  const { x, y, w } = o
  const pitch = w / 10
  for (let i = 0; i < 10; i++) {
    const a = x - w / 2 + i * pitch
    stroke(k, a, y + 0.013, a + pitch, y + 0.12, 0.235, 0.02, white)
    stroke(k, a, y + 0.12, a + pitch, y + 0.013, 0.239, 0.02, white)
  }
  k.box(x, y + 0.12, 0.22, w + 0.06, 0.023, 0.035, white)
  k.box(x, y - 0.03, 0.14, w + 0.23, 0.09, 0.24, moulding)
}

// Lead flashing over a stepped stone cornice, leaving the triangle inset.
function sashHood(k: Kit, o: Hole) {
  const { x, y, w, h } = o
  const base = y + h + 0.17
  architrave(k, o, 0.15, moulding)
  pediment(k, x, base, 0.92, 0.36, 0.26, coping)
  k.box(x, base + 0.01, 0.16, 1.74, 0.052, 0.31, moulding)
  for (const s of [-1, 1]) {
    const end = x + s * 0.92
    k.rod(end, base + 0.097, 0.255, x, base + 0.36, 0.255, 0.04, moulding, 4)
    k.rod(end, base + 0.142, 0.255, x, base + 0.405, 0.255, 0.025, 'metal:#655e53', 4)
    k.box(x + s * (w / 2 + 0.035), y + h / 2, 0.07, 0.04, h + 0.09, 0.055, dress)
  }
}

function schoolDoor(k: Kit, hall: Hole) {
  const { x, y, w, h } = hall
  door(k, hall, turquoise, { over: w / 2, panels: 2 })
  archRing(k, hall, 0.25, dress)
  const spring = y + h - w / 2
  const bead = (i: number): P3 => {
    const angle = (i * Math.PI) / 12,
      r = w / 2 + 0.17
    return [x + r * Math.cos(angle), spring + r * Math.sin(angle), 0.08]
  }
  for (let i = 0; i < 12; i++) k.rod(...bead(i), ...bead(i + 1), 0.055, moulding, 5)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 + 0.12)
    k.box(u, spring, 0.11, 0.34, 0.1, 0.24, coping)
    k.box(u, spring - 0.21, 0.06, 0.15, 0.32, 0.16, dress)
  }
  k.box(x, y + 0.83, -0.16, 0.32, 0.08, 0.035, rails)
  k.sign(x, y + 1.42, -0.135, 0.16, 0.16, '5', '#f3f1e6', '#42413f', 0, { border: false })
  k.at(0, street, 0, 0, () => {
    const reach = plans.five.door.reach
    // On the lower side of the entrance, carry the front riser into the
    // area beneath the flight. The pavement stands higher than the gravel.
    k.box(x, -0.22, reach / 2, w + 0.48, 0.39, reach - 0.02, coping)
    flight(k, x, w + 0.5, reach, plans.five.floor, 6)
    handrails(k, x, w / 2 + 0.22, plans.five.floor, reach)
  })
  // Permanent wall sign. The event banner on the garden fence was temporary.
  const enamel = 'enamel:#63c7c9'
  k.box(3.04, 3.34, 0.04, 1.25, 1.2, 0.08, enamel)
  for (const [i, text] of ['stephen perse', 'sixth form'].entries())
    k.sign(3.04, 3.56 - 0.35 * i, 0.09, 1.1, 0.23, text, 'transparent', white, 0, { border: false })
  k.box(2.28, 2.35, 0.04, 0.5, 0.28, 0.08, enamel)
}

// Damp marks below the projecting sills are strongest at their ends.
// Carry the stock courses across this strip with no overlay or baked sun.
function sillRunoff(k: Kit, span: Vec2, row: Hole[], bottom: number) {
  const top = row[0].y
  const stains: Vec2[] = [[span[0], 0.85]]
  for (const { x, w } of row) {
    stains.push([x - w, 1], [x - w / 2, 0.52], [x, 0.74], [x + w / 2, 0.49], [x + w, 1])
  }
  stains.push([span[1], 0.86])
  for (let i = 1; i < stains.length; i++) {
    const [x, a] = stains[i - 1],
      [u, b] = stains[i]
    k.tri([x, bottom, 0], [u, bottom, 0], [u, top, 0], yellowStock, undefined, [1, 1, b])
    k.tri([x, bottom, 0], [u, top, 0], [x, top, 0], yellowStock, undefined, [1, b, a])
  }
}

// No. 5. The third row is close under a deep stone cornice. The slate
// mansard breaks behind three small flat-topped dormers, below a higher ridge.
function fifth(k: Kit) {
  facing(k, ...plans.fronts.five.line, (w) => {
    const bays = [2.1, 4.8, 7.53]
    const { x, wide } = plans.five.door
    const hall: Hole = { x, y: street + plans.five.floor, w: wide, h: 3, d: 0.24, arch: true }
    const low = row(bays.slice(1), 1.84, 1.34, 2.13)
    const middle = row(bays, 5.12, 1.33, 2.54)
    const upper = row(bays, 9.22, 1.29, 1.8)
    const cellar = row(bays.slice(1), 0.24, 1.17, 0.62)
    const face: Vec2 = [0.22, w - 0.23]
    wall(k, [0, face[0]], [deep, 12.24], weathered)
    wall(k, [face[1], w], [deep, 12.24], weathered)
    wall(k, face, [deep, 4.75], yellowStock, [hall, ...cellar, ...low])
    sillRunoff(k, face, middle, 4.75)
    wall(k, face, [middle[0].y, 8.25], yellowStock, middle)
    sillRunoff(k, face, upper, 8.25)
    wall(k, face, [upper[0].y, 12.24], yellowStock, upper)
    schoolDoor(k, hall)
    for (const o of cellar) sash(k, o, { cols: 2, rows: 1, sill: dress })
    for (const [i, o] of [...low, ...upper].entries()) {
      sash(k, o, { cols: 2, rows: 1, blind: [0.48, 0.52, 0.98, 0.33, 0][i], sill: '' })
      architrave(k, o, 0.105, moulding)
      k.box(o.x, o.y - 0.06, 0.03, o.w + 0.25, 0.12, 0.31, moulding)
      band(k, [o.x - 0.82, o.x + 0.82], [o.y + o.h + 0.1, o.y + o.h + 0.18], 0.14, coping)
    }
    for (const [i, o] of middle.entries()) {
      schoolLight(k, o, i)
      sashHood(k, o)
      sillGuard(k, o)
    }
    for (const y of [4.72, 11.43, 11.88]) band(k, [0, w], [y, y + 0.12], 0.15, coping)
    for (const o of upper) band(k, [o.x - 0.81, o.x + 0.81], [8.9, 9.05], 0.15, dress)
    for (let i = 0; i < 48; i++) k.box(((i + 0.5) * w) / 48, 11.62, 0.11, 0.095, 0.13, 0.16, dress)
    band(k, [-0.12, w + 0.12], [11.68, 11.87], 0.32, dress)
    for (const u of [0.22, w - 0.23]) pipe(k, u, 11.39)
    const back = -plans.fifthBack,
      bend = -1.28,
      ridge = -5.05
    const roof = 'slate:#afb0b4'
    range(k, [0, w], [0, back], [deep, 12.24], greyStock, 'rbl', '')
    sheet(
      k,
      [
        [0, 12.24, 0],
        [w, 12.24, 0],
        [w, 13.82, bend],
        [0, 13.82, bend],
      ],
      roof
    )
    sheet(
      k,
      [
        [0, 13.82, bend],
        [w, 13.82, bend],
        [w, 15.55, ridge],
        [0, 15.55, ridge],
      ],
      roof
    )
    sheet(
      k,
      [
        [w, 12.24, back],
        [0, 12.24, back],
        [0, 15.55, ridge],
        [w, 15.55, ridge],
      ],
      roof
    )
    for (const u of [0, w]) {
      const end: P3[] = [
        [u, 12.24, 0],
        [u, 12.24, back],
        [u, 15.55, ridge],
        [u, 13.82, bend],
      ]
      sheet(k, u ? end : [end[1], end[0], end[3], end[2]], greyStock)
    }
    k.box(w / 2, 12.25, -0.1, w + 0.08, 0.1, 0.34, coping)
    k.box(w / 2, 13.85, bend, w, 0.08, 0.1, lead)
    for (const u of bays) dormer(k, [u, 12.27, -0.1], 1.31, 1.12, 1.01, roof)
    for (const s of [-1, 1]) panel(k, bays[0] + s * 0.3025, 12.83, -0.08, 0.52, 0.94, '#c0c2bd')
    for (const [z, high] of [
      [-2.95, 16.12],
      [-7.5, 15.9],
    ])
      chimney(k, [w - 0.38, z], [0.65, 1.2], [13.2, high], greyStock, 0)
    facing(k, [w, back], [0, back], () => {
      for (const u of bays) for (const y of [2.4, 5.4, 9.2]) plain(k, u, y, 1, 1.6)
    })
    for (const [left, right, near, far] of plans.rearRooms)
      range(k, [left, right], [-near, -far], [deep, 6.6], greyStock, 'rbl')
  })
}

// Nos 3 and 4: a pair with a steep gable over a bay at each end and pointed heads.
function gothic(k: Kit) {
  facing(k, [374.2, 935.4], [376.3, 957.5], (w) => {
    const back = -13.2,
      eaves = 8.7,
      top = 13.3,
      slope = (top - eaves) / (-back / 2),
      mid = w / 2
    const lancets = (x: number, y: number, h: number): Hole[] =>
      row([x - 0.52, x + 0.52], y, 0.8, h, { arch: true, d: 0.14 })
    const doors = row([mid - 1.5, mid + 1.5], street + 1.1, 1.15, 2.7, { d: 0.35, arch: true }),
      ends = [4.1, w - 4.1],
      pairs = [
        ...ends.flatMap((x) => lancets(x, 6, 1.95)),
        ...row([mid - 1.5, mid + 1.5], 6, 0.85, 1.7, { arch: true }),
      ],
      low = row([7.7, w - 7.7], 2.1, 1.1, 1.9)
    for (const [a, b] of [
      [0, 2.3],
      [5.9, w - 5.9],
      [w - 2.3, w],
    ])
      wall(k, [a, b], [deep, 5.4], gault, [...doors, ...low].filter((o) => o.x > a && o.x < b)) // prettier-ignore
    wall(k, [0, w], [5.4, eaves], gault, pairs)
    for (const o of pairs) {
      sash(k, o, { cols: 1, rows: 1, sill: dress })
      archRing(k, o, 0.16, dress)
    }
    for (const o of low) {
      sash(k, o, { cols: 1, rows: 1, sill: dress })
      flatArch(k, o, red)
    }
    for (const [i, o] of doors.entries()) {
      door(k, o, [wine, green][i], { over: 0.5, panels: 2 })
      archRing(k, o, 0.24, dress)
      k.at(0, street, 0, 0, () => {
        flight(k, o.x, 1.6, 1.9, 1.1, 6)
        handrails(k, o.x, 0.78, 1.1, 1.9)
      })
    }
    for (const y of [5.42, 8.3]) band(k, [0, w], [y, y + 0.16], 0.05, red)
    band(k, [0, w], [eaves - 0.12, eaves + 0.04], 0.24, dress)
    ridged(k, [0, w], [0.2, back], [eaves, top], slates, gault, back / 2)
    range(k, [0, w], [0, back], [deep, eaves], gault, 'rbl', '')
    for (const x of ends) {
      canted(k, x, [1.8, 1.05, 0.9], [deep, 5.4], dress, [[0.2, 0.8], [2.1, 2]], dress, { cols: 1, rows: 1 }) // prettier-ignore
      const half = 3.1,
        peak = 13.2,
        deepest = -(peak - eaves) / slope
      k.tri([x - half, eaves, 0.06], [x + half, eaves, 0.06], [x, peak, 0.06], gault)
      k.at(0, 0, 0.08, 0, () => {
        for (const o of lancets(x, 9.3, 1.3)) {
          plain(k, o.x, o.y, 0.62, 1.05)
          archRing(k, { ...o, w: 0.66, h: 1.3 }, 0.13, dress)
        }
      })
      sheet(k, [[x - half - 0.2, eaves - 0.2, 0.3], [x, peak + 0.1, 0.3], [x, peak + 0.1, deepest], [x - half - 0.2, eaves - 0.2, 0]], slates) // prettier-ignore
      sheet(k, [[x, peak + 0.1, 0.3], [x + half + 0.2, eaves - 0.2, 0.3], [x + half + 0.2, eaves - 0.2, 0], [x, peak + 0.1, deepest]], slates) // prettier-ignore
      for (const s of [-1, 1])
        k.rod(x + s * (half + 0.2), eaves - 0.24, 0.3, x, peak + 0.08, 0.3, 0.09, dress, 4)
    }
    for (const x of [mid - 1.5, mid + 1.5]) gabled(k, [x, eaves + 0.5, -0.5], 1.2, 1.2, 1.7, 0.9)
    for (const [x, z] of [
      [0.45, -5],
      [7.7, -4.6],
      [mid, -6.6],
      [w - 7.7, -4.6],
      [w - 0.45, -5],
    ])
      chimney(k, [x, z], [0.8, 1.9], [eaves, 15.9], gault, 4)
    facing(k, [w, back], [0, back], () => {
      for (const y of [2.2, 5.6]) for (const x of [2.5, 6.5, 10, 13, 16.5, 20]) plain(k, x, y, 1, 1.6)
    })
  })
}

// No. 2: a plain square house of four bays under a low hipped roof.
const two: Town = {
  line: [0, 16.65],
  size: [13.3, 12, 13.6],
  floor: 1.3,
  door: { x: 6.2, wide: 1.2, high: 2.9, paint: black, reach: 1.9 },
  open: [
    { at: [2.2, 10.4, 14.5], y: 2.3, w: 1.3, h: 2 },
    { at: [2.2, 6.2, 10.4, 14.5], y: 6, w: 1.25, h: 1.9 },
    { at: [2.2, 6.2, 10.4, 14.5], y: 9.3, w: 1.25, h: 1.7, arch: true },
  ],
  panes: [2, 1],
  bands: [
    [5.2, dress],
    [8.7, dress],
  ],
  roof: 'none',
}
function second(k: Kit) {
  facing(k, [374.6, 961.3], [376.2, 977.9], (w) => {
    town(k, two)
    const back = -13.3,
      [low, top] = [12, 13.6],
      over = 0.35
    range(k, [0, w], [0, back], [deep, low], gault, 'rbl', '')
    for (const [a, b] of [
      [
        [w, back],
        [0, back],
      ],
      [
        [0, back],
        [0, 0],
      ],
      [
        [w, 0],
        [w, back],
      ],
    ] as [Vec2, Vec2][])
      facing(k, a, b, (d) => {
        for (const y of [2.3, 6, 9.3]) for (const t of [0.2, 0.5, 0.8]) plain(k, t * d, y, 1.1, 1.75)
      })
    for (const x of [2.2, 10.4, 14.5]) plain(k, x, 0.2, 1.2, 0.8)
    band(k, [-over, w + over], [low - 0.14, low + 0.04], over, white)
    const [l, r, n, f]: number[] = [-over, w + over, over, back - over],
      [a, b]: P3[] = [
        [6.6, top, back / 2],
        [w - 6.6, top, back / 2],
      ]
    sheet(k, [[l, low, n], [r, low, n], b, a], slates) // prettier-ignore
    sheet(k, [[r, low, n], [r, low, f], b], slates)
    sheet(k, [[r, low, f], [l, low, f], a, b], slates) // prettier-ignore
    sheet(k, [[l, low, f], [l, low, n], a], slates)
    for (const [x, z, high] of [
      [1.6, -10.5, 16],
      [w - 4.4, -3.4, 15.4],
      [w - 4.4, -10, 15.4],
    ])
      chimney(k, [x, z], [1.9, 0.75], [low, high], gault, 4)
    // Arched metal canopy on wrought iron
    const x = 6.2,
      [y, out] = [4.75, 1.7]
    for (const s of [-1, 1]) {
      k.rod(x + s * 0.98, street + 0.2, out, x + s * 0.98, y, out, 0.035, iron, 5)
      k.rod(x + s * 0.98, y, 0, x + s * 0.98, y, out, 0.03, iron, 4)
    }
    for (let i = 0; i < 6; i++) {
      const [p, q] = [i, i + 1].map((n): Vec2 => {
        const t = (Math.PI * n) / 6
        return [x - 1.05 * Math.cos(t), y + 0.62 * Math.sin(t)]
      })
      sheet(k, [[...p, out], [...q, out], [...q, 0], [...p, 0]], 'metal:#4a5054') // prettier-ignore
      sheet(k, [[...p, 0], [...q, 0], [...q, out], [...p, out]].map(([a, b, c]): P3 => [a, b - 0.03, c]), '#55595a') // prettier-ignore
    }
  })
}

// Nos 18 and 19 at the corner of Pemberton Terrace: a bay on either side of the door.
const corner: Town = {
  line: [0, 13.7],
  size: [9.4, 10.4, 12.2],
  floor: plans.corner.floor,
  door: { ...plans.corner.door, high: 2.7, paint: blue, head: 'canopy' },
  bays: plans.corner.bays.map((bay) => ({
    ...bay,
    top: 7.6,
    floors: [
      [0.2, 0.7],
      [1.9, 1.95],
      [5.05, 1.7],
    ],
  })),
  open: [
    { at: [6.35, 7.35], y: 5.05, w: 0.8, h: 1.8, arch: true },
    { at: [2.9, 6.85, 10.8], y: 8.05, w: 1.05, h: 1.45 },
  ],
  panes: [1, 1],
  arches: dress,
  roof: 'none',
}
function heritage(k: Kit) {
  facing(k, ...plans.fronts.corner.line, (w) => {
    town(k, corner)
    const [back, low, top] = [-9.4, 10.4, 12.3]
    range(k, [0, w], [0, back], [deep, low], gault, 'rb', '')
    band(k, [-0.3, w], [low - 0.16, low + 0.04], 0.3, dress)
    for (let i = 0; i < 17; i++) {
      const size = i % 2 ? 0.3 : 0.48
      for (const s of [0, 1]) k.box(s ? w - size / 2 : size / 2, 0.3 + i * 0.6, 0.02, size, 0.5, 0.06, dress)
    }
    sheet(k, [[-0.3, low, 0.3], [w, low, 0.3], [w, top, back / 2], [5, top, back / 2]], slates) // prettier-ignore
    sheet(k, [[w, low, back - 0.3], [-0.3, low, back - 0.3], [5, top, back / 2], [w, top, back / 2]], slates) // prettier-ignore
    sheet(
      k,
      [
        [-0.3, low, back - 0.3],
        [-0.3, low, 0.3],
        [5, top, back / 2],
      ],
      slates
    )
    for (const x of [4.6, w - 0.6]) chimney(k, [x, -5], [0.8, 2], [low, 14.8], gault, 4)
    // Side to Pemberton Terrace, with a door between blind windows
    facing(k, [0, back], [0, 0], (d) => {
      const hall: Hole = { x: 4.5, y: 0.55, w: 1.1, h: 2.6, d: 0.2 },
        blind = [
          ...row([1.7, 7.4], 1.9, 1.1, 1.9, { d: 0.1 }),
          ...row([1.7, 4.5, 7.4], 5.05, 1.05, 1.7, { d: 0.1 }),
          ...row([1.7, 4.5, 7.4], 8.05, 1, 1.4, { d: 0.1 }),
        ]
      wall(k, [0, d], [deep, low], gault, [hall, ...blind])
      door(k, hall, black, { over: 0.4 })
      k.box(hall.x, 0.35, 0.3, 1.6, 0.4, 0.7, dress)
      blind.forEach((o, i) => {
        if (i % 3 === 1) sash(k, o, { cols: 1, rows: 1, sill: dress })
        else {
          k.box(o.x, o.y + o.h / 2, -0.1, o.w, o.h, 0.02, gault)
          k.box(o.x, o.y - 0.05, 0.02, o.w + 0.14, 0.1, 0.16, dress)
        }
        flatArch(k, o, dress)
      })
    })
  })
}

// Follow the back of the raised pavement, including its two tapers under
// the steps. Carry the gravel 6 cm under the flags at the join.
function pavementEdge() {
  const way = region.roads.find((r) => r.id === 'w148699120')!
  const edge: Vec2[] = []
  for (let i = 0; i + 1 < way.points.length; i++) {
    const { point, half, bends } = roadSection(way, i)
    for (const t of [0, ...(bends ?? []), ...(i === way.points.length - 2 ? [1] : [])]) {
      const [x, , z] = point(t, half + footWidth(way) - 0.06, 0)
      edge.push([x, z])
    }
  }
  return edge.reverse()
}

function* grounds(k: Kit) {
  const edge = pavementEdge()
  // Front areas from the back of the pavement to the walls, in short pieces
  type Area = [from: number, to: number, wall: Vec2]
  const strip = ([x, z]: Vec2, [X, Z]: Vec2): Area => [z, Z, [x + 0.08, X + 0.08]]
  const { at, w } = plans.fronts.six
  const { wide, out } = plans.school.link
  const areas: Area[] = [
    [795.2, 808.7, [358.9, 360.8]],
    [808.7, 887.35, [361, 369]],
    [887.35, 902, [371.9, 373]],
    strip(...plans.fronts.six.line),
    strip(at(w, out), at(w + wide, out)),
    strip(...plans.fronts.five.line),
    [935.4, 957.5, [374.3, 376.4]],
    [961.3, 977.9, [374.7, 376.3]],
  ]
  for (const [from, to, [x, X]] of areas) {
    const wallAt = (z: number): Vec2 => [x + ((X - x) * (z - from)) / (to - from), z]
    for (let j = 1; j < edge.length; j++) {
      const [a, b] = edge[j - 1],
        [c, d] = edge[j]
      const low = Math.max(from, b),
        high = Math.min(to, d)
      if (high <= low) continue
      const walkAt = (z: number): Vec2 => [a + ((c - a) * (z - b)) / (d - b), z]
      const n = Math.ceil((high - low) / 4)
      for (let i = 0; i < n; i++) {
        const z = low + (i * (high - low)) / n,
          Z = low + ((i + 1) * (high - low)) / n
        pave(k, [walkAt(z), walkAt(Z), wallAt(Z), wallAt(z)], -0.02, i % 3 ? gravel : paving)
        yield
      }
    }
  }
  railings(k, schoolRail, { high: 1.35, gap: 0.14 })
  for (const [a, b] of east) {
    railings(k, [beside(a, gate), beside(b, gate)], { high: 1.05, gap: 0.2 })
    yield
  }
  for (const [i, [a, b]] of east.entries()) {
    for (const t of b - a > 6 ? [0.25, 0.75] : [0.5])
      shrub(k, ...beside(a + (b - a) * t, gate + 0.75), 0.6 + (i % 3) * 0.12, i % 2 ? '#5d7f45' : '#4c6b45')
    yield
  }
  // Dense planting to the north of the footpath, and lawn with a few bushes to the south
  for (const [i, [a, b]] of west.entries()) yield* fringe(k, a, b, i === 1)
  yield* stream(k, brook)
  // Hobson's Conduit runs under Bateman Street. Estimate the low brick
  // headwall on this side of the road, its cap and the shaded opening.
  // https://duncan.mackay.co.uk/hobsonsconduit/home-page/how-to-get-to-hobsons-conduit-2/
  rigid(k, k.ground(...outlet), () =>
    k.at(outlet[0], 0, outlet[1], 0, () => {
      for (const s of [-1, 1]) k.box(s * 1.035, 0.21, 0, 0.59, 0.68, 0.36, 'brick:#8b654c')
      k.box(0, 0.17, -0.13, 1.48, 0.54, 0.1, 'matte:#222b24')
      k.box(0, 0.49, 0, 1.48, 0.12, 0.36, 'brick:#795943')
      k.box(0, 0.595, 0, 2.74, 0.09, 0.44, 'stone:#aaa38b')
    })
  )
}

export default {
  *paint(k) {
    yield* grounds(k)
  },
  homes: {
    w159706921: terrace,
    w159706925: (k) =>
      facing(k, [371.8, 886.6], [372.9, 902], (w) => {
        town(k, seven)
        range(k, [0, w], [0, -10.9], [deep, 13.3], gault, 'lr', '')
      }),
    w159706922: sixth,
    w159706919: fifth,
    w159706926: gothic,
    w159706918: second,
    w532902196: heritage,
  },
} satisfies Place
