import type { Feature, Vec2 } from '../../geo'
import { elevation, masonry, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import { foldedPane } from '../blocks/collegeGlazing'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { walkHeight } from '../walkHeight'
import { strip } from './barnabasChurch'
import { bracketLamp, dressings, flat, joinery, segment } from './maltingHouse'
import {
  at,
  arched,
  archLine,
  boards,
  eaves,
  gableHead,
  gothicSash,
  iron,
  ivy,
  lead,
  opening,
  painted,
  pipe,
  pitched,
  plainWall,
  shutter,
  sillOf,
  stack,
  verge,
  welsh,
  white,
} from './maltingLaneParts'
import {
  beforeLoft,
  gateway,
  gatewayDoor,
  lane,
  laneLine,
  laneWall,
  loftFront,
  loftLong,
  porch,
  rail,
  railHigh,
  wallThick,
  yardDoor,
  yardGates,
} from './maltingLanePlan'

// Malting Cottage, The Loft, Frostlake Cottage and Little Newnham, Malting Lane.
// Four listed homes in one mapped outline, Grade II, entry 1126168.
// https://britishlistedbuildings.co.uk/101126168-little-newnham-frostlake-cottage-the-loft-malting-cottage-cambridge
// Views used, all CC BY-SA 2.0 on Geograph: 787379 (14 April 2008), 787377 (the
// same day), 2203444 and 2203452 (20 December 2010), 3739966 (12 November 2013),
// 6721782 (3 January 2021) and 8337677 (9 June 2026). The listing counts five
// dormers on The Loft. The views of 2008 and 2013 together show six.
// Roof levels follow the 1 m laser survey. The garden side is an estimate.
const gault = 'stock:#f1eadb:#aa9880:0.76',
  coping = 'stock:#a8a89c',
  redTiles = 'agedClay:#935e4b',
  mossy = 'mossyClay:#786044',
  cream = 'plaster:#ece2c8',
  shutters = '#dad9c6',
  oak = 'matte:#bd8a55',
  oakSeam = 'matte:#8d5a2e',
  clay = 'matte:#b8674a',
  buff = 'matte:#c9a56a',
  garden = 'stock:#dcd6bc'

// Heights over the ground at the middle of the outline. The lane rises by 0.4 m to the west.
const cottage = { eaves: 5.4, ridge: 7.65 },
  loft = { eaves: 3.7, ridge: 6.1, back: 4.3, line: 516.05 },
  frost = { eaves: 5.5, ridge: 7.3, axis: -335.3 },
  pile = { eaves: 5.9, ridge: 7.3, axis: -339.55 },
  house = { eaves: 5.95, ridge: 7.5, axis: -344.1 }

const laneAt = (x: number): Vec2 => [x, laneLine(x)]
/** Sash in brown brick, with a flat arch cut from the bricks. */
function brownSash(k: Kit, o: Opening) {
  joinery(k, o, { cols: 3, rows: 4, sash: true })
  segment(k, o, gault)
  sillOf(k, o)
}

function maltingCottage(k: Kit, site: Feature) {
  const line: [Vec2, Vec2] = [laneAt(lane.east), laneAt(lane.cottage)],
    half = Math.hypot(line[1][0] - line[0][0], line[1][1] - line[0][1]) / 2,
    apex = cottage.ridge + 0.32,
    low = cottage.eaves
  const ground = opening(-0.1, 1, 0.6, 2.36, 0.1),
    first = opening(-0.1, 0.95, 3.3, 4.86, 0.1)
  plainWall(k, site, line, low, gault, [ground, first], () => {
    for (const o of [ground, first]) brownSash(k, o)
    const attic = opening(0, 0.46, 5.72, 6.95, 0.12)
    gableHead(k, half, low, apex, gault, attic)
    joinery(k, attic, { cols: 2, rows: 4, sash: true, frame: 0.05 })
    arched(k, attic, 0.14, gault)
    verge(k, half, low, apex, gault, coping)
    // Small brick kneelers at both corners.
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++)
        k.box(s * (half - 0.1 + i * 0.03), low - 0.16 + i * 0.08, -0.14, 0.24 + i * 0.03, 0.08, 0.34, gault)
    k.box(0.1, 3.05, 0.008, 0.5, 0.075, 0.016, 'stock:#efe6c6')
    k.box(-half + 0.05, 2.2, 0.03, 0.03, 0.2, 0.06, iron)
  })
  // The flank looks west over the strip before the Loft.
  const back = 518.5
  plainWall(k, site, [laneAt(lane.cottage), [lane.cottage, back]], low, gault, [], () => {})
  plainWall(k, site, [[lane.east, back], laneAt(lane.east)], low, gault)
  elevation(k, site, laneAt(lane.cottage), [lane.cottage, back], (w) => {
    for (const [sill, head] of [
      [0.68, 1.98],
      [3.05, 4.4],
    ]) {
      const o = opening(-w / 2 + 0.98, 1.04, sill, head, 0)
      flankSash(k, o)
    }
    // Pale bricks of an old repair between them.
    for (const [x, y, l] of [
      [0.85, 2.72, 0.5],
      [1.05, 2.64, 0.45],
      [0.8, 2.56, 0.4],
    ])
      k.box(-w / 2 + x, y, 0.006, l, 0.07, 0.012, 'stock:#fff3cf')
  })
  // Rear gable and the roof.
  plainWall(
    k,
    site,
    [
      [lane.cottage, back],
      [lane.east, back],
    ],
    low,
    gault,
    [opening(0, 1, 3, 4.5, 0.1)],
    () => {
      // prettier-ignore
      joinery(k, opening(0, 1, 3, 4.5, 0.1), { cols: 3, rows: 4, sash: true })
      dressings(k, opening(0, 1, 3, 4.5, 0.1))
      gableHead(k, 2.45, low, cottage.ridge - 0.02, gault)
    }
  )
  const over = 0.2,
    drop = (over * (cottage.ridge - low)) / 2.45,
    mid = (lane.cottage + lane.east) / 2,
    from = laneLine(mid) + 0.28,
    to = back + 0.12
  pitched(
    k,
    [
      [lane.cottage - over, low - drop, from],
      [lane.cottage - over, low - drop, to],
    ],
    [
      [lane.east + over, low - drop, from],
      [lane.east + over, low - drop, to],
    ],
    [
      [mid, cottage.ridge, from],
      [mid, cottage.ridge, to],
    ],
    redTiles
  )
  eaves(k, [[lane.cottage, from], [lane.cottage, back]], low - drop - 0.03, over) // prettier-ignore
  eaves(k, [[lane.east, back], [lane.east, from]], low - drop - 0.03, over) // prettier-ignore
  stack(k, [mid + 0.1, 517.5], [0.98, 0.62], [6.4, 8.85], gault, [[0.5, buff], [0.5, buff]]) // prettier-ignore
}
/** White sash box set flush in the flank, with a curved head and drawn curtains. */
function flankSash(k: Kit, o: Opening) {
  const rise = 0.09,
    top = archLine(o, rise, false),
    z = 0.03,
    tint = 'glass:#d0ccc0',
    h = o.head - rise - o.sill
  // Pale drawn curtains in both windows in Sutton's June view.
  foldedPane(k, o.x - o.w / 2, o.sill + h / 2, z, o.w, h, tint)
  flat(
    k,
    top.map(([u, v]): Point => [u, v, z]),
    tint,
    [0, 0, 1]
  )
  strip(k, [...top], 0.05, 0, 0.055, white)
  for (const s of [-1, 1])
    k.box(
      o.x + s * (o.w / 2 - 0.02),
      (o.sill + o.head - rise) / 2,
      0.027,
      0.09,
      o.head - rise - o.sill,
      0.055,
      white
    )
  const mid = (o.sill + o.head) / 2
  k.box(o.x, o.sill + 0.02, 0.03, o.w + 0.1, 0.08, 0.1, white)
  k.box(o.x, mid, 0.036, o.w - 0.1, 0.045, 0.04, white)
  for (const u of [-1, 1]) k.box(o.x + (u * o.w) / 6, mid, 0.034, 0.02, o.head - o.sill - 0.12, 0.02, white)
  for (const y of [0.25, 0.75]) k.box(o.x, o.sill + y * (o.head - o.sill), 0.034, o.w - 0.1, 0.02, 0.02, white)
}

/** Middle of each dormer, in metres from Malting Cottage. */
const dormers = [0.95, 2.95, 5.7, 9.9, 14.2, 17.8]
function leadDormer(k: Kit, x: number) {
  const w = 1.2,
    sill = loft.eaves + 0.12,
    head = sill + 1.28,
    pitch = (loft.ridge - loft.eaves) / 3.65,
    deep = (head + 0.1 - loft.eaves) / pitch
  k.box(x, (sill + head) / 2 - 0.02, -deep / 2 - 0.05, w, head - sill + 0.2, deep, lead)
  k.box(x, head + 0.115, -deep / 2 + 0.03, w + 0.14, 0.05, deep + 0.2, lead)
  // Rolls in the lead cheeks.
  for (const s of [-1, 1])
    k.box(x + (s * w) / 2, (sill + head) / 2, -0.62, 0.02, head - sill, 0.03, 'metal:#a3a9ac')
  k.at(x, 0, -0.045, 0, () => {
    const o = opening(0, w, sill, head, 0)
    joinery(k, o, { cols: 4, rows: 3, posts: 1, frame: 0.075 })
    k.box(0, sill - 0.05, 0.06, w + 0.12, 0.09, 0.17, white)
    k.box(0, head + 0.045, 0.05, w + 0.06, 0.09, 0.13, white)
  })
}
/** One leaf of the oak garage doors, with eight small panes. */
function oakLeaf(k: Kit, x: number, low: number, w: number, h: number) {
  const z = -0.05,
    sill = low + h * 0.6,
    head = low + h - 0.16
  boards(k, x, low, w - 0.015, h, z, oak, oakSeam, 5)
  k.box(x, (sill + head) / 2, z + 0.03, w - 0.16, head - sill, 0.02, 'glass:#5d6a72')
  for (let i = 0; i <= 3; i++)
    k.box(
      x + (i / 3 - 0.5) * (w - 0.16),
      (sill + head) / 2,
      z + 0.04,
      i % 3 ? 0.02 : 0.03,
      head - sill + 0.03,
      0.03,
      oak
    )
  for (const t of [0, 0.5, 1])
    k.box(x, sill + t * (head - sill), z + 0.04, w - 0.13, t === 0.5 ? 0.02 : 0.035, 0.03, oak)
}
function strapHinge(k: Kit, x: number, y: number, z: number, side: number) {
  k.box(x + side * 0.14, y, z, 0.3, 0.035, 0.012, iron)
  k.box(x, y, z, 0.05, 0.13, 0.014, iron)
}

function theLoft(k: Kit, site: Feature) {
  const split = 7.62
  elevation(k, site, ...loftFront, (w, base, grade) => {
    const u = (d: number) => d - w / 2
    const hole = (d: number, wide: number, foot: number, high: number, depth = 0.1) => {
      const g = grade(u(d))
      return opening(u(d), wide, g + foot, g + high, depth)
    }
    // Brown brick to the east, then painted brick as far as Frostlake Cottage.
    const garage = hole(3.72, 2.44, 0.02, 2.14, 0.12),
      door = hole(6.35, 0.84, 0.1, 2.12, 0.14)
    const stores = hole(8.62, 1.6, 0.03, 2.78, 0.09),
      light = hole(13.6, 0.92, 0.95, 2.12, 0.08),
      small = hole(16.4, 0.92, 0.95, 2.12, 0.08),
      entry = hole(porch.d + 0.92, 0.95, 0.12, 2.12, 0.12)
    const part = (from: number, to: number, tint: string, holes: Opening[]) => {
      const mid = u((from + to) / 2)
      k.at(
        mid,
        0,
        0,
        0,
        () =>
        masonry(k, to - from, base, loft.eaves, tint, holes.map((o) => ({ ...o, x: o.x - mid })), tint) // prettier-ignore
      )
    }
    part(0, split, gault, [garage, door])
    part(split, w, painted, [stores, light, small, entry])
    // Oak doors under cream lintels.
    const leaf = garage.w / 4
    for (let i = 0; i < 4; i++) {
      const x = garage.x + (i - 1.5) * leaf
      oakLeaf(k, x, garage.sill, leaf, garage.head - garage.sill)
      if (i % 3) continue
      const side = i ? -1 : 1
      for (const y of [0.35, 1.25, 1.98])
        strapHinge(k, x - (side * leaf) / 2 + side * 0.04, garage.sill + y, -0.018, side)
    }
    k.rod(garage.x + 0.07, garage.sill + 0.95, 0.01, garage.x + 0.07, garage.sill + 1.17, 0.01, 0.014, iron, 5)
    k.box(garage.x, garage.head + 0.14, -0.01, garage.w + 0.24, 0.28, 0.07, cream)
    boards(k, door.x, door.sill, door.w, door.head - door.sill, -0.09, oak, oakSeam, 5)
    k.box(door.x, door.sill + 1.6, -0.055, door.w - 0.3, 0.62, 0.02, 'glass:#5d6a72')
    k.box(door.x, door.sill + 1.6, -0.043, 0.022, 0.62, 0.016, oak)
    for (const y of [1.29, 1.6, 1.91]) k.box(door.x, door.sill + y, -0.043, door.w - 0.28, 0.026, 0.018, oak)
    k.box(door.x, door.sill + 0.82, -0.055, 0.26, 0.06, 0.02, iron)
    k.ball(door.x + 0.3, door.sill + 0.98, -0.04, 0.03, 0.03, 0.03, iron)
    k.box(door.x, door.head + 0.13, -0.01, door.w + 0.2, 0.26, 0.07, cream)
    k.box(door.x, door.sill - 0.06, 0.06, door.w + 0.1, 0.12, 0.32, 'portland:#b9b4a6')
    // A brick course stands out over the doors.
    k.box(u(split / 2), garage.head + 0.46, 0.012, split, 0.075, 0.05, gault)
    // Swan-neck lamp beside the door and two iron plates on the course.
    const lx = u(5.55),
      ly = door.head + 0.12
    k.cyl(lx, ly, 0.02, 0.05, 0.05, 0.03, iron, 8, Math.PI / 2)
    k.rod(lx, ly, 0.03, lx + 0.05, ly + 0.14, 0.2, 0.013, iron, 5)
    k.rod(lx + 0.05, ly + 0.14, 0.2, lx + 0.12, ly + 0.02, 0.33, 0.013, iron, 5)
    k.cyl(lx + 0.12, ly - 0.06, 0.33, 0.05, 0.16, 0.13, iron, 10)
    k.cyl(lx + 0.12, ly - 0.14, 0.33, 0.16, 0.16, 0.03, iron, 10)
    for (const d of [5.15, 7.3]) k.ball(u(d), garage.head + 0.42, 0.035, 0.055, 0.12, 0.04, iron)
    // The tall black doors in their white frame.
    const h = stores.head - stores.sill
    for (const s of [-1, 1]) {
      boards(
        k,
        stores.x + (s * stores.w) / 4,
        stores.sill,
        stores.w / 2 - 0.01,
        h - 0.42,
        -0.05,
        'enamel:#20241f',
        'enamel:#0f1210',
        4
      )
      k.box(stores.x + s * (stores.w / 2 + 0.05), stores.sill + h / 2, 0.012, 0.12, h, 0.05, white)
    }
    k.box(stores.x, stores.head - 0.2, -0.055, stores.w, 0.4, 0.05, 'enamel:#262b27')
    k.box(stores.x + 0.36, stores.sill + 1.55, -0.015, 0.2, 0.26, 0.012, '#d8d5ca')
    for (const o of [light, small]) {
      joinery(k, o, { cols: 4, rows: 4, posts: 1, frame: 0.07 })
      sillOf(k, o)
    }
    // Door in the shade of the porch.
    boards(
      k,
      entry.x,
      entry.sill,
      entry.w - 0.12,
      entry.head - entry.sill - 0.06,
      -0.09,
      'enamel:#1d2622',
      'enamel:#111613'
    )
    for (const s of [-1, 1])
      k.box(
        entry.x + s * (entry.w / 2 - 0.03),
        (entry.sill + entry.head) / 2,
        -0.05,
        0.07,
        entry.head - entry.sill,
        0.1,
        white
      )
    k.box(entry.x, entry.head - 0.03, -0.05, entry.w, 0.07, 0.1, white)
    k.box(entry.x, entry.sill - 0.06, 0.08, entry.w + 0.2, 0.12, 0.34, 'portland:#b9b4a6')
    // Gutter on iron brackets, the white pipe behind the climber.
    k.box(u(split / 2), loft.eaves - 0.03, 0.12, split, 0.05, 0.24, '#5b5147')
    k.box(u((split + w) / 2), loft.eaves - 0.03, 0.12, w - split, 0.05, 0.24, white)
    k.rod(-w / 2, loft.eaves - 0.02, 0.3, u(split), loft.eaves - 0.02, 0.3, 0.055, iron, 6)
    k.rod(u(split), loft.eaves - 0.02, 0.3, w / 2, loft.eaves - 0.02, 0.3, 0.055, white, 6)
    for (let d = 0.5; d < split; d += 1.15)
      k.rod(u(d), loft.eaves - 0.42, 0.01, u(d), loft.eaves - 0.06, 0.28, 0.011, iron, 4)
    pipe(k, u(12.45), grade(u(12.45)), loft.eaves - 0.1, white)
    k.rod(u(12.45), loft.eaves - 0.12, 0.08, u(12.45), loft.eaves - 0.04, 0.3, 0.04, white, 6)
    for (const d of dormers) k.at(u(d), 0, 0, 0, () => leadDormer(k, 0))
    // Climbing hydrangea over the painted wall.
    const fresh = ['#dbe6a8', '#c2d28c', '#ecf0c0', '#a9bd7b']
    for (const [z, per, seed] of [
      [0.02, 40, 5],
      [0.24, 34, 6],
    ])
      k.at(0, 0, z, 0, () =>
        ivy(k, [u(9.7), u(13)], [grade(u(11)), loft.eaves + 0.05], { seed, per, size: 0.46, tints: fresh })
      )
    // The hydrangea fills out from the bed below the rail, with lighter
    // shoots reaching the eaves. Leave the path to the porch clear.
    for (const [d, y, out, wide, h] of [
      [12.5, grade(u(12.5)), 0.54, 1.12, 1.64],
      [11.8, 0.98, 0.43, 1.17, 1.6],
      [12.36, 1.96, 0.55, 1.06, 1.24],
      [10.77, 2.44, 0.43, 1.25, 1.2],
      [11.69, 2.88, 0.53, 1.3, 1.03],
    ])
      leafyShrub(k, [u(d), y, out], wide, h, foliage(y > 2 ? '#98b453' : '#6f8b46'), {
        seed: d,
        cards: 76,
        size: 0.38,
      })
    ivy(k, [u(14.2), u(16)], [grade(u(15)), 2.7], { seed: 8, per: 26 })
  })
  if (k.scope === 'district') loftStrip(k, site)
  // Roof between the two taller gables, with its ridge near the garden side.
  const over = 0.3,
    fall = (over * (loft.ridge - loft.eaves)) / 3.65,
    [e, w] = [lane.cottage + 0.82, lane.loft - 0.75]
  const front = (x: number): Point => [x, loft.eaves - fall, laneLine(x) + 1.82 - over],
    ridge = (x: number): Point => [x, loft.ridge, loft.line],
    rear = (x: number): Point => [x, loft.back - 0.2, 518.4]
  pitched(k, [front(e), front(w)], [rear(e), rear(w)], [ridge(e), ridge(w)], mossy)
  k.box((e + w) / 2, loft.back - 0.24, 518.42, e - w, 0.1, 0.1, iron)
  // The short end of the eaves beside the cottage and beside Frostlake Cottage meet their walls.
  stack(k, [-321, 515.8], [0.95, 0.62], [5.4, 8.1], gault)
  stack(k, [-325.2, 516.2], [1.4, 0.66], [5.5, 7.35], gault, [[0.95, buff], [0.62, buff], [0.62, 'matte:#d2ab5c']]) // prettier-ignore
}

/** Porch, rail and plants in front of the Loft. */
function loftStrip(k: Kit, site: Feature) {
  const level = foundationLevel(site)
  const ground = ([x, z]: Vec2) => walkHeight(x, z) - level
  const [a, b] = [beforeLoft(porch.d, porch.out), beforeLoft(loftLong, porch.out)]
  const g = ground(a),
    top = g + 2.42
  elevation(k, site, a, b, (w) => {
    // A flat lead roof on one white post, with a low arch on each open side.
    k.box(0.02, top + 0.05, -porch.out / 2 + 0.06, w + 0.12, 0.07, porch.out + 0.24, lead)
    k.box(0, top - 0.06, -porch.out / 2, w - 0.02, 0.14, porch.out - 0.02, white)
    k.box(0, top - 0.14, 0, w, 0.06, 0.1, white)
    k.box(-w / 2 + 0.01, (top - 0.1 + g - 0.1) / 2, 0, 0.11, top - g, 0.11, white)
    const arch = opening(0.02, w - 0.1, g, top - 0.12, 0)
    strip(k, archLine(arch, 0.34, false), 0.05, -0.03, 0.06, white)
    k.at(-w / 2 + 0.01, 0, -porch.out / 2, -Math.PI / 2, () => {
      const side = opening(0, porch.out - 0.1, g, top - 0.12, 0)
      k.box(0, top - 0.14, 0, porch.out, 0.06, 0.1, white)
      strip(k, archLine(side, 0.34, false), 0.05, -0.03, 0.06, white)
    })
    k.box(0, g - 0.03, -porch.out / 2 + 0.05, w, 0.1, porch.out - 0.1, 'flags:#a9a598')
  })
  // Pointed white posts carry one rail.
  rail.slice(1).forEach((q, i) => {
    const p = rail[i],
      n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.8))
    for (let j = i ? 1 : 0; j <= n; j++) {
      const t = j / n,
        x = p[0] + (q[0] - p[0]) * t,
        z = p[1] + (q[1] - p[1]) * t,
        y = ground([x, z])
      k.box(x, y + railHigh / 2 - 0.05, z, 0.075, railHigh + 0.02, 0.075, white)
      k.cyl(x, y + railHigh + 0.02, z, 0.012, 0.052, 0.1, white, 4, 0, Math.PI / 4)
    }
    k.rod(p[0], ground(p) + railHigh - 0.13, p[1], q[0], ground(q) + railHigh - 0.13, q[1], 0.032, white, 6)
  })
  // Loose planting in the narrow bed, either side of the climber.
  for (let i = 0; i < 9; i++) {
    const p = beforeLoft(13.4 + i * 0.61, 0.84 + 0.14 * Math.sin(i * 2.3))
    leafyShrub(
      k,
      [p[0], ground(p) - 0.03, p[1]],
      0.76,
      0.49 + 0.14 * Math.sin(i * 1.7),
      foliage(i % 3 ? '#688342' : '#94a958'),
      { seed: i, cards: 32, size: 0.24 }
    )
  }
}

function alarm(k: Kit, x: number, y: number) {
  k.box(x, y, 0.045, 0.17, 0.24, 0.09, '#d9a53c')
  k.box(x, y - 0.13, 0.042, 0.16, 0.04, 0.08, '#31475b')
}

// Splash marks in the whitewash beside the drain and below the shuttered
// windows in 8337677. Follow the existing brick UVs and leave the openings clear.
function wornPaint(k: Kit, grade: (x: number) => number, from: number, to: number) {
  if (k.scope !== 'district') return
  const n = Math.ceil((to - from) / 0.26)
  const point = (i: number, high: boolean): Point => {
    const x = from + ((to - from) * i) / n
    const rise = 0.16 + 0.08 * Math.sin(x * 5.5) + 0.065 * Math.sin(x * 2.3)
    return [x, grade(x) + (high ? rise : -0.025), 0.006]
  }
  for (let i = 0; i < n; i++)
    sheet(
      k,
      point(i, false),
      point(i + 1, false),
      point(i + 1, true),
      point(i, true),
      'paintedStock:#e6dec9',
      0.34,
      0.91
    )
}

function shutterCatches(k: Kit, o: Opening) {
  for (const s of [-1, 1]) {
    const x = o.x + s * (o.w / 2 + 0.05)
    for (const y of [o.sill + 0.26, o.head - 0.79]) k.box(x, y, 0.084, 0.08, 0.03, 0.028, iron)
    // Small iron turn-buttons hold the open leaves against the wall.
    k.box(o.x + s * (o.w + 0.045), o.sill + 0.61, 0.036, 0.02, 0.02, 0.072, iron)
    k.box(o.x + s * (o.w + 0.018), o.sill + 0.61, 0.08, 0.11, 0.023, 0.02, iron)
  }
}

function frostlake(k: Kit, site: Feature) {
  const line: [Vec2, Vec2] = [laneAt(lane.loft), laneAt(lane.frostlake)],
    half = (lane.loft - lane.frostlake) / 2,
    apex = frost.ridge + 0.34,
    low = frost.eaves,
    rise = 0.1
  const ground = opening(0.28, 0.86, 0.6, 2.24, 0.12),
    first = opening(0.1, 0.8, 3.3, 4.98, 0.14),
    slit = opening(-1.72, 0.5, 0.78, 2.32, 0.09)
  plainWall(k, site, line, low, painted, [ground, first, slit], (w, grade) => {
    wornPaint(k, grade, -w / 2, w / 2)
    joinery(k, ground, { cols: 3, rows: 4, sash: true, frame: 0.07 })
    joinery(k, first, { cols: 3, rows: 4, sash: true, frame: 0.07 })
    k.box(slit.x, 1.5, -0.085, slit.w, 1.6, 0.012, '#e9e6dc')
    arched(k, ground, rise, painted)
    arched(k, first, rise, painted)
    arched(k, slit, 0.25, painted, true)
    for (const o of [ground, first, slit]) sillOf(k, o, '#e6e2d6', 0.06)
    for (const s of [-1, 1] as const) shutter(k, ground, 0.02, s, '#e3dfd0', false)
    shutterCatches(k, ground)
    gableHead(k, half, low, apex, painted)
    verge(k, half, low, apex, painted, 'metal:#d3d5d2')
    // Iron ends of the floor ties, and an alarm box.
    for (const x of [-1.9, 1.75]) k.cyl(x, 2.95, 0.02, 0.09, 0.09, 0.04, iron, 8, Math.PI / 2)
    alarm(k, -0.75, 4.95)
    bracketLamp(k, -w / 2 + 0.24, 3.95)
    // The valley between the two gables drains here.
    const x = w / 2 - 0.02,
      foot = grade(x)
    pipe(k, x, foot + 0.14, low - 0.1, '#dad8cd')
    k.rod(x, foot + 0.16, 0.08, x, foot + 0.055, 0.15, 0.047, iron, 8)
    for (const h of [0.17, 2.29, 3.38]) k.cyl(x, foot + h, 0.08, 0.055, 0.055, 0.06, white, 8)
    k.box(w / 2 - 0.02, low - 0.02, 0.1, 0.24, 0.22, 0.17, lead)
  })
  const back = 517.7
  // The east wall shows over the Loft and in its porch.
  plainWall(k, site, [[lane.loft, back], laneAt(lane.loft)], low, painted, [], (w) => {
    for (const [y, out] of [
      [low - 0.12, 0.07],
      [low - 0.04, 0.12],
    ])
      k.box(0, y, out / 2, w, 0.08, out, white)
    pipe(k, w / 2 - 2.25, 4, low - 0.1, white)
  })
  plainWall(k, site, [[lane.frostlake, back], [lane.loft, back]], low, painted) // prettier-ignore
  const over = 0.18,
    drop = (over * (frost.ridge - low)) / half,
    from = laneLine(frost.axis) + 0.28,
    to = back + 0.2
  pitched(
    k,
    [
      [lane.loft + over, low - drop, from],
      [lane.loft + over, low - drop, to],
    ],
    [
      [lane.frostlake, pile.eaves, from],
      [lane.frostlake, low - drop, to],
    ],
    [
      [frost.axis, frost.ridge, from],
      [frost.axis, frost.ridge, back - 2.9],
    ],
    redTiles,
    [false, true]
  )
  k.rod(lane.loft + over, low - drop - 0.02, from, lane.loft + over, low - drop - 0.02, to, 0.055, white, 6)
  stack(k, [-336.1, 518.3], [1.25, 0.6], [4.4, 7.85], gault, [[0.55, 'matte:#6f4a3b'], [0.62, 'matte:#c0a07c'], [0.72, 'matte:#7d5546']]) // prettier-ignore
}

/** Tall white sash in painted brick. */
function whiteSash(k: Kit, o: Opening) {
  joinery(k, o, { cols: 3, rows: 4, sash: true })
  sillOf(k, o, '#dcd7c8', 0.1)
}
function gothic(k: Kit, o: Opening, rise: number) {
  gothicSash(k, o, rise)
  arched(k, o, rise, painted, true, '#d5d5c4')
  sillOf(k, o, '#dcd7c8', 0.09)
}

function littleNewnham(k: Kit, site: Feature) {
  // The second gable belongs to the east half of a double pile.
  const line: [Vec2, Vec2] = [laneAt(lane.frostlake), laneAt(lane.piles)],
    half = (lane.frostlake - lane.piles) / 2,
    apex = pile.ridge + 0.34
  const pointed = opening(0.24, 0.95, 0.56, 2.62, 0.17),
    first = opening(0.16, 0.95, 3.32, 5.05, 0.15),
    blocked = opening(-1.12, 0.5, 0.05, 2.1, 0.09),
    small = opening(1.55, 0.42, 1.42, 2.15, 0.1)
  plainWall(k, site, line, pile.eaves, painted, [pointed, first, blocked, small], (w, grade) => {
    wornPaint(k, grade, -w / 2, blocked.x - blocked.w / 2)
    wornPaint(k, grade, blocked.x + blocked.w / 2, w / 2)
    gothic(k, pointed, 0.6)
    for (const s of [-1, 1] as const) shutter(k, pointed, 0.6, s, shutters)
    shutterCatches(k, pointed)
    whiteSash(k, first)
    alarm(k, -1.14, 5.05)
    k.box(blocked.x, 1.05, -0.085, blocked.w, 2.2, 0.012, '#e9e6dc')
    k.box(small.x, 1.785, -0.09, small.w, 0.75, 0.02, '#cfccc0')
    sillOf(k, small, '#e6e2d6', 0.05)
    gableHead(k, half, pile.eaves, apex, painted)
    verge(k, half, pile.eaves, apex, painted, 'metal:#d3d5d2')
    k.cyl(-1.62, 1.25, 0.03, 0.02, 0.02, 2.4, '#bdb9ab', 6)
    k.rod(-1.62, 1.19, 0.03, -1.62, 1.19, 0.18, 0.018, iron, 6)
    k.box(-1.62, 1.23, 0.13, 0.09, 0.027, 0.024, iron)
    pipe(k, w / 2 - 0.03, grade(w / 2 - 0.2), pile.eaves - 0.15, white)
    k.box(w / 2 - 0.03, pile.eaves - 0.08, 0.1, 0.24, 0.22, 0.17, iron)
  })
  // The west half has its long front to the garden and a hipped end to the lane.
  const north: [Vec2, Vec2] = [laneAt(lane.piles), [lane.west, 511]],
    window = opening(0.1, 1, 0.6, 2.62, 0.17)
  plainWall(k, site, north, house.eaves, painted, [window], (w, grade) => {
    gothic(k, window, 0.62)
    for (const s of [-1, 1] as const) shutter(k, window, 0.62, s, shutters)
    for (const x of [-0.42, 0.5]) k.cyl(x, 3.22, 0.02, 0.1, 0.1, 0.04, iron, 8, Math.PI / 2)
    k.box(1.55, 4.75, 0.03, 0.18, 0.26, 0.06, '#e0a02c')
    // Iron guard stone at the gateway.
    k.cyl(w / 2 - 0.12, grade(w / 2) + 0.2, 0.05, 0.05, 0.11, 0.46, iron, 7)
  })
  const west: [Vec2, Vec2] = [
    [lane.west, 511],
    [-346.7, 526],
  ]
  const upper = [-5, -1.65, 1.7, 5.05].map((x) => opening(x, 1.14, 3.34, 5.44, 0.13)),
    lower = [-5, -1.65, 5.05].map((x) => opening(x, 1.14, 0.75, 2.6, 0.13)),
    garden = opening(1.7, 1.3, 0.2, 2.6, 0.13)
  plainWall(k, site, west, house.eaves, painted, [...upper, ...lower, garden], (w, grade) => {
    for (const o of upper) {
      gothic(k, o, 0.62)
      // A plain raised band follows the arch and both sides.
      const ring = archLine(o, 0.62, true, 0.1)
      strip(k, [[ring[0][0], o.sill], ...ring, [ring[12][0], o.sill]], 0.09, 0, 0.03, painted)
    }
    for (const o of lower) whiteSash(k, o)
    joinery(k, garden, { cols: 4, rows: 4, posts: 1 })
    k.box(garden.x, 0.1, 0.12, 1.5, 0.2, 0.34, 'portland:#cbc5b5')
    k.box(-0.6, 3.02, 0.42, w - 2.4, 0.07, 0.86, lead)
    k.box(-0.6, 2.93, 0.4, w - 2.5, 0.12, 0.8, white)
    pipe(k, -3.3, grade(-3.3), house.eaves - 0.1, iron)
  })
  const south: [Vec2, Vec2] = [
      [-346.7, 526],
      [-339.5, 526],
    ],
    rear = [-1.9, 1.35].flatMap((x) => [opening(x, 1.05, 0.7, 2.6, 0.13), opening(x, 1.05, 3.5, 5.2, 0.13)])
  plainWall(k, site, south, house.eaves, painted, rear, () => {
    for (const o of rear) whiteSash(k, o)
    // Half of the rear gable stands on this wall.
    const v = lane.piles + 343.1
    flat(k, [[v, 5.9, 0], [3.6, 5.9, 0], [3.6, pile.ridge - 0.03, 0]], painted, [0, 0, 1], 5.9) // prettier-ignore
  })
  elevation(k, site, [-339.5, 526], [-339.5, 525.1], (w, base) =>
    masonry(k, w, base, pile.ridge - 0.03, painted)
  )
  elevation(k, site, [-339.5, 525.1], [lane.frostlake, 525.1], (w, base) => {
    masonry(k, w, base, pile.eaves, painted)
    flat(k, [[-w / 2, 5.9, 0], [w / 2, 5.9, 0], [-w / 2, pile.ridge - 0.03, 0]], painted, [0, 0, 1], 5.9) // prettier-ignore
  })
  plainWall(k, site, [[lane.frostlake, 525.1], [lane.frostlake, 517.7]], pile.eaves, painted) // prettier-ignore
  pitched(
    k,
    [
      [lane.frostlake + 0.02, pile.eaves, 511.28],
      [lane.frostlake + 0.02, pile.eaves, 525.2],
    ],
    [
      [lane.piles, pile.eaves, 511.28],
      [lane.piles, pile.eaves, 526.1],
    ],
    [
      [pile.axis, pile.ridge, 511.28],
      [pile.axis, pile.ridge, 526.1],
    ],
    welsh
  )
  const over = 0.3,
    y = house.eaves - (over * (house.ridge - house.eaves)) / 2.7
  pitched(
    k,
    [
      [lane.west - over, y, 511 - over],
      [lane.west - over, y, 526 + over],
    ],
    [
      [lane.piles, y, 511 - over],
      [lane.piles, y, 526 + over],
    ],
    [
      [house.axis, house.ridge, 513.7],
      [house.axis, house.ridge, 523.3],
    ],
    welsh,
    [true, true],
    '#c9cac6'
  )
  eaves(k, north, y - 0.03, over)
  eaves(k, [[lane.west, 511 - over], [-346.7, 526 + over]], y - 0.03, over) // prettier-ignore
  eaves(k, [[-346.7, 526], [lane.piles, 526]], y - 0.03, over) // prettier-ignore
  const pots: [number, string][] = [
    [0.52, clay],
    [0.6, 'matte:#7d4a3a'],
  ]
  stack(k, [-342.75, 514.2], [0.85, 0.6], [5.8, 8.35], 'stock:#dcd3b2', pots)
  stack(k, [-344, 521.2], [0.62, 1.1], [6.8, 8.25], 'stock:#dcd3b2', pots)
  k.cyl(-344.1, 7.75, 517.4, 0.055, 0.055, 0.6, iron, 7)
}

/** Garden rooms behind the four houses. Only the laser survey shows them. */
function gardenSide(k: Kit, site: Feature) {
  const west = -338.2,
    east = -328.4,
    wall = 5.7,
    crown = 6.35
  // Back of the Loft.
  const sashes = [-4, -0.6, 2.8].map((x) => opening(x, 1, 0.75, 2.35, 0.1)),
    door = opening(4.6, 0.95, 0.05, 2.15, 0.1)
  plainWall(
    k,
    site,
    [
      [-330, 518.2],
      [-318.7, 518.1],
    ],
    loft.back,
    painted,
    [...sashes, door],
    () => {
      // prettier-ignore
      for (const o of sashes) whiteSash(k, o)
      joinery(k, door, { cols: 2, rows: 4 })
      for (const x of [-3, 1.6]) {
        const o = opening(x, 0.9, 3.05, 3.85, 0)
        k.at(0, 0, 0.02, 0, () => joinery(k, o, { cols: 4, rows: 2, posts: 1, frame: 0.06 }))
      }
    }
  )
  plainWall(k, site, [[-318.7, 518.1], [lane.cottage, 518.55]], loft.back, painted) // prettier-ignore
  // Two-storey block with a low roof and a lower room under a long slope.
  const lit = opening(0, 1.05, 3.5, 5, 0.1),
    foot = opening(0, 1.05, 0.75, 2.4, 0.1)
  plainWall(
    k,
    site,
    [
      [east, 524.5],
      [east, 521],
    ],
    wall,
    painted,
    [lit, foot],
    () => {
      // prettier-ignore
      whiteSash(k, lit)
      whiteSash(k, foot)
    }
  )
  plainWall(k, site, [[east, 521], [lane.frostlake, 521]], wall, painted) // prettier-ignore
  for (const [
    a,
    b,
  ] of [
    [[-329.3, 521], [-329.3, 520.3]],
    [[-329.3, 520.3], [-330, 520.3]],
    [[-330, 520.3], [-330, 518.2]],
  ] as [Vec2, Vec2][]) // prettier-ignore
    plainWall(k, site, [a, b], 4.62, painted)
  flat(
    k,
    ([[lane.frostlake, 517.6], [-330, 517.6], [-330, 520.3], [-329.3, 520.3], [-329.3, 521], [lane.frostlake, 521]] as Vec2[]).map((p) => at(p, 4.6)), // prettier-ignore
    lead,
    [0, 1, 0]
  )
  k.box(-330, 4.62, 519.25, 0.12, 0.1, 2.15, lead)
  const small = [-3.2, 0, 3.2].map((x) => opening(x, 1.1, 4.45, 5.4, 0.1))
  plainWall(
    k,
    site,
    [
      [west, 524.5],
      [east, 524.5],
    ],
    wall,
    painted,
    small,
    () => {
      // prettier-ignore
      for (const o of small) {
      joinery(k, o, { cols: 4, rows: 2, posts: 1, frame: 0.07 })
      sillOf(k, o)
    }
    }
  )
  const line: Vec2 = [lane.frostlake - 0.7, 522.75]
  pitched(
    k,
    [
      [line[0], wall - 0.1, 520.75],
      [east + 0.25, wall - 0.1, 520.75],
    ],
    [
      [line[0], wall - 0.1, 524.75],
      [east + 0.25, wall - 0.1, 524.75],
    ],
    [
      [line[0], crown, line[1]],
      [east - 1.4, crown, line[1]],
    ],
    welsh,
    [false, true]
  )
  eaves(k, [[east, 524.5], [east, 521]], wall - 0.12, 0.25) // prettier-ignore
  eaves(k, [[west, 524.5], [east, 524.5]], wall - 0.12, 0.25) // prettier-ignore
  // The long slope.
  const [high, low] = [4.25, 2.5]
  plainWall(
    k,
    site,
    [
      [west, 527.9],
      [-327.4, 527.6],
    ],
    low,
    painted,
    [-3.4, 0.2, 3.6].map((x) => opening(x, 1.5, 0.2, 2.25, 0.1)),
    () => {
      // prettier-ignore
      for (const x of [-3.4, 0.2, 3.6]) joinery(k, opening(x, 1.5, 0.2, 2.25, 0.1), { cols: 4, rows: 4, posts: 1 })
    }
  )
  for (const [
    p,
    q,
    side,
  ] of [
    [[west, 525], [west, 527.9], -1],
    [[-327.4, 527.6], [-327.5, 524.4], 1],
  ] as [Vec2, Vec2, number][]) // prettier-ignore
    elevation(
      k,
      site,
      p,
      q,
      (w, base) =>
      flat(k, [[-w / 2, base, 0], [w / 2, base, 0], [w / 2, side < 0 ? low : high, 0], [-w / 2, side < 0 ? high : low, 0]], painted, [0, 0, 1]) // prettier-ignore
    )
  plainWall(k, site, [[-327.5, 524.4], [east, 524.4]], high, painted) // prettier-ignore
  flat(k, [[west - 0.1, low - 0.12, 528.1], [-327.3, low - 0.12, 528.1], [-327.3, high + 0.04, 524.4], [west - 0.1, high + 0.04, 524.4]], welsh, [0, 1, 0]) // prettier-ignore
  k.rod(west - 0.1, low - 0.13, 528.1, -327.3, low - 0.13, 528.1, 0.05, iron, 6)
  // Lower wing with its gable to the garden.
  const [l, r, end, eave, top] = [-318.7, -313.05, 524.8, 2.6, 3.95]
  const glazed = opening(0, 1.7, 0.1, 2.2, 0.1),
    side = opening(0.6, 1.1, 0.8, 2.1, 0.1)
  plainWall(
    k,
    site,
    [
      [l, 518.1],
      [l, end],
    ],
    eave,
    painted,
    [side],
    () => {
      // prettier-ignore
      joinery(k, side, { cols: 4, rows: 3, posts: 1 })
      sillOf(k, side)
    }
  )
  plainWall(
    k,
    site,
    [
      [r, end],
      [r, 518.5],
    ],
    eave,
    painted,
    [side],
    () => {
      // prettier-ignore
      joinery(k, side, { cols: 4, rows: 3, posts: 1 })
      sillOf(k, side)
    }
  )
  plainWall(
    k,
    site,
    [
      [l, end],
      [r, end],
    ],
    eave,
    painted,
    [glazed],
    (w) => {
      // prettier-ignore
      joinery(k, glazed, { cols: 4, rows: 4, posts: 1 })
      gableHead(k, w / 2, eave, top - 0.02, painted)
    }
  )
  const drop = 0.1
  pitched(
    k,
    [
      [l - 0.2, eave - drop, 518],
      [l - 0.2, eave - drop, end + 0.12],
    ],
    [
      [r + 0.2, eave - drop, 518],
      [r + 0.2, eave - drop, end + 0.12],
    ],
    [
      [(l + r) / 2, top, 518],
      [(l + r) / 2, top, end + 0.12],
    ],
    welsh
  )
  eaves(k, [[l, 518.1], [l, end]], eave - drop - 0.03, 0.2) // prettier-ignore
  eaves(k, [[r, end], [r, 518.5]], eave - drop - 0.03, 0.2) // prettier-ignore
}

/** A brick wall that follows the ground, seen from both sides, with a coping on edge. */
export function gardenWall(
  k: Kit,
  site: Feature,
  [a, b]: [Vec2, Vec2],
  high: number,
  thick: number,
  { tint = garden, cap = coping, bands = false } = {}
) {
  const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 7)),
    level = foundationLevel(site)
  const on = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
    top = (p: Vec2) => walkHeight(...p) - level + high
  for (let i = 0; i < n; i++) {
    const [p, q] = [on(i / n), on((i + 1) / n)],
      [y, v] = [top(p), top(q)]
    elevation(k, site, p, q, (w, base) => {
      const foot = base - 0.15,
        turn = Math.atan2(v - y, w)
      flat(k, [[-w / 2, foot, 0], [w / 2, foot, 0], [w / 2, v, 0], [-w / 2, y, 0]], tint, [0, 0, 1]) // prettier-ignore
      flat(k, [[-w / 2, foot, -thick], [w / 2, foot, -thick], [w / 2, v, -thick], [-w / 2, y, -thick]], tint, [0, 0, -1]) // prettier-ignore
      for (const [s, h, end] of [
        [-1, y, i === 0],
        [1, v, i === n - 1],
      ] as [number, number, boolean][])
        if (end) flat(k, [[(s * w) / 2, foot, -thick], [(s * w) / 2, foot, 0], [(s * w) / 2, h, 0], [(s * w) / 2, h, -thick]], tint, [s, 0, 0]) // prettier-ignore
      k.box(0, (y + v) / 2 - 0.05, -thick / 2, w, 0.075, thick + 0.08, tint, 0, 0, turn)
      k.box(0, (y + v) / 2 + 0.05, -thick / 2, w, 0.12, thick + 0.02, cap, 0, 0, turn)
      // Pale bands of old pointing.
      if (bands)
        for (const f of [0.28, 0.62])
          k.box(0, foot + (y - foot) * f, 0.001, w, 0.05, 0.012, 'stock:#f3ecd8', 0, 0, turn * f)
    })
  }
}

function boundary(k: Kit, site: Feature) {
  elevation(k, site, ...gateway, (w, base, grade) => {
    const x = gatewayDoor - w / 2,
      g = grade(x),
      foot = base - 0.1,
      [left, right] = [-w / 2, w / 2],
      step = left + 2.45,
      [high, low] = [g + 3.98, g + 3.3]
    const door = opening(x, 1.04, foot, g + 2.86, 0.22)
    const l = door.x - door.w / 2,
      r = door.x + door.w / 2,
      y = g + 3.05
    masonry(k, w, foot, y, painted, [door], '#e9e6dc')
    arched(k, door, 0.52, painted, false, '#e9e6dc')
    flat(k, [[left, y, 0], [right, y, 0], [right, low, 0], [step, high, 0], [left, high, 0]], painted, [0, 0, 1], y) // prettier-ignore
    flat(k, [[left, foot, -wallThick], [l, foot, -wallThick], [l, y, -wallThick], [left, y, -wallThick]], painted, [0, 0, -1]) // prettier-ignore
    flat(k, [[r, foot, -wallThick], [right, foot, -wallThick], [right, y, -wallThick], [r, y, -wallThick]], painted, [0, 0, -1]) // prettier-ignore
    flat(k, [[left, y, -wallThick], [right, y, -wallThick], [right, low, -wallThick], [step, high, -wallThick], [left, high, -wallThick]], painted, [0, 0, -1]) // prettier-ignore
    flat(k, [[l, door.head, -wallThick], [r, door.head, -wallThick], [r, y, -wallThick], [l, y, -wallThick]], painted, [0, 0, -1]) // prettier-ignore
    flat(k, [[right, foot, 0], [right, foot, -wallThick], [right, low, -wallThick], [right, low, 0]], painted, [1, 0, 0]) // prettier-ignore
    // The hood follows the arch, the coping steps down to the garden wall.
    strip(k, archLine(door, 0.52, false, 0.12), 0.07, 0, 0.06, painted)
    for (const s of [-1, 1]) k.box(door.x + s * 0.66, door.head - 0.56, 0.035, 0.18, 0.12, 0.1, painted)
    k.box(
      (left + step) / 2,
      high + 0.05,
      -wallThick / 2,
      step - left + 0.06,
      0.14,
      wallThick + 0.16,
      'portland:#d6d2c6'
    )
    const run = Math.hypot(right - step, high - low)
    k.box((step + right) / 2, (high + low) / 2 + 0.05, -wallThick / 2, run + 0.06, 0.1, wallThick + 0.16, 'portland:#d6d2c6', 0, 0, -Math.atan2(high - low, right - step)) // prettier-ignore
    boards(k, x, g - 0.02, 1.04, 2.9, -0.2, '#d6d3c6', '#b5b2a4')
    k.ball(x + 0.4, g + 1.05, -0.15, 0.03, 0.03, 0.03, iron)
    k.cyl(x + 1.05, grade(x + 1) + 0.2, 0.05, 0.05, 0.11, 0.46, iron, 7)
  })
  gardenWall(k, site, laneWall, 2.8, wallThick, { bands: true })
  // Doorway and dark gates of the yard behind the garden.
  elevation(k, site, ...yardDoor, (w, base, grade) => {
    const g = grade(0),
      foot = base - 0.1,
      top = g + 2.42
    const door = opening(0.3, 0.95, foot, g + 2.05, 0.2)
    masonry(k, w, foot, top, garden, [door], garden)
    arched(k, door, 0.12, garden)
    boards(k, 0.3, g, 0.95, 2.05, -0.19, 'matte:#4a3a2e', 'matte:#30251d')
    for (const s of [-1, 1])
      flat(k, [[(s * w) / 2, foot, 0], [(s * w) / 2, foot, -wallThick], [(s * w) / 2, top, -wallThick], [(s * w) / 2, top, 0]], garden, [s, 0, 0]) // prettier-ignore
    flat(k, [[-w / 2, foot, -wallThick], [w / 2, foot, -wallThick], [w / 2, top, -wallThick], [-w / 2, top, -wallThick]], garden, [0, 0, -1]) // prettier-ignore
    k.box(0, top + 0.05, -wallThick / 2, w + 0.12, 0.12, wallThick + 0.14, 'portland:#cbc4b0')
  })
  for (const [p, q] of yardGates)
    elevation(k, site, p, q, (w, _base, grade) => {
      const g = grade(0)
      boards(k, 0, g + 0.06, w, 1.86, 0, 'matte:#4b463d', 'matte:#332f29', 9)
      for (const y of [0.4, 1.6]) k.box(0, g + y, -0.045, w, 0.12, 0.05, 'matte:#433e36')
    })
}

export function maltingLane(k: Kit, site: Feature) {
  maltingCottage(k, site)
  theLoft(k, site)
  frostlake(k, site)
  littleNewnham(k, site)
  gardenSide(k, site)
  if (k.scope === 'district') boundary(k, site)
}
