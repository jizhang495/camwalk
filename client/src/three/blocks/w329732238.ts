import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  above,
  archedDoor,
  both,
  brickwork,
  came,
  doorHole,
  downpipe,
  dressing,
  eaves,
  eavesRun,
  gable,
  gableFace,
  iron,
  lichen,
  lightHole,
  lowEaves,
  mullioned,
  overhang,
  pale,
  pane,
  pitch,
  plinth,
  rangeEdge,
  ridge,
  slates,
  stack,
  storeys,
  string,
  stringCourse,
  type Door,
  type Hole,
  type Light,
} from '../regional/wesleyRanges'
import { leadFlat, oakGrey, oakShade, oakWarm, slope, wesleyBrick } from '../regional/wesleyCourt'
import {
  courtBays,
  deck,
  gallery,
  gardenAt,
  gardenYaw,
  hallBay,
  rangeFloor,
  stoneBays,
} from '../regional/wesleyRangesPlan'
import { panel, sheet, type Point } from './botolphMasonry'
import { webbCafe } from './jesusWestCourt'
import type { BuildingDetail } from './types'

// The north and west ranges of Wesley House, 1925 to 1930 by Maurice Webb, and
// since 2017 the Webb Building of West Court at Jesus College. Three gabled
// stone bays light the library on the court, three brick gables on the garden.
// https://historicengland.org.uk/listing/the-list/list-entry/1416617
// https://produzione.divisare.com/projects/379119-niall-mclaughlin-nick-kane-jesus-college
// (plans, sections and photographs, 2017)
// https://cambridge2000.com/cambridge2000/html/0004/P4070648.html (library from the court, 2000)
// https://cambridge2000.com/cambridge2000/html/2018/P60314529m.html (garden front, 2018)
// Bays and levels follow those plans and sections. The survey gives the ridges.
type Bay = Omit<Light, 'sill' | 'head'>
const { ground, first, second } = storeys
const at = (b: Bay, [sill, head]: Vec2): Light => ({ ...b, sill, head })
const top = second

/** A plain stretch of wall: brick, plinth, string, windows and doors. */
function run(
  k: Kit,
  l: number,
  r: number,
  base: number,
  high: number,
  lights: Light[],
  doors: Door[] = [],
  { mixed = 0, band = true, solid = [] as Hole[] } = {}
) {
  const gates = doors.map(doorHole)
  brickwork(k, l, r, base, high, [...lights.map(lightHole), ...gates, ...solid], { mixed, foot: true })
  plinth(k, l, r, base, [...gates, ...solid])
  if (band) {
    let left = l
    for (const s of [...solid].sort((a, b) => a.l - b.l)) {
      if (s.l > left) stringCourse(k, left, s.l)
      left = s.r
    }
    if (r > left) stringCourse(k, left, r)
  }
  for (const o of lights) mullioned(k, o)
  for (const d of doors) archedDoor(k, d)
}

// ---- Canted stone bays of the library and the dining hall.
const { deep: bayDeep, front: bayFront, half: bayHalf } = stoneBays
/** Low rail, a row of carved lozenges and a rail over them. */
function brattishing(k: Kit, w: number, y: number) {
  k.box(0, y, 0.05, w + 0.12, 0.16, 0.26, lichen)
  const n = Math.max(2, Math.round(w / 0.25))
  panel(k, 0, y + 0.26, -0.02, w, 0.4, '#7a7160')
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * w
    k.box(x, y + 0.25, 0, 0.17, 0.17, 0.07, dressing, 0, 0, Math.PI / 4)
    k.box(x, y + 0.5, 0, 0.09, 0.09, 0.09, lichen, 0, 0, Math.PI / 4)
  }
  k.box(0, y + 0.42, 0, w, 0.06, 0.1, lichen)
}
type StoneBay = { x: number; base: number; door?: number; sills: number[]; head: number; court: boolean }
function stoneBay(k: Kit, { x, base, door, sills, head, court }: StoneBay) {
  const w = 2 * bayFront,
    crown = head + 0.24
  const great: Light = {
    x: 0,
    sill: sills[0],
    head,
    lights: 3,
    bars: sills.slice(1),
    cusped: court,
    bare: true,
    wide: 0.55,
  }
  const lower: Light = {
    x: 0,
    sill: ground[0],
    head: court ? ground[1] : 3.45,
    lights: 3,
    bare: true,
    wide: 0.55,
  }
  if (!court) lower.bars = [2.42]
  const entry: Door | undefined =
    door === undefined ? undefined : { x: 0, step: door, half: 0.56, spring: 1.78 }
  k.at(x, 0, bayDeep, 0, () => {
    const holes = [lightHole(great), entry ? doorHole(entry) : lightHole(lower)]
    brickwork(k, -bayFront, bayFront, base, crown, holes, { tint: dressing, foot: true })
    mullioned(k, great)
    // The jambs of the great window are part of the wall behind the brick line.
    for (const o of entry ? [great] : [great, lower])
      for (const s of both) {
        const half = lightHole(o).r
        k.box(s * (half - 0.075), (o.sill + o.head) / 2, -0.075, 0.15, o.head - o.sill, 0.156, dressing)
      }
    for (const o of entry ? [great] : [great, lower])
      k.box(0, o.head + 0.075, -0.075, 2 * lightHole(o).r, 0.15, 0.158, dressing)
    if (entry) {
      archedDoor(k, entry)
      // The carved arms over the door, without their colours.
      k.box(0, 3.24, 0.03, 0.62, 0.66, 0.08, dressing)
      k.box(0, 3.27, 0.08, 0.34, 0.36, 0.05, pale)
      k.box(0, 3.07, 0.08, 0.2, 0.2, 0.05, pale, 0, 0, Math.PI / 4)
    } else mullioned(k, lower)
    k.box(0, 3.72, 0.02, w, 0.09, 0.12, lichen)
    if (!court) return
    brattishing(k, w, crown + 0.04)
    // Shield in the middle of the cresting.
    k.box(0, crown + 0.36, 0.05, 0.36, 0.5, 0.12, dressing)
  })
  const splay = Math.hypot(bayHalf - bayFront, bayDeep),
    turn = Math.atan2(bayDeep, bayHalf - bayFront)
  for (const s of both)
    k.at(x + (s * (bayFront + bayHalf)) / 2, 0, bayDeep / 2, s * turn, () => {
      const side: Light = {
        x: 0,
        sill: sills[sills.length - 1] + 0.08,
        head,
        lights: 1,
        bare: true,
        wide: 0.36,
        cusped: true,
      }
      const holes = court ? [lightHole(side)] : []
      brickwork(k, -splay / 2, splay / 2, base, crown, holes, { tint: dressing, foot: true })
      if (court) {
        mullioned(k, side)
        for (const t of both)
          k.box(t * 0.255, (side.sill + head) / 2, -0.075, 0.15, head - side.sill, 0.156, dressing)
        k.box(0, head + 0.075, -0.075, 0.66, 0.15, 0.158, dressing)
        brattishing(k, splay, crown + 0.04)
      }
      k.box(0, (base + 0.76) / 2, 0.02, splay + 0.06, 0.76 - base, 0.12, pale)
    })
  if (!entry) k.box(x, (base + 0.76) / 2, bayDeep + 0.02, w + 0.06, 0.76 - base, 0.12, pale)
  // The carved stone weathering leans back against the gable.
  const l = -bayFront - (court ? 0.34 : 0),
    y = crown + (court ? 0.4 : 0),
    peak = crown + (court ? 1.12 : 0.5)
  const p = (u: number, v: number, z: number): Point => [x + u, v, z]
  sheet(
    k,
    p(l, y, bayDeep - 0.1),
    p(-l, y, bayDeep - 0.1),
    p(bayFront, peak, 0.03),
    p(-bayFront, peak, 0.03),
    lichen
  )
  for (const s of both) {
    const tri: Point[] = [p(-s * l, y, bayDeep - 0.1), p(s * bayHalf, y, 0.03), p(s * bayFront, peak, 0.03)]
    if (s < 0) tri.reverse()
    k.tri(tri[0], tri[1], tri[2], lichen)
    // Rough stones where the bay meets the brick.
    for (let i = 0; i < 14; i++) {
      const wide = 0.12 + ((i * 7) % 5) * 0.05
      k.box(
        x + s * (bayHalf + wide / 2 - 0.02),
        0.95 + i * 0.58,
        -0.03,
        wide,
        i % 2 ? 0.3 : 0.26,
        0.085,
        dressing
      )
    }
  }
  panel(k, x, peak - 0.2, 0.02, 2 * bayFront, 0.5, lichen)
}

export const bayTiers = [3.85, 5.35, 6.72, 8.02]
const bayHead = 9.06,
  parapet = 9.15,
  courtApex = 12.25

function courtFront(k: Kit, w: number, base: number, step: (x: number) => number) {
  const west = 15.55,
    east = 32.75
  const three = { x: 1.5, lights: 3 },
    pair = { x: 5.95, lights: 4, king: true },
    far = { x: 10.6, lights: 3 }
  const lights = [
    ...[ground, first].flatMap((f) => [at(three, f), at(pair, f), at(far, f)]),
    at({ x: 14.55, lights: 2 }, first),
    at({ x: 1.4, lights: 3 }, top),
    at({ x: 5.95, lights: 4, king: true }, top),
    at({ x: 10.5, lights: 3 }, top),
    at({ x: 14.55, lights: 1 }, top),
  ]
  run(k, 0, west, base, eaves, lights, [{ x: 14.35, step: step(14.35) }])
  // Library. The bays cover their own stretch of the wall.
  const solid = courtBays.map(
    (x): Hole => ({ l: x - bayHalf, r: x + bayHalf, low: base, high: bayHead + 0.24 })
  )
  brickwork(k, west, east, base, parapet - 0.02, solid, { foot: true })
  let left = west
  for (const s of [...solid, { l: east, r: east }]) {
    plinth(k, left, s.l, base)
    stringCourse(k, left, s.l)
    left = s.r
  }
  run(
    k,
    east,
    w,
    base,
    eaves,
    [at({ x: 34, lights: 2 }, first), at({ x: 34, lights: 1 }, top)],
    [{ x: 33.75, step: step(33.75) }]
  )
  courtBays.forEach((x, i) => {
    stoneBay(k, { x, base, door: i === 1 ? step(x) : undefined, sills: bayTiers, head: bayHead, court: true })
    const reach = 2.62
    gableFace(
      k,
      [
        [x - reach, parapet],
        [x + reach, parapet],
        [x, courtApex],
      ],
      0,
      wesleyBrick
    )
    gableFace(
      k,
      [
        [x + reach, parapet],
        [x - reach, parapet],
        [x, courtApex],
      ],
      -0.36,
      wesleyBrick
    )
    const rise = courtApex - parapet,
      angle = Math.atan2(rise, reach)
    for (const s of both) {
      k.box(
        x + (s * reach) / 2 + s * 0.05 * Math.sin(angle),
        (courtApex + parapet) / 2 + 0.05,
        -0.15,
        Math.hypot(reach, rise) + 0.14,
        0.13,
        0.52,
        dressing,
        0,
        0,
        -s * angle
      )
      k.box(x + s * 1.24, parapet + 1.5, -0.045, 0.3, 0.24, 0.11, dressing)
      k.box(x + s * 1.95, parapet + 0.2, -0.045, 0.3, 0.24, 0.11, dressing)
    }
    k.box(x, courtApex + 0.06, -0.15, 0.24, 0.17, 0.54, dressing)
    k.box(x, courtApex - 0.3, -0.045, 0.4, 0.24, 0.11, dressing)
  })
  // Short level copings in the valleys between the gables, and the ends of the parapet.
  for (const [a, b] of [
    [west - 0.06, courtBays[0] - 2.6],
    [courtBays[0] + 2.6, courtBays[1] - 2.6],
    [courtBays[1] + 2.6, courtBays[2] - 2.6],
    [courtBays[2] + 2.6, east + 0.06],
  ]) {
    if (b < a) continue
    k.box((a + b) / 2, parapet + 0.04, -0.15, b - a + 0.1, 0.13, 0.54, dressing)
    if (b - a > 0.1) k.box((a + b) / 2, parapet - 0.12, -0.18, b - a - 0.04, 0.26, 0.35, wesleyBrick)
  }
  for (const x of [west, east])
    k.box(x, (eaves + parapet) / 2, -0.18, 0.05, parapet - eaves + 0.3, 0.36, wesleyBrick)
  eavesRun(k, 0.5, west - 0.02)
  eavesRun(k, east + 0.02, w)
  downpipe(k, 12.9, base, 7.4)
  for (const x of [21.17, 27.32]) downpipe(k, x, base, 8.05)
}

// ---- Garden front. U counts from the foot of the path in the east.
export const gardenBays = [4.4, 10.45, 16.5]
const gableHalf = 2.06,
  recess = 0.32,
  stairs = 0.45,
  gardenApex = 11.35,
  gardenShoulder = 9.02
function gardenFront(k: Kit) {
  const base = -1.35,
    sill = deck - rangeFloor
  k.at(0, sill, 0, 0, () => webbCafe(k))
  const [from, to] = [-1.6, 22.04]
  const great = (x: number): Light => ({
    x,
    sill: 3.78,
    head: 7.95,
    bars: [5.4, 6.76],
    lights: 3,
    hood: true,
    wide: 0.52,
  })
  const [l, r] = [gardenBays[0] - gableHalf, gardenBays[2] + gableHalf]
  gardenBays.forEach((x) => {
    const lower: Light = { x, sill: sill + 0.75, head: sill + 2.4, bars: [sill + 1.67], lights: 3 }
    brickwork(k, x - gableHalf, x + gableHalf, base, 8.4, [great(x), lower].map(lightHole), { mixed: 8.4 })
    mullioned(k, great(x))
    mullioned(k, lower, dressing, 'plateGlass:#a8b8bc')
    gable(k, { x, half: gableHalf, shoulder: gardenShoulder, shelf: 0.5, apex: gardenApex, from: 8.4 })
    // The gables stand a little forward of the wall between them.
    for (const s of both)
      k.at(x + s * gableHalf, 0, -stairs / 2, (s * Math.PI) / 2, () =>
        brickwork(k, -stairs / 2, stairs / 2, base, 8.4)
      )
  })
  k.at(0, 0, -recess, 0, () => {
    for (const i of [0, 1]) {
      const [a, b] = [gardenBays[i] + gableHalf, gardenBays[i + 1] - gableHalf]
      const m = (a + b) / 2
      brickwork(k, a, b, base, eaves, [{ l: m - 0.7, r: m + 0.7, low: sill, high: sill + 2.35 }], {
        mixed: eaves,
      })
      // The two inner openings connect the service room and the glass
      // pavilion. Both are behind the café perimeter. Clear the old pipes
      // from the middle of the doorway and retain them on the brick piers.
      for (const s of both) k.box(m + s * 0.669, sill + 1.175, -0.1, 0.062, 2.35, 0.27, oakWarm)
      k.box(m, sill + 2.318, -0.1, 1.34, 0.064, 0.27, oakWarm)
      k.box(m, sill + 0.006, 0.085, 1.4, 0.02, 0.48, oakGrey)
      downpipe(k, a + 0.14, base, 7.2)
      eavesRun(k, a, b, eaves, overhang + 0.1)
    }
  })
  // Stair bays with a round window over a pair of lights.
  k.at(0, 0, -stairs, 0, () => {
    for (const [a, b, x, side] of [
      [from, l, 0.42, 1],
      [r, to, 20.4, -1],
    ] as const) {
      const pair: Light = { x: x + side * 0.12, sill: 4.3, head: 5.38, lights: 2, wide: 0.54 },
        gate: Door = { x: x - side * 0.02, step: sill, spring: 1.74 },
        small: Light = {
          x: x + side * 1.18,
          sill: sill + 1.2,
          head: sill + 2.6,
          lights: 1,
          bars: [sill + 1.95],
          wide: 0.46,
          tooth: false,
        }
      const eye = { x: x + side * 0.2, y: 7.05, r: 0.4 }
      const box: Hole = { l: eye.x - 0.62, r: eye.x + 0.62, low: eye.y - 0.62, high: eye.y + 0.62 }
      brickwork(k, a, b, base, eaves, [lightHole(pair), lightHole(small), doorHole(gate), box], {
        mixed: eaves,
      })
      mullioned(k, pair)
      mullioned(k, small)
      archedDoor(k, { ...gate, fan: true })
      oculus(k, eye.x, eye.y, eye.r)
      eavesRun(k, a - (side > 0 ? 0.1 : 0), b + (side > 0 ? 0 : 0.5), eaves, overhang + 0.1)
    }
    downpipe(k, l - 0.2, base, 7.2)
    downpipe(k, to - 0.3, base, 7.2)
  })
}
/** Round window in a ring of long and short stones. */
function oculus(k: Kit, x: number, y: number, r: number) {
  const n = 16,
    at = (i: number, d: number): Vec2 => {
      const t = (Math.PI * (2 * i + 1)) / n
      return [x + d * Math.cos(t), y + d * Math.sin(t)]
    }
  const flat = (p: Vec2, z: number): Point => [p[0], p[1], z]
  for (let i = 0; i < n; i++) {
    const outer = i % 2 ? 0.6 : 0.52
    const [a, b] = [at(i, r), at(i + 1, r)],
      [c, d] = [at(i + 1, outer), at(i, outer)]
    sheet(k, flat(b, 0.01), flat(a, 0.01), flat(d, 0.01), flat(c, 0.01), dressing)
    sheet(k, flat(b, -0.17), flat(a, -0.17), flat(a, 0.01), flat(b, 0.01), dressing, 0.6, 1)
    k.tri([x, y, -0.15], flat(a, -0.15), flat(b, -0.15), pane)
    // Brick between the ring and the square hole.
    const square = (j: number): Vec2 => {
      const t = (Math.PI * (2 * j + 1)) / n,
        m = 0.62 / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)))
      return [x + m * Math.cos(t), y + m * Math.sin(t)]
    }
    sheet(k, flat(c, 0), flat(d, 0), flat(square(i), 0), flat(square(i + 1), 0), wesleyBrick)
    if (i % 4 === 1) {
      const t = (Math.PI * (2 * i + 2)) / n
      k.tri(
        flat(square(i), 0),
        [x + Math.SQRT2 * 0.62 * Math.cos(t), y + Math.SQRT2 * 0.62 * Math.sin(t), 0],
        flat(square(i + 1), 0),
        wesleyBrick
      )
    }
  }
  for (const u of [-0.24, -0.08, 0.08, 0.24]) {
    const h = 2 * Math.sqrt(r * r - u * u)
    panel(k, x + u, y, -0.144, 0.014, h, came)
    panel(k, x, y + u, -0.143, h, 0.014, came)
  }
}

// ---- Court side of the west range: the dining hall, then the rooms.
function hallFront(k: Kit, w: number, base: number, step: (x: number) => number) {
  const tall = (x: number): Light => ({ x, sill: 3.95, head: 7.84, bars: [5.42, 6.72], lights: 3 })
  const centre = hallBay,
    lights = [at({ x: 3, lights: 3 }, ground), at({ x: 12.1, lights: 3 }, ground), tall(3), tall(12.1)],
    solid: Hole[] = [{ l: centre - bayHalf, r: centre + bayHalf, low: base, high: eaves }]
  lights.push(at({ x: 15.6, lights: 2 }, first), at({ x: 15.4, lights: 1 }, top))
  run(k, 1.1, w, base, eaves, lights, [{ x: 15.5, step: step(15.5), half: 0.6 }], { solid })
  stoneBay(k, { x: centre, base, sills: [4.2, 5.55, 6.9], head: 8.2, court: false })
  gable(k, {
    x: centre,
    half: 1.95,
    shoulder: 9.35,
    shelf: 0.2,
    apex: 11.5,
    from: eaves - 0.35,
    tint: dressing,
    thick: 0.4,
  })
  // Slit in the gable.
  k.box(centre, 10.2, 0.01, 0.5, 0.86, 0.06, pale)
  panel(k, centre, 10.2, 0.045, 0.2, 0.6, '#26292a')
  eavesRun(k, 1.1, centre - 1.95)
  eavesRun(k, centre + 1.95, w + 0.45)
  downpipe(k, w - 0.35, base, 7.2)
}
function roomsFront(k: Kit, w: number, base: number) {
  const three = { x: 1.5, lights: 3 },
    pair = { x: 5.75, lights: 4, king: true }
  run(
    k,
    0,
    w,
    base,
    eaves,
    [ground, first, top].flatMap((f) => [at(three, f), at(pair, f)])
  )
  eavesRun(k, -0.05, w - 0.3)
  downpipe(k, 7.7, base, 7.2)
}
/** Gabled bay across the inner corner, a little wider than the mapped one. */
function cornerBay(k: Kit, w: number, base: number) {
  const x = w / 2
  run(
    k,
    0,
    w,
    base,
    eaves,
    [ground, first, top].map((f) => at({ x, lights: 3, tooth: false }, f))
  )
  gable(k, { x, half: w / 2, shoulder: 9.2, shelf: 0.16, apex: 11.3, from: eaves })
  const slit: Light = { x, sill: 9.1, head: 9.95, lights: 1, wide: 0.34 }
  k.at(0, 0, 0.02, 0, () => {
    mullioned(k, { ...slit, tooth: false })
    panel(k, x, 9.52, 0.004, 0.34, 0.85, pane)
  })
}

// ---- Service side in the west and north.
const rooms = (x: number): Light[] => [
  { x, lights: 4, king: true, sill: 1.25, head: 2.38 },
  { x, lights: 4, king: true, sill: 4.22, head: 5.33 },
  { x, lights: 2, king: true, sill: 6.72, head: 7.8 },
]
function gabledWing(k: Kit, w: number, base: number) {
  const x = w / 2
  brickwork(k, 0, w, base, 8.2, rooms(x).map(lightHole), { mixed: 6.5, foot: true })
  for (const o of rooms(x)) mullioned(k, o)
  gable(k, { x, half: w / 2, shoulder: 8.55, shelf: 0.62, apex: 10.75, from: 8.2 })
  panel(k, x, 9.1, 0.006, 0.24, 0.2, '#352b26')
}
const low = (x: number, lights: number, only?: number): Light[] =>
  (
    [
      [1.25, 2.38],
      [4.22, 5.33],
      [6.2, 7.1],
    ] as Vec2[]
  ).flatMap(([sill, head], i) => (only === undefined || only === i ? [{ x, lights, sill, head }] : []))
function plain(k: Kit, w: number, base: number, lights: Light[], high = lowEaves, mixed = 5.5) {
  brickwork(k, 0, w, base, high, lights.map(lightHole), { mixed, foot: true })
  for (const o of lights) mullioned(k, { ...o, tooth: o.lights > 1 })
}

/** Oak and glass passage of 2017 between the two west gables. */
function passage(k: Kit, site: Feature) {
  const [a, b] = [gallery[0], gallery[1]]
  rangeEdge(k, site, a, b, (w, base) => {
    const high = 5.6,
      n = 5
    panel(k, w / 2, (base + high) / 2, -0.22, w, high - base, oakWarm, 0.7, 1)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n) * w,
        wide = w / n - 0.2
      for (const [low, top] of [
        [0.08, 2.62],
        [2.85, 5.3],
      ]) {
        panel(k, x, (low + top) / 2 + 0.36, -0.2, wide, top - low - 0.72, 'glass:#39454a')
        for (let j = 0; j < 7; j++)
          k.box(x + ((j + 0.5) / 7 - 0.5) * wide, low + 0.34, -0.15, 0.035, 0.66, 0.05, oakShade)
      }
    }
    for (let i = 0; i <= n; i++) k.box((i / n) * w, (base + high) / 2, -0.08, 0.16, high - base, 0.32, oakGrey)
    for (const y of [2.73, 5.42]) k.box(w / 2, y, -0.06, w, 0.2, 0.34, oakGrey)
    k.box(w / 2, high + 0.06, -0.1, w + 0.1, 0.12, 0.5, '#6d7577')
  })
}

/** Roof planes in metres along the court front and in from it. */
function roofs(k: Kit, p: Vec2[]) {
  const between = (a: Point, b: Point, f: number): Point => [
    a[0] + (b[0] - a[0]) * f,
    a[1] + (b[1] - a[1]) * f,
    a[2] + (b[2] - a[2]) * f,
  ]
  const [O, E] = [p[14], p[15]],
    long = Math.hypot(E[0] - O[0], E[1] - O[1]),
    [c, s] = [(E[0] - O[0]) / long, (E[1] - O[1]) / long]
  const N = (u: number, d: number, y: number): Point => [O[0] + c * u + s * d, y, O[1] + s * u - c * d]
  const top = 3.2,
    peak = eaves + pitch * (top + overhang),
    high = 4.35,
    crown = eaves + pitch * (high + overhang),
    out = 9.3
  // Library: one slope on the court, hipped ends over the lower ranges. On the
  // garden the west hip starts at the stair bay, beyond the end of the parapet.
  const [west, east] = [15.1, long + 0.1],
    stairEnd = 11.55,
    hub: Point = [263.45, peak, -565.05]
  const hip = high + overhang,
    lowHip = top + overhang,
    crownWest = stairEnd + 5.35,
    ridgeWest = stairEnd + (5.35 * (peak - eaves)) / (crown - eaves)
  slates(
    k,
    N(west, 0.3, eaves + pitch * (0.3 + overhang)),
    N(east, 0.3, eaves + pitch * (0.3 + overhang)),
    N(east, top, peak),
    N(east - lowHip, top, peak),
    N(east - hip, high, crown),
    N(crownWest, high, crown),
    N(ridgeWest, top, peak),
    N(west, top, peak)
  )
  // On the garden the eaves break off at the gables, which rise through them.
  const [reach, inside] = [0.58, -0.32]
  const G = (u: number, v: number, y: number): Point => {
    const [x, z] = gardenAt(u, v)
    return [x, y, z]
  }
  const ends = [-1.7, 22.48],
    eastEave = G(ends[0], reach, eaves),
    westEave = G(ends[1], reach, eaves),
    crownE = N(east - hip, high, crown),
    crownW = N(crownWest, high, crown),
    lift = (pitch * (reach - inside)) / (crown - eaves)
  const [e, w] = [between(eastEave, crownE, lift), between(westEave, crownW, lift)]
  slates(k, e, w, crownW, crownE)
  const eave = (u: number): [Point, Point] => [
    G(u, reach, eaves),
    between(e, w, (u - ends[0] - lift * 4.9) / (ends[1] - ends[0] - lift * 10.28)),
  ]
  const strips: [Point, Point][] = [
    [eastEave, e],
    ...gardenBays.flatMap((x) => [x - gableHalf, x + gableHalf]).map(eave),
    [westEave, w],
  ]
  for (let i = 0; i < strips.length; i += 2)
    slates(k, strips[i][0], strips[i + 1][0], strips[i + 1][1], strips[i][1])
  const meet = top + (peak - eaves) / pitch
  slates(k, westEave, N(stairEnd, meet, eaves), N(ridgeWest, top, peak), N(crownWest, high, crown))
  slates(k, N(east, meet, eaves), eastEave, crownE, N(east - lowHip, top, peak))
  // Walls and eaves under the overhanging ends of the hips.
  const cheek = stairEnd + 0.44
  k.tri(N(cheek, meet, eaves), N(cheek, 7.98, eaves), N(cheek, 7.7, lowEaves), wesleyBrick)
  k.tri(N(east, out, eaves), N(east, meet, eaves), N(east, out - 0.6, lowEaves), wesleyBrick)
  ridge(k, N(crownWest, high, crown), N(east - hip, high, crown))
  // Court slopes that run down to the open eaves on either side of the parapet.
  slates(k, N(-0.93, -overhang, eaves), N(west, -overhang, eaves), N(west, top, peak), hub)
  slates(
    k,
    N(west, -overhang, eaves),
    N(15.55, -overhang, eaves),
    N(15.55, 0.3, eaves + pitch * 0.85),
    N(west, 0.3, eaves + pitch * 0.85)
  )
  slates(
    k,
    N(32.75, -overhang, eaves),
    N(long, -overhang, eaves),
    N(long, 0.32, eaves + pitch * 0.87),
    N(32.75, 0.32, eaves + pitch * 0.87)
  )
  // Garden slope of the lower range, from the library to the corner.
  const corner = N(-6.05, 7.42, lowEaves)
  slates(k, N(stairEnd + 0.7, 7.72, lowEaves), corner, hub, N(ridgeWest, top, peak))
  slates(
    k,
    N(long, 7.36, lowEaves),
    N(east - 2.3, 7.36, lowEaves),
    N(east - lowHip, top, peak),
    N(long, top, peak)
  )
  ridge(k, hub, N(ridgeWest, top, peak))
  // Gables of the library on the court.
  const back = (courtApex - 0.1 - eaves) / pitch - overhang
  for (const x of courtBays) {
    const [l, r] = [x - 2.62, x + 2.62],
      foot = parapet - 0.02,
      d = (foot - eaves) / pitch - overhang
    slates(
      k,
      N(l, Math.max(d, 0.3), foot),
      N(x, back, courtApex - 0.1),
      N(x, 0.2, courtApex - 0.1),
      N(l, 0.2, foot)
    )
    slates(
      k,
      N(r, Math.max(d, 0.3), foot),
      N(r, 0.2, foot),
      N(x, 0.2, courtApex - 0.1),
      N(x, back, courtApex - 0.1)
    )
    ridge(k, N(x, 0.2, courtApex - 0.1), N(x, back, courtApex - 0.1))
  }
  // Gables on the garden, in the frame of that front.
  const wall = 8.72
  for (const x of gardenBays) {
    const y = gardenApex - 0.12,
      back = out - (y - eaves) / pitch - wall,
      foot = gardenShoulder - 0.1,
      low = out - (foot - eaves) / pitch - wall
    const w = gableHalf - 0.1
    slates(k, G(x - w, -0.3, foot), G(x - w, low, foot), G(x, back, y), G(x, -0.3, y))
    slates(k, G(x + w, low, foot), G(x + w, -0.3, foot), G(x, -0.3, y), G(x, back, y))
    ridge(k, G(x, -0.3, y), G(x, back, y))
    // Cheeks between the parapet and the slates.
    for (const s of both) {
      const a = G(x + s * w, -0.3, eaves),
        b = G(x + s * w, -0.3, foot),
        q = G(x + s * w, low, foot)
      if (s > 0) k.tri(a, b, q, wesleyBrick)
      else k.tri(a, q, b, wesleyBrick)
    }
  }

  // North-west corner. The slates turn around the chamfered walls.
  const ring: Point[] = [
    corner,
    [260.4, lowEaves, -569.15],
    [259.2, lowEaves, -567.9],
    [258.5, lowEaves, -566.6],
    [258.2, lowEaves, -565.1],
    [258.75, lowEaves, -559],
  ]
  for (let i = 1; i < ring.length; i++) slates(k, ring[i - 1], ring[i], hub)
  // West range. Its ridge steps up over the dining hall.
  const joint: Point = [263.45, peak, -548.55],
    rise: Point = [263.68, eaves + pitch * 4.26, -548.04],
    end: Point = [264.55, rise[1], -534.4]
  slates(k, ring[5], [258.95, lowEaves, -538.7], joint, hub)
  slates(k, [258.95, lowEaves, -538.7], [259.2, lowEaves, -534.4], end, rise, joint)
  const court: Point = [267.12, eaves, -552.3]
  slates(k, court, [266.93, eaves, -561.02], hub, joint)
  slates(k, [267.86, eaves, -552.3], court, joint, rise)
  // The eaves of the hall break off at its stone gable.
  const H = (s: number): Point => [269.05 - 0.0665 * s, eaves, -534.4 - s]
  const shift = 0.22,
    row = [0, 5.02, 8.92, 17.9],
    line = [between(H(0), end, shift), between(H(17.9), rise, shift)]
  slates(k, line[0], line[1], rise, end)
  for (const i of [0, 2]) {
    const [a, b] = [row[i], row[i + 1]]
    slates(k, H(a), H(b), between(line[0], line[1], b / 17.9), between(line[0], line[1], a / 17.9))
  }
  ridge(k, hub, joint)
  // Roof of the bay across the inner corner. It dies into the valley.
  const [tip, rear]: [Point, Point] = [
    [267.25, 11.2, -560.54],
    [263.87, 11.2, -564.58],
  ]
  for (const [x, z, turn] of [
    [266.4, -559.5, 1],
    [268.2, -561.52, -1],
  ]) {
    const [head, foot]: [Point, Point] = [
      [x, 9.15, z],
      [x, 8.3, z],
    ]
    slates(k, rear, tip, head)
    if (turn > 0) k.tri(head, rear, foot, wesleyBrick)
    else k.tri(rear, head, foot, wesleyBrick)
  }
  ridge(k, tip, rear)
  ridge(k, rise, end)
  k.tri([259.2, lowEaves, -534.4], [269.05, eaves, -534.4], end, wesleyBrick)
}

const model: BuildingDetail = {
  id: 'w329732238',
  name: 'Webb Building, West Court',
  view: [320, -586.2, 292, -568.3, 5],
  mass(k, site) {
    const p = site.points
    const side = (i: number, paint: (w: number, base: number, step: (x: number) => number) => void) =>
      rangeEdge(k, site, p[i], p[(i + 1) % p.length], paint)
    side(14, (w, base, step) => courtFront(k, w, base, step))
    side(10, (w, base, step) => hallFront(k, w, base, step))
    side(11, (w, base) => brickwork(k, 0, w, base, eaves, [], { foot: true }))
    side(12, (w, base) => roomsFront(k, w, base))
    rangeEdge(k, site, [266.42, -559.46], [268.22, -561.48], (w, base) => cornerBay(k, w, base))
    // The stair bay stands 1.5 m in front of the range to its east.
    rangeEdge(k, site, [303.95, -565.4], [304.08, -567.15], (w, base) => {
      brickwork(k, 0, w, base, eaves, [], { foot: true, mixed: 6 })
      eavesRun(k, 0, w, eaves, 0.1)
    })
    above(k, site, () => {
      const [x, z] = gardenAt(0, 0)
      k.at(x, 0, z, gardenYaw, () => gardenFront(k))
      roofs(k, p)
      // Stacks on the ridges and the plain one of the hall fire.
      stack(k, 266.55, -564.75, Math.PI / 2 - 0.05, 4, 10.4, 14.3)
      stack(k, 280.65, -563.65, Math.PI / 2 - 0.05, 2, 10.6, 14.2)
      stack(k, 302.1, -562.05, Math.PI / 2 - 0.05, 2, 10.6, 14.2)
      stack(k, 263.45, -551.5, 0, 2, 10.6, 14.1)
      stack(k, 263.3, -535.4, 0, 2, 11, 14.2)
      k.at(260.9, 0, -545.8, 0, () => {
        k.box(0, 11.1, 0, 0.92, 5.9, 1.1, wesleyBrick)
        k.box(0, 14, 0, 1.02, 0.14, 1.2, dressing)
      })
    })
    // North side west of the library: two rooms, the gabled wing and the long corridor.
    rangeEdge(k, site, gardenAt(22.04, -stairs), p[19], (w, base) =>
      brickwork(k, 0, w, base, eaves, [], { foot: true, mixed: 6 })
    )
    side(19, (w, base) => {
      plain(k, w, base, low(1.45, 2))
      eavesRun(k, 0, w, lowEaves, 0.4)
    })
    side(20, (w, base) => {
      const slits = low(1.05, 1).slice(0, 2)
      plain(k, w, base, slits, 8.2)
      panel(k, 1.35, 6.75, 0.006, 0.32, 0.34, '#33383b')
    })
    side(21, (w, base) => {
      gabledWing(k, w, base)
      downpipe(k, 0.2, base, 8)
    })
    side(22, (w, base) => plain(k, w, base, [], 8.2))
    side(23, (w, base) => {
      const lights: Light[] = [
        ...low(1.3, 2).slice(0, 2),
        ...low(1.3, 1, 2),
        ...low(7.6, 3).slice(0, 2),
        ...low(7.6, 2, 2),
        ...low(4.4, 1, 2),
      ]
      plain(k, w, base, lights)
      eavesRun(k, 0, 5.4, lowEaves, 0.4)
      // A straight parapet breaks through the eaves over the end room.
      brickwork(k, 5.4, w, lowEaves, 8.5)
      k.box((5.4 + w) / 2, 8.55, -0.12, w - 5.3, 0.12, 0.44, dressing)
      k.box((5.4 + w) / 2, (lowEaves + 8.5) / 2, -0.2, w - 5.42, 8.5 - lowEaves, 0.36, wesleyBrick)
      for (const x of [5.75, w - 0.35]) k.box(x, 8.4, 0.02, 0.6, 0.26, 0.12, dressing)
      downpipe(k, 5.2, base, 6.9)
    })
    for (const i of [24, 25, 26, 27])
      side(i, (w, base) => {
        const lights = i === 25 ? low(w / 2, 2) : i === 27 ? low(w / 2, 1) : []
        plain(
          k,
          w,
          base,
          lights.map((o) => ({ ...o, wide: 0.42 }))
        )
        eavesRun(k, i === 24 ? 0 : -0.16, w + 0.16, lowEaves, 0.4)
      })
    side(28, (w, base) => plain(k, w, base, low(1.05, 1), 8.2))
    side(29, (w, base) => gabledWing(k, w, base))
    side(0, (w, base) => plain(k, w, base, [], 8.2))
    side(1, (w, base) => {
      const lights = [1.4, 4.3, 8.6, 11.4, 14.2].flatMap((x) => low(x, 2, 2))
      plain(k, w, base, lights, lowEaves, 0)
      eavesRun(k, 0, w, lowEaves, 0.4)
    })
    passage(k, site)
    wings(k, site)
    link(k, site)
    return true
  },
}

/** Slates of the two gabled wings, which run into the long slopes. */
function wings(k: Kit, site: Feature) {
  const y = 10.55,
    p = site.points
  above(k, site, () => {
    // West gable: ridge from the wall to the slope of the west range.
    const inside = 263.45 - (11.61 - y) / 0.945,
      low = 7.7,
      reach = 263.45 - (11.61 - low) / 0.945
    slates(k, [257, low, -559.05], [reach, low, -559.05], [inside, y, -562], [256.85, y, -562])
    slates(k, [reach, low, -564.95], [256.8, low, -564.95], [256.85, y, -562], [inside, y, -562])
    ridge(k, [256.85, y, -562], [inside, y, -562])
    // North gable.
    const [a, b] = [p[21], p[22]],
      mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.3]
    const south = -565.1 + (11.61 - y) * -1.05,
      edge = -565.1 - (11.61 - low) * 1.05 + 0.5
    slates(k, [a[0] + 0.05, low, edge], [a[0] + 0.05, low, a[1] + 0.3], [mid[0], y, mid[1]], [mid[0], y, south])
    slates(k, [b[0] - 0.05, low, b[1] + 0.3], [b[0] - 0.05, low, edge], [mid[0], y, south], [mid[0], y, mid[1]])
    ridge(k, [mid[0], y, mid[1]], [mid[0], y, south])
  })
}

/** Flat-roofed stair and lift of 2017 between the hall and the Rank Building. */
function link(k: Kit, site: Feature) {
  const p = site.points,
    high = 12,
    lower = 9.7
  const wall = (a: Vec2, b: Vec2, from: number | undefined, top: number) =>
    rangeEdge(k, site, a, b, (w, base) => {
      brickwork(k, 0, w, from ?? base, top, [], { tint: from === undefined ? wesleyBrick : 'stock:#e9e2d2' })
      k.box(w / 2, top + 0.05, -0.14, w + 0.04, 0.12, 0.36, pale)
    })
  const inner: Vec2 = [268.45, -534.45],
    rear: Vec2 = [261.3, -534.95]
  wall(p[2], p[3], undefined, lower)
  wall(p[3], p[4], undefined, lower)
  wall(p[4], p[5], undefined, lower)
  wall(p[5], p[6], undefined, lower)
  wall(p[6], p[7], undefined, high)
  wall(p[7], p[8], undefined, high)
  wall(p[8], p[9], 8.9, high)
  wall(inner, rear, 7, high)
  // Oak panels and a pair of doors face the court beside the hall.
  rangeEdge(k, site, p[9], p[10], (w, base, step) => {
    const foot = step(w / 2)
    panel(k, w / 2, (8.9 + base) / 2, 0, w, 8.9 - base, '#a98b63')
    for (const y of [2.35, 4.4, 6.5]) k.box(w / 2, y, 0.01, w, 0.05, 0.05, oakShade)
    for (const s of both) {
      k.box(w / 2 + s * (w / 2 - 0.05), 4.4, 0.02, 0.1, 9 - base, 0.12, oakGrey)
      k.box(w / 2 + s * 0.31, foot + 1.1, 0.03, 0.58, 2.2, 0.05, '#97764d')
      panel(k, w / 2 + s * 0.12, foot + 1.3, 0.06, 0.09, 1.3, '#20262a')
    }
    k.box(w / 2, 8.92, 0.02, w, 0.12, 0.2, iron)
  })
  rangeEdge(k, site, p[9], p[10], (w) => {
    brickwork(k, 0, w, 9, high, [], { tint: 'stock:#e9e2d2' })
    k.box(w / 2, high + 0.05, -0.14, w + 0.04, 0.12, 0.36, pale)
  })
  // The strip of the mapped wall south of the hall.
  rangeEdge(k, site, p[10], p[11], (_w, base) => {
    brickwork(k, 0, 1.1, base, 8.6, [], { foot: true })
    plinth(k, 0, 1.1, base)
    k.box(0.5, 8.65, -0.12, 1.1, 0.12, 0.36, pale)
  })
  above(k, site, () => {
    const flat = (y: number, ...points: Vec2[]) =>
      slope(k, leadFlat, ...points.map(([x, z]): Point => [x, y, z]))
    flat(high - 0.1, p[7], p[8], p[9], inner, rear, p[6])
    flat(lower - 0.1, p[3], p[4], p[5], [261.3, -534.4], [259.7, -534.4], p[2])
  })
}
export default model
