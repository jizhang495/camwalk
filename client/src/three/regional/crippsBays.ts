import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import {
  arms,
  below,
  cloister,
  ends,
  levels,
  seatOut,
  soffit,
  spot,
  storey,
  towers,
  type Arm,
  type ArmName,
  type Bay,
  type Rect,
  type Tower,
} from './crippsPlan'

// One set of parts for both map buildings of the Cripps Building at St John's.
// Portland stone piers rise the full height. Between them lie thin concrete
// floors, lead aprons and dark metal windows behind white mullions and transoms.
//
// Sizes come from the plans in DASH 10 (2014), with heights from James O. Davies'
// level view of the south front for the C20 Society. Curtains are arbitrary.
// https://journals.open.tudelft.nl/dash/article/view/4905
// https://c20society.org.uk/botm/cripps-building-st-johns-college-cambridge/
// The lead end panels are in https://www.geograph.org.uk/photo/742924 (2008) and
// the wide view of the court in https://www.geograph.org.uk/photo/742965 (2008).
// Colours follow Matthew Smith's photographs for R H Partnership, who cleaned the
// stone and renewed the lead, the roofs and the soffits between 2009 and 2015.
// https://www.rhpartnership.co.uk/projects/cripps-building

export const stone = 'portland:#f1ece1',
  roach = 'portland:#dcd2c0',
  concrete = 'matte:#c9c4b8',
  white = 'matte:#e4e0d6',
  sheet = 'matte:#6c6f72',
  board = 'matte:#585a5c',
  seam = 'matte:#444648',
  dark = 'enamel:#43352b',
  steel = 'enamel:#59636a',
  pane = 'glass:#1f2728',
  roofing = 'asphalt:#c2bbad'
export const ceiling = 'matte:#f2f4fb'
const curtains = [
  ['matte:#8f8c80', 'matte:#9e9b8f'],
  ['matte:#747779', 'matte:#838688'],
  ['matte:#a39c8c', 'matte:#b1aa9a'],
]

const sides = [-1, 1] as const
/** Lowest point of the walls, below any ground beside the building. */
const foot = -2.7
/** Outer face of the concrete behind the face of the piers, and of the glass behind that. */
const face = 0.15,
  glass = 0.42
/** How far floors reach back to meet the concrete behind the windows. */
const reach = 1.72

/** A flat upright rectangle that faces the viewer. */
export function sheetAt(k: Kit, l: number, r: number, y: number, top: number, z: number, finish: string) {
  k.tri([l, y, z], [r, y, z], [r, top, z], finish, [
    [l, y],
    [r, y],
    [r, top],
  ])
  k.tri([l, y, z], [r, top, z], [l, top, z], finish, [
    [l, y],
    [r, top],
    [l, top],
  ])
}
/** The same facing left or right, from front to back. */
function sideSheet(
  k: Kit,
  x: number,
  z0: number,
  z1: number,
  y: number,
  top: number,
  s: number,
  finish: string
) {
  const [a, b] = s > 0 ? [z1, z0] : [z0, z1]
  k.tri([x, y, a], [x, y, b], [x, top, b], finish, [
    [a, y],
    [b, y],
    [b, top],
  ])
  k.tri([x, y, a], [x, top, b], [x, top, a], finish, [
    [a, y],
    [b, top],
    [a, top],
  ])
}

const between = (l: number, r: number) => [(l + r) / 2, r - l] as const
/** Repeatable choice from 0 to 1. */
const chance = (...n: number[]) => {
  const v = Math.sin(n.reduce((s, x, i) => s + x * (12.9898 + 65.233 * i), 0)) * 43758.5453
  return v - Math.floor(v)
}

/** A dark metal window with a meeting stile, and curtains drawn back to its sides. */
function casements(k: Kit, l: number, r: number, y: number, top: number, z: number, seed: number) {
  const [x, w] = between(l, r)
  for (const v of [y + 0.025, top - 0.025]) k.box(x, v, z + 0.03, w, 0.05, 0.06, dark)
  for (const u of w > 1.7 ? [l + 0.025, x, r - 0.025] : [l + 0.025, r - 0.025])
    k.box(u, (y + top) / 2, z + 0.03, 0.05, top - y, 0.06, dark)
  if (seed < 0.3) return
  const tints = curtains[Math.floor(seed * 2.99)]
  // Each curtain hangs in folds, as pleats of two tones.
  const drawn = (u: number, side: number, width: number) => {
    const n = Math.max(2, Math.round(width / 0.17)),
      step = width / n
    for (let i = 0; i < n; i++)
      k.box(
        u + side * step * (i + 0.5),
        (y + top) / 2,
        z + 0.008 + (i % 2) * 0.008,
        step,
        top - y - 0.08,
        0.012,
        tints[i % 2]
      )
  }
  const [a, b] = [chance(seed, 1), chance(seed, 2)]
  const most = Math.min(0.55, w * 0.3)
  if (a > 0.25) drawn(l + 0.05, 1, 0.16 + a * most)
  if (b > 0.4) drawn(r - 0.05, -1, 0.16 + b * most)
}

/** Everything between two floors in one plane. `b` is the underside of the lower floor. */
function glazing(k: Kit, l: number, r: number, b: number, front: number, mid: number | undefined, low = false) {
  const [x, w] = between(l, r),
    z = front - glass
  const sill = b + 1.21,
    head = b + 2.24
  if (low) {
    // At the ground the lower half is a panel of lead in four rows.
    k.box(x, b + 0.8, front - 0.22, w, 0.8, 0.2, seam)
    for (let i = 0; i < 4; i++) k.box(x, b + 0.5 + i * 0.2, front - 0.2, w, 0.185, 0.2, board)
  } else {
    k.box(x, b + 0.66, front - 0.25, w, 0.52, 0.28, sheet)
    // Sheets of about a metre and a half meet in upright welts.
    const n = Math.round(w / 1.45)
    for (let i = 1; i < n; i++) k.box(l + (w * i) / n, b + 0.66, front - 0.108, 0.022, 0.52, 0.02, board)
  }
  sheetAt(k, l, r, b + 0.9, b + storey, z, pane)
  if (!low) k.box(x, b + 1.155, front - 0.3, w, 0.11, 0.26, white)
  k.box(x, b + 2.29, front - 0.23, w, 0.1, 0.4, white)
  const even = mid !== undefined && Math.min(mid - l, r - mid) > 1.2
  if (mid !== undefined) {
    const t = even ? 0.15 : 0.11
    k.box(mid, b + 0.4 + (storey - 0.4) / 2, front - 0.21, t, storey - 0.4, 0.44, white)
    // A narrow light has no frame of its own. An even pair belongs to two rooms.
    for (const [from, to] of [
      [l, mid - t / 2],
      [mid + t / 2, r],
    ])
      if (to - from > 0.9) casements(k, from, to, sill, head, z, chance(from, b))
  } else casements(k, l, r, sill, head, z, chance(l, b))
}

/** Roof edge and the free beam above it, which the terrace uses as a bench back. */
function crown(k: Kit, l: number, r: number, front: number, depth: number) {
  const [x, w] = between(l, r)
  k.box(x, levels.eaves + 0.165, front - depth / 2, w, 0.33, depth, concrete)
  k.box(x, (levels.beam + levels.top) / 2, front - 0.2, w, levels.top - levels.beam, 0.4, concrete)
}

function light(k: Kit, { from, to, mid, back = 0 }: Bay, floors: number[], rooms: boolean) {
  const front = -face - back,
    depth = Math.max(0.6, reach - face - back),
    [x, w] = between(from, to)
  for (const b of floors) {
    k.box(x, b + 0.2, front - depth / 2, w, 0.4, depth, concrete)
    glazing(k, from, to, b, front, mid, rooms && b === below && w < 5)
  }
  crown(k, from, to, front, depth)
  if (back > 0.5) cheeks(k, from, to, back + 0.7, floors[0], levels.eaves + 0.33)
}
/** Side walls of a deep recess, behind the piers. */
function cheeks(k: Kit, from: number, to: number, back: number, y: number, top: number) {
  for (const u of [from - 0.05, to + 0.05])
    k.box(u, (y + top) / 2, (-0.9 - back) / 2, 0.14, top - y, back - 0.9, stone)
}

/** Ribbed lead below three small lights, for the bathrooms on the side away from the stair. */
function bath(k: Kit, { from, to }: Bay, floors: number[]) {
  const front = -0.1,
    [x, w] = between(from, to)
  for (const b of floors) {
    k.box(x, b + 0.15, front - 0.8, w, 0.3, 1.6, concrete)
    k.box(x, b + 0.86, front - 0.24, w, 1.12, 0.3, seam)
    for (let i = 0; i < 4; i++) k.box(x, b + 0.445 + i * 0.275, front - 0.2, w, 0.258, 0.3, board)
    for (const t of [1 / 3, 2 / 3]) k.box(from + t * w, b + 0.86, front - 0.047, 0.02, 1.1, 0.02, seam)
    sheetAt(k, from, to, b + 1.4, b + storey, front - 0.24, pane)
    for (const y of [1.45, 2.2, 2.68]) k.box(x, b + y, front - 0.19, w, y === 2.2 ? 0.1 : 0.06, 0.14, dark)
    for (const t of [0.012, 1 / 3, 2 / 3, 0.988])
      k.box(from + t * w, b + 2.07, front - 0.19, 0.06, 1.26, 0.14, dark)
  }
  crown(k, from, to, front, 1.6)
}

/** A glazed gap that runs from the ground, or from the lowest floor, up to the roof. */
function slot(k: Kit, { from, to, back = 1.5 }: Bay, floors: number[], rooms: boolean) {
  const [x, w] = between(from, to),
    z = -back
  const low = rooms ? foot : soffit,
    top = levels.eaves
  sheetAt(k, from, to, low, top, z, pane)
  for (const u of [from + 0.04, to - 0.04]) k.box(u, (low + top) / 2, z + 0.03, 0.08, top - low, 0.08, dark)
  if (w > 1.2) {
    // The stair shows its half landings, one storey and a half apart.
    for (const y of [soffit + 0.15, soffit + 4.45]) k.box(x, y, z + 0.12, w, 0.34, 0.5, concrete)
    for (const y of [1.35, 2.5, 3.7, 5.6, 6.9]) k.box(x, soffit + y, z + 0.04, w, 0.05, 0.07, dark)
  } else
    for (const b of floors) {
      k.box(x, b + 0.15, z + 0.05, w, 0.3, 0.3, concrete)
      k.box(x, b + 1.25, z + 0.04, w, 0.05, 0.07, dark)
    }
  cheeks(k, from, to, back + 0.12, low, levels.eaves + 0.33)
  k.box(x, levels.eaves + 0.165, -1.15, w, 0.33, 1.2, concrete)
  k.box(x, (levels.beam + levels.top) / 2 - 0.05, -0.75, w, levels.top - levels.beam - 0.1, 0.4, concrete)
}

/** A projecting window seat. Splayed fins stand at its corners, with a tall pane behind each. */
function boxWindow(k: Kit, { from, to, mid }: Bay, floors: number[], wrap: boolean) {
  const out = seatOut,
    [x, w] = between(from, to)
  const edge = 0.37,
    high = storey - 0.4
  const corner = out - glass
  const roof = wrap ? 0.33 : 0.4
  for (const b of floors) {
    k.box(x, b + 0.2, out / 2, w, 0.4, out, concrete)
    k.box(x, b + 0.2, -reach / 2, w - 0.76, 0.4, reach, concrete)
    glazing(k, from + edge, to - edge, b, out, mid)
    for (const s of sides) {
      const u = s < 0 ? from : to
      k.box(u - s * 0.19, b + 0.4 + high / 2, out - 0.19, 0.55, high, 0.11, white, 0, (-s * Math.PI) / 4)
      // The side pane has a low apron and no transom. Its curtain hides half of it.
      const p = u - s * 0.24
      sideSheet(k, p, 0, corner, b + 0.4, b + storey, s, pane)
      k.box(p - s * 0.02, b + 0.66, corner / 2, 0.1, 0.52, corner, sheet)
      for (const y of [0.945, 2.69]) k.box(p + s * 0.01, b + y, corner / 2, 0.06, 0.05, corner, dark)
      for (const z of [0.03, corner - 0.03]) k.box(p + s * 0.01, b + 1.82, z, 0.06, 1.8, 0.05, dark)
      const c = chance(u, b)
      if (c > 0.35) {
        const run = (0.3 + 0.35 * c) * corner
        const n = Math.max(2, Math.round(run / 0.18))
        for (let i = 0; i < n; i++)
          k.box(
            p + s * (0.008 + (i % 2) * 0.008),
            b + 1.82,
            0.06 + (run * (i + 0.5)) / n,
            0.012,
            1.7,
            run / n,
            curtains[Math.floor(c * 2.99)][i % 2]
          )
      }
    }
  }
  k.box(x, levels.eaves + roof / 2, out / 2, w, roof, out, concrete)
  k.box(x, levels.eaves + 0.165, -reach / 2, w - 0.76, 0.33, reach, concrete)
  const y = (levels.beam + levels.top) / 2,
    h = levels.top - levels.beam
  if (wrap) {
    k.box(x, y, out - 0.2, w, h, 0.4, concrete)
    for (const s of sides) k.box((s < 0 ? from : to) - s * 0.2, y, (out - 0.4) / 2, 0.4, h, out - 0.4, concrete)
  } else {
    k.box(x, levels.eaves + roof + 0.02, out / 2 - 0.02, w - 0.06, 0.04, out - 0.06, sheet)
    k.box(x, y, -face - 0.2, w - 0.64, h, 0.4, concrete)
  }
}

/** Three stacked panels of dark lead boards, framed by the floors. */
function lead(k: Kit, { from, to, back = 0 }: Bay, floors: number[]) {
  const front = -face - back,
    [x, w] = between(from, to)
  const depth = Math.max(0.6, reach - face - back)
  for (const b of floors) {
    k.box(x, b + 0.17, front - depth / 2, w, 0.34, depth, concrete)
    k.box(x, b + 0.34 + (storey - 0.34) / 2, front - 0.35, w, storey - 0.34, 0.3, seam)
    for (let i = 0; i < 7; i++) k.box(x, b + 0.5 + i * 0.338, front - 0.33, w - 0.06, 0.322, 0.3, board)
    const n = Math.round(w / 1.25)
    for (let i = 0; i <= n; i++)
      k.box(from + 0.05 + ((w - 0.1) * i) / n, b + 1.53, front - 0.19, 0.05, 2.36, 0.07, 'matte:#6a6c6e')
  }
  crown(k, from, to, front, depth)
}

/** All bays of one elevation, with X along it and Z towards the viewer from the face of the piers. */
export function elevation(
  k: Kit,
  bays: Bay[],
  { rooms = () => false, wrap = false }: { rooms?: (u: number) => boolean; wrap?: boolean } = {}
) {
  for (const bay of bays) {
    const { kind, from, to, back = 0 } = bay,
      [x, w] = between(from, to)
    const ground = rooms(x),
      floors = [...(ground ? [below] : []), soffit, soffit + storey, soffit + 2 * storey]
    if (kind === 'pier') {
      k.box(x, (foot + levels.pier) / 2, -0.475, w, levels.pier - foot, 0.95, stone)
      // Below the first floor a pier is a third deeper than it is wide.
      if (!ground) k.box(x, (foot + soffit) / 2 + 0.05, -1.36, w, soffit - foot + 0.1, 0.88, stone)
      continue
    }
    if (kind === 'light') light(k, bay, floors, ground)
    else if (kind === 'bath') bath(k, bay, floors)
    else if (kind === 'slot') slot(k, bay, floors, ground)
    else if (kind === 'box') boxWindow(k, bay, floors, wrap)
    else if (kind === 'lead') lead(k, bay, floors)
    else {
      k.box(x, (floors[0] + levels.top) / 2, -back - 0.25, w, levels.top - floors[0], 0.5, stone)
      k.box(x, floors[0] + 0.2, -back - 0.4, w, 0.4, 0.86, concrete)
    }
    // Below the rooms a plain wall goes down to the grass or the water.
    if (ground && kind !== 'slot') k.box(x, (foot + below) / 2, -0.5, w, below - foot, 0.36, stone)
  }
}

export const turned = (bays: Bay[]) =>
  bays.map(({ from, to, mid, ...rest }) => ({
    ...rest,
    from: -to,
    to: -from,
    mid: mid === undefined ? undefined : -mid,
  }))
export const yawOf = ([c, s]: Vec2) => Math.atan2(-s, c)
/** Paint in the frame of an arm, with X along it, Z towards its front and Y from the cloister. */
export function inArm(k: Kit, name: ArmName, paint: () => void) {
  const { origin, dir } = arms[name]
  rigid(k, cloister, () => k.at(origin[0], 0, origin[1], yawOf(dir), paint))
}

/** Floors, roof and both long sides of an arm. */
export function range(k: Kit, name: ArmName) {
  const arm: Arm = arms[name],
    { front, back, rooms } = arm
  const yaw = yawOf(arm.dir)
  inArm(k, name, () => {
    for (const [a, b, c, d] of arm.body) {
      const [x, w] = between(a, b),
        [z, h] = between(c, d)
      k.box(x, (soffit + levels.eaves) / 2, z, w, levels.eaves - soffit, h, concrete)
      k.box(x, soffit + 0.01, z, w - 0.02, 0.06, h - 0.02, ceiling)
      k.box(x, (levels.eaves + levels.deck) / 2, z, w, levels.deck - levels.eaves, h, concrete)
      // Triangles keep the pebbles in metres over the whole length.
      const y = levels.deck + 0.012
      k.tri([a, y, d], [b, y, d], [b, y, c], roofing)
      k.tri([a, y, d], [b, y, c], [a, y, c], roofing)
    }
    for (const [a, b, c, d] of arm.posts) {
      const [x, w] = between(a, b),
        [z, h] = between(c, d)
      k.box(x, (foot + levels.pier) / 2, z, w, levels.pier - foot, h, stone)
    }
  })
  const inside = (side: 'front' | 'back', u: number) => rooms?.side === side && u > rooms.from && u < rooms.to
  const wrap = name === 'river'
  rigid(k, cloister, () => {
    const [x, z] = spot(arm, 0, front),
      [u, v] = spot(arm, 0, back)
    k.at(x, 0, z, yaw, () => elevation(k, arm.fronts, { wrap, rooms: (s) => inside('front', s) }))
    k.at(u, 0, v, yaw + Math.PI, () =>
      elevation(k, turned(arm.backs), { wrap, rooms: (s) => inside('back', -s) })
    )
  })
}
/** The steel rail of 2015 behind the roof beams, on both long sides. */
export function roofRails(k: Kit, name: ArmName) {
  const { front, back, fronts, backs }: Arm = arms[name],
    finish = 'metal:#a5a8a8'
  inArm(k, name, () => {
    for (const [bays, z] of [
      [fronts, front - 1.08],
      [backs, back + 1.08],
    ] as const) {
      const [from, to] = [Math.max(0, bays[0].from), bays.at(-1)!.to],
        n = Math.round((to - from) / 2.4)
      const [x, w] = between(from, to)
      k.box(x, 12.1, z, w, 0.05, 0.05, finish)
      k.box(x, 11.88, z, w, 0.02, 0.02, finish)
      for (let i = 0; i <= n; i++)
        k.box(from + (w * i) / n, (levels.deck + 12.1) / 2, z, 0.035, 12.1 - levels.deck, 0.05, finish)
    }
  })
}
/** The short ends that belong to a map building. */
export function shortEnds(k: Kit, site: string) {
  for (const { from, to, bays, site: id } of ends)
    if (id === site)
      rigid(k, cloister, () =>
        k.at(from[0], 0, from[1], yawOf([to[0] - from[0], to[1] - from[1]]), () =>
          elevation(k, bays, { wrap: bays[0].kind === 'box' })
        )
      )
}

// ---------------------------------------------------------------- Roof

const slab = { low: 13.1, high: 13.85 }
/** A block of stone by its plan, from the roof up. */
export const stand = (k: Kit, [a, b, c, d]: Rect, y: number, top: number, finish: string) =>
  k.box((a + b) / 2, (y + top) / 2, (c + d) / 2, Math.abs(b - a), top - y, Math.abs(d - c), finish)

type P3 = [number, number, number]
/** A triangle that faces left or right, with its courses level. */
export const sideTri = (k: Kit, a: P3, b: P3, c: P3, finish: string) =>
  k.tri(a, b, c, finish, [
    [a[2], a[1]],
    [b[2], b[1]],
    [c[2], c[1]],
  ])

/** A pier whose top slopes back from the viewer. */
function weathered(k: Kit, x: number, z0: number, z1: number, top: number) {
  const w = 0.65,
    base = top - 0.65,
    cut = z1 + (z0 - z1) * 0.45
  stand(k, [x - w, x + w, z1, z0], levels.deck, base, stone)
  stand(k, [x - w, x + w, z1, cut], base, top, stone)
  const [l, r] = [x - w, x + w]
  k.tri([l, base, z0], [r, base, z0], [r, top, cut], stone)
  k.tri([l, base, z0], [r, top, cut], [l, top, cut], stone)
  sideTri(k, [r, base, z0], [r, base, cut], [r, top, cut], stone)
  sideTri(k, [l, base, cut], [l, base, z0], [l, top, cut], stone)
}

/** Stair turret with its lead water tank, and the penthouses or lobbies on both sides. */
function tower(k: Kit, { left, right }: Tower) {
  // Z runs from the face of the piers. The glass of the lobby is 3.65 m behind it.
  const y = levels.deck,
    [near, far] = [-3.65, -6.25]
  for (const x of [-1.43, 1.43]) weathered(k, x, -3.15, -3.98, 15.75)
  stand(k, [-0.72, 0.72, -6.85, -5.95], y, 15.75, stone)
  for (const [z, s] of [
    [near, 1],
    [far, -1],
  ])
    k.at(0, 0, z, s > 0 ? 0 : Math.PI, () => {
      sheetAt(k, -3.5, 3.5, y, slab.low, 0, pane)
      for (const u of [-3.45, -2.6, 0, 2.6, 3.45])
        k.box(u, (y + slab.low) / 2, 0.02, 0.09, slab.low - y, 0.09, dark)
      k.box(0, y + 0.06, 0.02, 7, 0.12, 0.09, dark)
    })
  stand(k, [-3.5, 3.5, far - 0.15, near + 0.2], slab.low - 0.05, 13.67, concrete)
  // Five rows of lead panels rise just above the piers.
  const rows = 5,
    row = (16.05 - 13.67) / rows
  stand(k, [-2.23, 2.23, far + 0.07, near - 0.07], 13.67, 16.05, seam)
  for (let i = 0; i < rows; i++)
    for (const [a, b] of [
      [-2.27, -1.15],
      [-1.13, -0.01],
      [0.01, 1.13],
      [1.15, 2.27],
    ])
      stand(
        k,
        [a, b, far + 0.03, near - 0.03],
        13.68 + i * row,
        13.655 + (i + 1) * row,
        i % 2 ? board : 'matte:#5e6062'
      )
  for (const [s, end] of [
    [-1, left],
    [1, right],
  ] as const) {
    const part = (a: number, b: number, c: number, d: number, low: number, high: number, finish: string) =>
      stand(k, [Math.min(s * a, s * b), Math.max(s * a, s * b), c, d], low, high, finish)
    if (end === 'lobby') {
      part(3.5, 4.55, far, near, y, slab.low, stone)
      part(3.5, 4.75, far - 0.15, near + 0.2, slab.low - 0.05, 13.67, concrete)
      continue
    }
    if (!end) continue
    // The sitting room stands forward of its bedroom under one deep slab.
    part(3.5, 5.66, far, near + 0.1, y, slab.low, stone)
    part(5.6, 8.3, far, -3.15, y, slab.low, stone)
    part(3.5, 8.35, far - 0.1, -1.85, slab.low, slab.high, concrete)
    k.at(s * 5.12, 0, near + 0.11, 0, () => {
      sheetAt(k, -0.42, 0.42, y + 0.05, slab.low - 0.1, 0.02, pane)
      for (const u of [-0.45, 0, 0.45]) k.box(u, (y + slab.low) / 2, 0.03, 0.07, slab.low - y, 0.07, dark)
      k.box(0, slab.low - 0.08, 0.03, 0.9, 0.14, 0.07, dark)
    })
    // A small lantern on the slab looks to the front.
    k.at(s * 5.75, 0, -4.5, 0, () => {
      k.box(0, slab.high + 0.27, -0.1, 1.2, 0.54, 1, sheet)
      sheetAt(k, -0.48, 0.48, slab.high + 0.08, slab.high + 0.44, 0.41, pane)
      k.box(0, slab.high + 0.57, -0.05, 1.3, 0.06, 1.16, concrete)
    })
    // Inside this stub a stair climbs to the terrace on top. Its roof slopes with it.
    const [l, r] = [Math.min(s * 5.56, s * 7), Math.max(s * 5.56, s * 7)]
    stand(k, [l, r, -8.25, far], y, 12.6, stone)
    const [z0, z1, h] = [-8.25, far + 0.3, 14.7]
    k.tri([r, 12.6, z0], [l, 12.6, z0], [l, h, z1], stone)
    k.tri([r, 12.6, z0], [l, h, z1], [r, h, z1], stone)
    sideTri(k, [l, 12.6, z0], [l, 12.6, z1], [l, h, z1], stone)
    sideTri(k, [r, 12.6, z1], [r, 12.6, z0], [r, h, z1], stone)
    k.tri([l, 12.6, z1], [r, 12.6, z1], [r, h, z1], stone)
    k.tri([l, 12.6, z1], [r, h, z1], [l, h, z1], stone)
  }
}
export function roofTowers(k: Kit, names: ArmName[]) {
  for (const t of towers) {
    if (!names.includes(t.arm)) continue
    const arm: Arm = arms[t.arm]
    const [x, z] = spot(arm, t.u, t.side === 'front' ? arm.front : arm.back)
    // Seen from the back, left and right change places.
    const seen = t.side === 'front' ? t : { ...t, left: t.right, right: t.left }
    rigid(k, cloister, () =>
      k.at(x, 0, z, yawOf(arm.dir) + (t.side === 'front' ? 0 : Math.PI), () => tower(k, seen))
    )
  }
}
/** A long glazed penthouse front between two points, looking along +Z. */
export function glazedWall(
  k: Kit,
  l: number,
  r: number,
  z: number,
  y = levels.deck,
  top = slab.low,
  step = 1.25
) {
  const [x, w] = between(l, r),
    n = Math.max(1, Math.round(w / step))
  sheetAt(k, l, r, y, top, z, pane)
  for (let i = 0; i <= n; i++) k.box(l + (w * i) / n, (y + top) / 2, z + 0.02, 0.07, top - y, 0.08, dark)
  for (const v of [y + 0.05, top - 0.05]) k.box(x, v, z + 0.02, w, 0.1, 0.08, dark)
}
export const slabs = slab
