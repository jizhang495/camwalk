import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { combs, gaps, ranges, type Comb } from './edenBackwayPlan'
import { over, side } from './fitzroyParts'
import { level, light, wall, type Hole } from './fitzroySouthParts'
import { pitch, rect } from './magdaleneRiver'
import { along, strip } from './wallFrame'

// The saw-tooth houses on Portland Place and Eden Street Backway: pale grey-buff brick,
// one steep dark slope over each range behind a blue-grey metal edge, and tall bronze
// windows that turn the front corner on the first floor.
// https://www.geograph.org.uk/photo/8098541 (18 July 2025), seen along Portland Place
// Heights come from the 1 m survey. The doors in the courts, the garden side and the
// fronts on the Backway are estimates: that photograph shows only the street side of 1a to 1c.
const brick = 'gault:#cdc3ae',
  bronze = 'enamel:#5a544b',
  edge = 'metal:#53677a',
  sheet = 'metal:#6d7a86',
  clear = 'glass:#4d5f6b',
  pale = 'portland:#d8d2c6'

const pane = (cols = 1, rows = 1) => light({ cols, rows, paint: bronze, deep: 0.12, jamb: brick, sill: bronze, glass: clear, stile: 0.07, bar: 0.07 })

/** Front door of dark boards beside a narrow light. */
const door = (k: Kit, h: Hole) => {
  const w = h.r - h.l,
    y = (h.b + h.t) / 2
  k.box((h.l + h.r) / 2, y, -0.14, w, h.t - h.b, 0.05, 'enamel:#2f3336')
  for (const x of [h.l + 0.03, h.r - 0.4, h.r - 0.03]) k.box(x, y, -0.08, 0.06, h.t - h.b, 0.14, bronze)
  k.box((h.l + h.r) / 2, h.t - 0.03, -0.08, w, 0.06, 0.14, bronze)
  k.box(h.r - 0.215, y, -0.108, 0.3, h.t - h.b - 0.12, 0.02, clear)
  for (let i = 1; i < 6; i++) k.box(h.l + 0.03 + (i * (w - 0.46)) / 6, y, -0.112, 0.012, h.t - h.b - 0.1, 0.012, 'enamel:#24282b')
  k.box(h.r - 0.5, h.b + 1.02, -0.1, 0.03, 0.28, 0.04, 'metal:#b9bcbc')
  k.box((h.l + h.r) / 2, h.b - 0.05, 0, w + 0.1, 0.1, 0.5, 'stone:#aca79c')
}

export function comb(k: Kit, site: Feature) {
  const c = combs[site.id]
  const { a, b } = { a: c.frame.map([0, 0]), b: c.frame.map([1, 0]) }
  const ground = foundationLevel(site),
    live = k.scope === 'district'
  const grade = (p: Vec2) => (live ? walkHeight(...c.frame.map(p)) - ground : 0)
  along(k, a, b, () => paint(k, c, grade))
}

function paint(k: Kit, c: Comb, grade: (p: Vec2) => number) {
  const all = ranges(c),
    [near, far] = c.cross,
    mirror = c.side > 0
  const base = Math.min(...all.flatMap(([l, r]) => [grade([l, c.front]), grade([r, c.front]), grade([r, c.back])])) - 0.25
  const slope = (c.high - c.low) / c.wide
  /** Height of the slope of range I at S. */
  const top = (i: number, s: number) => c.high - Math.abs(s - c.tall[i]) * slope
  const topAt =
    (i: number) =>
    ([s]: Vec2) =>
      top(i, s)

  all.forEach(([l, r], i) => {
    const g = grade([(l + r) / 2, c.front - 0.3])
    const w = c.wide,
      // The corner window takes 1 m of the front and 1.75 m of the tall side.
      corner = { b: g + 2.35, t: g + 4.85 },
      across = 1.05,
      deep = 1.75
    const tallLeft = !mirror
    const front: Hole[] = [
      tallLeft
        ? { l: 0, r: across, ...corner, paint: () => {} }
        : { l: w - across, r: w, ...corner, paint: () => {} },
      tallLeft
        ? { l: w - 1.75, r: w - 0.35, b: g + 0.55, t: g + 1.75, paint: pane(2) }
        : { l: 0.35, r: 1.75, b: g + 0.55, t: g + 1.75, paint: pane(2) },
    ]
    wall(k, [l, c.front], [r, c.front], base, topAt(i), brick, front)

    // Tall wall. It stands clear in front of the cross range and rises over the flat roofs behind.
    const s = c.tall[i],
      reach = c.back - c.front
    const free = mirror ? i === all.length - 1 : i === 0
    const holes: Hole[] = [
      mirror
        ? { l: 0, r: deep, ...corner, paint: () => {} }
        : { l: reach - deep, r: reach, ...corner, paint: () => {} },
    ]
    if (mirror) wall(k, [s, c.front], [s, c.back], base, c.high, brick, holes)
    else wall(k, [s, c.back], [s, c.front], base, c.high, brick, holes)
    void free

    // Low wall on the other side.
    const q = mirror ? l : r
    if (mirror) wall(k, [q, c.back], [q, c.front], base, c.low, brick)
    else wall(k, [q, c.front], [q, c.back], base, c.low, brick)

    // Bronze frame round the corner, with a wide post on it.
    const x = s,
      inX = mirror ? -1 : 1
    const mid = (corner.b + corner.t) / 2,
      tall = corner.t - corner.b
    k.box(x + (inX * across) / 2, mid, -c.front - 0.1, across - 0.02, tall - 0.02, 0.03, clear)
    k.box(x + inX * 0.1, mid, -c.front - deep / 2, 0.03, tall - 0.02, deep - 0.02, clear)
    k.box(x + inX * 0.75, mid, -c.front - 0.9, 1.2, tall - 0.04, 1.5, 'matte:#2f363a')
    for (const y of [corner.b + 0.05, corner.t - 0.05]) {
      k.box(x + (inX * across) / 2, y, -c.front - 0.05, across, 0.1, 0.16, bronze)
      k.box(x + inX * 0.05, y, -c.front - deep / 2, 0.16, 0.1, deep, bronze)
    }
    k.box(x + inX * 0.09, mid, -c.front - 0.09, 0.2, tall, 0.2, bronze)
    k.box(x + inX * (across - 0.05), mid, -c.front - 0.05, 0.1, tall, 0.16, bronze)
    k.box(x + inX * 0.05, mid, -c.front - deep + 0.05, 0.16, tall, 0.1, bronze)
    k.box(x + inX * 0.05, mid, -c.front - deep * 0.52, 0.14, tall, 0.07, bronze)

    // Slope with its metal edges.
    pitch(
      k,
      [
        over([l - 0.03, c.front - 0.05], top(i, l)),
        over([r + 0.03, c.front - 0.05], top(i, r)),
        over([r + 0.03, c.back + 0.05], top(i, r)),
        over([l - 0.03, c.back + 0.05], top(i, l)),
      ],
      'slate:#7f8892'
    )
    for (const d of [c.front - 0.03, c.back + 0.03])
      strip(k, over([l, d], top(i, l) - 0.05), over([r, d], top(i, r) - 0.05), 0.2, 0.1, edge)
    strip(k, over([s, c.front - 0.06], c.high - 0.04), over([s, c.back + 0.06], c.high - 0.04), 0.22, 0.14, edge)
    strip(k, over([q, c.front - 0.06], c.low - 0.03), over([q, c.back + 0.06], c.low - 0.03), 0.12, 0.16, edge)

    // Garden end of the range.
    if (c.back > far) {
      const h = grade([(l + r) / 2, c.back + 0.3])
      wall(k, [r, c.back], [l, c.back], base, topAt(i), brick, [
        { l: 0.55, r: 2.95, b: h + 0.05, t: h + 2.2, paint: pane(3) },
        { l: mirror ? 0.6 : 1.6, r: mirror ? 2.1 : 3.1, b: h + 2.95, t: h + 4.15, paint: pane(2) },
      ])
    }
  })

  // Cross range: a flat roof with a metal edge, seen between and behind the ranges.
  const [e0, e1] = c.ends
  level(k, [[e0, near], [e1, near], [e1, far], [e0, far]], c.flat, sheet, 1)
  const free = [...gaps(c), ...(e1 > all[all.length - 1][1] + 0.1 ? [[all[all.length - 1][1], e1] as Vec2] : [])]
  for (const [l, r] of free) {
    const lobby = l < all[all.length - 1][1] - 0.01
    const m = r - l,
      g = grade([(l + r) / 2, c.lobby - 0.4]),
      h = grade([(l + r) / 2, far + 0.3])
    // Upper wall over the lobby, with one low window.
    wall(k, [l, near], [r, near], base, c.flat, brick, m > 1.5 ? [{ l: m / 2 - 0.55, r: m / 2 + 0.55, b: g + 3.4, t: g + 4.5, paint: pane(2) }] : [])
    wall(k, [r, far], [l, far], base, c.flat, brick, m > 1.5 ? [
      { l: m / 2 - 0.7, r: m / 2 + 0.7, b: h + 0.05, t: h + 2.2, paint: pane(2) },
      { l: m / 2 - 0.55, r: m / 2 + 0.55, b: h + 3.2, t: h + 4.4, paint: pane(2) },
    ] : [])
    for (const d of [near, far]) strip(k, over([l, d], c.flat), over([r, d], c.flat), 0.18, 0.14, edge)
    if (!lobby) continue
    const x = m / 2
    wall(k, [l, c.lobby], [r, c.lobby], base, c.porch, brick, [
      { l: x - 0.72, r: x + 0.72, b: g + 0.02, t: g + 2.25, paint: door },
    ])
    level(k, [[l, c.lobby], [r, c.lobby], [r, near], [l, near]], c.porch, sheet, 1)
    strip(k, over([l, c.lobby], c.porch), over([r, c.lobby], c.porch), 0.18, 0.14, edge)
    k.box(l + 0.3, g + 1.95, -c.lobby + 0.05, 0.1, 0.16, 0.08, 'metal:#33383b')
  }
  // Behind the row without rear ranges, the cross range closes the ranges too.
  if (c.back <= far)
    for (const [l, r] of all) {
      const h = grade([(l + r) / 2, far + 0.3])
      wall(k, [r, far], [l, far], base, ([s]) => Math.max(c.flat, top(c.tall.findIndex((t) => Math.abs(s - t) <= c.wide), s)), brick, [
        { l: 0.5, r: 2.9, b: h + 0.05, t: h + 2.2, paint: pane(3) },
        { l: 1.1, r: 2.5, b: h + 3.1, t: h + 4.4, paint: pane(2) },
      ])
    }
  // Ends of the cross range.
  if (e1 > all[all.length - 1][1] + 0.1) {
    wall(k, [e1, near], [e1, far], base, c.flat, brick)
    strip(k, over([e1, near], c.flat), over([e1, far], c.flat), 0.18, 0.14, edge)
  }
  void rect
  void side
  void pale
}
