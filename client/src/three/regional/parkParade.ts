import type { Feature, Vec2 } from '../../geo'
import { plainSash, sashWindow } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { bayAt, bays, doorAt, type House, type Kind } from './parkParadePlan'
import { door, skin } from './richmondParts'
import { cut, downpipe, reveal, stack } from './tenisonMasonry'

// Painters for the bay-fronted houses of about 1890 on Park Parade and St John's Road.
// Three fronts share one plan: bays of yellow sandstone, of white painted timber with slate
// skirts, and of red brick. A house is drawn in the frame of its front: x runs along it from
// the left, y is metres above the pavement and -z is the depth behind the wall.
// `u` counts from the party wall on the side of the bay, so mirrored houses share all sizes.
type P3 = [number, number, number]
export const gault = 'stock:#f7ffe8',
  red = 'brick:#e6c0b2',
  stone = 'stone:#fff9de',
  slates = 'slate:#b9bcc6',
  clay = 'matte:#9c6555',
  buffPot = '#c8a06b',
  redPot = '#a5604a',
  white = '#ece9df',
  iron = 'matte:#24262a',
  lead = 'metal:#aeb6bd'
const glass = 'glass:#354153',
  recess = 0.1,
  over = 0.2
const both = [-1, 1] as const

/** Heights of a terrace above its pavement, and the depth of its ridge behind the front. */
export type Section = { eaves: number; ridge: number; crest: number }
export const paradeSection: Section = { eaves: 6, ridge: 9.6, crest: 4.5 },
  johnsSection: Section = { eaves: 6.2, ridge: 9.5, crest: 3.9 }
/** Pale brick and stone are brighter than their scans. Only flat faces can take that light. */
const pale = 1.3,
  ashlarGain = 1.55
export const brickwork = (k: Kit, outline: Vec2[], holes: Vec2[][] = [], tint = gault) =>
  cut(k, outline, holes, tint, 0, tint === red ? 1 : tint === stone ? ashlarGain : pale)
/** Moulded stone: a block whose front takes the same light as the flat ashlar. */
function moulding(k: Kit, x: number, y: number, z: number, w: number, h: number, d: number) {
  k.box(x, y, z, w, h, d, stone)
  const [l, r, front] = [x - w / 2, x + w / 2, z + d / 2 + 0.004]
  cut(
    k,
    [
      [l, y - h / 2],
      [r, y - h / 2],
      [r, y + h / 2],
      [l, y + h / 2],
    ],
    [],
    stone,
    front,
    ashlarGain
  )
}
const pitchOf = ({ eaves, ridge, crest }: Section) => (ridge - eaves) / (crest + over)
const rearPitch = ({ eaves, ridge, crest }: Section, deep: number) => (ridge - eaves) / (deep - crest + over)

export type Shell = Omit<House, 'id' | 'no' | 'wing'> & {
  w: number
  /** Depth of the main block, and how far each party wall runs off square per metre of it. */
  deep: number
  lean?: [number, number]
  number?: string
}

/** Outline of an opening. A rise gives it a cambered head. */
function hole(x: number, w: number, sill: number, head: number, rise = 0): Vec2[] {
  const l = x - w / 2,
    r = x + w / 2
  const ring: Vec2[] = [
    [l, sill],
    [r, sill],
  ]
  const n = rise ? 6 : 1
  for (let i = 0; i <= n; i++) {
    const t = 1 - (2 * i) / n
    ring.push([x + (t * w) / 2, head - rise * t * t])
  }
  return ring
}

/** Rubbed bricks over a cambered head. The courses turn with the arch. */
function archOver(k: Kit, x: number, w: number, head: number, rise: number, high = 0.23, tint = red) {
  const n = 6,
    z = 0.014
  const at = (i: number, up: number): P3 => {
    const t = (2 * i) / n - 1
    return [x + t * (w / 2 + up * 0.35), head - rise * t * t + up, z]
  }
  for (let i = 0; i < n; i++) {
    const [s, t] = [(i * w) / n, ((i + 1) * w) / n]
    k.tri(at(i, 0), at(i + 1, 0), at(i + 1, high), tint, [
      [0, s],
      [0, t],
      [high, t],
    ])
    k.tri(at(i, 0), at(i + 1, high), at(i, high), tint, [
      [0, s],
      [high, t],
      [high, s],
    ])
  }
}

/** A sash in its reveal with a white sill. Returns the outline to cut out of the wall. */
function sash(
  k: Kit,
  x: number,
  w: number,
  sill: number,
  head: number,
  { rise = 0, lights = 1 as 1 | 2, lining = red, ledge = true, arch = false } = {}
) {
  const ring = hole(x, w, sill, head, rise)
  reveal(k, ring, 0, -recess - 0.02, lining, white)
  sashWindow(k, x, (sill + head) / 2, -recess - 0.02, w, head - sill, lights, white)
  if (arch) archOver(k, x, w, head, rise)
  if (ledge) k.box(x, sill - 0.055, 0.035, w + 0.2, 0.11, 0.16, white)
  return ring
}

/** Bricks on end under a string or a gutter. */
function teeth(k: Kit, l: number, r: number, y: number, tint: string, z = 0.03) {
  const n = Math.max(1, Math.round((r - l) / 0.24))
  for (let i = 0; i < n; i++) k.box(l + ((r - l) * (i + 0.5)) / n, y, z, 0.11, 0.085, 0.06, tint)
}
const strip = (k: Kit, l: number, r: number, y: number, h: number, d: number, tint: string, z = 0) => {
  if (r - l > 0.03) k.box((l + r) / 2, y, z, r - l, h, d, tint)
}

/** Red bands across a plain wall, broken where an opening stands. */
export function bands(k: Kit, kind: Kind, l: number, r: number, gaps: [number, number, number, number][] = []) {
  const rows =
    kind === 'stone'
      ? [
          [2.98, 0.075],
          [3.36, 0.075],
        ]
      : kind === 'timber'
        ? [
            [2.28, 0.2],
            [3.52, 0.15],
            [5.12, 0.15],
          ]
        : [
            [2.24, 0.08],
            [3.42, 0.08],
            [5.02, 0.08],
          ]
  for (const [y, h] of rows) {
    let from = l
    for (const [a, b] of gaps.filter((g) => g[2] < y + h / 2 && g[3] > y - h / 2).sort((p, q) => p[0] - q[0])) {
      strip(k, from, a, y, h, 0.032, red)
      if (kind === 'timber' && h === 0.2 && a - from > 0.3) teeth(k, from, a, y - 0.03, red, 0.02)
      from = Math.max(from, b)
    }
    strip(k, from, r, y, h, 0.032, red)
    if (kind === 'timber' && h === 0.2 && r - from > 0.3) teeth(k, from, r, y - 0.03, red, 0.02)
  }
}

/** Visit the three faces of a canted bay. x runs from left to right on each. */
function faces(
  k: Kit,
  c: number,
  { half, front, out }: { half: number; front: number; out: number },
  paint: (w: number, side: -1 | 0 | 1) => void
) {
  const ring: Vec2[] = [
    [c - half, 0],
    [c - front, out],
    [c + front, out],
    [c + half, 0],
  ]
  for (const i of [0, 1, 2]) {
    const [a, b] = [ring[i], ring[i + 1]]
    k.at(a[0], 0, a[1], yawOf(a, b), () => paint(Math.hypot(b[0] - a[0], b[1] - a[1]), (i - 1) as -1 | 0 | 1))
  }
}
/** Slates or lead between two bay outlines at different heights, with a lead roll on each hip. */
function skirt(
  k: Kit,
  c: number,
  low: { half: number; front: number; out: number; y: number },
  top: { half: number; front: number; out: number; y: number },
  tint = slates
) {
  const ring = ({ half, front, out, y }: typeof low): P3[] => [
    [c - half, y, 0],
    [c - front, y, out],
    [c + front, y, out],
    [c + half, y, 0],
  ]
  const [p, q] = [ring(low), ring(top)]
  for (const i of [0, 1, 2])
    skin(
      k,
      [p[i], p[i + 1], q[i + 1], q[i]].filter(
        (v, j, all) => !j || Math.hypot(...v.map((e, n) => e - all[j - 1][n])) > 1e-3
      ),
      [i - 1, 0.6, 1],
      tint
    )
  for (const i of [1, 2]) k.rod(...p[i], ...q[i], 0.028, lead, 4)
}
const grown = (b: { half: number; front: number; out: number }, by: number) => ({
  half: b.half + by * 1.25,
  front: b.front + by * 0.45,
  out: b.out + by,
})

/** Bay of stone or red brick through both storeys, one sash in each face. */
function masonryBay(k: Kit, c: number, kind: 'stone' | 'red', base: number, { eaves }: Section) {
  const shape = bays[kind],
    ashlar = kind === 'stone',
    top = eaves - 0.36
  const tint = ashlar ? stone : red
  faces(k, c, shape, (w, side) => {
    const wide = side ? 0.66 : 0.86,
      m = w / 2
    const flat = (low: number, high: number, paint: string, holes: Vec2[][] = []) =>
      brickwork(
        k,
        [
          [0, low],
          [w, low],
          [w, high],
          [0, high],
        ],
        holes,
        paint
      )
    const rise = ashlar ? 0 : 0.07
    flat(base, 0.6, gault)
    flat(0.6, 2.86, tint, [sash(k, m, wide, 0.7, ashlar ? 2.5 : 2.52, { rise, lining: tint, ledge: false })])
    flat(2.86, 3.46, gault)
    flat(3.46, top + 0.1, tint, [
      sash(k, m, wide, 3.56, ashlar ? eaves - 0.72 : eaves - 0.75, { rise, lining: tint, ledge: false }),
    ])
    // Sills run round the bay in one piece.
    for (const y of [0.64, 3.5])
      if (ashlar) moulding(k, m, y, 0.035, w + 0.07, 0.13, 0.13)
      else k.box(m, y, 0.035, w + 0.07, 0.13, 0.13, white)
    if (ashlar) {
      k.box(m, 2.91, 0.014, w + 0.02, 0.085, 0.05, red)
      k.box(m, 2.78, 0.01, w + 0.01, 0.05, 0.05, stone)
      for (const s of both)
        for (const [low, high] of [
          [0.72, 2.6],
          [3.58, eaves - 0.62],
        ])
          k.box(m + s * (wide / 2 + 0.035), (low + high) / 2, 0.006, 0.03, high - low, 0.02, stone)
    } else {
      for (const h of [2.52, eaves - 0.75]) archOver(k, m, wide, h, rise, 0.22, 'brick:#d3978b')
      // Red corners carry on beside the pale panel under the upper sill.
      for (const x of [0.075, w - 0.075]) k.box(x, 3.15, 0.005, 0.15, 0.6, 0.03, red)
    }
    k.box(m, top + 0.14, 0.03, w + 0.05, 0.14, 0.12, red)
    teeth(k, 0.03, w - 0.03, top + 0.03, red, 0.03)
    k.box(m, top + 0.27, 0.06, w + 0.1, 0.13, 0.2, red)
    k.box(m, eaves - 0.02, 0.1, w + 0.14, 0.09, 0.24, iron)
  })
}

/** Upper stage of a timber bay. */
const slim = { half: 1.3, front: 0.68, out: 0.6 }
/** Timber bay: transom lights below, a slate skirt, and a narrower stage above it. */
function timberBay(k: Kit, c: number, base: number, paint: string, peak: number, back: number) {
  const wide = bays.timber
  const stage = (shape: typeof wide, foot: number, head: number, transom?: number) =>
    faces(k, c, shape, (w) => {
      const m = w / 2,
        t = 0.1
      k.box(m, (foot + head) / 2, -0.09, w, head - foot, 0.05, glass)
      for (const x of [0.055, w - 0.055]) k.box(x, (foot + head) / 2, -0.015, 0.13, head - foot, 0.15, paint)
      k.box(m, (foot + head) / 2, -0.015, t, head - foot, 0.13, paint)
      k.box(m, foot + 0.06, -0.01, w - 0.1, 0.12, 0.13, paint)
      k.box(m, head - 0.05, -0.01, w - 0.1, 0.1, 0.13, paint)
      if (!transom) return
      k.box(m, transom, 0, w - 0.1, 0.11, 0.15, paint)
      // Small panes in the lights over the transom.
      const each = w / 2 - 0.16
      for (const s of both) {
        const x = m + s * (w / 4 - 0.02)
        for (const f of [-0.17, 0.17])
          k.box(x + f * each, (transom + head) / 2, -0.055, 0.016, head - transom - 0.12, 0.02, iron)
        k.box(x, (transom + head) / 2, -0.055, each, 0.016, 0.02, iron)
      }
    })
  const flat = (shape: typeof wide, low: number, high: number, d: number, tint = paint, z = 0) =>
    faces(k, c, shape, (w) => k.box(w / 2, (low + high) / 2, z, w + z * 0.9, high - low, d, tint))
  faces(k, c, wide, (w) =>
    brickwork(k, [
      [0, base],
      [w, base],
      [w, 0.42],
      [0, 0.42],
    ])
  )
  flat(wide, 0.4, 0.52, 0.2, paint, 0.05)
  flat(wide, 0.52, 0.62, 0.16, paint, 0.02)
  stage(wide, 0.6, 2.5, 1.86)
  flat(wide, 2.48, 2.66, 0.16)
  flat(wide, 2.66, 2.76, 0.22, paint, 0.04)
  flat(wide, 2.78, 2.86, 0.2, iron, 0.1)
  skirt(k, c, { ...grown(wide, 0.18), y: 2.86 }, { ...grown(slim, 0.03), y: 3.52 })
  flat(slim, 3.5, 3.62, 0.18, paint, 0.03)
  stage(slim, 3.6, 5.12)
  flat(slim, 5.1, 5.26, 0.16)
  flat(slim, 5.26, 5.36, 0.22, paint, 0.04)
  flat(slim, 5.37, 5.45, 0.2, iron, 0.1)
  // Slate cap: straight up to a short lead ridge on the wall or in the main roof.
  const low = grown(slim, 0.2),
    tip = 0.42
  const f = low.front
  const a: P3 = [c - low.half, 5.45, 0],
    b: P3 = [c - f, 5.45, low.out],
    d: P3 = [c + f, 5.45, low.out],
    e: P3 = [c + low.half, 5.45, 0]
  const l: P3 = [c - tip, peak, back],
    r: P3 = [c + tip, peak, back]
  skin(k, [b, d, r, l], [0, 1, 1], slates)
  skin(k, [a, b, l], [-1, 1, 0.5], slates)
  skin(k, [d, e, r], [1, 1, 0.5], slates)
  if (back < 0) {
    // The cap runs on over the wall to the slates behind.
    skin(k, [a, l, [c - low.half, 5.45, back]], [-1, 1, -0.2], slates)
    skin(k, [e, [c + low.half, 5.45, back], r], [1, 1, -0.2], slates)
  }
  k.rod(...b, ...l, 0.028, lead, 4)
  k.rod(...d, ...r, 0.028, lead, 4)
  k.box(c, peak + 0.01, back + 0.03, 2 * tip + 0.12, 0.05, 0.16, lead)
}

/** White attic window with fretted boards and slate cheeks, in front of the main roof. */
export function dormer(k: Kit, x: number, s: Section, kind: Kind, set?: number) {
  const m = pitchOf(s),
    back = set ?? (kind === 'timber' ? 1 : 1.12),
    w = kind === 'red' ? 1.16 : 1.04
  const reach = (y: number) => (y - s.eaves) / m - over
  const z = -back,
    half = w / 2,
    low = s.eaves + m * (back + over) - 0.03,
    top = low + 1.28,
    apex = top + 0.62
  for (const e of both)
    skin(
      k,
      [
        [x + e * half, low, z],
        [x + e * half, top, z],
        [x + e * half, top, -reach(top)],
      ],
      [e, 0, 0],
      slates
    )
  k.box(x, (low + top) / 2, z - 0.05, w, top - low, 0.06, white)
  for (const e of both) k.box(x + e * (half - 0.07), (low + top) / 2, z + 0.01, 0.15, top - low, 0.1, white)
  sashWindow(k, x, low + 0.67, z - 0.03, w - 0.28, 1.14, 1, white)
  k.box(x, top - 0.02, z + 0.03, w + 0.08, 0.13, 0.13, white)
  k.box(x, low + 0.05, z + 0.05, w + 0.12, 0.08, 0.14, white)
  const face = (h: number, d: number, tint: string, lift = 0) =>
    skin(
      k,
      [
        [x - half * h, top + 0.05 + lift, z + d],
        [x + half * h, top + 0.05 + lift, z + d],
        [x, top + 0.05 + lift + 0.57 * h, z + d],
      ],
      [0, 0, 1],
      tint
    )
  face(1, 0.012, white)
  // Dark gaps of the fret between a post and two curved struts.
  face(0.56, 0.03, 'matte:#4a4d50', 0.04)
  k.box(x, top + 0.26, z + 0.045, 0.05, 0.42, 0.03, white)
  for (const e of both) k.box(x + e * 0.12, top + 0.17, z + 0.045, 0.045, 0.27, 0.03, white, 0, 0, -e * 0.7)
  const lap = half + 0.12,
    fall = (0.62 * lap) / half,
    foot = apex + 0.05 - fall,
    lip = z + 0.16
  for (const e of both) {
    skin(
      k,
      [
        [x + e * lap, foot, lip],
        [x + e * lap, foot, -reach(foot)],
        [x, apex + 0.05, -reach(apex + 0.05)],
        [x, apex + 0.05, lip],
      ],
      [e, 1, 0],
      slates
    )
    skin(
      k,
      [
        [x + e * lap, foot - 0.015, lip],
        [x + e * lap, foot - 0.015, z - 0.4],
        [x, apex + 0.03, z - 0.4],
        [x, apex + 0.03, lip],
      ],
      [-e, -1, 0],
      white
    )
    k.box(
      x + (e * lap) / 2,
      apex - 0.01 - fall / 2,
      lip - 0.02,
      Math.hypot(lap, fall) + 0.04,
      0.13,
      0.045,
      white,
      0,
      0,
      -e * Math.atan2(fall, lap)
    )
  }
  const end = reach(apex)
  k.box(x, apex + 0.07, (lip - end) / 2, 0.13, 0.08, end + lip, clay)
  k.box(x, apex + 0.2, lip - 0.06, 0.05, 0.3, 0.05, clay)
}

/** The dark gabled attic window over the end wall of 22 St John's Road. Its slates fall across the front. */
export const dormerOn = (k: Kit, s: Section) => {
  const c = bayAt('red', 5.4)
  dormer(k, 0, { ...s, crest: c + 0.25 - over }, 'timber', 0.55)
}

/** Crested clay tiles along a ridge from a to b. */
export function crest(k: Kit, a: P3, b: P3, plain = false) {
  const l = Math.hypot(b[0] - a[0], b[2] - a[2]),
    turn = Math.atan2(a[2] - b[2], b[0] - a[0])
  k.at((a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2, turn, () => {
    k.box(0, 0.03, 0, l, 0.12, 0.22, clay)
    if (plain) return
    const n = Math.round(l / 0.3)
    for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * l, 0.145, 0, 0.17, 0.13, 0.04, clay)
  })
}
export function finial(k: Kit, x: number, y: number, z: number, tint = clay) {
  k.cyl(x, y + 0.16, z, 0.045, 0.07, 0.34, tint, 6)
  k.cyl(x, y + 0.4, z, 0.1, 0.1, 0.13, tint, 6)
  k.cyl(x, y + 0.52, z, 0.02, 0.06, 0.12, tint, 6)
}
/** Black boards up both slopes of a gable, with the underside of the deep overhang. */
export function bargeboards(
  k: Kit,
  c: number,
  half: [number, number],
  foot: number,
  top: number,
  z: number,
  deep: number
) {
  both.forEach((e, i) => {
    const run = half[i],
      rise = top - foot
    k.box(
      c + (e * run) / 2,
      (foot + top) / 2 - 0.12,
      z - 0.03,
      Math.hypot(run, rise) + 0.06,
      0.3,
      0.06,
      iron,
      0,
      0,
      -e * Math.atan2(rise, run)
    )
    skin(
      k,
      [
        [c + e * run, foot - 0.03, z - 0.01],
        [c + e * run, foot - 0.03, z - deep],
        [c, top - 0.03, z - deep],
        [c, top - 0.03, z - 0.01],
      ],
      [-e, -1, 0],
      iron
    )
  })
}

/** Broad stack across a party wall, its long side running back from the street. */
export function partyStack(k: Kit, x: number, s: Section, kind: Kind, long = 2.5) {
  const foot = s.ridge - 1.3,
    top = s.ridge + 1.05,
    z = -s.crest - 0.15
  stack(k, x, z, foot, top, 0.78, long, gault, 8, kind === 'stone' ? buffPot : redPot, red)
  k.box(x, top - 0.5, z, 0.84, 0.08, long + 0.06, red)
}

const flip = (h: Shell) => (u: number) => (h.hand > 0 ? u : h.w - u)
/** Half width and height of the roof over the bay of a gabled house. */
function gableOf(h: Shell, s: Section) {
  const c = bayAt(h.kind, h.w)
  if (h.kind === 'stone') return { c, foot: c - 1.5, slope: 3.05 / 1.5, top: s.eaves + 3.05 }
  const foot = h.top === 'corner' ? -0.25 : 0.02
  return { c, foot, slope: (s.ridge - s.eaves) / (c - foot), top: s.ridge }
}

/** The whole front: bay, door, sash above it, bands, cornice and what stands on the eaves. */
export function front(k: Kit, h: Shell, s: Section, base: number, grade: (x: number) => number) {
  const X = flip(h),
    { w, kind } = h,
    c = bayAt(kind, w),
    { half } = bays[kind],
    { eaves } = s
  const at = doorAt(w),
    floor = grade(X(at)),
    up = kind === 'timber' ? at - 0.12 : at - 0.32
  const holes: Vec2[][] = []
  const o = door(k, X(at), floor, h.door, 'plain', { w: 0.95, high: 2.46 })
  holes.push(hole(o.x, o.w, o.sill, o.head))
  reveal(k, holes[0], 0, -o.depth, kind === 'stone' ? stone : gault)
  if (h.number) k.sign(X(at), 2.27, -0.09, 0.2, 0.17, h.number, 'transparent', '#e9e6da', 0, { weight: 500 })
  const gaps: [number, number, number, number][] = []
  const gap = (x: number, wide: number, low: number, high: number) =>
    gaps.push([x - wide / 2, x + wide / 2, low, high])
  gap(X(at), 1, 0, kind === 'stone' ? 2.86 : 2.72)
  if (kind === 'stone') {
    const upper = sash(k, X(up), 0.92, 3.62, eaves - 0.74, { lights: 1, lining: gault })
    holes.push(upper)
    moulding(k, X(up), eaves - 0.62, 0.012, 1.28, 0.24, 0.05)
    gap(X(up), 1.12, 3.4, eaves)
    // One stone beam over the door runs on to the party wall.
    const [l, r] = [X(at - 0.72), X(w - 0.01)].sort((p, q) => p - q)
    moulding(k, (l + r) / 2, 2.63, 0.01, r - l, 0.3, 0.07)
    moulding(k, (l + r) / 2, 2.81, 0.03, r - l, 0.07, 0.13)
  } else {
    const rise = 0.09,
      head = eaves - 0.78
    holes.push(sash(k, X(up), kind === 'red' ? 0.86 : 0.9, 3.66, head, { rise, arch: true, lining: gault }))
    gap(X(up), 1.12, 3.5, head + 0.26)
    if (kind === 'red') archOver(k, X(at), 1.05, 2.56, 0.06, 0.22)
  }
  const { foot, slope, top } = gableOf(h, s),
    gabled = h.top !== 'dormer'
  const notch = kind === 'timber' ? 5.34 : eaves - 0.3,
    rim = eaves + 0.1,
    // The upper stage of a timber bay is narrower. Brick closes in on it above the skirt.
    step = 3.2,
    inner = kind === 'timber' ? slim.half - 0.03 : half
  const line: Vec2[] = [
    [0, base],
    [c - half, base],
    [c - half, step],
    [c - inner, step],
    [c - inner, notch],
    [c + inner, notch],
    [c + inner, step],
    [c + half, step],
    [c + half, base],
    [w, base],
    [w, rim],
  ]
  if (gabled) {
    const run = (top - 0.05 - rim) / slope
    line.push(
      [c + run, rim],
      [c, top - 0.05],
      [Math.max(0, c - run), Math.max(rim, top - 0.05 - slope * Math.min(c, run))]
    )
    if (c - run > 0.02) line.push([0, rim])
  } else line.push([0, rim])
  // A small sash in the gable sits on the roof of the bay.
  if (gabled) {
    const attic =
      kind === 'stone'
        ? ([0.5, 6.85, 7.95] as const)
        : kind === 'timber'
          ? ([0.62, 6.52, 7.62] as const)
          : ([0.74, 7.15, 8.1] as const)
    const [wide, low, high] = attic
    holes.push(
      sash(k, X(c), wide, low, high, {
        rise: kind === 'stone' ? 0 : 0.07,
        arch: kind !== 'stone',
        lining: kind === 'stone' ? stone : gault,
      })
    )
    if (kind === 'stone') moulding(k, X(c), high + 0.1, 0.012, wide + 0.3, 0.2, 0.05)
    else {
      const y = kind === 'timber' ? 7.45 : 7.7,
        reach = (top - y) / slope - 0.1
      for (const e of both) {
        const [l, r] = [X(c + e * (wide / 2 + 0.12)), X(c + e * reach)].sort((p, q) => p - q)
        strip(k, l, r, y, 0.12, 0.03, red)
      }
    }
  }
  brickwork(
    k,
    line.map(([u, y]): Vec2 => [X(u), y]),
    holes
  )
  const [l, r] = [X(c + half), X(w)].sort((p, q) => p - q)
  bands(k, kind, l, r, gaps)
  const [p, q] = [X(0), X(c - half)].sort((a, b) => a - b)
  bands(k, kind, p, q)
  // Cornice and gutter, clear of the bay and of a gable that comes down over them.
  const from = gabled ? Math.max(c + half, 2 * c - foot) : c + half
  const [e, f] = [X(from), X(w)].sort((a, b) => a - b)
  for (const [a, b] of [[e, f], ...(gabled ? [] : [[p, q]])]) {
    if (kind !== 'timber') {
      strip(k, a, b, eaves - 0.22, 0.14, 0.09, red, 0.02)
      if (b - a > 0.3) teeth(k, a, b, eaves - 0.33, red)
    } else strip(k, a, b, eaves - 0.2, 0.09, 0.07, red, 0.01)
    strip(k, a, b, eaves - 0.09, 0.13, 0.2, kind === 'timber' ? iron : red, 0.07)
    strip(k, a, b, eaves + 0.0, 0.11, 0.12, iron, 0.2)
  }
  if (kind === 'timber') {
    timberBay(
      k,
      X(c),
      base,
      h.timber ?? white,
      gabled ? 6.4 : 6.62,
      gabled ? 0.01 : -((6.62 - eaves) / pitchOf(s) - over)
    )
    porch(k, h, X)
  } else {
    masonryBay(k, X(c), kind, base, s)
    bayRoof(k, X(c), kind, s, gabled)
  }
  if (h.top === 'dormer') dormer(k, X(c - 0.35), s, kind)
  // One pipe serves two houses.
  if (h.hand > 0)
    downpipe(k, X(kind === 'timber' ? w - 0.07 : 0.1), eaves - 0.1, floor + 0.02, 'enamel:#24272a')
}

/** Lean-to of slates over the door between two timber bays, on a curved bracket. */
function porch(k: Kit, h: Shell, X: (u: number) => number) {
  const { w } = h,
    from = bayAt('timber', w) + bays.timber.half + 0.1,
    out = 0.84
  const slab = (y: number, z: number, u: number): P3 => [X(u), y, z]
  skin(k, [slab(2.74, out, from), slab(2.74, out, w), slab(3.38, 0, w), slab(3.38, 0, from)], [0, 1, 1], slates)
  skin(
    k,
    [slab(2.7, out, from), slab(2.7, out, w), slab(3.34, 0, w), slab(3.34, 0, from)],
    [0, -1, -1],
    '#cfc9bb'
  )
  const mid = X((from + w) / 2)
  k.box(mid, 2.7, out - 0.03, w - from, 0.12, 0.07, iron)
  k.box(mid, 3.4, 0.03, w - from, 0.06, 0.08, lead)
  const side = X(from + 0.06)
  skin(
    k,
    [
      [side, 2.7, out],
      [side, 2.7, 0],
      [side, 3.36, 0],
    ],
    [X(0) - X(1), 0, 0],
    iron
  )
  k.box(side, 2.62, 0.4, 0.07, 0.09, 0.78, iron)
  k.rod(side, 1.95, 0.05, side, 2.58, 0.66, 0.035, iron, 5)
}

/** Roof of a masonry bay: a low hip against the slates, or lead behind a parapet under a gable. */
function bayRoof(k: Kit, x: number, kind: 'stone' | 'red', s: Section, gabled: boolean) {
  const shape = grown(bays[kind], 0.2),
    y = s.eaves + 0.03
  if (gabled && kind === 'stone') {
    faces(k, x, bays.stone, (w) => {
      moulding(k, w / 2, s.eaves + 0.16, -0.02, w + 0.03, 0.3, 0.16)
      moulding(k, w / 2, s.eaves + 0.34, 0.02, w + 0.1, 0.08, 0.28)
    })
    skirt(
      k,
      x,
      { ...bays.stone, y: s.eaves + 0.2 },
      { half: 1, front: 0.4, out: 0.01, y: s.eaves + 0.42 },
      lead
    )
    return
  }
  const rise = gabled ? 0.95 : 1.02,
    back = gabled ? 0.01 : -(rise / pitchOf(s) - over),
    tip = 0.3
  const a: P3 = [x - shape.half, y, gabled ? 0 : over],
    b: P3 = [x - shape.front, y, shape.out],
    c: P3 = [x + shape.front, y, shape.out],
    d: P3 = [x + shape.half, y, gabled ? 0 : over]
  const l: P3 = [x - tip, y + rise, back],
    r: P3 = [x + tip, y + rise, back]
  skin(k, [b, c, r, l], [0, 1, 1], slates)
  skin(k, [a, b, l], [-1, 1, 0.6], slates)
  skin(k, [c, d, r], [1, 1, 0.6], slates)
  k.rod(...b, ...l, 0.028, lead, 4)
  k.rod(...c, ...r, 0.028, lead, 4)
  k.box(x, y + rise, back + 0.04, 2 * tip + 0.2, 0.05, 0.2, lead)
}

/** Main roof of one house, with the roof that runs back from its gable. */
export function roof(k: Kit, h: Shell, s: Section, side = false) {
  const X = flip(h),
    { w, deep } = h,
    { eaves, ridge, crest: ci } = s
  const [sl, sr] = h.lean ?? [0, 0]
  const P = (u: number, d: number, y: number): P3 => {
    const x = X(u)
    return [x + d * (sl + ((sr - sl) * x) / w), y, -d]
  }
  const { c, foot, top, slope } = gableOf(h, s)
  const corner = h.top === 'corner',
    from = corner ? c : 0
  skin(k, [P(from, -over, eaves), P(w, -over, eaves), P(w, ci, ridge), P(from, ci, ridge)], [0, 1, 1], slates)
  skin(
    k,
    [P(from, deep + over, eaves), P(w, deep + over, eaves), P(w, ci, ridge), P(from, ci, ridge)],
    [0, 1, -1],
    slates
  )
  const plain = h.kind === 'stone'
  crest(k, P(from, ci, ridge), P(w, ci, ridge), plain)
  if (h.top === 'dormer') return
  const lip = plain ? 0.02 : 0.36,
    m = pitchOf(s)
  const dir = X(1) - X(0)
  if (!corner) {
    // The gable roof meets the main slates in two valleys.
    const end = (top - eaves) / m - over
    for (const e of both) {
      const u = c + e * (c - foot)
      skin(k, [P(u, -lip, eaves), P(u, -over, eaves), P(c, end, top), P(c, -lip, top)], [e * dir, 1, 0], slates)
      if (plain) {
        // Stone coping up the slope with a kneeler at its foot.
        const run = c - foot,
          a = Math.atan2(top - eaves, run)
        k.box(
          X(c + (e * run) / 2),
          (eaves + top) / 2 + 0.1,
          -0.06,
          Math.hypot(run, top - eaves) + 0.1,
          0.16,
          0.36,
          stone,
          0,
          0,
          -e * dir * a
        )
        k.box(X(u + e * 0.02), eaves + 0.16, -0.05, 0.36, 0.4, 0.4, stone)
      } else k.rod(...P(u, -over, eaves + 0.02), ...P(c, end, top + 0.01), 0.035, lead, 4)
    }
    if (plain) {
      k.box(X(c), top + 0.18, -0.06, 0.26, 0.34, 0.36, stone)
      k.cyl(X(c), top + 0.46, -0.06, 0.05, 0.09, 0.24, stone, 6)
      k.cyl(X(c), top + 0.64, -0.06, 0.12, 0.12, 0.16, stone, 6)
    }
    crest(k, P(c, plain ? 0.1 : -lip, top), P(c, end, top), plain)
  } else {
    // At a corner this ridge runs through the house, or turns to the side gable.
    const inner = 2 * c - foot
    const back = side ? cornerGable.ridge : deep + 0.32
    const far = deep + over
    skin(
      k,
      [P(foot, -lip, eaves), P(foot, side ? back : back, eaves), P(c, back, top), P(c, -lip, top)],
      [-dir, 1, 0],
      slates
    )
    if (side) {
      skin(
        k,
        [P(inner, -lip, eaves), P(inner, far, eaves), P(c, back, top), P(c, -lip, top)],
        [dir, 1, 0],
        slates
      )
      const near = back - (far - back)
      skin(
        k,
        [P(-0.36, back, top), P(c, back, top), P(inner, far, eaves), P(-0.36, far, eaves)],
        [0, 1, -1],
        slates
      )
      skin(
        k,
        [P(-0.36, back, top), P(c, back, top), P(c - (c - foot), near, eaves), P(-0.36, near, eaves)],
        [0, 1, 1],
        slates
      )
      crest(k, P(-0.36, back, top), P(c, back, top))
      crest(k, P(c, -lip, top), P(c, back, top))
    } else {
      skin(
        k,
        [P(inner, -lip, eaves), P(inner, back, eaves), P(c, back, top), P(c, -lip, top)],
        [dir, 1, 0],
        slates
      )
      crest(k, P(c, -lip, top), P(c, back, top))
    }
  }
  if (!plain) {
    const run: [number, number] = [c - foot, c - foot]
    bargeboards(k, X(c), run, eaves, top + 0.02, lip, lip)
    finial(k, X(c), top + 0.05, lip - 0.06)
  }
}
/** Depth of the ridge of the second gable of No. 22 Park Parade behind the front. */
export const cornerGable = { ridge: 6.5 }

/** One wall between two points of the plan is drawn as a polygon with sashes set on it. */
export const light = (k: Kit, x: number, w: number, low: number, head: number, arch = false) => {
  plainSash(k, x, (low + head) / 2, 0.005, w, head - low)
  k.box(x, low - 0.05, 0.04, w + 0.14, 0.09, 0.14, white)
  k.box(x, head + 0.1, 0.008, w + 0.26, 0.2, 0.03, arch ? red : 'stock:#dcd3bf')
}
export const backDoor = (k: Kit, x: number, floor: number, tint: string) => {
  k.box(x, floor + 1.03, 0.01, 0.96, 2.14, 0.06, white)
  k.box(x, floor + 1, 0.035, 0.8, 1.98, 0.05, tint)
  k.box(x, floor + 1.5, 0.056, 0.52, 0.72, 0.02, 'glass:#414c5a')
}
export const slopeBehind = (s: Section, deep: number, d: number) =>
  s.eaves + rearPitch(s, deep) * (deep + over - d)
export type { Feature }
