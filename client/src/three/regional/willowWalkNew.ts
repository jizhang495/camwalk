import type { Feature } from '../../geo'
import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { chimney, flagged, ridgeTiles, roof } from './earlStreetParts'
import { gateAt, gateHigh, gates, shortRow } from './dollsClosePlan'
import {
  dark,
  doorcase,
  eavesLine,
  gauged,
  lead,
  newer,
  red,
  sash,
  slate,
  sooty,
  steps,
} from './dollsCloseParts'
import { blindWindow, roundDoor } from './emmanuelRoadParts'
import { panelledDoor } from './jesusLaneHouses'
import { brick, door, downpipe, gable, groove, onFront, strip, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// The later houses at the west end of Willow Walk: 7 to 9 Short Street with 1 Willow Walk,
// the pair between them and the old terrace, and the coach house behind.
// https://www.geograph.org.uk/photo/8226630 (26 December 2025, from the south-west)
// https://capturingcambridge.org/the-kite/short-street/short-street/ (3 to 9 Short Street)
// https://capturingcambridge.org/the-kite/willow-walk/willow-walk/ (the west end, 2026)
// https://cambridge2000.com/cambridge2000/html/0004/P4060523.html (April 2000, the blue
// door with its hood, the white gate and the brick piers beside No 2)
// Heights follow the 2022 survey, which has the pair 1.3 m narrower than the map. A wall
// and a gate fill the rest, as in the photographs. Estimates: all backs, and the coach house,
// of which no photograph was found.
const pale = 'stock:#e8e4cb',
  stone = 'stone:#dedbd2',
  white = '#eeece4'
const T = 5.72,
  R = 7.5
/** Walls of this row share one level, so take the height over each foundation. */
const lift = (site: Feature) => foundationLevel(site) - 4

type Front = { tint: string; panes: [columns: number, rows: number]; rail?: boolean }
const fronts: Record<string, Front> = {
  // No 7, green door and small panes
  w303098377: { tint: '#2f5a45', panes: [3, 2], rail: true },
  // No 8, black door
  w303098378: { tint: '#1f2226', panes: [1, 1], rail: true },
  // No 9, navy door
  w303098379: { tint: '#27335c', panes: [1, 1], rail: true },
}

/** Handrails of thin iron beside the steps. */
function handrail(k: Kit, x: number, ground: number, top: number) {
  for (const s of [-1, 1]) {
    const u = x + s * 0.68
    k.rod(u, top + 0.85, 0.06, u, ground + 0.85, 0.62, 0.015, dark, 5)
    k.box(u, ground + 0.42, 0.62, 0.026, 0.86, 0.026, dark)
    k.rod(u, top + 0.45, 0.06, u, ground + 0.45, 0.62, 0.01, dark, 5)
  }
}

/** Set out a house between its party walls on the common line of the row. */
function inRow(k: Kit, site: Feature, draw: (w: number, base: number, grade: Grade) => void) {
  const { from, to, parties } = shortRow,
    [l, r] = parties[site.id],
    yaw = yawOf(from, to),
    [c, s] = [Math.cos(yaw), Math.sin(yaw)],
    [x0, z0] = [from[0] + l * c, from[1] - l * s],
    p = site.points,
    level = foundationLevel(site),
    street = k.scope === 'district'
  const base = street
    ? Math.min(...p.map((q, i) => wallFooting(q, p[(i + 1) % p.length], level, -0.16)))
    : -0.02
  k.at(x0, 0, z0, yaw, () =>
    draw(r - l, base, (x, z) => (street ? walkHeight(x0 + x * c + z * s, z0 - x * s + z * c) - level : 0))
  )
}

export function shortStreetHouse(k: Kit, site: Feature) {
  const p = site.points
  flagged(k, p[3], p[0], ['w3986766'], [0, site.id === 'w303098380' ? 1.3 : 0])
  if (site.id === 'w303098380') flagged(k, p[0], p[1], ['w3986869'], [1.5, 2.7])
  const down = lift(site),
    top = T - down,
    ridge = R - down
  inRow(k, site, (w, base, grade) => {
    const deep = 9.2,
      back = 4.6
    const upper = (x: number) => opening(x, 0.88, 3.8 - down, 5.24 - down, 0.12),
      lower = (x: number) => opening(x, 0.88, 1.22 - down, 2.62 - down, 0.12)
    const style = fronts[site.id]
    const glazed = (o: Opening, panes: [number, number] = [3, 2]) => {
      sash(k, o, Math.round(w * 9 + o.x), ...panes)
      k.box(o.x, o.sill - 0.11, 0.05, o.w + 0.24, 0.07, 0.14, stone)
      gauged(k, o, pale)
    }
    if (style) {
      const x = 1.2,
        entry = 2.95,
        foot = Math.max(grade(entry, 0.3) + 0.18, 0.36 - down)
      const way = opening(entry, 0.9, foot, foot + 2.2, 0.16)
      brick(k, [0, 0], [w, 0], base, top, newer, [upper(x), lower(x), way], (o) =>
        o.sill === foot ? doorcase(k, o, style.tint, { hood: 0.3, light: 0.26 }) : glazed(o, style.panes)
      )
      steps(k, entry, foot - 0.02, grade(entry, 0.4), 1.2)
      if (style.rail) handrail(k, entry, grade(entry, 0.6), foot)
      roof(
        k,
        { l: 0, r: w, L: 0, R: w, dl: deep, dr: deep },
        [
          [0, top],
          [back, ridge],
          [deep, top],
        ],
        newer,
        { near: 0.24, rear: 0.2, ends: [top - 0.4, top - 0.4] }
      )
      ridgeTiles(k, 0, w, back, ridge)
      // Rear, two windows above a window and a door.
      const g = grade(w / 2, -deep - 0.4) + 0.12
      brick(
        k,
        [w, -deep],
        [0, -deep],
        base,
        top,
        newer,
        [upper(1), upper(2.9), lower(1), opening(2.9, 0.88, g, g + 2.05, 0.12)],
        (o) => (o.sill === g ? door(k, o, 'enamel:' + style.tint, { light: 0.3, bars: 2 }) : glazed(o))
      )
      // The end wall over the lower roof of No 6.
      if (site.id === 'w303098377') brick(k, [0, -deep], [0, 0], base, top, newer)
      eavesLine(k, 0, w, top, white, 0.2)
      k.box(w / 2, top - 0.05, -deep - 0.2, w, 0.1, 0.1, dark)
      if (site.id === 'w303098377')
        chimney(k, 0.5, 4.2, [0.62, 1.1], ridge - 0.6, ridge + 0.95, [red, red, red], 'stock:#a9b0a4', 0.5)
      if (site.id === 'w303098379')
        chimney(k, w - 0.4, 4.9, [0.55, 0.9], ridge - 0.6, ridge + 0.9, [red], newer, 0.55)
      if (site.id === 'w303098377') downpipe(k, 0.12, 0, grade(0.12, 0.2), top - 0.1, dark)
      return
    }
    // 1 Willow Walk: one window to Short Street, and a door and a window round the corner.
    brick(k, [0, 0], [w, 0], base, top, newer, [upper(1.7), lower(1.7)], (o) => glazed(o))
    const turn = -deep,
      side = (x: number) => ({ ...upper(x), x }),
      foot = Math.max(grade(w + 0.3, -1.45) + 0.16, 0.3 - down)
    const way = opening(1.42, 0.92, foot, foot + 2.25, 0.16)
    brick(k, [w, 0], [w, -5.7], base, top, newer, [way, side(4.35), lower(4.35)], (o) => {
      if (o.sill !== foot) return glazed(o)
      door(k, o, 'enamel:#26356a', { light: 0.02, bars: 1, frame: white })
      // Lead hood on two shaped brackets.
      for (const s of [-1, 1]) {
        k.box(o.x + s * 0.56, foot + 1.08, 0.03, 0.16, 2.2, 0.08, white)
        k.box(o.x + s * 0.56, o.head + 0.02, 0.2, 0.09, 0.24, 0.36, white, 0.35)
      }
      k.box(o.x, o.head + 0.15, 0.27, 1.5, 0.09, 0.6, white)
      k.box(o.x, o.head + 0.23, 0.28, 1.58, 0.05, 0.66, lead, 0.09)
      k.box(o.x, foot - 0.07, 0.16, 1.2, 0.16, 0.4, stone)
    })
    // Shallow blind panels, two above and one below.
    const blind = (x: number, o: Opening) => ({ ...o, x, w: 0.92, depth: 0.05 })
    brick(
      k,
      [w, -5.7],
      [w, turn],
      base,
      top,
      newer,
      [blind(1.55, upper(0)), blind(1.55, lower(0))],
      (o) => blindWindow(k, o, newer, 'stock:#d0ccab'),
      newer
    )
    k.at(w, 0, -1.42, Math.PI / 2, () => {
      k.box(0, 4.52 - down, 0.004, 0.98, 1.5, 0.012, 'stock:#cbc7a6')
      k.box(0, 4.52 - down, 0.008, 0.88, 1.4, 0.012, newer)
    })
    // Brick strips on both sides of the corner and at the far end.
    strip(k, w - 0.46, 0.9, 0.07, Math.max(base, grade(w - 0.4, 0.3) - 0.1), top - 0.02, newer)
    k.at(w, 0, 0, Math.PI / 2, () => {
      strip(k, 0.24, 0.62, 0.07, Math.max(base, grade(w + 0.3, -0.3) - 0.1), top - 0.02, newer)
      strip(k, deep - 0.42, 0.82, 0.07, Math.max(base, grade(w + 0.3, -deep + 0.4) - 0.1), top - 0.02, newer)
      downpipe(k, 0.42, 0.07, grade(w + 0.3, -0.4), top - 0.1, dark)
      downpipe(k, deep - 0.06, 0, grade(w + 0.3, -deep + 0.1), top - 0.1, dark)
      eavesLine(k, -0.24, deep + 0.2, top, white, 0.22)
    })
    brick(k, [w, turn], [0, turn], base, top, newer, [upper(1.4), lower(1.4)], (o) => glazed(o))
    const o = 0.26,
      low = top - 0.06,
      apex: Point = [0.02, ridge, -back],
      a: Point = [0, low, o],
      b: Point = [w + o, low, o],
      c: Point = [w + o, low, turn - o],
      d: Point = [0, low, turn - o]
    slope(k, slate, a, b, apex)
    slope(k, slate, b, c, apex)
    slope(k, slate, c, d, apex)
    for (const v of [b, c]) k.rod(...v, ...apex, 0.075, 'slate:#77767a', 6)
    eavesLine(k, 0, w + 0.24, top, white, 0.22)
    k.box(w / 2, top - 0.05, turn - 0.22, w, 0.1, 0.1, dark)
  })
  return true
}

/** The two narrow houses beside No 2. The second stands at the gate wall. */
export function infillHouse(k: Kit, site: Feature) {
  const east = site.id === 'w172306876'
  flagged(k, site.points[0], site.points[1], ['w3986869'], [0, east ? 0.8 : 0])
  onFront(k, site, 0, (mapped, base, grade) => {
    const w = east ? mapped - 1.35 : mapped - 0.55,
      l = east ? -0.55 : 0,
      r = l + w + (east ? 0.55 : 0),
      deep = 10.1,
      half = deep / 2,
      top = 5.75,
      ridge = 7.4
    const at = east ? r - 0.98 : r - 0.95,
      light = east ? l + 1.15 : l + 1.1,
      foot = grade(at, 0.3) + 0.2
    const upper = (x: number) => opening(x - l, 0.92, 3.95, 5.32, 0.12),
      lower = (x: number) => opening(x - l, 0.92, 1.35, 2.85, 0.12),
      way = opening(at - l, 0.92, foot, foot + 2.32, 0.15)
    brick(k, [l, 0], [r, 0], base, top, newer, [upper(light), lower(light), way], (o) => {
      if (o.sill !== foot) {
        sash(k, o, east ? 1 : 2)
        k.box(o.x, o.sill - 0.11, 0.05, o.w + 0.24, 0.07, 0.14, stone)
        return gauged(k, o, pale)
      }
      door(k, o, east ? 'enamel:#2c49a8' : 'enamel:#e3e2db', { light: 0.26, bars: 1, frame: white })
      k.box(o.x, o.head + 0.24, 0.32, 1.72, 0.1, 0.66, white)
      k.box(o.x, o.head + 0.31, 0.33, 1.8, 0.045, 0.72, lead)
      for (const s of [-1, 1]) {
        k.box(o.x + s * 0.55, foot + 1.12, 0.03, 0.14, 2.3, 0.07, white)
        k.box(o.x + s * 0.66, o.head + 0.06, 0.07, 0.08, 0.34, 0.12, white)
        k.box(o.x + s * 0.66, o.head + 0.09, 0.24, 0.07, 0.1, 0.4, white, 0.55)
      }
      k.box(o.x, foot - 0.09, 0.14, 1.15, 0.18, 0.36, stone)
    })
    const g = grade((l + r) / 2, -deep - 0.4) + 0.12
    brick(
      k,
      [r, -deep],
      [l, -deep],
      base,
      top,
      newer,
      [
        opening(0.9, 0.9, 3.95, 5.25, 0.1),
        opening(w - 0.8, 0.9, 3.95, 5.25, 0.1),
        opening(0.95, 1, g, g + 2.1, 0.1),
        opening(w - 0.85, 0.95, 1.2, 2.7, 0.1),
      ],
      (o) => (o.sill === g ? door(k, o, 'enamel:#e3e2db', { light: 0.5, bars: 2 }) : sash(k, o))
    )
    if (east) brick(k, [r, 0], [r, -deep], base, top - 0.1, newer)
    else brick(k, [l, -deep], [l, 0], base, top - 0.1, newer)
    roof(
      k,
      { l, r, L: l, R: r, dl: deep, dr: deep },
      [
        [0, top],
        [half, ridge],
        [deep, top],
      ],
      newer,
      { near: 0.24, rear: 0.2, ends: [top - 0.12, top - 0.12] }
    )
    ridgeTiles(k, l, r, half, ridge)
    eavesLine(k, l, r, top, white, 0.2)
    k.box((l + r) / 2, top - 0.05, -deep - 0.2, r - l, 0.1, 0.1, dark)
    if (!east) {
      chimney(k, 0.42, half - 0.1, [0.5, 1], ridge - 0.7, ridge + 0.75, [red, red, red], newer, 0.55)
      downpipe(k, 0.1, 0, grade(0.1, 0.2), top - 0.1, dark)
    } else downpipe(k, r - 0.12, 0, grade(r - 0.1, 0.2), top - 0.1, dark)
  })
  if (k.scope === 'district') sideGate(k, site, east ? 'no2' : 'no1')
  return true
}

/** The wall and the shut door across the gap to the next house. */
function sideGate(k: Kit, site: Feature, name: keyof typeof gates) {
  const at = gateAt(name),
    [a, b] = gates[name],
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    ground = Math.min(k.ground(...at(-w / 2, 0.2)), k.ground(...at(w / 2, 0.2))) - foundationLevel(site)
  const base = ground - 0.2,
    top = ground + gateHigh
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    if (name === 'no2') {
      // A pale pier, older bricks of many colours, and a white boarded door with its letter plate.
      const x = 0.42,
        o = opening(x + w / 2, 0.92, ground + 0.06, ground + 2.12, 0.1)
      brick(k, [-w / 2, 0], [-w / 2 + 0.75, 0], base, top, newer)
      brick(
        k,
        [-w / 2 + 0.75, 0],
        [w / 2, 0],
        base,
        top - 0.06,
        'stock:#aab0a5',
        [{ ...o, x: o.x - 0.75 }],
        (h) => {
          k.box(h.x, (h.sill + h.head) / 2, -0.08, h.w, h.head - h.sill, 0.05, 'enamel:#ecebe4')
          for (let i = 1; i < 6; i++)
            k.box(
              h.x + (i / 6 - 0.5) * h.w,
              (h.sill + h.head) / 2,
              -0.052,
              0.012,
              h.head - h.sill - 0.06,
              0.008,
              '#c5c4bc'
            )
          k.box(h.x + 0.06, h.sill + 1.05, -0.045, 0.24, 0.055, 0.02, '#3b3a37')
        }
      )
      k.box(-w / 2 + 0.38, top + 0.03, -0.1, 0.8, 0.07, 0.36, stone)
      k.box(0.38, top - 0.03, -0.1, w - 0.75, 0.07, 0.3, 'stock:#9ea399')
      brick(k, [w / 2, -0.22], [-w / 2, -0.22], base, top - 0.06, 'stock:#aab0a5')
      return
    }
    const x = 0.25,
      floor = ground + 0.05,
      spring = floor + 1.62
    brick(
      k,
      [-w / 2, 0],
      [w / 2, 0],
      base,
      top,
      newer,
      [opening(x + w / 2, 0.94, floor, spring + 0.47, 0.18)],
      (o) =>
        roundDoor(k, o.x, floor, {
          a: 0.47,
          spring,
          depth: 0.18,
          wall: newer,
          lining: newer,
          ring: pale,
          tint: 'enamel:#24282c',
          groove: groove('enamel:#24282c'),
        })
    )
    brick(k, [w / 2, -0.22], [-w / 2, -0.22], base, top, newer)
    k.box(0, top + 0.03, -0.1, w, 0.07, 0.32, stone)
  })
}

/** Coach house beside the service lane: two storeys to the west, a lower room to the east. */
export function coachHouse(k: Kit, site: Feature) {
  onFront(k, site, 0, (_, base, grade: Grade) => {
    const w = 4.5,
      top = 4.75,
      ridge = 5.75,
      deep = 8.75,
      half = w / 2,
      shed = 7.62,
      back = 5.9,
      low = 2.35
    const y = grade(1.5, 0.3) + 0.06
    const old = sooty,
      boards = 'enamel:#4a5a4f'
    const wide = opening(1.75, 2.3, y, y + 2.35, 0.14)
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      top,
      old,
      [wide, opening(3.75, 0.7, y + 0.9, y + 2.05, 0.12), opening(1.75, 1.1, 3.05, 4.2, 0.12)],
      (o) => {
        if (o !== undefined && o.w > 2) {
          for (const s of [-1, 1]) {
            k.box(o.x + s * 0.57, (o.sill + o.head) / 2, -o.depth, 1.12, o.head - o.sill, 0.06, boards)
            for (let i = 1; i < 8; i++)
              k.box(
                o.x + s * 0.57 + (i / 8 - 0.5) * 1.12,
                (o.sill + o.head) / 2,
                0.034 - o.depth,
                0.012,
                o.head - o.sill - 0.05,
                0.008,
                '#2f3a33'
              )
            for (const v of [0.35, 1.9])
              k.box(o.x + s * 0.8, o.sill + v, 0.04 - o.depth, 0.62, 0.05, 0.02, dark)
          }
          k.box(o.x, o.head + 0.11, 0.01, o.w + 0.4, 0.22, 0.06, 'stone:#b3ab9a')
          return
        }
        sash(k, o, 2, o.w > 1 ? 4 : 2, 1)
        gauged(k, o)
      }
    )
    brick(
      k,
      [0, -deep],
      [0, 0],
      base,
      top,
      old,
      [opening(3, 0.9, 3, 4.15, 0.1), opening(6.6, 0.9, 1.1, 2.3, 0.1)],
      (o) => sash(k, o, 1)
    )
    brick(k, [w, -deep], [0, -deep], base, top, old, [opening(half, 0.9, 3, 4.15, 0.1)], (o) => sash(k, o, 1))
    brick(k, [w, 0], [w, -deep], base, top, old, [opening(7.4, 0.9, 1.1, 2.3, 0.1)], (o) => sash(k, o, 3))
    // Ridge front to back, with a hip over the lane.
    const o = 0.16,
      e = top - 0.06,
      near: Point = [half, ridge, -half],
      far: Point = [half, ridge, -deep]
    slope(k, slate, [-o, e, o], [w + o, e, o], near)
    slope(k, slate, [-o, e, -deep - 0.05], [-o, e, o], near, [half, ridge, -deep - 0.05])
    slope(k, slate, [w + o, e, o], [w + o, e, -deep - 0.05], [half, ridge, -deep - 0.05], near)
    gable(
      k,
      [w, -deep],
      [0, -deep],
      top - 0.05,
      [
        [0, top - 0.02],
        [half, ridge - 0.02],
        [w, top - 0.02],
      ],
      old
    )
    k.rod(...near, ...far, 0.08, 'slate:#77767a', 6)
    for (const s of [-o, w + o]) k.rod(s, e, o, ...near, 0.05, 'matte:#6f7072', 6)
    k.box(half, top - 0.03, o + 0.02, w + 0.4, 0.1, 0.1, dark)
    for (const s of [-o - 0.02, w + o + 0.02]) k.box(s, top - 0.03, -deep / 2, 0.1, 0.1, deep, dark)
    // The low room, with a lean-to roof against the taller part.
    const g = grade(6, 0.3) + 0.06
    brick(k, [w, 0], [shed, 0], base, low, old, [opening(1.6, 1, g, g + 2, 0.12)], (h) =>
      panelledDoor(
        k,
        h.x,
        h.sill,
        h.w,
        h.head - h.sill,
        -h.depth,
        boards,
        [
          [0.06, 0.45],
          [0.53, 0.94],
        ],
        groove(boards)
      )
    )
    brick(k, [shed, 0], [shed, -back], base, low, old, [opening(3, 1.2, 1.15, 2.05, 0.1)], (o) =>
      sash(k, o, 1, 3, 1)
    )
    brick(k, [shed, -back], [w, -back], base, low, old)
    slope(
      k,
      slate,
      [shed + 0.12, low - 0.03, 0.12],
      [shed + 0.12, low - 0.03, -back - 0.12],
      [w, low + 0.78, -back - 0.12],
      [w, low + 0.78, 0.12]
    )
    gable(
      k,
      [w, 0],
      [shed, 0],
      low - 0.02,
      [
        [0, low + 0.75],
        [shed - w, low],
      ],
      old
    )
    gable(
      k,
      [shed, -back],
      [w, -back],
      low - 0.02,
      [
        [0, low],
        [shed - w, low + 0.75],
      ],
      old
    )
    k.box(shed + 0.15, low - 0.02, -back / 2, 0.1, 0.1, back + 0.2, dark)
    chimney(k, half, deep - 0.5, [0.62, 0.5], ridge - 0.5, ridge + 0.85, [red], old, 0.4)
  })
  return true
}
