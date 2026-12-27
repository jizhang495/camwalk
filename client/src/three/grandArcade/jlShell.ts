import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { jlHead } from './jlApproach'
import { jlDeck } from './jlDeck'
import { jlBounds, jlColumns, jlCookware, jlEscalators, jlHeights, jlLift, jlVoid } from './jlPlan'
import { jlStreetEntrances, jlStreetHead, jlStreetRing } from './jlStreetPlan'
import type { Fixture } from './levels'
import { liftDoor, liftHead } from './liftPlan'

// Cream tile aisles, oak sales areas, panelled piers and paired recessed
// spots in the Cambridge shop. Panel pitches and service depths estimated.
// https://uk.tortoisepath.com/place/john-lewis-partners-cambridge/
const ivory = '#f3ede2'
const nickel = 'metal:#bcb7ae'
const charcoal = '#393739'
const lamp = '!#fff9eb'
const oak = ['#a76935', '#995f2f', '#ad713b', '#9f652f', '#a66c39']
const tile = ['#9f8c71', '#a59074', '#a28d73', '#a79279', '#9d896e']
const carpet = ['#6c5c4a', '#6d5d4b', '#695b49']
type Point = [number, number, number]
type Area = [left: number, right: number, near: number, far: number]

// Leave the lift car a full-height shaft. Keep the same cut in the
// suspended ceiling and the floor above it around the paired escalators.
function areas(open: boolean): Area[] {
  const { left, right, near, far } = jlBounds
  const { x, s } = jlLift
  const runs: Area[] = [
    [left, x - 4.5, near, s],
    [x + 4.5, right, near, s],
    [left, right, s, jlVoid.near],
    [left, jlVoid.left, jlVoid.near, jlVoid.far],
    [jlVoid.right, right, jlVoid.near, jlVoid.far],
    [left, right, jlVoid.far, far],
  ]
  if (!open) runs.push([jlVoid.left, jlVoid.right, jlVoid.near, jlVoid.far])
  return runs
}

function lightGrid(w: number, d: number) {
  return [Math.round(w / 2.35), Math.round(d / 2.2)]
}

function slab(k: Kit, [l, r, a, b]: Area, y: number, tint: string, underside = false) {
  const near = underside ? -b : -a,
    far = underside ? -a : -b
  k.convexGround(
    [
      [l, near],
      [r, near],
      [r, far],
      [l, far],
    ],
    y,
    tint
  )
}

// Keep the stone cross aisles and the whole cosmetics hall clear. The
// photo of Furniture shows rugs on a larger warm grey carpeted area.
function floorFinish(x: number, s: number, level: number) {
  if (s < 18 || s > 55 || (s > 28 && s < 29) || (s > 37 && s < 38)) return tile
  if (level === 0 && !jlCookware(x, s)) return tile
  const west = x > -61 && x < -43 && (s < 28 || s > 38)
  const east = (x > -40 && x < -31) || (x > -29 && x < -20)
  if (!west && !east) return tile
  return level === 3 && (west || s < 43) ? carpet : oak
}

function* paving(k: Kit, [l, r, a, b]: Area, level: number, fixtures: Fixture[]) {
  const next = rng(80121 + level * 940 + l * 10 + a)
  const n = Math.round(r - l),
    w = (r - l) / n
  const [cols, rows] = lightGrid(r - l, b - a)
  const fx = (Math.PI * 2 * cols) / (r - l)
  const fs = (Math.PI * 2 * rows) / (b - a)
  const reach = 0.42
  const nearby: Fixture[] = []
  const xs: number[] = [],
    ss: number[] = [],
    light: number[] = []

  // Split only at nearby plinths and columns. The extra vertices carry
  // contact shade on the stone or wood itself, without shadow decals.
  function cuts(ends: number[], lo: number, hi: number, index: 0 | 1) {
    ends.length = 0
    ends.push(lo, hi)
    function add(t: number) {
      if (lo + 0.075 < t && t < hi - 0.075) ends.push(t)
    }
    for (const {
      points: [p, , q],
    } of nearby) {
      add(p[index])
      add(q[index])
      if (p[index] - lo > 0.54) add(p[index] - 0.27)
      if (hi - q[index] > 0.54) add(q[index] + 0.27)
    }
    if (ends.length > 2) ends.sort((x, y) => x - y)
  }
  function shade(x: number, s: number) {
    let shadow = 1
    for (const {
      height,
      points: [p, , q],
    } of nearby) {
      const dx = Math.max(p[0] - x, 0, x - q[0])
      const ds = Math.max(p[1] - s, 0, s - q[1])
      const depth = height < 1 ? 0.44 : 0.85
      shadow = Math.min(shadow, 1 - depth / (1 + 46 * (dx * dx + ds * ds)))
    }
    if (s >= jlLift.s && Math.abs(x - jlLift.x) < 4.5) shadow = Math.min(shadow, 0.44 + 0.62 * (s - jlLift.s))
    const pool = 0.97 - 0.07 * (Math.cos((x - l) * fx) + Math.cos((s - a) * fs))
    return pool * shadow
  }
  function piece(left: number, right: number, near: number, far: number, palette: string[], row: Fixture[]) {
    const inset = 0.0015
    const tint = palette[Math.floor(next(palette.length))]
    nearby.length = 0
    for (const fixture of row) {
      const [p, , q] = fixture.points
      if (left < q[0] + reach && right > p[0] - reach && near < q[1] + reach && far > p[1] - reach)
        nearby.push(fixture)
    }
    cuts(xs, left + inset, right - inset, 0)
    cuts(ss, near + inset, far - inset, 1)
    // Adjacent fragments of a cut tile share the same shaded corners.
    for (let i = 0; i < xs.length; i++)
      for (let j = 0; j < ss.length; j++) light[i * ss.length + j] = shade(xs[i], ss[j])
    for (let i = 1; i < xs.length; i++)
      for (let j = 1; j < ss.length; j++) {
        const x = xs[i - 1],
          u = xs[i],
          s = ss[j - 1],
          v = ss[j]
        if (u - x < 0.001 || v - s < 0.001) continue
        const p: Point = [x, 0, -s],
          q: Point = [u, 0, -v]
        const low = (i - 1) * ss.length + j - 1,
          high = i * ss.length + j
        k.tri(p, [u, 0, -s], q, tint, undefined, [light[low], light[high - 1], light[high]])
        k.tri(p, q, [x, 0, -v], tint, undefined, [light[low], light[high], light[low + 1]])
      }
  }
  slab(k, [l, r, a, b], -0.006, '#675745')
  for (let s = a; s < b; s++) {
    if (s > a && (s - a) % 2 === 0) yield
    const row = fixtures.filter(
      ({ points: [p, , q] }) => l < q[0] + reach && r > p[0] - reach && s < q[1] + reach && s + 1 > p[1] - reach
    )
    const surface = (i: number) => floorFinish(l + (i + 0.5) * w, s + 0.5, level)
    for (let i = 0; i < n; ) {
      const x = l + i * w
      const palette = surface(i)
      if (palette !== oak) {
        piece(x, x + w, s, s + 1, palette, row)
        i++
        continue
      }
      while (i < n && surface(i) === oak) i++
      const end = l + i * w
      for (let j = 0; j < 3; j++) {
        let at = x
        while (at < end) {
          const step = at === x ? 0.67 + next(1.6) : 2.4
          const stop = at + step + 0.4 > end ? end : at + step
          piece(at, stop, s + j / 3, s + (j + 1) / 3, oak, row)
          at = stop
        }
      }
    }
  }
}

// A thin face in the local shopfront plane, looking into the room.
function panel(k: Kit, x: number, z: number, w: number, low: number, high: number, tint: string) {
  const a: Point = [x - w / 2, low, z]
  const c: Point = [x + w / 2, high, z]
  k.tri(a, [c[0], low, z], c, tint)
  k.tri(a, c, [a[0], high, z], tint)
}

function column(k: Kit, head: number) {
  k.box(0, (head + 0.148) / 2, 0, 0.588, head - 0.148, 0.588, ivory)
  k.box(0, 0.074, 0, 0.6, 0.148, 0.6, nickel)
  for (let i = 0; i < 4; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      panel(k, 0, 0.3, 0.012, 0.148, head - 0.48, '#a79c90')
      panel(k, 0, 0.3, 0.588, head - 0.48, head - 0.47, '#a79c90')
    })
  }
}

// The luminaire, twin lenses and air return all face straight down.
// Use just the visible faces for the hundreds above each department.
export function jlSpot(k: Kit, x: number, s: number, head: number, vent: boolean) {
  function inset(u: number, w: number, d: number, y: number, tint: string) {
    const l = x + u - w / 2,
      r = l + w
    const a = -s - d / 2,
      b = a + d
    k.convexGround(
      [
        [l, a],
        [r, a],
        [r, b],
        [l, b],
      ],
      head - y,
      tint
    )
  }
  if (vent) {
    inset(0, 0.54, 0.54, 0.012, '!#a9a298')
    inset(0, 0.46, 0.46, 0.021, 'grate:#bdb8af')
    inset(0, 0.18, 0.18, 0.03, '!#c3bcb2')
  } else {
    inset(0, 0.353, 0.17, 0.012, '!#706962')
    for (const side of [-1, 1]) inset(side * 0.085, 0.128, 0.128, 0.023, lamp)
  }
}

// Broad, irregular gradients of bounced light on the suspended ceiling.
// Use the same unlit batch as the lenses so the underside remains pale.
function* ceiling(k: Kit, [l, r, a, b]: Area, head: number) {
  const [cols, rows] = lightGrid(r - l, b - a)
  const w = (r - l) / cols,
    d = (b - a) / rows
  const finish = '!#c5bfb7'
  function bounce(x: number, s: number) {
    const edge = Math.min(x - jlBounds.left, jlBounds.right - x, s - jlBounds.near, jlBounds.far - s)
    return (
      0.91 + 0.046 * Math.min(2, edge) + 0.042 * Math.cos(x * 0.81 + s * 0.4) + 0.053 * Math.sin(s - 0.19 * x)
    )
  }
  // Long, hairline T-sections cross halfway between the paired lamps.
  function joint(x: number, u: number, s: number, v: number, gap: number) {
    k.convexGround(
      [
        [x, -s],
        [x, -v],
        [u, -v],
        [u, -s],
      ],
      head - gap,
      '!#a9a299'
    )
  }
  for (let x = l + w / 4; x < r; x += w / 2) joint(x, x + 0.008, a, b, 0.004)
  for (let s = a + d / 4; s < b; s += d / 2) joint(l, r, s, s + 0.008, 0.006)
  for (let i = 0; i < cols; i++) {
    if (i && i % 4 === 0 && rows > 1) yield
    for (let j = 0; j < rows; j++) {
      const x = l + i * w,
        s = a + j * d
      const p: Point = [x, head, -s],
        q: Point = [x + w, head, -s - d]
      const low = bounce(x, s),
        high = bounce(x + w, s + d)
      k.tri(p, [x, head, q[2]], q, finish, undefined, [low, bounce(x, s + d), high])
      k.tri(p, q, [q[0], head, -s], finish, undefined, [low, high, bounce(x + w, s)])
      const cx = x + w / 2,
        cs = s + d / 2
      const blocked = jlColumns.some(([u, v]) => Math.abs(cx - u) < 0.6 && Math.abs(cs - v) < 0.6)
      if (!blocked) jlSpot(k, cx, cs, head, i % 5 === 1 && j % 3 === 1)
    }
  }
}

function lantern(k: Kit, head: number) {
  const { left, right, near, far } = jlVoid
  const w = right - left,
    d = far - near
  k.convexGround(
    [
      [left, -far],
      [right, -far],
      [right, -near],
      [left, -near],
    ],
    head,
    '!#e3ecf3'
  )
  for (let i = 0; i <= 7; i++) k.box(left + (i * w) / 7, head - 0.09, -(near + far) / 2, 0.092, 0.18, d, ivory)
  for (let j = 0; j <= 4; j++)
    k.box((left + right) / 2, head - 0.053, -near - (j * d) / 4, w, 0.106, 0.054, ivory)
}

function guard(k: Kit, width: number) {
  k.box(0, 0.068, 0, width, 0.136, 0.114, nickel)
  k.box(0, 1.07, 0, width, 0.048, 0.073, charcoal)
  k.box(0, 1.032, 0, width, 0.031, 0.063, nickel)
  const panes = Math.ceil(width / 1.42)
  const pitch = width / panes
  for (let i = 0; i < panes; i++) {
    const x = (i + 0.5) * pitch - width / 2
    panel(k, x, 0, pitch - 0.01, 0.136, 1.017, 'plateGlass:#a2c2c0')
    if (i) panel(k, x - pitch / 2, 0, 0.01, 0.136, 1.017, '#658684')
  }
}

// The escalators on the two sides climb in opposite directions. Only
// the lowest and highest landings have unused ends to close off.
function well(k: Kit, level: number, height: number) {
  const { left, right, near, far } = jlVoid
  const x = (left + right) / 2,
    s = (near + far) / 2
  const { width, landing } = jlEscalators[0]
  const pitch = (far - near) / 2
  function fascia(w: number) {
    if (level === 3) return
    panel(k, 0, 0, w, height - 0.52, height, ivory)
    panel(k, 0, 0.007, w, height - 0.52, height - 0.43, nickel)
    panel(k, 0, 0.009, w, height - 0.43, height - 0.407, lamp)
  }
  for (const side of [-1, 1]) {
    const end = side < 0 ? left : right
    k.at(x, 0, -(side < 0 ? near : far), side < 0 ? Math.PI : 0, () => {
      fascia(right - left)
      guard(k, right - left)
    })
    k.at(end, 0, -s, (-side * Math.PI) / 2, () => {
      fascia(far - near)
      if (level === -1 || level === 3) {
        const run = pitch - 0.057
        k.at((level === 3 ? run : -run) / 2, 0, 0, 0, () => guard(k, run))
      }
    })
    // The two banks are narrower than the well. Lap the landing
    // plates over stainless infill strips until the flights diverge.
    if (level === -1) continue
    const cap = (pitch - width) / 2 + 0.012
    const centre = end - (side * landing) / 2
    k.box(centre, -0.074, -s, landing, 0.16, 2 * cap, nickel)
    for (const bank of [-1, 1]) {
      if (level === 3 && bank !== side) continue
      k.box(centre, -0.074, -s - bank * (pitch - cap / 2), landing, 0.16, cap, nickel)
    }
  }
}

// Two static doorways flank the working lift. The central frame leaves
// its 1.30 m opening, call plate and digital indicator to the moving car.
function lifts(k: Kit, height: number, level: number) {
  const half = liftDoor / 2
  const side = 1.5 - half
  const depth = jlLift.s - jlBounds.near
  k.at(jlLift.x, 0, -jlLift.s, jlLift.yaw, () => {
    for (const u of [-4.4725, -1.5, 1.5, 4.4725])
      k.box(u, height / 2, -depth / 2, 0.055, height, depth, '#a8a39c')
    for (const offset of [-3, 0, 3]) {
      k.at(offset, 0, 0, 0, () => {
        const mint = 'enamel:#a8cbbd'
        panel(k, 0, 0.001, 3, liftHead, height, mint)
        for (const sign of [-1, 1]) {
          panel(k, sign * (half + side / 2), 0.001, side, 0, liftHead, mint)
          panel(k, sign * (half + side / 2), 0.016, side, 0, 0.138, nickel)
          k.box(sign * (half + 0.052), liftHead / 2, 0.022, 0.104, liftHead, 0.042, nickel)
          panel(k, sign * 1.493, 0.011, 0.014, 0, height, '#61786f')
          for (const y of [0.155, 2.14, 2.29, height - 0.67])
            panel(k, sign * 1.397, 0.012, 0.037, y, y + 0.037, nickel)
        }
        panel(k, 0, 0.01, 3, 2.208, 2.221, '#6b837c')
        k.box(0, liftHead + 0.03, 0.022, liftDoor + 0.208, 0.06, 0.042, nickel)
        if (offset) {
          panel(k, 0, -0.046, liftDoor + 0.15, 0, liftHead, '#314246')
          panel(k, 0, -0.022, liftDoor, 0, liftHead, 'plateGlass:#84afb4')
          for (const u of [-half, 0, half]) k.box(u, liftHead / 2, -0.009, 0.034, liftHead, 0.053, nickel)
          for (const y of [0.14, 1.04, 2.07]) panel(k, 0, 0.008, liftDoor, y - 0.044, y, '#b6c6c6')
          panel(k, 0, 0.015, 0.38, 2.25, 2.415, charcoal)
        }
      })
    }
    k.sign(0, 2.897, 0.023, 1.86, 0.65, 'Lifts', 'transparent', '#1b2324', 0, {
      font: 'Arial',
      weight: 500,
      height: 0.82,
    })
    k.sign(-1.12, 1.64, 0.018, 0.41, 0.41, jlLift.labels[level + 1], '#29433f', '#fffcf7', 0, { font: 'Arial' })
  })
}

function lining(k: Kit, level: number, height: number) {
  const { left, right, near, far } = jlBounds
  const opening = level >= 0 && level <= 2
  const end = opening ? -22.5 : right
  function wall(x: number, s: number, yaw: number, w: number, base = 0) {
    k.at(x, 0, -s, yaw, () => {
      k.box(0, (height + base) / 2, -0.078, w, height - base, 0.156, ivory)
      if (!base) panel(k, 0, 0.008, w, 0, 0.138, nickel)
    })
  }
  // Ground floor only, to Downing Street and St Andrew's Street.
  if (level === 0) {
    for (const doorway of jlStreetEntrances) {
      const [, , a, b] = jlStreetRing(doorway)
      const downing = doorway.id === 'downing'
      const axis = downing ? 1 : 0
      const start = Math.min(a[axis], b[axis]),
        end = Math.max(a[axis], b[axis])
      function side(l: number, r: number, base = 0) {
        if (downing) wall(left, (l + r) / 2, Math.PI / 2, r - l, base)
        else wall((l + r) / 2, near, Math.PI, r - l, base)
      }
      side(downing ? near : left, start)
      side(start, end, jlStreetHead)
      side(end, downing ? far : right)
    }
  } else {
    wall(left, (near + far) / 2, Math.PI / 2, far - near)
    wall((left + right) / 2, near, Math.PI, right - left)
  }
  wall(right, (near + far) / 2, -Math.PI / 2, far - near)
  wall((left + end) / 2, far, 0, end - left)
  if (opening) wall((end + right) / 2, far, 0, right - end, jlHead[level])
}

function storey(level: number) {
  const base = jlHeights[level + 1]
  const height = (jlHeights[level + 2] ?? 20.13) - base
  return { base, height, head: height - 0.52 }
}

// The well is visible between floors before a department has streamed in.
// Back both finishes, retaining the exact lift and escalator openings.
export function jlStructure(k: Kit, level: number) {
  const { base, height, head } = storey(level)
  k.at(0, base, 0, 0, () => {
    lining(k, level, height)
    lifts(k, height, level)
    well(k, level, height)
    for (const [x, s] of jlColumns) k.at(x, 0, -s, 0, () => column(k, head))
    for (const area of areas(level > -1)) slab(k, area, -0.035, '#a08c71')
    for (const area of areas(true)) slab(k, area, head + 0.035, '!#c5bfb7', true)
    if (level === 3) lantern(k, head)
  })
}

export function jlFinish(k: Kit, level: number) {
  const { base, head } = storey(level)
  k.at(0, base, 0, 0, () => {
    const fixtures = jlDeck.fixtures.filter((fixture) => fixture.base === base)
    for (const area of areas(level > -1)) k.later(() => paving(k, area, level, fixtures))
    for (const area of areas(true)) k.later(() => ceiling(k, area, head))
  })
}

export function jlShell(k: Kit, level: number) {
  jlStructure(k, level)
  jlFinish(k, level)
}
