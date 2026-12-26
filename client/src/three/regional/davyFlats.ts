import type { Feature, Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { broadTree, type Tree } from './castleEndTrees'
import {
  bay,
  besideLine,
  bicycles,
  bin,
  bins,
  blocks,
  boards,
  cars,
  daffodils,
  deep,
  ivy,
  lamps,
  lane,
  link,
  loop,
  lowWall,
  paths,
  porch,
  rail,
  rails,
  recess,
  screenWall,
  screenWalls,
  timber,
  timbers,
  toMap,
  toPath,
  trees,
  unitOf,
  type Bin,
  type Side,
  type TreeKind,
  type Unit,
} from './davyPlan'
import { dim, shaded, sheet, type Point } from './homeFinish'
import { parkedCar } from './parking'
import { boardFence, hedge, lampColumn, pave } from './placeParts'
import { lightBicycle } from './stEdmundsCycles'
import { coat, facing, frameOn, rake, slope, wall, type Bed, type Plane } from './planBlocks'

// Council flats round the green on Davy Road, 42 homes of about 1955 in cast
// concrete under render. The city plans to replace them. They were still
// standing on 9 April 2026 (https://www.geograph.org.uk/photo/8290803).
//
// Fronts, openings, pink panels and window boxes are measured on
// https://www.geograph.org.uk/photo/6437540 (9 April 2020, east block, close)
// https://www.geograph.org.uk/photo/6448334 (20 April 2020, west block, close)
// https://www.geograph.org.uk/photo/7055549 (29 December 2021, north block)
// https://www.geograph.org.uk/photo/6085283 (11 March 2019, north block)
// https://www.geograph.org.uk/photo/7129695 (27 March 2022, west and north)
// https://www.geograph.org.uk/photo/8087346 (2 July 2025, east gable of the north block)
// https://www.geograph.org.uk/photo/7084449 (31 January 2022, south gable and its boundary)
// all by John Sutton. The council's aerial places the stacks, paths and yards:
// https://cambridge.gov.uk/news/2025/12/16/share-your-views-on-the-redevelopment-of-davy-road
// Eaves, ridge and the flat roofs behind come from the Environment Agency survey
// flown on 11 December 2019. No photograph shows the back. The committee report of
// September 2024 names balconies set into the wall above the rear doors, at the
// stairs. Their size and railings, the other windows behind, the doors of the
// stores and the inner doors of the porches are estimates, and so are the gables
// between the blocks, which repeat the two that are seen.
export const cream = coat('render:#ece2cb')
const pink = '#ab6e79',
  panelled = coat('board:' + pink)
const white = '#eeede8',
  black = '#2a2b2c',
  trunk = '#dedbd0',
  sill = '#d6d2c5',
  concrete = '#b7b2a5',
  brick = coat('brick:#80604f'),
  red = coat('brick:#9a5442').tint,
  cover = 'concrete:#64534a',
  // Terracotta, as the council's aerial shows on all three roofs.
  crest = '#8f6350',
  cap = '#5a463c'
const roll = 'matte:#64534a'
const pitch = 0.61
/** Roof over the face of the wall, and where the wall stops under it. */
export const eaves = 7.72
const over = 0.3
export const ridge = eaves + (pitch * deep) / 2
const front: Plane = [0, pitch, eaves],
  rear: Plane = [0, -pitch, eaves + pitch * deep]
const head = 7.5

/** Window heads on the three floors. */
export const heads = [2.05, 4.67, 7.29]
const both = [-1, 1] as const

type Light = { share: number; fan?: boolean }
type Opening = { x: number; w: number; low: number; top: number; lights: Light[] }
const rooms = [
  'glass:#39454f',
  'glass:#4a545b',
  'glass:#313c49',
  'glass:#6d7472',
  'glass:#424e58',
  'glass:#828680',
]
const roomAt = (n: number) => rooms[Math.abs(Math.round(n)) % rooms.length]

/** White plastic window set back in the render. A fan light has its own frame above a transom. */
function pane(k: Kit, { x, w, low, top, lights }: Opening, seed: number, z = -0.1) {
  const f = 0.06,
    h = top - low,
    y = low + h / 2,
    inner = w - 2 * f,
    total = lights.reduce((n, l) => n + l.share, 0)
  for (const s of both) {
    k.box(x + s * (w / 2 - f / 2), y, z + 0.035, f, h, 0.07, white)
    k.box(x, y + s * (h / 2 - f / 2), z + 0.035, inner, f, 0.07, white)
  }
  let at = x - inner / 2
  lights.forEach(({ share, fan }, i) => {
    const wide = (inner * share) / total,
      mid = at + wide / 2
    sheet(k, at, at + wide, low + f, top - f, z + 0.012, roomAt(seed * 3 + i * 2 + low * 5))
    if (i) k.box(at, y, z + 0.035, 0.065, h - 2 * f, 0.068, white)
    if (fan) {
      const bar = top - f - Math.min(0.36, h * 0.3)
      k.box(mid, bar, z + 0.037, wide - 0.05, 0.075, 0.072, white)
      sheet(k, at + 0.05, at + wide - 0.05, bar + 0.05, top - f - 0.02, z + 0.016, 'glass:#566470')
    }
    at += wide
  })
}
function windowIn(k: Kit, o: Opening, seed: number) {
  pane(k, o, seed)
  k.box(o.x, o.low - 0.025, -0.01, o.w + 0.1, 0.05, 0.24, sill)
}
/** Pink concrete window box. Every few of them hold plants. */
function windowBox(k: Kit, x: number, top: number, w: number, seed: number) {
  const h = 0.36,
    out = 0.31
  // The ends and the front lean in toward the foot.
  const [t, f] = [w / 2, w / 2 - 0.11],
    [low, fore] = [top - h, out - 0.05]
  const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => {
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
  quad([x - f, low, fore], [x + f, low, fore], [x + t, top, out], [x - t, top, out], pink)
  quad([x - f, low, 0], [x - f, low, fore], [x - t, top, out], [x - t, top, 0], pink)
  quad([x + f, low, fore], [x + f, low, 0], [x + t, top, 0], [x + t, top, out], pink)
  quad([x - f, low, 0], [x + f, low, 0], [x + f, low, fore], [x - f, low, fore], dim(pink, 0.8))
  quad([x - t, top, out], [x + t, top, out], [x + t, top, 0], [x - t, top, 0], dim(pink, 1.08))
  k.box(x, top - 0.004, out / 2, w - 0.08, 0.02, out - 0.08, '#4d4038')
  // Joints between the slabs of the front, which follow its slope.
  const n = Math.round(w / 0.3)
  for (let i = 1; i < n; i++) {
    const u = (2 * i) / n - 1
    const [a, b] = [x + u * f, x + u * t]
    quad(
      [a - 0.006, low + 0.01, fore + 0.003],
      [a + 0.006, low + 0.01, fore + 0.003],
      [b + 0.006, top - 0.015, out + 0.003],
      [b - 0.006, top - 0.015, out + 0.003],
      '#925c67'
    )
  }
  if (seed % 4) return
  for (let i = 0; i < 6; i++) {
    const u = x + (i / 5 - 0.5) * (w - 0.35)
    k.box(
      u,
      top + 0.06,
      out / 2,
      0.24,
      0.14 + 0.04 * ((i * 3 + seed) % 3),
      0.17,
      i % 2 ? 'foliage:#5f7b3c' : 'foliage:#728a48',
      0.2,
      i,
      0.25
    )
  }
}
const vent = (k: Kit, x: number, y: number, tint = '#8b4a40') => k.box(x, y, 0.006, 0.21, 0.13, 0.024, tint)

const pipe = (k: Kit, x: number, top: number, foot = 0) => {
  k.cyl(x, (top - 0.35 + foot) / 2, 0.075, 0.038, 0.038, top - 0.35 - foot, black, 7)
  k.rod(x, top - 0.36, 0.075, x, top - 0.08, over, 0.038, black, 7)
  for (let y = foot + 0.9; y < top - 0.5; y += 1.35) k.box(x, y, 0.045, 0.11, 0.05, 0.09, black)
}

// Rooms of one flat, by the distance from the outer end of the wall or from the
// party line between two stairs. `turn` is the side where the stair lies.
const living = { at: 5.8, w: 1.88, h: 1.14 },
  small = { at: 8.32, w: 0.93, h: 0.88 },
  outer = { at: 1.85, w: 1, h: 0.9 },
  party = { at: 1.36, w: 1.12, h: 1.12 }
const gable = { at: 1.92, w: 1.12, h: 0.92 }
function rooms3(x: (d: number) => number, turn: 1 | -1, end: boolean) {
  const across = (lights: Light[]) => (turn > 0 ? lights : lights.slice().reverse())
  return heads.flatMap((top, floor) => {
    const hole = ({ at, w, h }: typeof living, lights: Light[]): Opening => ({
      x: x(at),
      w,
      low: top - h,
      top,
      lights: across(lights),
    })
    const plain = { share: 1 },
      fan = { share: 1, fan: true }
    return [
      { ...hole(living, [{ share: 0.85 }, { share: 1.1, fan: true }, { share: 0.85 }]), room: 'living', floor },
      { ...hole(small, [fan, plain]), room: 'small', floor },
      end
        ? { ...hole(outer, [plain, fan]), room: 'outer', floor }
        : { ...hole(party, [plain, fan]), room: 'party', floor },
    ]
  })
}

/** One flat's width of the front, on three floors. */
function flatFront(bed: Bed, unit: Unit, half: 0 | 1) {
  const { k } = bed,
    { from, to, stair, ends } = unit
  const [p, q] = half ? [stair + recess, to] : [from, stair - recess]
  const w = q - p,
    turn = half ? -1 : 1
  const x = (d: number) => (half ? w - d : d)
  const openings = rooms3(x, turn, ends[half])
  const seed = Math.round(p * 7)
  wall(bed, [p, 0], [q, 0], {
    brick: cream,
    under: head,
    openings: openings.map((o) => ({ ...o, deep: 0.1 })),
    phase: p,
    detail() {
      openings.forEach((o, i) => {
        const { room, floor } = o
        windowIn(k, o, seed + i)
        if (room === 'living' && floor !== 1) windowBox(k, o.x, o.low - 0.09, 2.36, seed + i)
        if (room === 'party' && floor === 1) windowBox(k, o.x, o.low - 0.09, 1.64, seed + i)
        if (room === 'living' && floor < 2) vent(k, o.x + turn * 1.32, o.top - 0.07)
        if (room === 'party') vent(k, o.x - turn * 0.82, o.top - 0.07, floor ? '#c3a99a' : undefined)
      })
      pipe(k, x(3.5), 7.55)
      // Cover strip over the pipes of the kitchens, with two branches to the downpipe.
      k.box(x(4.42), head / 2, 0.02, 0.075, head, 0.05, trunk)
      for (const y of [2.62, 5.24]) k.box(x(3.97), y, 0.03, 0.86, 0.045, 0.05, trunk)
      k.box(x(4.02), 0.85, 0.03, 0.36, 0.5, 0.05, '#e4e1d6')
    },
  })
}

/** Pink boarding with the landing windows, set back between the flats, over the open porch. */
function stairFront(bed: Bed, unit: Unit) {
  const { k } = bed,
    { stair, side } = unit
  const [l, r] = [stair - recess, stair + recess],
    back = 0.55,
    low = 2.3,
    glazed = 6.93
  const step =
    k.scope === 'building' ? 0 : Math.max(0, walkHeight(...toMap(side, stair, -0.3)) - bed.level) + 0.02
  const inside = shaded(cream, 0.86)
  wall(bed, [l, 0], [l, back], { brick: cream, under: head })
  wall(bed, [r, back], [r, 0], { brick: cream, under: head })
  wall(bed, [l, back], [l, porch], { brick: inside, under: low, foot: -0.1 })
  wall(bed, [r, porch], [r, back], { brick: inside, under: low, foot: -0.1 })
  const landing = [
    [2.74, 3.98],
    [4.94, 6.18],
  ].map(
    ([a, b]): Opening => ({ x: recess + 0.02, w: 0.9, low: a, top: b, lights: [{ share: 1 }, { share: 1 }] })
  )
  wall(bed, [l, back], [r, back], {
    brick: panelled,
    under: glazed,
    foot: low,
    openings: landing.map((o) => ({ ...o, deep: 0.07 })),
    detail(w) {
      for (let y = low + 0.42; y < glazed - 0.1; y += 0.44)
        for (const [a, b] of landing.some((o) => y > o.low - 0.05 && y < o.top + 0.05)
          ? [
              [0, recess - 0.45],
              [recess + 0.49, w],
            ]
          : [[0, w]])
          sheet(k, a, b, y - 0.007, y + 0.007, 0.003, '#8c5763')
      landing.forEach((o, i) => {
        pane(k, o, i + Math.round(stair), -0.07)
        k.box(o.x, o.low + 0.36, -0.035, o.w - 0.12, 0.06, 0.066, white)
        k.box(o.x, o.low - 0.03, 0.01, o.w + 0.1, 0.05, 0.14, '#9d646f')
      })
      // Glazed strip under the eaves over a pink rail.
      k.box(w / 2, glazed + 0.03, 0.02, w, 0.09, 0.14, '#a26973')
      pane(
        k,
        { x: w / 2, w, low: glazed + 0.07, top: head, lights: [{ share: 1 }, { share: 1 }, { share: 1 }] },
        4,
        -0.02
      )
    },
  })
  // Porch: a level floor, a ceiling and the inner door with a side light.
  k.box(stair, step - 0.12, -porch / 2 + 0.05, 2 * recess, 0.24, porch + 0.1, '#8f5a4c')
  k.box(stair, low + 0.04, -(back + porch) / 2 - 0.02, 2 * recess, 0.08, porch - back, '#d9d6cc')
  // The hood runs back to the boarding, and the eaves are closed over the recess.
  k.box(stair, 2.39, -back / 2 + 0.01, 2 * recess, 0.1, back, '#a39d8f')
  k.box(stair, head + 0.025, -back / 2, 2 * recess, 0.05, back + 0.08, '#cbc7ba')
  facing(bed, [l, porch], [r, porch], (w) => {
    sheet(k, 0, w, -0.1, low, 0, dim('#efece3', 0.8))
    const x = w / 2 + 0.28,
      high = 2.06
    k.box(x, step + high / 2, 0.02, 1.26, high, 0.04, white)
    sheet(k, x - 0.55, x - 0.24, step + 0.12, step + high - 0.09, 0.043, 'glass:#4f5c66')
    k.box(x + 0.2, step + high / 2 - 0.02, 0.035, 0.76, high - 0.1, 0.045, '#d9d9d3')
    sheet(k, x - 0.05, x + 0.45, step + 0.98, step + high - 0.2, 0.06, 'glass:#5a6873')
    sheet(k, x - 0.05, x + 0.45, step + 0.18, step + 0.84, 0.06, 'glass:#46525c')
    k.box(x - 0.11, step + 1, 0.075, 0.035, 0.2, 0.04, 'metal:#aeb0ae')
    // Entry panel and an empty notice board.
    k.box(x - 0.82, step + 1.42, 0.012, 0.16, 0.28, 0.03, 'metal:#8d9292')
    k.box(0.2, step + 1.5, 0.012, 0.28, 0.38, 0.03, '#4b4a46')
  })
  k.box(stair, low - 0.03, -1.1, 0.24, 0.07, 0.24, '#efeee6')
  canopy(k, stair, 2.44)
}
/** Thin concrete hood, thicker in the middle and rounded along its front. */
function canopy(k: Kit, x: number, top: number) {
  const n = 10,
    half = 1.4
  const at = (i: number) => {
    const t = (2 * i) / n - 1,
      bow = 1 - t * t
    return { x: x + t * half, z: 0.52 + 0.4 * Math.sqrt(bow), low: top - 0.05 - 0.09 * bow }
  }
  const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => {
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
  for (let i = 0; i < n; i++) {
    const [p, q] = [at(i), at(i + 1)]
    quad([p.x, top, p.z], [q.x, top, q.z], [q.x, top, -0.02], [p.x, top, -0.02], '#8d877a')
    quad([p.x, p.low, p.z], [q.x, q.low, q.z], [q.x, top, q.z], [p.x, top, p.z], '#a39d8f')
    quad([p.x, p.low, -0.02], [q.x, q.low, -0.02], [q.x, q.low, q.z], [p.x, p.low, p.z], '#b3ad9f')
  }
  for (const [i, s] of [
    [0, -1],
    [n, 1],
  ]) {
    const p = at(i)
    const ring: Point[] = [
      [p.x, p.low, -0.02],
      [p.x, p.low, p.z],
      [p.x, top, p.z],
      [p.x, top, -0.02],
    ]
    if (s > 0) ring.reverse()
    quad(ring[0], ring[1], ring[2], ring[3], '#a39d8f')
  }
}

/** Balcony of the stair on both upper floors, set into the back above the rear door. */
const balcony = { w: 1.8, deep: 1.05, floors: [2.7, 5.32], high: 2.08 }
function balconies(k: Kit, x: number) {
  const { w, deep: back, floors, high } = balcony
  for (const low of floors) {
    k.box(x, low - 0.03, -back / 2 - 0.02, w, 0.08, back, '#a39d8f')
    k.box(x, low - 0.02, 0.02, w + 0.12, 0.14, 0.1, '#b9b4a6')
    sheet(k, x - w / 2, x + w / 2, low, low + high, -back, dim('#efece3', 0.72))
    // Door to the landing, with a light beside it.
    k.box(x + 0.3, low + 1, -back + 0.03, 0.96, 2, 0.05, white)
    k.box(x + 0.3, low + 0.98, -back + 0.06, 0.8, 1.9, 0.03, '#8d5f66')
    sheet(k, x + 0.05, x + 0.55, low + 1.05, low + 1.75, -back + 0.08, 'glass:#4b5760')
    k.box(x - 0.52, low + 1.35, -back + 0.03, 0.5, 1.1, 0.05, white)
    sheet(k, x - 0.72, x - 0.32, low + 0.86, low + 1.84, -back + 0.06, 'glass:#46525c')
    for (const y of [0.12, 1.1]) k.box(x, low + y, -0.05, w, 0.04, 0.045, black)
    const n = 17
    for (let i = 1; i < n; i++) k.box(x + (i / n - 0.5) * w, low + 0.61, -0.05, 0.016, 0.98, 0.016, black)
  }
}

/** The back: kitchen, bathroom and second bedroom of each flat. */
function backWall(bed: Bed, unit: Unit) {
  const { k } = bed,
    { from, to, stair } = unit
  const w = to - from
  const openings = both.flatMap((s) =>
    heads.flatMap((top): Opening[] => {
      // The wall runs the other way, so the left flat stands on the right.
      const x = (d: number) => (s < 0 ? w - d : d)
      const lights = s < 0 ? [{ share: 1, fan: true }, { share: 1 }] : [{ share: 1 }, { share: 1, fan: true }]
      return [
        { x: x(1.95), w: 1.12, low: top - 1.12, top, lights },
        { x: x(5.7), w: 1.12, low: top - 0.95, top, lights },
        { x: x(8.5), w: 0.6, low: top - 0.88, top, lights: [{ share: 1, fan: true }] },
      ]
    })
  )
  wall(bed, [to, deep], [from, deep], {
    brick: cream,
    under: head,
    openings: [
      ...openings.map((o) => ({ ...o, deep: 0.1 })),
      ...balcony.floors.map((low) => ({
        x: w / 2,
        w: balcony.w,
        low,
        top: low + balcony.high,
        deep: balcony.deep,
      })),
    ],
    phase: -to,
    detail() {
      openings.forEach((o, i) => windowIn(k, o, i * 5 + Math.round(stair)))
      balconies(k, w / 2)
      for (const d of [3.5, w - 3.5]) pipe(k, d, 7.55)
      for (const s of both) {
        // Soil pipe beside each bathroom.
        k.cyl(w / 2 + s * 1.95, 3.85, 0.08, 0.055, 0.055, 7.3, '#c9c6bb', 8)
      }
    },
  })
}

/** Gable with one column of windows near the front, a pink box under the middle one. */
function gableWall(bed: Bed, u: number, side: -1 | 1) {
  const { k } = bed
  const x = side > 0 ? gable.at : deep - gable.at
  const fan = { share: 1, fan: true },
    plain = { share: 1 }
  const openings = heads.map(
    (top): Opening => ({
      x,
      w: gable.w,
      low: top - gable.h,
      top,
      lights: side > 0 ? [fan, plain] : [plain, fan],
    })
  )
  const [p, q]: Vec2[] =
    side > 0
      ? [
          [u, 0],
          [u, deep],
        ]
      : [
          [u, deep],
          [u, 0],
        ]
  wall(bed, p, q, {
    brick: cream,
    under: [front, rear],
    openings: openings.map((o) => ({ ...o, deep: 0.1 })),
    detail() {
      openings.forEach((o, i) => {
        windowIn(k, o, i * 3 + Math.round(u))
        if (i === 1) windowBox(k, o.x, o.low - 0.09, 1.66, 1)
        else vent(k, o.x + side * 0.8, o.top - 0.06)
      })
    },
  })
}

function roof(bed: Bed, unit: Unit) {
  const { k } = bed,
    { from, to, ends } = unit
  const mid = deep / 2
  const [l, r] = [from - (ends[0] ? 0.1 : 0), to + (ends[1] ? 0.1 : 0)]
  slope(
    bed,
    [
      [l, -over],
      [r, -over],
      [r, mid],
      [l, mid],
    ],
    front,
    cover
  )
  slope(
    bed,
    [
      [l, mid],
      [r, mid],
      [r, deep + over],
      [l, deep + over],
    ],
    rear,
    cover
  )
  // Rolls of the interlocking tiles, seen on 20 April 2020.
  const n = Math.round((r - l) / 0.2)
  for (let i = 0; i <= n; i++) {
    const u = l + 0.04 + (i * (r - l - 0.08)) / n
    for (const s of both)
      k.rod(u, eaves - pitch * over, -mid - s * (mid + over), u, ridge, -mid, 0.018, roll, 4)
  }
  k.rod(l, ridge + 0.02, -mid, r, ridge + 0.02, -mid, 0.11, crest, 8)
  const low = eaves - pitch * over
  for (const back of [false, true]) {
    const [p, q]: Vec2[] = back
      ? [
          [r, deep],
          [l, deep],
        ]
      : [
          [l, 0],
          [r, 0],
        ]
    facing(bed, p, q, (w) => {
      // Closed eaves, a dark board and a black gutter.
      k.box(w / 2, head + 0.025, over / 2 - 0.03, w, 0.05, over + 0.06, '#cbc7ba')
      k.box(w / 2, low - 0.035, over - 0.02, w, 0.15, 0.035, '#3a332f')
      k.box(w / 2, (head + eaves) / 2 + 0.02, -0.02, w, eaves - head, 0.03, '#5c5048')
      k.rod(0, low - 0.03, over + 0.05, w, low - 0.03, over + 0.05, 0.062, black, 8)
    })
  }
  const verge = (u: number, side: -1 | 1) => {
    const [p, q]: Vec2[] =
      side > 0
        ? [
            [u, -over],
            [u, deep + over],
          ]
        : [
            [u, deep + over],
            [u, -over],
          ]
    facing(bed, p, q, (w) => {
      const y = low - 0.02
      const top = ridge - 0.02
      for (const [a, b] of [
        [
          [0, y],
          [w / 2, top],
        ],
        [
          [w / 2, top],
          [w, y],
        ],
      ] as [Vec2, Vec2][]) {
        rake(k, a, b, 0.09, -0.02, 0.085, '#ddd8ca')
        rake(k, [a[0], a[1] + 0.05], [b[0], b[1] + 0.05], 0.055, -0.02, 0.115, cap)
      }
    })
  }
  if (ends[0]) verge(from, -1)
  if (ends[1]) verge(to, 1)
  // The stacks stand on the front slope, over the wall between the living room and the bedrooms.
  for (const [i, u] of [from + 4.4, to - 4.4].entries()) {
    const v = 2.62,
      top = 10.86,
      foot = eaves + pitch * 1.9
    k.box(u, (top + foot) / 2, -v, 0.52, top - foot, 1.2, red)
    k.box(u, top + 0.035, -v, 0.62, 0.07, 1.3, '#8d877b')
    k.box(u, eaves + pitch * v + 0.035, -v, 0.72, 0.03, 1.66, 'metal:#7f868b', Math.atan(pitch))
    for (const s of both) {
      const pot = i ? '#9a5b45' : 'metal:#a5a6a3'
      k.cyl(u, top + 0.17, -v + s * 0.3, 0.075, 0.09, 0.22, pot, 10)
      k.cyl(u, top + 0.3, -v + s * 0.3, 0.1, 0.1, 0.03, pot, 10)
    }
    const w = u + (i ? 2.3 : -2.3)
    k.cyl(w, eaves + pitch * 3.1 + 0.27, -3.1, 0.055, 0.055, 0.6, black, 8)
    k.cyl(w, eaves + pitch * 3.1 + 0.58, -3.1, 0.08, 0.06, 0.05, black, 8)
  }
}

/** Flat-roofed brick stores with their covered link to the stair. */
function rearStores(bed: Bed, { stair, stores }: Unit) {
  const { k } = bed,
    { from, to, near, far } = stores
  const top = 2.36
  const door = (x: number, w = 0.86) => ({ x, w, low: 0.02, top: 2.02, deep: 0.08 })
  const leaf = (x: number, i: number, w = 0.86) => {
    k.box(x, 1.02, -0.06, w, 2, 0.04, ['#54707f', '#5d6b52', '#6c4a42'][i % 3])
    for (const s of [-1, 0, 1])
      sheet(k, x + s * 0.22 - 0.005, x + s * 0.22 + 0.005, 0.08, 1.98, -0.038, '#39454b')
    k.box(x + w * 0.36, 1, -0.03, 0.03, 0.14, 0.03, 'metal:#9c9f9d')
    k.box(x, 2.06, 0.005, w + 0.24, 0.12, 0.03, concrete)
  }
  const side = (p: Vec2, q: Vec2, doors: number[]) =>
    wall(bed, p, q, {
      brick,
      under: top,
      openings: doors.map((x) => door(x)),
      phase: p[0] + p[1],
      detail: () => doors.forEach((x, i) => leaf(x, i)),
    })
  const wide = to - from,
    long = far - near
  side([to, far], [from, far], [wide * 0.2, wide * 0.5, wide * 0.8])
  side([to, near], [to, far], [long * 0.3, long * 0.7])
  side([from, far], [from, near], [long * 0.3, long * 0.7])
  const [l, r] = [stair - link, stair + link]
  if (l > from + 0.02) side([from, near], [l, near], [])
  if (r < to - 0.02) side([r, near], [to, near], [])
  side([l, near], [l, deep], [])
  side([r, deep], [r, near], [0.85])
  for (const [u0, u1, v0, v1, y] of [
    [from, to, near, far, top],
    [l, r, deep, near - 0.1, top - 0.01],
  ]) {
    const [cx, cz] = [(u0 + u1) / 2, -(v0 + v1) / 2]
    k.box(cx, y + 0.07, cz, u1 - u0 + 0.24, 0.16, v1 - v0 + 0.24, '#d3d2cb')
    k.box(cx, y + 0.155, cz, u1 - u0 + 0.16, 0.03, v1 - v0 + 0.16, 'matte:#66737b')
  }
}

function wheeledBin(k: Kit, { at, yaw, kind }: Bin) {
  const body = { blue: '#1f3f86', green: '#2c5c3b', black: '#2b2d2f' }[kind],
    lid = kind === 'black' ? '#3a3c3e' : dim(body, 1.12)
  rigid(k, walkHeight(...at), () =>
    k.at(at[0], 0, at[1], yaw, () => {
      // Local +Z is the side of the lid's lip.
      k.cyl(0, 0.52, 0, 0.4, 0.33, 0.9, body, 4, 0, Math.PI / 4)
      k.box(0, 0.95, 0, bin.wide - 0.02, 0.07, bin.long - 0.1, body)
      k.box(0, 1.02, 0.02, bin.wide, 0.07, bin.long, lid, 0.05)
      k.box(0, 0.98, -bin.long / 2 - 0.02, 0.46, 0.045, 0.05, dim(body, 0.8))
      for (const s of both) k.cyl(s * 0.25, 0.1, -0.25, 0.1, 0.1, 0.05, '#1c1d1f', 10, 0, 0, Math.PI / 2)
    })
  )
}

const barks: Record<TreeKind, string> = {
  beech: '#77766a',
  copper: '#66605a',
  chestnut: '#5d5245',
  lime: '#5b5146',
  small: '#5a4d43',
}
const leaves: Record<TreeKind, string[]> = {
  beech: ['#8fa65c', '#7d9850', '#a2b56a', '#6d8947'],
  // The scanned leaf is green, so a purple crown needs a mauve tint.
  copper: ['#84436f', '#74395f', '#8e4c6c', '#663452'],
  chestnut: ['#7f9c52', '#6c8a46', '#91aa62', '#5f7c40'],
  lime: ['#a3bb6c', '#8dab5c', '#b4c87e', '#7c9a52'],
  small: ['#a9ba7c', '#93a868', '#bcc98e', '#83985c'],
}
function plant(k: Kit, { at, h, r, kind }: (typeof trees)[number]) {
  const large = h > 11
  const tree: Tree = {
    at,
    h,
    r,
    clear: large ? 2.7 : h * 0.24,
    girth: h / 34,
    tints: leaves[kind],
    bark: barks[kind],
    limbs: Math.round(9 + h * 0.75),
    sprays: Math.round(34 + r * 5),
    size: 0.5 + h * 0.042,
    tight: 0.95,
    stems: kind === 'chestnut' ? 3 : large ? 2 : 1,
  }
  broadTree(k, tree)
}

/** Grey tube through short posts. */
function tubeRail(k: Kit, posts: Vec2[]) {
  const foot = posts.map((p) => walkHeight(...p))
  rigid(k, 0, () =>
    posts.forEach(([x, z], i) => {
      const y = foot[i]
      k.box(x, y + 0.16, z, 0.075, 0.62, 0.075, 'matte:#7d6f5c')
      if (!i) return
      const [u, w] = posts[i - 1]
      k.rod(u, foot[i - 1] + rail.high - 0.05, w, x, y + rail.high - 0.05, z, 0.027, 'metal:#a9afb2', 8)
    })
  )
}
/** Squared rail let into the heads of stout posts. */
function timberRail(k: Kit, posts: Vec2[]) {
  const foot = posts.map((p) => walkHeight(...p))
  rigid(k, 0, () =>
    posts.forEach(([x, z], i) => {
      const next = posts[i + 1] ?? posts[i - 1],
        yaw = Math.atan2(z - next[1], next[0] - x)
      k.at(x, foot[i], z, yaw, () => k.box(0, 0.12, 0, 0.13, 0.66, 0.13, 'matte:#655c4e'))
      if (!posts[i + 1]) return
      const long = Math.hypot(next[0] - x, next[1] - z),
        rise = foot[i + 1] - foot[i]
      k.at((x + next[0]) / 2, (foot[i] + foot[i + 1]) / 2 + timber.high - 0.05, (z + next[1]) / 2, yaw, () =>
        k.box(0, 0, 0, Math.hypot(long, rise) + 0.06, 0.1, 0.1, 'matte:#70665a', 0, 0, Math.atan2(rise, long))
      )
    })
  )
}
/** Brown brick wall with a coping. The holes show the dark side of the bricks behind them. */
function gapWall(k: Kit, [a, b]: [Vec2, Vec2], pierced: boolean) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const level = Math.min(walkHeight(...a), walkHeight(...b)),
    { high, thick } = screenWall
  rigid(k, level, () =>
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      k.box(0, (high - 0.2) / 2, 0, w, high + 0.2, thick, coat('brick:#69483c').tint)
      k.box(0, high + 0.03, 0, w, 0.06, thick + 0.05, '#8b8376')
      if (!pierced) return
      const n = Math.floor((w - 0.6) / 0.42)
      for (const face of both)
        k.at(0, 0, 0, face > 0 ? 0 : Math.PI, () => {
          for (let i = 0; i < 2 * n; i++) {
            const x = -w / 2 + 0.4 + i * 0.21,
              y = i % 2 ? high - 0.2 : high - 0.42
            sheet(k, x - 0.05, x + 0.05, y - 0.075, y + 0.075, thick / 2 + 0.003, '#2f2623')
          }
        })
    })
  )
}

const tar = 'asphalt:#a5a39f',
  kerbstone = '#7d786c'
/** Kerb stones along a line, with their tops a little over the ground. */
function kerb(k: Kit, line: Vec2[], high = 0.045) {
  terrain(k, () => {
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
        n = Math.max(1, Math.round(long / 1.8))
      k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        for (let j = 0; j < n; j++)
          k.box(((j + 0.5) * long) / n, high / 2 - 0.06, 0, long / n - 0.012, high + 0.12, 0.125, kerbstone)
      })
    }
  })
}

/** Path, red step and bins of one stair. */
function approach(k: Kit, unit: Unit) {
  const { side, stair } = unit,
    n = paths.findIndex((p) => p.id === unit.id),
    { reach, half } = paths[n]
  const strip = (w: number, v0: number, v1: number, y: number, tint: string) =>
    pave(
      k,
      [
        toMap(side, stair - w, v0),
        toMap(side, stair + w, v0),
        toMap(side, stair + w, v1),
        toMap(side, stair - w, v1),
      ],
      y,
      tint
    )
  strip(half, -1.3, -reach - 0.05, 0.022, 'pavement:#c9bfa9')
  strip(1.45, 0.05, -1.35, 0.026, 'pavement:#b0634f')
  // The bins stand on slabs beside the path.
  for (const s of both) {
    const [a, b] = [stair + s * half, stair + s * (half + 1.05)]
    pave(
      k,
      [
        toMap(side, a, -(reach - 5.2)),
        toMap(side, b, -(reach - 5.2)),
        toMap(side, b, -(reach - 1.25)),
        toMap(side, a, -(reach - 1.25)),
      ],
      0.018,
      'pavement:#aba596'
    )
  }
  const before = paths.slice(0, n).reduce((sum, _, i) => sum + binsAt(i).length, 0)
  for (const b of bins.slice(before, before + binsAt(n).length)) wheeledBin(k, b)
}
/** Bins of the nth path. Each lies within its own block's width. */
function binsAt(n: number) {
  const { side, stair, reach } = paths[n]
  return bins.filter(({ at }) => {
    const [x, z] = toMap(side, stair, -reach + 3)
    return Math.hypot(at[0] - x, at[1] - z) < 4
  })
}

/** Yard of tarmac behind each block, from the council's aerial. */
const yards: Record<Side, [from: number, to: number, near: number, far: number]> = {
  west: [19, 48, 16.8, 20.6],
  north: [8, 59, 17.2, 21.8],
  east: [3, 36, 17.4, 21.4],
}

/** Service road, its parking strip, kerbs, rails, lamps and trees. */
function green(k: Kit) {
  const inner = besideLine(loop, -lane),
    // The bays overlap the lane, so that no grass shows between them.
    seam = besideLine(loop, 0.15 - lane),
    out = besideLine(loop, -lane - bay)
  const cut = (line: Vec2[], i: number, t: number): Vec2 => [
    line[i][0] + (line[i + 1][0] - line[i][0]) * t,
    line[i][1] + (line[i + 1][1] - line[i][1]) * t,
  ]
  // From the first bend to a point short of the eastern one.
  const from = 2,
    to = 5
  for (let i = from; i <= to; i++) {
    const [s, e] = [0, i === to ? 0.9 : 1]
    pave(k, [cut(seam, i, s), cut(seam, i, e), cut(out, i, e), cut(out, i, s)], 0.014, tar)
  }
  const strip = [...out.slice(from, to + 1), cut(out, to, 0.9)]
  kerb(k, [cut(inner, from, 0), ...strip, cut(inner, to, 0.9)])
  kerb(k, [cut(inner, 0, 0.45), ...inner.slice(1, from + 1)])
  kerb(k, [cut(inner, to, 0.9), ...inner.slice(to + 1, -1), cut(inner, inner.length - 2, 0.84)])
  const outer = besideLine(loop, lane)
  kerb(k, [cut(outer, 0, 0.45), ...outer.slice(1, -1), cut(outer, outer.length - 2, 0.84)])
  for (const line of rails) tubeRail(k, line)
  for (const line of timbers) timberRail(k, line)
  for (const { at, yaw } of lamps) lampColumn(k, at[0], at[1], yaw, 6.2)
  for (const car of cars) parkedCar(k, car)
  bulbs(k)
  daffodilBed(k)
  for (const tree of trees) if (tree.at[0] > 1856 && tree.at[0] < 1900) plant(k, tree)
}
/** Daffodils and tulips between the kerb and the rail, densest in front of the east block. */
function bulbs(k: Kit) {
  const line = besideLine(loop, lane + 0.45)
  const tulips = ['#b8302c', '#c9597d', '#e3b83a', '#7b3a78', '#e8dfc8', '#c33a2d']
  rigid(k, 0, () => {
    let n = 0
    for (let i = 1; i < line.length - 1; i++) {
      const [a, b] = [line[i], line[i + 1]]
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
        east = i > 4
      for (let s = 0.3; s < long && (i < 8 || s < 14); s += east ? 0.4 : 0.6)
        for (const row of east ? both : [0]) {
          n++
          const off = row * 0.2 + 0.13 * Math.sin(n * 2.4)
          const x = a[0] + ((b[0] - a[0]) * s) / long + ((b[1] - a[1]) * off) / long,
            z = a[1] + ((b[1] - a[1]) * s) / long - ((b[0] - a[0]) * off) / long
          // Clear of the paths and the bins beside them.
          if (toPath([x, z]) < 2) continue
          const y = walkHeight(x, z) - 0.02
          if (n % 3) daffodil(k, x, y, z, n, n % 2 ? 0 : 1)
          else tulip(k, x, y, z, n, tulips[(n / 3) % tulips.length])
        }
    }
  })
}
/** Broad leaves round one flower. */
function tulip(k: Kit, x: number, y: number, z: number, n: number, tint: string) {
  for (let j = 0; j < 5; j++) {
    const t = j * 1.3 + n,
      lean = 0.09 + 0.05 * (j % 3),
      h = 0.22 + 0.04 * ((n + j) % 4)
    const [c, d] = [Math.cos(t), Math.sin(t)]
    k.tri(
      [x + c * 0.03 - d * 0.032, y, z + d * 0.03 + c * 0.032],
      [x + c * 0.03 + d * 0.032, y, z + d * 0.03 - c * 0.032],
      [x + c * lean, y + h, z + d * lean],
      j % 2 ? '#66885c' : '#759765'
    )
  }
  k.tri([x - 0.007, y, z], [x + 0.007, y, z], [x + 0.02, y + 0.36, z], '#7a9a62')
  k.cyl(x + 0.02, y + 0.38, z, 0.03, 0.024, 0.075, tint, 5)
}

const scatter = (n: number) => {
  const v = Math.sin(n * 12.9898) * 43758.5453
  return v - Math.floor(v)
}
/** The bed on the green, in clumps of two or three flowers. */
function daffodilBed(k: Kit) {
  const step = 0.4
  rigid(k, 0, () => {
    let n = 0
    for (let i = 1; i < daffodils.length; i++) {
      const [p, q] = [daffodils[i - 1], daffodils[i]]
      const [dx, dz] = [q.at[0] - p.at[0], q.at[1] - p.at[1]]
      const long = Math.hypot(dx, dz)
      for (let s = 0; s < long; s += step) {
        const half = p.half + ((q.half - p.half) * s) / long
        for (let t = -half; t <= half; t += step) {
          n++
          // Shift each clump off the grid by up to 0.25 m.
          const [a, b] = [s + 0.5 * (scatter(n) - 0.5), t + 0.5 * (scatter(n + 0.5) - 0.5)]
          const x = p.at[0] + (dx * a - dz * b) / long,
            z = p.at[1] + (dz * a + dx * b) / long
          daffodil(k, x, walkHeight(x, z) - 0.02, z, n)
        }
      }
    }
  })
}
function daffodil(k: Kit, x: number, y: number, z: number, n: number, flowers = 2 + (n % 2)) {
  for (let j = 0; j < 6; j++) {
    const t = j * 1.05 + n * 2.4,
      lean = 0.07 + 0.06 * ((j + n) % 3),
      h = 0.27 + 0.04 * ((n + j) % 4)
    const [c, d] = [Math.cos(t), Math.sin(t)]
    k.tri(
      [x + c * 0.05 - d * 0.02, y, z + d * 0.05 + c * 0.02],
      [x + c * 0.05 + d * 0.02, y, z + d * 0.05 - c * 0.02],
      [x + c * lean, y + h, z + d * lean],
      j % 2 ? '#5c7f5e' : '#6c8f62'
    )
  }
  for (let j = 0; j < flowers; j++) {
    // Each flower nods to one side: six petals round a deeper trumpet.
    const t = n * 1.7 + j * 2.2,
      [c, d] = [Math.cos(t), Math.sin(t)]
    const [u, v, w] = [x + c * 0.12, y + 0.36 + 0.035 * ((n + j) % 3), z + d * 0.12]
    k.tri([u - 0.006, y, w], [u + 0.006, y, w], [u, v, w], '#6f8f58')
    const at = (a: number, r: number, out: number): Point => [
      u - d * Math.cos(a) * r + c * out,
      v + Math.sin(a) * r,
      w + c * Math.cos(a) * r + d * out,
    ]
    for (const turn of [0.5, 0.5 + Math.PI])
      k.tri(at(turn, 0.062, 0), at(turn + 2.094, 0.062, 0), at(turn + 4.189, 0.062, 0), '#ffe45c')
    for (let i = 0; i < 3; i++)
      k.tri(at(i * 2.094, 0.024, 0.05), at((i + 1) * 2.094, 0.024, 0.05), at(0, 0, 0.004), '#f2ab2c')
  }
}

export function davyFlats(k: Kit, site: Feature) {
  const unit = unitOf(site.id),
    { side, from, to, ends } = unit
  const { a, b, level } = blocks[side]
  rigid(k, level, () => {
    const frame = frameOn(a, b)
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      const bed: Bed = { k, frame, level, eaves }
      flatFront(bed, unit, 0)
      flatFront(bed, unit, 1)
      stairFront(bed, unit)
      backWall(bed, unit)
      // A block drawn on its own needs both ends closed.
      if (ends[0]) gableWall(bed, from, -1)
      else if (k.scope === 'building')
        wall(bed, [from, deep], [from, 0], { brick: cream, under: [front, rear] })
      if (ends[1]) gableWall(bed, to, 1)
      else if (k.scope === 'building') wall(bed, [to, 0], [to, deep], { brick: cream, under: [front, rear] })
      roof(bed, unit)
      rearStores(bed, unit)
    })
  })
  if (k.scope === 'building') return true
  approach(k, unit)
  if (ends[0]) {
    const [u0, u1, v0, v1] = yards[side]
    pave(k, [toMap(side, u0, v0), toMap(side, u1, v0), toMap(side, u1, v1), toMap(side, u0, v1)], 0.012, tar)
  }
  if (site.id === 'w173049690') green(k)
  // The west block plants its own half of the green.
  if (site.id === 'w173049699') for (const tree of trees) if (tree.at[0] < 1856) plant(k, tree)
  if (site.id === 'w173049683') gapWall(k, screenWalls[0], false)
  if (site.id === 'w173049702') gapWall(k, screenWalls[1], true)
  if (site.id === 'w173049697')
    bicycles.forEach(({ at, yaw }, i) =>
      rigid(k, walkHeight(...at), () => k.at(at[0], 0, at[1], yaw, () => lightBicycle(k, i * 3 + 1)))
    )
  if (site.id === 'w173049698') {
    for (const tree of trees) if (tree.at[0] > 1900) plant(k, tree)
    brickEdge(k)
    boardFence(k, boards, 1.8, '#b48a5c')
    hedge(k, ivy, 2.2, 1.3, '#4a6237')
  }
  return true
}
function brickEdge(k: Kit) {
  const [a, b] = lowWall
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  terrain(k, () =>
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      k.box(0, 0.17, 0, w, 0.76, 0.215, coat('brick:#985c46').tint)
      k.box(0, 0.575, 0, w + 0.02, 0.05, 0.25, '#9c9486')
    })
  )
}
