import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { kerbside } from './castleEndGround'
import { downpipe, onLine, plane, side, type Item } from './catharineParts'
import { door, lights, sill, stack, type Bands, type Site } from './gwydirParts'
import { coat, dim, type Point } from './homeFinish'
import { trim } from './shellyParts'
import { edgeBrick } from './castleRowParts'

// 12 to 17 Albion Row, small houses with half-hipped gables to the street.
// Seen from the yard across the street only: https://www.guildproperty.co.uk/properties/3595062
// (no date on the page) shows two of these gables, their clay tiles, the brackets under
// the hips, barred white casements, gault brick and tall stacks.
// Measured: ridges, eaves and rear wings in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: everything on the ground floor, all doors, and Nos. 12 to 14 after their neighbours.
const gault = coat('gault:#b5a078'),
  walls: Bands = [[99, gault]],
  clay = coat('plain:#7f4b3b'),
  cap = '#99583f',
  white = '#eeece4'

/** White casement with glazing bars and a brick sill. */
const barred = (at: number, w: number, low: number, top: number, parts = 2): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.09,
  paint: (k, o) => {
    lights(k, o, { frame: white, parts, bars: Math.max(2, Math.round((top - low) / 0.36)) })
    for (let i = 0; i < parts; i++) k.box(at - w / 2 + ((i + 0.5) * w) / parts, (low + top) / 2, -0.062, 0.024, top - low - 0.12, 0.028, white) // prettier-ignore
    sill(k, o, dim(edgeBrick, 0.95), 0.06, 0.1, 0.08)
  },
})
const front = (at: number, top: number, paint: string): Item => ({
  from: at - 0.46,
  to: at + 0.46,
  top,
  deep: 0.14,
  paint: (k, o) =>
    door(k, { ...o, low: o.low + 0.012 }, { paint, frame: white, kind: 'glazed', step: '#a9a397' }),
})
type Range = [number, number]
export type Plan = {
  /** Gable to the street: its ends along the front, ridge, and side eaves. */
  gable: Range
  ridge: number
  eaves: number
  /** Depth of the main part. */
  deep: number
  /** Low front beside the gable, under a long slope that rises to its own ridge. */
  strip?: { at: Range; ridge: number; run: number }
  /** Lower wing behind. */
  wing: { at: Range; deep: number; eaves: number }
  /** Low room beside the right wall: its end along the front, and its two ends in depth. */
  side?: [number, number, number]
  doors: [number, string][]
  windows: number[]
  stacks: [number, number][]
}
/** The part of a pair between two lines along its front. */
export function hipped(k: Kit, s: Site, o: Plan, [from, to]: Range) {
  const y = s.grade((Math.max(from, 0) + Math.min(to, s.width)) / 2, 0.8),
    [l, r] = o.gable,
    c = (l + r) / 2,
    half = (r - l) / 2,
    e = y + o.eaves,
    top = y + o.ridge,
    tilt = (top - e) / half,
    hip = top - 1.42,
    tie = (top - hip) / tilt,
    deep = -o.deep,
    out = 0.42
  const lay = (h: (x: number, z: number) => number, ...plan: Vec2[]) => {
    const part = trim(plan, [1, 0, -from], [-1, 0, to])
    if (part.length > 2) plane(k, s, clay, e, ...part.map(([x, z]): Point => [x, h(x, z), z]))
  }
  const on = (x: number) => x > from && x < to
  /** Wall along the front or the rear, cut at the party line. */
  const wall = (
    z: number,
    [a, b]: Range,
    tops: Vec2[] | number,
    items: Item[],
    behind = false,
    base?: number
  ) => {
    const [p, q] = [Math.max(a, from), Math.min(b, to)]
    if (q - p < 0.02) return
    const high = (x: number) => {
      if (typeof tops === 'number') return tops
      const i = Math.max(
          1,
          tops.findIndex((t) => t[0] >= x - 1e-9)
        ),
        [u, v] = [tops[i - 1], tops[i]]
      return u[1] + ((v[1] - u[1]) * (x - u[0])) / (v[0] - u[0])
    }
    const inner =
      typeof tops === 'number' ? [] : tops.map((t) => t[0]).filter((x) => x > p + 1e-6 && x < q - 1e-6)
    const line = [p, ...inner, q].map((x): Vec2 => [behind ? q - x : x - p, high(x)])
    if (behind) line.reverse()
    const kept = items
      .filter((i) => on((i.from + i.to) / 2))
      .map((i) => {
        const at = (i.from + i.to) / 2,
          w = i.to - i.from,
          x = behind ? q - at : at - p
        return { i, x, w, at }
      })
    // Every fitting draws round its own middle, so move the whole fitting with its opening.
    side(k, s, behind ? [q, z] : [p, z], behind ? [p, z] : [q, z], {
      tops: line,
      bands: walls,
      base,
      items: kept.map(({ i, x, w, at }) => ({
        ...i,
        from: x - w / 2,
        to: x + w / 2,
        paint: (kit, op, own) => kit.at(x - at, 0, 0, 0, () => i.paint(kit, { ...op, x: at }, own)),
      })),
    }) // prettier-ignore
  }
  const roof = (x: number) => top - Math.abs(x - c) * tilt
  // Street gable below its half hip.
  const face: Vec2[] = [[l, e], [c - tie, hip], [c + tie, hip], [r, e]] // prettier-ignore
  wall(0, o.gable, face, [
    barred(c, 1.25, hip - 1.35, hip - 0.12, 2),
    ...o.windows.filter((x) => x > l && x < r).map((x) => barred(x, 1.35, y + 0.95, y + 2.15, 3)),
    ...o.doors.filter(([x]) => x > l && x < r).map(([x, paint]) => front(x, s.grade(x, 0.5) + 2.1, paint)),
  ])
  // The hip has the pitch of the sides, so that its edges run at half a right angle.
  const back = 0.14 - tie
  lay((x) => roof(x), [l - 0.3, 0.14], [c - tie, 0.14], [c, back], [c, deep], [l - 0.3, deep])
  lay((x) => roof(x), [r + 0.3, 0.14], [r + 0.3, deep], [c, deep], [c, back], [c + tie, 0.14])
  // Hip over the window, on curved brackets.
  const drop = (z: number) => top - ((z - back) * (top - hip)) / (0.14 - back)
  const wide = tie + out - 0.14
  lay((_, z) => drop(z), [c - wide, out], [c + wide, out], [c, back])
  const eave = drop(out)
  const bar = (a: number, b: number, h: number, z: number, high: number, thick: number, tint: string) => {
    const [p, q] = [Math.max(a, from), Math.min(b, to)]
    if (q > p) k.box((p + q) / 2, h, z, q - p, high, thick, tint)
  }
  bar(c - wide, c + wide, eave - 0.05, out - 0.02, 0.1, 0.07, white)
  for (let i = 0; i < 4; i++) {
    const x = c - tie * 0.94 + (i * tie * 1.88) / 3
    if (!on(x)) continue
    k.rod(x, eave - 0.62, 0.02, x, eave - 0.3, 0.13, 0.02, white, 5)
    k.rod(x, eave - 0.3, 0.13, x, eave - 0.07, out - 0.06, 0.02, white, 5)
  }
  const hipRod = (a: Point, b: Point) => k.rod(a[0], a[1] + 0.02, a[2], b[0], b[1] + 0.02, b[2], 0.075, cap, 6)
  if (on(c - 0.01)) {
    hipRod([c, top, back], [c, top, deep])
    hipRod([c - wide, eave, out], [c, top, back])
  }
  if (on(c + 0.01)) hipRod([c + wide, eave, out], [c, top, back])
  for (const t of [-1, 1]) {
    const x = t < 0 ? l - 0.3 : r + 0.3
    if (!on(c + t * (half - 0.1))) continue
    // White edge boards of the gable below the hip.
    const [p, q]: Point[] = [[x, roof(x) - 0.06, 0.16], [c + t * tie, hip - 0.06, 0.16]] // prettier-ignore
    k.rod(p[0], p[1], p[2], q[0], q[1], q[2], 0.05, white, 4)
    k.box(x, roof(x) - 0.05, (0.14 + deep) / 2, 0.1, 0.09, -deep, '#2a2c2e')
  }
  const strip = o.strip
  const flank = (x: number, right: boolean, z0: number, z1: number, tops: Vec2[] | number) => {
    if (!on(x + (right ? -0.05 : 0.05))) return
    const line =
      typeof tops === 'number' ? tops : right ? tops : tops.map(([d, h]): Vec2 => [z0 - z1 - d, h]).reverse()
    side(k, s, right ? [x, z0] : [x, z1], right ? [x, z1] : [x, z0], { tops: line, bands: walls })
  }
  if (strip) {
    const [a, b] = strip.at,
      rise = (y + strip.ridge - (y + 2.75)) / strip.run,
      up = (_: number, z: number) => (z > -strip.run ? y + 2.75 - z * rise : y + strip.ridge + (z + strip.run) * 0.62), // prettier-ignore
      right = a > c,
      end = right ? b : a
    wall(0, strip.at, y + 2.75, o.doors.filter(([x]) => x > a && x < b).map(([x, paint]) => front(x, s.grade(x, 0.5) + 2.1, paint))) // prettier-ignore
    const edge = right ? end + 0.12 : end - 0.12,
      inside = right ? a - 0.05 : b + 0.05
    lay(up, [inside, 0.3], [edge, 0.3], [edge, -strip.run], [inside, -strip.run])
    lay(up, [inside, -strip.run], [edge, -strip.run], [edge, deep - 0.25], [inside, deep - 0.25])
    bar(Math.min(inside, edge), Math.max(inside, edge), up(0, 0.3) - 0.05, 0.31, 0.1, 0.1, '#2a2c2e')
    if (on(right ? edge - 0.2 : edge + 0.2))
      hipRod([inside, y + strip.ridge, -strip.run], [edge, y + strip.ridge, -strip.run])
    flank(end, right, 0, deep, [[0, y + 2.75], [strip.run, y + strip.ridge], [-deep, up(0, deep)]]) // prettier-ignore
    wall(deep, strip.at, up(0, deep), [barred((a + b) / 2, 0.9, y + 1.0, y + 2.1, 2)], true)
    // Side of the gable over the low slope.
    if (on(right ? r - 0.05 : l + 0.05)) side(k, s, right ? [r, 0] : [l, deep], right ? [r, deep] : [l, 0], { tops: e, bands: walls, base: y + 2.4 }) // prettier-ignore
  }
  if (!strip || strip.at[0] > c) flank(l, false, 0, deep, e)
  if (!strip || strip.at[0] < c) flank(r, true, 0, deep, e)
  if (o.side && on(o.side[0] - 0.1)) {
    const [x, z0, z1] = o.side,
      [low, high] = [y + 2.25, y + 3.0],
      n = x - r
    side(k, s, [x, z0], [x, z1], { tops: low, bands: walls })
    side(k, s, [r, z0], [x, z0], { tops: [[0, high], [n, low]], bands: walls }) // prettier-ignore
    side(k, s, [x, z1], [r, z1], { tops: [[0, low], [n, high]], bands: walls }) // prettier-ignore
    const over = low - (0.15 * (high - low)) / n
    plane(k, s, clay, low, [x + 0.15, over, z0 + 0.1], [x + 0.15, over, z1 - 0.1], [r, high, z1 - 0.1], [r, high, z0 + 0.1]) // prettier-ignore
  }
  // Rear gable over the wing.
  const [wl, wr] = o.wing.at,
    m = (wl + wr) / 2,
    we = y + o.wing.eaves,
    wt = we + ((wr - wl) / 2) * 0.62,
    far = deep - o.wing.deep
  wall(deep, o.gable, [[l, e], [c, top], [r, e]], [barred(l + 0.9, 0.9, y + 1.0, y + 2.1, 2)], true) // prettier-ignore
  const low = (x: number) => wt - Math.abs(x - m) * 0.62
  lay(low, [wl - 0.25, far - 0.15], [m, far - 0.15], [m, deep + 0.4], [wl - 0.25, deep + 0.02])
  lay(low, [m, far - 0.15], [wr + 0.25, far - 0.15], [wr + 0.25, deep + 0.02], [m, deep + 0.4])
  wall(far, o.wing.at, [[wl, we], [m, wt], [wr, we]], [wl + 1.0, wr - 1.0].flatMap((x) => [barred(x, 1.0, y + 0.95, y + 2.1, 2), barred(x, 0.9, we - 1.15, we - 0.1, 2)]), true) // prettier-ignore
  flank(wl, false, deep, far, we)
  flank(wr, true, deep, far, we)
  if (on(m)) hipRod([m, wt, far - 0.15], [m, wt, deep])
  for (const [x, z] of o.stacks) if (on(x)) stack(k, { x, z, wide: 0.6, long: 1.15, low: roof(Math.max(l, Math.min(r, x))) - 0.8, top: top + 1.15, pots: 3, brick: gault, clay: '#b08a5c' }) // prettier-ignore
  for (const x of [l + 0.12, r - 0.12])
    if (on(x)) k.at(x, 0, 0, 0, () => downpipe(k, 0, s.grade(x, 0.4), e - 0.25))
}

const seventeen: Plan = { gable: [0, 5.5], ridge: 6.9, eaves: 4.7, deep: 8.84, wing: { at: [1.9, 5.45], deep: 3.55, eaves: 4.4 }, doors: [[1.0, '#33503f']], windows: [3.5], stacks: [[5.1, -4.6]] } // prettier-ignore
const middle: Plan = { gable: [0, 6.2], ridge: 6.85, eaves: 4.45, deep: 8.75, strip: { at: [6.2, 8.12], ridge: 6.2, run: 6.6 }, wing: { at: [1.05, 5.9], deep: 4.1, eaves: 3.9 }, doors: [[0.95, '#5c2b2b'], [7.15, '#2f4a63']], windows: [2.5, 5.05], stacks: [[3.75, -5.6]] } // prettier-ignore
const upper: Plan = { gable: [1.8, 7.96], ridge: 6.75, eaves: 4.4, deep: 9.8, strip: { at: [0, 1.8], ridge: 6.2, run: 7 }, side: [9, -5.95, -9.15],
  wing: { at: [1.15, 7.45], deep: 4.5, eaves: 3.9 }, doors: [[0.9, '#3b3a38'], [6.95, '#33503f']], windows: [3.1, 5.5], stacks: [[4.67, -5.8]] } // prettier-ignore
const twelve: Plan = { gable: [0, 4.88], ridge: 6.45, eaves: 4.5, deep: 9.45, wing: { at: [0.7, 3.5], deep: 3.95, eaves: 4.3 }, doors: [[0.95, '#5c2b2b']], windows: [3.3], stacks: [[0.4, -5]] } // prettier-ignore

const pairs: Record<string, { ends: [Vec2, Vec2]; plan: Plan; part: Range }> = {
  w192254243: { ends: [[-380.7, -867.1], [-384.6, -863.2]], plan: seventeen, part: [-9, 99] }, // prettier-ignore
  w192254240: { ends: [[-385.1, -862.7], [-391.1, -857.2]], plan: middle, part: [-9, 3.75] }, // prettier-ignore
  w192254241: { ends: [[-385.1, -862.7], [-391.1, -857.2]], plan: middle, part: [3.75, 99] }, // prettier-ignore
  w192254244: { ends: [[-393.1, -856.3], [-398.8, -850.7]], plan: upper, part: [-9, 4.67] }, // prettier-ignore
  w192254246: { ends: [[-393.1, -856.3], [-398.8, -850.7]], plan: upper, part: [4.67, 99] }, // prettier-ignore
  w192254239: { ends: [[-400, -848.6], [-402.8, -844.6]], plan: twelve, part: [-9, 99] }, // prettier-ignore
}
export function albionHouse(k: Kit, b: Feature) {
  const { ends, plan, part } = pairs[b.id]
  onLine(k, b, ...ends, (s) => hipped(k, s, plan, part))
  if (k.scope === 'district' && b.id === 'w192254243') kerbside(k, [[-380.7, -867.1], [-384.6, -863.2], [-391.1, -857.2], [-398.8, -850.7], [-402.8, -844.6]], ['w1587152503', 'w3792617']) // prettier-ignore
}
