import type { Feature, Vec2 } from '../../geo'
import { walkHeight } from '../walkHeight'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { pitch, plate, rect, type Point } from './magdaleneRiver'
import { along, strip } from './wallFrame'

// Parts shared by 10 to 16 Bridge Street and 13 to 16 Round Church Street. The
// old houses stand on one row of shopfronts from the rebuilding of 1976: flat
// arches in painted timber, piers of buff brick and a sloping brick plinth.
// https://commons.wikimedia.org/wiki/File:10_Bridge_Street,_Cambridge.jpg (14 August 2022)
// https://commons.wikimedia.org/wiki/File:Goodbye_Valerie,_Hello_GastronoME.jpg (28 December 2022)
export const lead = 'metal:#8d9298',
  felt = 'matte:#70767a',
  tile = 'slate:#8a5f48',
  buff = 'stock:#f0d3ad',
  gault = 'stock:#d9cdb2',
  joinery = 'enamel:#efede6',
  dark = 'enamel:#3b4448',
  glass = 'glass:#354153',
  iron = 'enamel:#24282a'
const sides = [-1, 1]

/** Foot of a wall, sunk into the ground on a slope. */
export const footOf = (k: Kit, site: Feature, a: Vec2, b: Vec2) =>
  k.scope === 'building' ? -0.12 : wallProfile(a, b, foundationLevel(site), -0.12).base

/** Pavement above the foundation, S metres along the wall and just outside it. */
export function paving(k: Kit, site: Feature, a: Vec2, b: Vec2, s: number) {
  if (k.scope === 'building') return 0
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return walkHeight(a[0] + s * u - 0.3 * v, a[1] + s * v + 0.3 * u) - foundationLevel(site)
}

/** Flags from the wall out to the mapped footway, S0 to S1 metres along it.
 * A negative FROM starts them under a jetty. */
export function forecourt(
  k: Kit,
  a: Vec2,
  b: Vec2,
  s0: number,
  s1: number,
  reach: number,
  from = 0,
  tint = 'flags:#c9c5bb'
) {
  if (k.scope === 'building') return
  const n = Math.ceil((s1 - s0) / 1.5)
  along(k, a, b, () =>
    terrain(k, () => {
      for (let i = 0; i < n; i++) {
        const [l, r] = [i, i + 1].map((j) => s0 + ((s1 - s0) * j) / n)
        k.convexGround(
          [
            [l, from],
            [l, reach],
            [r, reach],
            [r, from],
          ],
          -0.034,
          tint
        )
      }
    })
  )
}

/** A flat arch over an opening: the painted board between its curve and the fascia. */
function archBoard(
  k: Kit,
  l: number,
  r: number,
  spring: number,
  rise: number,
  top: number,
  z: number,
  tint: string
) {
  const n = 6,
    curve = Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const t = i / n
      return [r + (l - r) * t, spring + rise * (1 - (2 * t - 1) ** 2)]
    })
  for (let i = 0; i < n; i++) {
    const [a, b] = [curve[i], curve[i + 1]]
    plate(
      k,
      [
        [b[0], b[1]],
        [a[0], a[1]],
        [a[0], top],
        [b[0], top],
      ],
      [],
      tint,
      z
    )
  }
}

type Span = { l: number; r: number }
export type Bay =
  | (Span & { kind: 'glass'; lights: number })
  | (Span & { kind: 'door'; plain?: boolean })
  | (Span & { kind: 'brick' })
  | (Span & { kind: 'post' })
/** The shopfronts of 1976. FOOT gives the pavement along the wall. */
export function shopRow(
  k: Kit,
  bays: Bay[],
  {
    base,
    foot,
    head,
    top,
    paint = dark,
    set = 0,
    sill = 0.42,
    clear = false,
  }: {
    base: number
    foot: (s: number) => number
    head: number
    top: number
    paint?: string
    set?: number
    sill?: number
    /** One pane in place of the opaque infill when there is a room behind it. */
    clear?: boolean
  }
) {
  const z = set - 0.12
  for (const b of bays) {
    const { l, r } = b,
      x = (l + r) / 2,
      w = r - l,
      ground = foot(x)
    if (b.kind === 'brick') {
      k.box(x, (base + head) / 2, set - 0.14, w, head - base, 0.34, buff)
      continue
    }
    if (b.kind === 'post') {
      k.box(x, (base + head) / 2, set - 0.08, w, head - base, 0.26, paint)
      k.box(x, (ground + head) / 2, set + 0.055, w * 0.55, head - ground - 0.3, 0.03, paint)
      k.box(x, ground + 0.12, set - 0.05, w + 0.05, 0.24, 0.3, paint)
      continue
    }
    if (b.kind === 'door') {
      k.box(x, ground - 0.14, z - 0.05, w, 0.3, 0.5, 'stone:#a59c8c')
      if (clear) plate(k, rect(l, ground, r, head), [], 'plateGlass:#79959a', z - 0.2)
      else k.box(x, (ground + head) / 2, z - 0.2, w, head - ground, 0.04, 'shopWindow:#8a8071')
      for (const s of sides)
        k.box(x + s * (w / 2 - 0.05), (ground + head) / 2, z - 0.08, 0.1, head - ground, 0.24, paint)
      k.box(x, head - 0.06, z - 0.12, w - 0.2, 0.12, 0.2, paint)
      if (b.plain) {
        // One sheet of glass with a tall steel pull.
        k.rod(
          x - w / 2 + 0.24,
          ground + 0.3,
          z - 0.1,
          x - w / 2 + 0.24,
          ground + 2.1,
          z - 0.1,
          0.018,
          'metal:#c3c7c8'
        )
        k.box(x, ground + 0.06, z - 0.15, w - 0.2, 0.09, 0.05, 'metal:#a9adae')
      } else {
        const y = ground + 2.02
        k.box(x, y, z - 0.12, w - 0.2, 0.08, 0.14, paint)
        k.box(x, (ground + y) / 2, z - 0.14, 0.09, y - ground, 0.08, paint)
        for (const s of sides) {
          k.box(x + s * (w / 2 - 0.16), (ground + y) / 2, z - 0.14, 0.09, y - ground, 0.08, paint)
          k.box(x + s * (w / 4 - 0.03), ground + 0.36, z - 0.14, w / 2 - 0.12, 0.7, 0.05, paint)
          k.box(x + s * 0.09, ground + 1.05, z - 0.08, 0.025, 0.3, 0.03, 'metal:#b9bdbd')
        }
      }
      continue
    }
    // Arched lights over a plinth of bricks laid to a slope.
    const low = ground + sill
    if (clear) plate(k, rect(l, low, r, head), [], 'plateGlass:#79959a', z - 0.05)
    else k.box(x, (low + head) / 2, z - 0.05, w, head - low, 0.02, 'shopWindow:#9c907d')
    const each = w / b.lights
    for (let i = 0; i <= b.lights; i++)
      k.box(
        l + i * each + (i ? (i === b.lights ? -0.035 : 0) : 0.035),
        (low + head) / 2,
        z,
        0.07,
        head - low,
        0.12,
        paint
      )
    k.box(x, low + 0.05, z + 0.01, w, 0.1, 0.16, paint)
    for (let i = 0; i < b.lights; i++)
      archBoard(k, l + i * each + 0.03, l + (i + 1) * each - 0.03, head - 0.3, 0.19, head, z + 0.04, paint)
    const out = set + 0.13
    const p: Point[] = [
      [l, base, out],
      [r, base, out],
      [r, foot(r) + 0.03, out],
      [r, low, set - 0.05],
      [l, low, set - 0.05],
      [l, foot(l) + 0.03, out],
    ]
    const uv = (q: Point, n: number): Vec2 => [q[0], n]
    const rise = Math.hypot(sill, 0.18)
    k.tri(p[0], p[1], p[2], buff)
    k.tri(p[0], p[2], p[5], buff)
    k.tri(p[5], p[2], p[3], buff, [uv(p[5], 0), uv(p[2], 0), uv(p[3], rise)])
    k.tri(p[5], p[3], p[4], buff, [uv(p[5], 0), uv(p[3], rise), uv(p[4], rise)])
    k.tri([l, base, out], p[5], p[4], buff)
    k.tri([l, base, set - 0.05], [l, base, out], p[4], buff)
    k.tri([r, base, out], p[3], p[2], buff)
    k.tri([r, base, out], [r, base, set - 0.05], p[3], buff)
  }
  const l = Math.min(...bays.map((b) => b.l)),
    r = Math.max(...bays.map((b) => b.r)),
    x = (l + r) / 2
  k.box(x, (head + top) / 2, set - 0.03, r - l, top - head, 0.26, paint)
  k.box(x, top + 0.02, set + 0.02, r - l, 0.05, 0.4, lead)
}

/** Area railings before a wall, with their returns. */
export function areaRails(k: Kit, l: number, r: number, out: number, foot: number) {
  const n = Math.round((r - l) / 0.125)
  for (const y of [0.12, 1]) {
    k.box((l + r) / 2, foot + y, out, r - l, 0.035, 0.03, iron)
    for (const x of [l, r]) k.box(x, foot + y, out / 2, 0.03, 0.035, out, iron)
  }
  for (let i = 0; i <= n; i++) k.box(l + (i * (r - l)) / n, foot + 0.5, out, 0.018, 1.16, 0.018, iron)
}

/** One panel sunk in the render: four thin raised fillets. */
export function fillet(k: Kit, l: number, low: number, r: number, high: number, tint: string) {
  for (const y of [low, high]) k.box((l + r) / 2, y, 0.004, r - l, 0.035, 0.024, tint)
  for (const x of [l, r]) k.box(x, (low + high) / 2, 0.004, 0.035, high - low, 0.024, tint)
}

/** A flat-topped white dormer with lead cheeks, standing on a steep tile slope. */
export function boxDormer(
  k: Kit,
  s: number,
  sill: number,
  w: number,
  h: number,
  face: number,
  back: number,
  cols = 4,
  frame = joinery
) {
  const y = sill + h / 2,
    z = -face,
    deep = back - face
  k.box(s, y - 0.1, z - deep / 2 - 0.05, w + 0.24, h + 0.36, deep, lead)
  k.box(s, y, z - 0.02, w + 0.26, h + 0.24, 0.1, frame)
  k.box(s, y, z + 0.035, w, h, 0.02, glass)
  for (let i = 0; i <= cols; i++)
    k.box(s + (i / cols - 0.5) * w, y, z + 0.05, i % cols ? 0.025 : 0.055, h, 0.035, frame)
  for (let i = 0; i <= 4; i++)
    k.box(s, y + (i / 4 - 0.5) * h, z + 0.05, w, i === 2 ? 0.055 : 0.025, 0.036, frame)
  k.box(s, sill - 0.15, z + 0.06, w + 0.34, 0.06, 0.2, frame)
  k.box(s, sill + h + 0.16, z - deep / 2 + 0.05, w + 0.44, 0.08, deep + 0.26, lead)
}

/** Solid with upright sides and a level top. The ring runs as a map outline
 * does. OPEN lists the corners whose wall somebody else paints. */
export function prism(
  k: Kit,
  ring: Vec2[],
  low: number,
  high: number,
  wall: string,
  roof: string,
  open: Vec2[] = []
) {
  ring.forEach((a, i) => {
    if (!open.includes(a))
      along(k, a, ring[(i + 1) % ring.length], (w) => plate(k, rect(0, low, w, high), [], wall))
  })
  pitch(
    k,
    ring.map(([x, z]): Point => [x, high, z]),
    roof
  )
}

/** Boards along the raking edge of a gable or roof. */
export const verge = (k: Kit, a: Point, b: Point, tint: string, high = 0.2, thick = 0.05) =>
  strip(k, a, b, high, thick, tint)
